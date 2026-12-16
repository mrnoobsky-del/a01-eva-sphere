import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform, EvaVrmRuntime } from "../src/index.js";
import { createEvaVrmLoader } from "../src/vrm-character-runtime.js";

const $ = selector => document.querySelector(selector);
const status = $("#status");
const message = $("#message");
const mount = $("#viewport");
const platform = new A01Platform({
  THREE,
  mount,
  Controls: OrbitControls,
  controlsOptions: {
    enableDamping: true,
    dampingFactor: 0.07,
    minDistance: 1.2,
    maxDistance: 12,
    maxPolarAngle: Math.PI * 0.88,
    target: new THREE.Vector3(0, 1.35, 0)
  },
  background: 0xeef2f4,
  camera: { position: [0, 1.65, 3.4], fov: 34, near: 0.05, far: 100 },
  pixelRatioLimit: 1.75
});

platform.scene.add(new THREE.HemisphereLight(0xffffff, 0x9ba6ad, 2.1));
const key = new THREE.DirectionalLight(0xffffff, 2.3);
key.position.set(-3, 7, 5);
platform.scene.add(key);
const fill = new THREE.DirectionalLight(0xc5e3f0, 1.1);
fill.position.set(4, 3, -4);
platform.scene.add(fill);
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(5, 64),
  new THREE.MeshStandardMaterial({ color: 0xe3e9ec, roughness: 0.92 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.015;
platform.scene.add(floor);

let runtime = null;
let activeUrl = null;
let currentGaze = { x: 0, y: 0 };
platform.setUpdate(delta => runtime?.update(delta));
platform.start();

function showDiagnostics(data) {
  $("#meta-version").textContent = data.metaVersion;
  $("#expressions").textContent = data.expressions.join(", ") || "не найдены";
  $("#bones").textContent = String(data.humanoidBones.length);
  $("#look-at").textContent = data.hasLookAt ? "есть" : "нет";
  $("#spring-bone").textContent = data.hasSpringBones ? "есть" : "нет";
  $("#clips").textContent = data.clips.join(", ") || "нет";
  message.textContent = `${data.title} · ${data.characterId}. Проверяйте лицо, взгляд, волосы и клипы по отдельности.`;
}

async function loadFile(file) {
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".vrm")) {
    status.textContent = "Нужен .vrm";
    message.textContent = "Выберите файл VRM. GLB можно будет добавить отдельным путём в следующем этапе.";
    return;
  }
  runtime?.dispose();
  runtime = null;
  if (activeUrl) URL.revokeObjectURL(activeUrl);
  activeUrl = URL.createObjectURL(file);
  status.textContent = "Загрузка…";
  message.textContent = `Читаю ${file.name} локально в браузере.`;
  try {
    runtime = new EvaVrmRuntime({
      THREE,
      scene: platform.scene,
      loader: createEvaVrmLoader(),
      url: activeUrl,
      characterId: "eva-character-main",
      onLoad: diagnostics => {
        status.textContent = "Модель загружена";
        showDiagnostics(diagnostics);
      },
      onError: error => {
        status.textContent = "Ошибка";
        message.textContent = error.message;
      }
    });
    await runtime.load();
    platform.controls.target.set(0, 1.35, 0);
    platform.camera.position.set(0, 1.65, 3.4);
    platform.controls.update();
  } catch (error) {
    status.textContent = "Не удалось загрузить";
    message.textContent = error.message || "Неизвестная ошибка загрузки VRM.";
    runtime?.dispose();
    runtime = null;
  }
}

$("#vrm-file").addEventListener("change", event => loadFile(event.target.files?.[0]));
document.querySelectorAll("[data-expression]").forEach(button => {
  button.addEventListener("click", () => {
    if (!runtime) return;
    const name = button.dataset.expression;
    runtime.setExpression(name, 1);
    for (const other of ["happy", "angry", "sad", "surprised", "relaxed"]) {
      if (other !== name) runtime.setExpression(other, 0);
    }
  });
});
document.querySelectorAll("[data-state]").forEach(button => {
  button.addEventListener("click", () => runtime?.setState(button.dataset.state));
});
$("#mouth").addEventListener("input", event => {
  const value = Number(event.target.value) / 100;
  $("#mouth-value").textContent = `${event.target.value}%`;
  runtime?.setExpression("aa", value);
});
$("#gaze-x").addEventListener("input", event => {
  currentGaze.x = Number(event.target.value) / 100;
  $("#gaze-x-value").textContent = currentGaze.x.toFixed(2);
  runtime?.setMotionFrame({ gaze: currentGaze });
});
$("#gaze-y").addEventListener("input", event => {
  currentGaze.y = Number(event.target.value) / 100;
  $("#gaze-y-value").textContent = currentGaze.y.toFixed(2);
  runtime?.setMotionFrame({ gaze: currentGaze });
});
$("#reset").addEventListener("click", () => {
  if (!runtime) return;
  runtime.vrm?.expressionManager?.resetValues();
  for (const name of ["aa", "ih", "ou", "ee", "oh", "blink", "blink_l", "blink_r", "happy", "angry", "sad", "relaxed", "surprised"]) {
    runtime.setExpression(name, 0);
  }
  currentGaze = { x: 0, y: 0 };
  $("#gaze-x").value = "0";
  $("#gaze-y").value = "0";
  $("#mouth").value = "0";
  $("#gaze-x-value").textContent = "0";
  $("#gaze-y-value").textContent = "0";
  $("#mouth-value").textContent = "0%";
  runtime.setMotionFrame({ gaze: currentGaze });
});
window.addEventListener("pagehide", () => {
  runtime?.dispose();
  if (activeUrl) URL.revokeObjectURL(activeUrl);
  platform.dispose();
}, { once: true });
