import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform, SceneBuilder } from "../src/index.js";
import "./builder.css";

const $ = selector => document.querySelector(selector);
const viewport = $("#viewport");
const platform = new A01Platform({
  THREE,
  mount: viewport,
  Controls: OrbitControls,
  controlsOptions: { enableDamping: true, dampingFactor: 0.07, minDistance: 2.5, maxDistance: 80, maxPolarAngle: Math.PI * 0.49, target: new THREE.Vector3(0, 0.7, 0) },
  background: 0xe8eef2,
  camera: { position: [9, 7, 11], fov: 43, near: 0.1, far: 500 },
  pixelRatioLimit: 1.6
});

const builder = new SceneBuilder(THREE, { name: "Новая сцена" });
platform.scene.add(builder.root);
platform.scene.add(new THREE.HemisphereLight(0xffffff, 0x8796a2, 2.0));
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(7, 12, 8);
platform.scene.add(sun);
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(500, 500),
  new THREE.MeshStandardMaterial({ color: 0xdce5ea, roughness: 0.9 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.06;
platform.scene.add(floor);
const grid = new THREE.GridHelper(80, 80, 0xb4c2ca, 0xd0dbe1);
grid.position.y = -0.045;
platform.scene.add(grid);

let selectedId = null;
let counter = 0;
const icons = { box: "▦", sphere: "◉", cylinder: "▤", cone: "△", torus: "◎" };
const labels = { box: "Блок", sphere: "Сфера", cylinder: "Цилиндр", cone: "Конус", torus: "Кольцо" };
const defaults = {
  box: { args: [1.4, 1.4, 1.4], position: [0, 0.7, 0] },
  sphere: { args: [0.8, 32, 20], position: [0, 0.8, 0] },
  cylinder: { args: [0.7, 0.7, 1.5, 32], position: [0, 0.75, 0] },
  cone: { args: [0.8, 1.6, 32], position: [0, 0.8, 0] },
  torus: { args: [0.8, 0.14, 12, 48], position: [0, 1, 0], rotation: [Math.PI / 2, 0, 0] }
};

function setStatus(message) {
  $("#status-text").textContent = message;
}

function updateCounters() {
  const count = builder.objects.size;
  $("#object-count").textContent = count + (count === 1 ? " OBJECT" : " OBJECTS");
  $("#selection-count").textContent = String(count);
}

function selectObject(id) {
  const item = builder.listObjects().find(object => object.id === id);
  if (!item) return;
  selectedId = id;
  $("#selected-id").textContent = id.toUpperCase();
  $("#empty-selection").hidden = true;
  $("#properties").hidden = false;
  $("#object-name").value = item.name;
  $("#object-color").value = typeof item.material.color === "string" ? item.material.color : "#dce6ec";
  $("#color-value").textContent = $("#object-color").value.toUpperCase();
  ["x", "y", "z"].forEach((axis, index) => {
    $("#pos-" + axis).value = item.transform.position[index];
    $("#scale-" + axis).value = item.transform.scale[index];
  });
  renderObjectList();
  const mesh = builder.getObject(id);
  const target = mesh.position.clone();
  platform.controls.target.copy(target);
  setStatus("Выбран объект: " + item.name);
}

function renderObjectList() {
  const list = $("#object-list");
  list.replaceChildren();
  for (const item of builder.listObjects()) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "object-row" + (item.id === selectedId ? " active" : "");
    const icon = document.createElement("span");
    icon.className = "object-icon";
    icon.textContent = icons[item.geometry.type] || "◇";
    const name = document.createElement("span");
    name.className = "object-name";
    name.textContent = item.name;
    const type = document.createElement("span");
    type.className = "object-type";
    type.textContent = item.geometry.type.toUpperCase();
    button.append(icon, name, type);
    button.addEventListener("click", () => selectObject(item.id));
    list.append(button);
  }
  updateCounters();
}

function addObject(type) {
  const preset = defaults[type];
  if (!preset) return;
  counter += 1;
  const id = type + "-" + String(counter).padStart(3, "0");
  const item = {
    id,
    name: labels[type] + " " + counter,
    geometry: { type, args: [...preset.args] },
    material: { color: "#dce6ec", metalness: 0.18, roughness: 0.48 },
    transform: {
      position: [...preset.position],
      rotation: [...(preset.rotation || [0, 0, 0])],
      scale: [1, 1, 1]
    }
  };
  builder.addObject(item);
  platform.interactions.register(builder.getObject(id), {
    id,
    onHover: () => { viewport.style.cursor = "pointer"; },
    onLeave: () => { viewport.style.cursor = ""; },
    onSelect: () => selectObject(id)
  });
  selectObject(id);
  setStatus("Добавлен объект: " + item.name);
}

function updateSelected() {
  if (!selectedId) return;
  const position = ["x", "y", "z"].map(axis => Number($("#pos-" + axis).value));
  const scale = ["x", "y", "z"].map(axis => Number($("#scale-" + axis).value));
  if ([...position, ...scale].some(value => !Number.isFinite(value)) || scale.some(value => value <= 0 || value > 100)) {
    setStatus("Проверьте координаты и масштаб");
    return;
  }
  const name = $("#object-name").value.trim() || selectedId;
  const color = $("#object-color").value;
  builder.updateObject(selectedId, {
    name,
    transform: { position, scale },
    material: { color }
  });
  $("#color-value").textContent = color.toUpperCase();
  renderObjectList();
  setStatus("Изменения применены");
}

function deleteSelected() {
  if (!selectedId) return;
  platform.interactions.unregister(selectedId);
  builder.removeObject(selectedId);
  selectedId = null;
  $("#selected-id").textContent = "—";
  $("#properties").hidden = true;
  $("#empty-selection").hidden = false;
  renderObjectList();
  setStatus("Объект удалён");
}

function loadConfig(config) {
  builder.load(config);
  for (const id of [...platform.interactions.entries.keys()]) platform.interactions.unregister(id);
  counter = 0;
  for (const item of config.objects) {
    const match = item.id.match(/-(\d+)$/);
    if (match) counter = Math.max(counter, Number(match[1]));
    platform.interactions.register(builder.getObject(item.id), { id: item.id, onSelect: () => selectObject(item.id) });
  }
  selectedId = null;
  $("#project-name").textContent = config.name || "Импортированная сцена";
  $("#properties").hidden = true;
  $("#empty-selection").hidden = false;
  $("#selected-id").textContent = "—";
  renderObjectList();
  setStatus("Сцена загружена · " + config.objects.length + " объектов");
}

$("#add-object").addEventListener("click", () => addObject($("#geometry-type").value));
$("#delete-object").addEventListener("click", deleteSelected);
["#object-name", "#object-color", "#pos-x", "#pos-y", "#pos-z", "#scale-x", "#scale-y", "#scale-z"].forEach(selector => {
  $(selector).addEventListener("change", updateSelected);
});
$("#new-scene").addEventListener("click", () => {
  loadConfig({ version: 1, name: "Новая сцена", objects: [] });
  platform.controls.target.set(0, 0.7, 0);
  platform.camera.position.set(9, 7, 11);
  platform.controls.update();
});
$("#export-scene").addEventListener("click", () => {
  const config = builder.serialize();
  const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "a01-scene.json";
  link.click();
  URL.revokeObjectURL(url);
  setStatus("JSON экспортирован");
});
$("#import-scene").addEventListener("click", () => $("#file-input").click());
$("#file-input").addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    if (file.size > 2_000_000) throw new Error("Файл больше допустимого лимита 2 МБ");
    const config = JSON.parse(await file.text());
    loadConfig(config);
  } catch (error) {
    setStatus("Не удалось открыть JSON: " + error.message);
  }
  event.target.value = "";
});

const starter = {
  version: 1,
  name: "Инженерная лаборатория",
  objects: [
    { id: "base-001", name: "Основание", geometry: { type: "box", args: [5, 0.25, 5] }, material: { color: "#dce6ec", metalness: 0.15, roughness: 0.65 }, transform: { position: [0, -0.2, 0] } },
    { id: "core-002", name: "Центральный модуль", geometry: { type: "cylinder", args: [0.9, 0.9, 1.8, 48] }, material: { color: "#f5f8fa", metalness: 0.35, roughness: 0.3 }, transform: { position: [0, 0.8, 0] } },
    { id: "ring-003", name: "Энергетическое кольцо", geometry: { type: "torus", args: [1.35, 0.055, 12, 64] }, material: { color: "#55b89a", metalness: 0.5, roughness: 0.24 }, transform: { position: [0, 0.8, 0], rotation: [Math.PI / 2, 0, 0] } }
  ]
};
loadConfig(starter);
platform.start();
window.addEventListener("pagehide", () => {
  builder.dispose();
  platform.dispose();
}, { once: true });
