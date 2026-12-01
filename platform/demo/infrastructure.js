import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform } from "../src/index.js";
import "./infrastructure.css";

const mount = document.querySelector("#infra-viewport");
const panel = document.querySelector("#infra-panel");
const title = document.querySelector("#infra-title");
const description = document.querySelector("#infra-description");
const type = document.querySelector("#infra-type");
const maturity = document.querySelector("#infra-maturity");
const hint = document.querySelector("#infra-hint");
const chips = [...document.querySelectorAll(".infra-chip")];

const platform = new A01Platform({
  THREE,
  mount,
  Controls: OrbitControls,
  controlsOptions: {
    enableDamping: true,
    dampingFactor: 0.07,
    minDistance: 9,
    maxDistance: 42,
    maxPolarAngle: Math.PI * 0.47,
    target: new THREE.Vector3(0, 0.6, 0)
  },
  background: 0xe8eef2,
  camera: { position: [18, 15, 22], fov: 42, near: 0.1, far: 220 },
  pixelRatioLimit: 1.65
});

const scene = platform.scene;
const controls = platform.controls;
const mats = {
  white: new THREE.MeshStandardMaterial({ color: 0xf5f7f8, roughness: 0.34, metalness: 0.2 }),
  pearl: new THREE.MeshStandardMaterial({ color: 0xdce5e9, roughness: 0.45, metalness: 0.24 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x263a47, roughness: 0.34, metalness: 0.48 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x91c5d1, roughness: 0.14, metalness: 0.12, transmission: 0.16, transparent: true, opacity: 0.78 }),
  accent: new THREE.MeshStandardMaterial({ color: 0x55b89a, roughness: 0.3, metalness: 0.28, emissive: 0x103c31, emissiveIntensity: 0.24 }),
  amber: new THREE.MeshStandardMaterial({ color: 0xd9a65d, roughness: 0.34, metalness: 0.24 }),
  road: new THREE.MeshStandardMaterial({ color: 0xcbd5da, roughness: 0.9 }),
  grass: new THREE.MeshStandardMaterial({ color: 0xd7e3d9, roughness: 1 }),
  selected: new THREE.MeshStandardMaterial({ color: 0xe0ad64, roughness: 0.32, emissive: 0x4b2d0c, emissiveIntensity: 0.35 })
};

scene.add(new THREE.HemisphereLight(0xffffff, 0x8495a0, 2.0));
const sun = new THREE.DirectionalLight(0xffffff, 2.3);
sun.position.set(12, 18, 10);
scene.add(sun);
const fill = new THREE.DirectionalLight(0xc6e1ed, 0.9);
fill.position.set(-12, 8, -8);
scene.add(fill);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), mats.grass);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.12;
scene.add(ground);
const grid = new THREE.GridHelper(90, 60, 0xb9c6cc, 0xd0d9de);
grid.position.y = -0.105;
scene.add(grid);

function box(parent, w, h, d, material, x, y, z, radius = false) {
  const geometry = radius ? new THREE.BoxGeometry(w, h, d, 2, 1, 2) : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function cylinder(parent, rt, rb, h, material, x, y, z, segments = 40) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segments), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function torus(parent, radius, tube, material, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 10, 72), material);
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function base(x, z, size = 2.4) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  cylinder(group, size, size * 1.04, 0.24, mats.white, 0, 0.12, 0, 64);
  torus(group, size * 0.87, 0.035, mats.accent, 0, 0.255, 0);
  box(group, 0.52, 0.055, 0.14, mats.dark, 0, 0.27, size * 0.78);
  return group;
}
function makeModule(group, meta) {
  group.traverse(o => {
    if (o.isMesh) {
      o.userData.baseMaterial = o.material;
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  const item = { group, ...meta };
  platform.interactions.register(group, {
    id: meta.id,
    onHover: () => {
      hint.textContent = "Нажмите, чтобы изучить объект";
      mount.style.cursor = "pointer";
    },
    onLeave: () => {
      hint.textContent = "Выберите объект на территории или в панели ниже";
      mount.style.cursor = "";
    },
    onSelect: () => select(item)
  });
  return item;
}
const modules = [];
function add(item) { modules.push(item); scene.add(item.group); return item; }

function buildMobility() {
  const g = base(-8, -4, 2.45);
  const body = new THREE.Group();
  body.position.set(0, 0.82, 0);
  box(body, 3.2, 0.66, 1.72, mats.white, 0, 0, 0);
  box(body, 2.0, 0.72, 1.48, mats.glass, -0.12, 0.57, 0);
  box(body, 0.72, 0.12, 1.56, mats.dark, 1.12, 0.38, 0);
  box(body, 0.1, 0.12, 1.2, mats.accent, -1.62, 0.04, 0);
  for (const x of [-1.02, 1.02]) for (const z of [-0.91, 0.91]) {
    const wheel = cylinder(body, 0.34, 0.34, 0.16, mats.dark, x, -0.38, z, 32);
    wheel.rotation.x = Math.PI / 2;
    cylinder(body, 0.17, 0.17, 0.18, mats.pearl, x, -0.38, z + (z > 0 ? 0.09 : -0.09), 24).rotation.x = Math.PI / 2;
  }
  g.add(body);
  return makeModule(g, { id:"mobility", title:"Eva Mobility", type:"PERSONAL AUTONOMOUS TRANSPORT", maturity:"CONCEPT / DIGITAL PROTOTYPE", description:"Персональный пассажирский модуль. Главный объект исследований — не скорость, а качество поездки: пространство для ног, удобная посадка, климатические профили, приватность, багаж и доступность. Геометрия концептуальная, не автомобильная CAD-модель." });
}
function buildShuttle() {
  const g = base(0, -9, 2.8);
  const bus = new THREE.Group();
  bus.position.y = 0.95;
  box(bus, 4.8, 1.55, 2.05, mats.white, 0, 0, 0);
  box(bus, 3.9, 0.85, 1.94, mats.glass, -0.05, 0.52, 0);
  box(bus, 0.14, 0.65, 1.98, mats.dark, 1.55, 0.46, 0);
  box(bus, 0.1, 0.1, 1.6, mats.accent, -2.35, -0.26, 0);
  for (const x of [-1.55, 1.55]) for (const z of [-1.06, 1.06]) {
    const w = cylinder(bus, 0.38, 0.38, 0.18, mats.dark, x, -0.68, z, 32);
    w.rotation.x = Math.PI / 2;
  }
  g.add(bus);
  return makeModule(g, { id:"shuttle", title:"Eva Shuttle", type:"ACCESSIBLE SHARED MOBILITY", maturity:"CONCEPT / DIGITAL PROTOTYPE", description:"Коллективный транспорт с низким порогом входа, широким проходом, местами для разных пассажиров и средствами мобильности. В следующей версии прорабатываются посадочная рампа, внутренние габариты, удерживающие системы и сценарии эвакуации." });
}
function buildHub() {
  const g = base(8, -4, 3.0);
  cylinder(g, 2.1, 2.1, 0.18, mats.pearl, 0, 0.32, 0, 64);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 1.9, 0.42, 64, 1, false), mats.white);
  roof.position.y = 3.1;
  g.add(roof);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    box(g, 0.14, 2.65, 0.14, mats.dark, Math.cos(a) * 1.75, 1.65, Math.sin(a) * 1.75);
  }
  const core = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 2.2, 48, 1, true), mats.glass);
  core.position.y = 1.65;
  g.add(core);
  for (let i = 0; i < 3; i++) {
    box(g, 0.28, 1.05, 0.35, mats.accent, -1.3 + i * 1.3, 0.9, 1.85);
  }
  return makeModule(g, { id:"hub", title:"Eva Hub", type:"MOBILITY & SERVICE STATION", maturity:"CONCEPT / DIGITAL PROTOTYPE", description:"Универсальная станция посадки, высадки, зарядки и обслуживания. В перспективе — диагностика, очистка, санитарные помещения, вода, зона ожидания, выдача необходимых вещей и логистические операции." });
}
function buildEnergy() {
  const g = base(8, 6, 2.8);
  for (let i = 0; i < 4; i++) {
    const x = -1.35 + i * 0.9;
    box(g, 0.72, 1.8, 1.25, mats.white, x, 1.15, -0.3);
    box(g, 0.54, 1.34, 0.035, mats.dark, x, 1.18, 0.34);
    for (let j = 0; j < 3; j++) box(g, 0.32, 0.035, 0.04, mats.accent, x, 0.72 + j * 0.36, 0.37);
  }
  const panel = new THREE.Group();
  panel.position.set(0, 2.4, -1.8);
  const frame = box(panel, 2.5, 0.08, 1.5, mats.dark, 0, 0, 0);
  frame.rotation.x = -0.32;
  for (let i = 0; i < 3; i++) {
    const p = box(panel, 0.76, 0.045, 1.35, mats.glass, -0.82 + i * 0.82, 0.06, 0);
    p.rotation.x = -0.32;
  }
  g.add(panel);
  cylinder(g, 0.24, 0.24, 0.16, mats.accent, 0, 2.15, 1.2, 32);
  return makeModule(g, { id:"energy", title:"Eva Energy", type:"MICROGRID & STORAGE", maturity:"CONCEPT / DIGITAL PROTOTYPE", description:"Визуальный макет энергетического узла: шкафы накопителей, локальная генерация и интерфейс распределения. Реальные мощности, химия батарей, пожарные отсеки, инверторы, защита и экономика должны определяться отдельным расчётом." });
}
function buildHabitat() {
  const g = base(-8, 6, 2.9);
  cylinder(g, 2.2, 2.2, 0.16, mats.dark, 0, 0.3, 0, 64);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.0, 56, 36, 0, Math.PI * 2, 0, Math.PI * 0.5), mats.glass);
  dome.position.y = 0.38;
  g.add(dome);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.35, 8), mats.white);
    rib.position.set(Math.cos(a) * 1.25, 1.28, Math.sin(a) * 1.25);
    rib.rotation.z = Math.cos(a) * 0.78;
    rib.rotation.x = Math.sin(a) * 0.78;
    g.add(rib);
  }
  box(g, 0.85, 1.55, 0.16, mats.dark, 0, 1.05, 1.96);
  box(g, 0.58, 0.95, 0.035, mats.accent, 0, 1.12, 2.06);
  cylinder(g, 0.38, 0.38, 0.1, mats.accent, 0, 0.45, 0, 32);
  return makeModule(g, { id:"habitat", title:"Eva Habitat", type:"RESILIENT LIVING MODULE", maturity:"CONCEPT / DIGITAL PROTOTYPE", description:"Жилой модуль с оболочкой и инженерным ядром. Направления исследований: теплоизоляция, вентиляция, вода, санитария, акустика, приватность, пожарные отсеки, снеговые и ветровые нагрузки и доступность." });
}

function buildCampus() {
  const group = new THREE.Group();
  const road = new THREE.Mesh(new THREE.RingGeometry(10.2, 12.4, 96), mats.road);
  road.rotation.x = -Math.PI / 2;
  road.position.y = -0.035;
  group.add(road);
  torus(group, 9.6, 0.045, mats.accent, 0, 0.01, 0);
  const walk = new THREE.Mesh(new THREE.RingGeometry(5.8, 6.4, 96), mats.pearl);
  walk.rotation.x = -Math.PI / 2;
  walk.position.y = -0.025;
  group.add(walk);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    const path = box(group, 0.28, 0.025, 4.5, mats.pearl, Math.cos(a) * 8, -0.015, Math.sin(a) * 8);
    path.rotation.y = -a;
  }
  scene.add(group);
  return group;
}
buildCampus();
add(buildMobility());
add(buildShuttle());
add(buildHub());
add(buildEnergy());
add(buildHabitat());

function select(item) {
  title.textContent = item.title;
  description.textContent = item.description;
  type.textContent = item.type;
  maturity.textContent = item.maturity;
  panel.classList.add("open");
  hint.textContent = "Объект выбран · вращайте сцену для осмотра";
  chips.forEach(chip => chip.classList.toggle("active", chip.dataset.id === item.id));
}
function selectOverview() {
  title.textContent = "Единая инфраструктура";
  description.textContent = "Кампус объединяет мобильность, коллективный транспорт, сервисную станцию, энергетику и жилые модули. Это единая концептуальная система, в которой инфраструктура должна освобождать время человека.";
  type.textContent = "EVA INFRASTRUCTURE CAMPUS";
  maturity.textContent = "CONCEPT / DIGITAL PROTOTYPE";
  panel.classList.add("open");
  chips.forEach(chip => chip.classList.toggle("active", chip.dataset.id === "campus"));
}
function focusModule(id) {
  if (id === "campus") {
    controls.target.set(0, 0.6, 0);
    platform.camera.position.set(18, 15, 22);
    selectOverview();
    return;
  }
  const item = modules.find(m => m.id === id);
  if (!item) return;
  const p = item.group.position;
  controls.target.set(p.x, 0.9, p.z);
  platform.camera.position.set(p.x + 8, 7, p.z + 9);
  select(item);
}
chips.forEach(chip => chip.addEventListener("click", () => focusModule(chip.dataset.id)));
document.querySelector("#infra-close").addEventListener("click", () => panel.classList.remove("open"));
document.querySelector("#infra-reset").addEventListener("click", () => {
  controls.target.set(0, 0.6, 0);
  platform.camera.position.set(18, 15, 22);
  panel.classList.remove("open");
  chips.forEach(chip => chip.classList.toggle("active", chip.dataset.id === "campus"));
});
selectOverview();

platform.start();
window.addEventListener("pagehide", () => platform.dispose(), { once: true });
