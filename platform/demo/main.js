import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform } from "../src/index.js";
import "./style.css";

const mount = document.querySelector("#viewport");
const panel = document.querySelector("#object-panel");
const title = document.querySelector("#object-title");
const description = document.querySelector("#object-description");
const type = document.querySelector("#object-type");
const state = document.querySelector("#object-state");
const hint = document.querySelector("#hint");
const chips = [...document.querySelectorAll(".module-chip")];

const platform = new A01Platform({
  THREE,
  mount,
  Controls: OrbitControls,
  controlsOptions: { enableDamping: true, dampingFactor: 0.065, minDistance: 7, maxDistance: 24, maxPolarAngle: Math.PI * 0.48, target: new THREE.Vector3(0, 1.2, 0) },
  background: 0xe8eef2,
  camera: { position: [10, 7, 13], fov: 42, near: 0.1, far: 150 },
  pixelRatioLimit: 1.75
});

const scene = platform.scene;
const materials = {
  shell: new THREE.MeshStandardMaterial({ color: 0xf5f8fa, metalness: 0.26, roughness: 0.32 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x263b49, metalness: 0.55, roughness: 0.3 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x91c5d2, metalness: 0.15, roughness: 0.12, transmission: 0.18, transparent: true, opacity: 0.72 }),
  accent: new THREE.MeshStandardMaterial({ color: 0x55b89a, metalness: 0.35, roughness: 0.28, emissive: 0x123d32, emissiveIntensity: 0.22 }),
  floor: new THREE.MeshStandardMaterial({ color: 0xdce4e9, roughness: 0.82 }),
  selected: new THREE.MeshStandardMaterial({ color: 0xe0ad64, metalness: 0.3, roughness: 0.34, emissive: 0x4b2d0c, emissiveIntensity: 0.35 })
};

scene.add(new THREE.HemisphereLight(0xffffff, 0x8796a2, 2.05));
const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
keyLight.position.set(7, 12, 8);
scene.add(keyLight);
const fillLight = new THREE.DirectionalLight(0xb9d9e8, 1.1);
fillLight.position.set(-8, 5, -4);
scene.add(fillLight);

const floor = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), materials.floor);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.04;
scene.add(floor);
const grid = new THREE.GridHelper(48, 48, 0xb5c2ca, 0xd0d9df);
grid.position.y = -0.025;
scene.add(grid);

function makeBase(x, z, label) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.28, 0.28, 64), materials.shell);
  base.position.y = 0.14;
  group.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.035, 10, 80), materials.accent);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.3;
  group.add(ring);
  const marker = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.16), materials.dark);
  marker.position.set(0, 0.31, 1.82);
  group.add(marker);
  group.userData.label = label;
  return group;
}

const modules = [];

function registerModule(group, data) {
  group.traverse(object => {
    if (object.isMesh) {
      object.userData.originalMaterial = object.material;
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });
  const module = { group, ...data };
  modules.push(module);
  platform.interactions.register(group, {
    id: data.id,
    onHover: () => {
      hint.textContent = "Нажмите, чтобы открыть подробности";
      mount.style.cursor = "pointer";
    },
    onLeave: () => {
      hint.textContent = "Выберите объект, чтобы изучить его";
      mount.style.cursor = "";
    },
    onSelect: () => selectModule(module)
  });
}

function selectModule(module) {
  title.textContent = module.title;
  description.textContent = module.description;
  type.textContent = module.type;
  state.textContent = "SELECTED";
  panel.classList.add("open");
  hint.textContent = "Объект выбран · вращайте сцену для осмотра";
  chips.forEach(chip => chip.classList.toggle("active", chip.dataset.target === module.id));
}

function makeSphereModule() {
  const group = makeBase(-4.4, 0, "Architecture");
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.48, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.5), materials.glass);
  dome.position.y = 0.3;
  group.add(dome);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.08, 48), materials.dark);
  inner.position.y = 0.48;
  group.add(inner);
  for (let i = 0; i < 8; i++) {
    const angle = i / 8 * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.45, 0.055), materials.dark);
    rib.position.set(Math.cos(angle) * 1.04, 1.0, Math.sin(angle) * 1.04);
    rib.rotation.z = Math.cos(angle) * 0.72;
    rib.rotation.x = Math.sin(angle) * 0.72;
    group.add(rib);
  }
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 0.9, 24), materials.accent);
  core.position.y = 0.8;
  group.add(core);
  registerModule(group, { id: "sphere", title: "Модуль архитектуры", type: "ARCHITECTURE MODULE", description: "Демонстрационный купольный объём с оболочкой, несущими рёбрами и центральным инженерным ядром. Здесь можно исследовать архитектурные узлы и внутренние пространства." });
  scene.add(group);
}

function makeVtolModule() {
  const group = makeBase(0, 0, "Transport");
  const body = new THREE.Group();
  body.position.y = 1.45;
  const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 2.15, 8, 18), materials.shell);
  fuselage.rotation.z = Math.PI / 2;
  body.add(fuselage);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.4, 24, 16), materials.glass);
  canopy.scale.set(1.35, 0.62, 0.78);
  canopy.position.set(0.12, 0.27, 0);
  body.add(canopy);
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.12, 3.1), materials.dark);
    wing.position.set(0, -0.05, side * 0.02);
    body.add(wing);
    for (const forward of [-1, 1]) {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.18, 32), materials.accent);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(forward * 0.48, 0.05, side * 1.1);
      body.add(pod);
      const rotor = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.025, 0.08), materials.shell);
      rotor.position.copy(pod.position);
      rotor.position.y += 0.12;
      body.add(rotor);
    }
  }
  group.add(body);
  registerModule(group, { id: "vtol", title: "Модуль транспорта", type: "AERIAL MOBILITY", description: "Условная VTOL-платформа для проверки компоновки, выделения узлов и интерактивного осмотра транспортных концепций. Геометрия демонстрационная, не инженерная модель." });
  scene.add(group);
}

function makeEnergyModule() {
  const group = makeBase(4.4, 0, "Energy");
  const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.8, 1.0), materials.shell);
  cabinet.position.y = 1.18;
  group.add(cabinet);
  const front = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.3, 0.035), materials.dark);
  front.position.set(0, 1.2, 0.52);
  group.add(front);
  for (let i = 0; i < 4; i++) {
    const cell = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.19, 0.055), materials.accent);
    cell.position.set(0, 0.75 + i * 0.29, 0.55);
    group.add(cell);
  }
  const statusLight = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), materials.accent);
  statusLight.position.set(0.48, 1.86, 0.54);
  group.add(statusLight);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.25, 16), materials.dark);
  pipe.position.set(0.9, 0.92, -0.2);
  group.add(pipe);
  registerModule(group, { id: "energy", title: "Модуль энергетики", type: "ENERGY SYSTEM", description: "Условный энергетический шкаф с набором модульных ячеек, лицевой панелью и инженерной обвязкой. В дальнейшем здесь можно визуализировать реальные схемы и телеметрию." });
  scene.add(group);
}

makeSphereModule();
makeVtolModule();
makeEnergyModule();

const resetView = () => {
  platform.camera.position.set(10, 7, 13);
  platform.controls.target.set(0, 1.2, 0);
  platform.controls.update();
  panel.classList.remove("open");
  chips.forEach(chip => chip.classList.toggle("active", chip.dataset.target === "all"));
};
document.querySelector("#reset-view").addEventListener("click", resetView);
document.querySelector("#close-panel").addEventListener("click", () => panel.classList.remove("open"));

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    const target = chip.dataset.target;
    if (target === "all") {
      resetView();
      return;
    }
    const module = modules.find(item => item.id === target);
    if (!module) return;
    selectModule(module);
    platform.controls.target.copy(module.group.position).y += 1;
    platform.camera.position.set(module.group.position.x + 5.5, 4.5, module.group.position.z + 7);
    platform.controls.update();
  });
});

platform.start();
window.addEventListener("pagehide", () => platform.dispose(), { once: true });
