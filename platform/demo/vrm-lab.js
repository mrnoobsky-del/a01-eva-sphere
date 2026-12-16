import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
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
    minDistance: 0.7,
    maxDistance: 14,
    maxPolarAngle: Math.PI * 0.88,
    target: new THREE.Vector3(0, 1.2, 0)
  },
  background: 0xeef2f4,
  camera: { position: [0, 1.45, 3.6], fov: 34, near: 0.05, far: 100 },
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
let glbRoot = null;
let activeUrl = null;
let currentGaze = { x: 0, y: 0 };
platform.setUpdate(delta => runtime?.update(delta));
platform.start();

function setControlsEnabled(enabled) {
  document.querySelectorAll("[data-expression], [data-state], #mouth, #gaze-x, #gaze-y, #reset")
    .forEach(control => { control.disabled = !enabled; });
}

function setDiagnostics({ format = "—", expressions = "—", bones = "—", lookAt = "—", springBone = "—", clips = "—" } = {}) {
  $("#meta-version").textContent = format;
  $("#expressions").textContent = expressions;
  $("#bones").textContent = bones;
  $("#look-at").textContent = lookAt;
  $("#spring-bone").textContent = springBone;
  $("#clips").textContent = clips;
}

function disposeGlb() {
  if (!glbRoot) return;
  platform.scene.remove(glbRoot);
  glbRoot.traverse(object => {
    if (!object.isMesh) return;
    object.geometry?.dispose();
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      if (!material) continue;
      for (const value of Object.values(material)) {
        if (value?.isTexture) value.dispose();
      }
      material.dispose();
    }
  });
  glbRoot = null;
}

function inspectGlb(gltf, fileName) {
  const root = gltf.scene;
  if (!root) throw new Error("В файле не найдена 3D-сцена.");
  root.updateMatrixWorld(true);
  let bounds = new THREE.Box3().setFromObject(root);
  const size = bounds.getSize(new THREE.Vector3());
  if (!Number.isFinite(size.y) || size.y <= 0) throw new Error("Не удалось определить размеры модели.");
  const center = bounds.getCenter(new THREE.Vector3());
  const scale = 2.35 / size.y;
  root.scale.setScalar(scale);
  root.position.x -= center.x * scale;
  root.position.z -= center.z * scale;
  root.position.y -= bounds.min.y * scale;
  root.updateMatrixWorld(true);
  bounds = new THREE.Box3().setFromObject(root);
  platform.scene.add(root);
  glbRoot = root;

  let meshes = 0;
  let morphMeshes = 0;
  let bones = 0;
  root.traverse(object => {
    if (object.isMesh) {
      meshes += 1;
      if (object.morphTargetInfluences?.length) morphMeshes += 1;
    }
    if (object.isBone) bones += 1;
  });
  const clips = (gltf.animations || []).map(clip => clip.name || "без названия");
  platform.controls.target.set(0, 1.18, 0);
  platform.camera.position.set(0, 1.35, 3.7);
  platform.controls.update();
  setControlsEnabled(false);
  setDiagnostics({
    format: "GLB / glTF 2.0",
    expressions: morphMeshes ? `есть · ${morphMeshes} mesh` : "не найдены",
    bones: String(bones),
    lookAt: "не VRM",
    springBone: "не VRM",
    clips: clips.length ? clips.join(", ") : "нет"
  });
  status.textContent = "GLB загружен";
  message.textContent = `${fileName}: ${meshes} mesh, ${bones} костей, ${clips.length} анимаций. ${morphMeshes ? "Найдены morph targets." : "Мимические morph targets не найдены."} Сейчас доступен осмотр и проверка геометрии; для управления телом и лицом потребуется риггинг.`;
}

function showVrmDiagnostics(data) {
  setDiagnostics({
    format: `VRM ${data.metaVersion}`,
    expressions: data.expressions.join(", ") || "не найдены",
    bones: String(data.humanoidBones.length),
    lookAt: data.hasLookAt ? "есть" : "нет",
    springBone: data.hasSpringBones ? "есть" : "нет",
    clips: data.clips.join(", ") || "нет"
  });
  message.textContent = `${data.title} · ${data.characterId}. Проверяйте лицо, взгляд, волосы и клипы по отдельности.`;
}

async function loadFile(file) {
  if (!file) return;
  runtime?.dispose();
  runtime = null;
  disposeGlb();
  if (activeUrl) URL.revokeObjectURL(activeUrl);
  activeUrl = URL.createObjectURL(file);
  setControlsEnabled(false);
  setDiagnostics();
  status.textContent = "Загрузка…";
  message.textContent = `Читаю ${file.name} локально в браузере.`;

  try {
    const extension = file.name.toLowerCase().split(".").pop();
    if (extension === "vrm") {
      runtime = new EvaVrmRuntime({
        THREE,
        scene: platform.scene,
        loader: createEvaVrmLoader(),
        url: activeUrl,
        characterId: "eva-character-main",
        onLoad: diagnostics => {
          status.textContent = "VRM загружен";
          showVrmDiagnostics(diagnostics);
          setControlsEnabled(true);
        },
        onError: error => {
          status.textContent = "Ошибка";
          message.textContent = error.message;
        }
      });
      await runtime.load();
      platform.controls.target.set(0, 1.2, 0);
      platform.camera.position.set(0, 1.45, 3.6);
      platform.controls.update();
      return;
    }

    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(activeUrl);
    inspectGlb(gltf, file.name);
  } catch (error) {
    status.textContent = "Не удалось загрузить";
    message.textContent = error.message || "Неизвестная ошибка загрузки модели.";
    runtime?.dispose();
    runtime = null;
    disposeGlb();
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
  disposeGlb();
  if (activeUrl) URL.revokeObjectURL(activeUrl);
  platform.dispose();
}, { once: true });
