import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform } from "../src/index.js";
import "./mobility.css";

const mount=document.querySelector("#mob-viewport");
const panel=document.querySelector("#mob-panel");
const title=document.querySelector("#mob-title");
const description=document.querySelector("#mob-description");
const type=document.querySelector("#mob-type");
const maturity=document.querySelector("#mob-maturity");
const hint=document.querySelector("#mob-hint");
const caption=document.querySelector("#mob-caption-title");
const chips=[...document.querySelectorAll(".mob-chip")];

const platform=new A01Platform({
 THREE,mount,Controls:OrbitControls,
 controlsOptions:{enableDamping:true,dampingFactor:.075,minDistance:4.8,maxDistance:15,maxPolarAngle:Math.PI*.49,target:new THREE.Vector3(0,1,0)},
 background:0xe9eff2,camera:{position:[7.6,5.5,8.8],fov:39,near:.1,far:100},pixelRatioLimit:1.6
});
const scene=platform.scene,controls=platform.controls;
const mat={
 shell:new THREE.MeshStandardMaterial({color:0xf4f6f7,roughness:.3,metalness:.22}),
 trim:new THREE.MeshStandardMaterial({color:0x263844,roughness:.35,metalness:.5}),
 glass:new THREE.MeshPhysicalMaterial({color:0x8ab9c8,roughness:.13,metalness:.08,transmission:.12,transparent:true,opacity:.26,side:THREE.DoubleSide,depthWrite:false}),
 seat:new THREE.MeshStandardMaterial({color:0x9daeb4,roughness:.72}),
 seatDark:new THREE.MeshStandardMaterial({color:0x344a56,roughness:.62}),
 accent:new THREE.MeshStandardMaterial({color:0x53b79b,roughness:.3,metalness:.2,emissive:0x174b3d,emissiveIntensity:.22}),
 amber:new THREE.MeshStandardMaterial({color:0xd7a65f,roughness:.35,metalness:.15}),
 floor:new THREE.MeshStandardMaterial({color:0x566a74,roughness:.8}),
 tire:new THREE.MeshStandardMaterial({color:0x202a30,roughness:.92}),
 glow:new THREE.MeshBasicMaterial({color:0x61c5a7,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}),
 white:new THREE.MeshStandardMaterial({color:0xffffff,roughness:.4})
};
scene.add(new THREE.HemisphereLight(0xffffff,0x82939d,2.1));
const key=new THREE.DirectionalLight(0xffffff,2.5);key.position.set(7,11,8);scene.add(key);
const fill=new THREE.DirectionalLight(0xc8e5ed,1.1);fill.position.set(-8,5,-7);scene.add(fill);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(50,50),new THREE.MeshStandardMaterial({color:0xe0e7ea,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.13;scene.add(ground);
const grid=new THREE.GridHelper(28,28,0xbac7cc,0xd3dcdf);grid.position.y=-.12;scene.add(grid);

function box(parent,w,h,d,material,x,y,z,r=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.rotation.y=r;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function cyl(parent,r,h,material,x,y,z,axis="y"){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,36),material);m.position.set(x,y,z);if(axis==="z")m.rotation.x=Math.PI/2;if(axis==="x")m.rotation.z=Math.PI/2;m.castShadow=true;parent.add(m);return m}
function sphere(parent,r,material,x,y,z){const m=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),material);m.position.set(x,y,z);parent.add(m);return m}
function roundedSeat(parent,x,z){
 const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 box(g,.82,.2,.9,mat.seat,0,.65,0);
 const back=box(g,.82,1.05,.2,mat.seat,0,1.19,-.32);back.rotation.x=-.12;
 box(g,.12,.78,.72,mat.seatDark,-.46,1.12,-.02);
 box(g,.12,.78,.72,mat.seatDark,.46,1.12,-.02);
 box(g,.72,.09,.34,mat.seatDark,0,.83,.44);
 box(g,.12,.12,.68,mat.trim,-.29,.48,.05);
 box(g,.12,.12,.68,mat.trim,.29,.48,.05);
 return g;
}
const vehicle=new THREE.Group();scene.add(vehicle);
const chassis=new THREE.Group();vehicle.add(chassis);
box(chassis,2.36,.24,4.25,mat.trim,0,.34,0);
box(chassis,2.22,.12,3.9,mat.floor,0,.53,-.02);
box(chassis,2.42,.24,1.0,mat.shell,0,.24,-1.55);
box(chassis,2.42,.22,.75,mat.shell,0,.24,1.72);
for(const x of [-1.12,1.12])for(const z of [-1.38,1.36]){
 const wheel=cyl(chassis,.43,.28,mat.tire,x,.38,z,"x");
 cyl(chassis,.23,.08,mat.trim,x*1.02,.38,z,"x");
}
const cabin=new THREE.Group();vehicle.add(cabin);
box(cabin,2.12,.12,3.72,mat.floor,0,.61,0);
for(const x of [-1.04,1.04]){
 box(cabin,.12,.72,3.55,mat.shell,x,1.05,0);
 box(cabin,.05,.12,3.25,mat.accent,x*1.015,1.44,0);
}
box(cabin,2.15,.12,.12,mat.trim,0,1.45,1.72);
box(cabin,2.15,.12,.12,mat.trim,0,1.45,-1.72);
const canopy=new THREE.Mesh(new THREE.BoxGeometry(2.14,.08,3.42),mat.glass);canopy.position.set(0,2.16,0);cabin.add(canopy);
for(const x of [-1.02,1.02])for(const z of [-1.6,1.6])box(cabin,.1,.76,.1,mat.trim,x,1.78,z);
const frontGlass=box(cabin,2.02,.7,.045,mat.glass,0,1.77,1.68);
frontGlass.rotation.x=-.12;
const rearGlass=box(cabin,2.02,.65,.045,mat.glass,0,1.76,-1.68);
rearGlass.rotation.x=.12;

const interior=new THREE.Group();vehicle.add(interior);
roundedSeat(interior,-.53,-.48);roundedSeat(interior,.53,-.48);
const legZone=new THREE.Mesh(new THREE.BoxGeometry(1.72,.025,1.55),mat.glow);legZone.position.set(0,.68,.83);interior.add(legZone);
box(interior,1.9,.08,.12,mat.trim,0,1.03,1.58);
box(interior,1.55,.18,.2,mat.shell,0,1.18,1.52);
for(const x of [-.48,.48]){
 const foot=new THREE.Group();foot.position.set(x,.69,1.08);interior.add(foot);
 const pad=box(foot,.36,.08,.62,mat.seatDark,0,0,0);pad.rotation.x=-.08;
}
const console=box(interior,.3,.22,.48,mat.trim,0,.82,-.05);
box(interior,.22,.025,.22,mat.accent,0,.945,-.05);
for(const x of [-.72,.72]){box(interior,.035,.12,1.3,mat.accent,x,.73,.82)}
const dash=box(interior,1.85,.22,.42,mat.trim,0,1.12,1.66);
box(interior,1.5,.025,.025,mat.accent,0,1.245,1.48);
const ambient=new THREE.PointLight(0x6bc6a7,.5,3);ambient.position.set(0,1.8,0);interior.add(ambient);

const doorGroup=new THREE.Group();vehicle.add(doorGroup);
for(const x of [-1.2,1.2]){
 const door=box(doorGroup,.055,.92,1.72,mat.glass,x,1.12,0);
 door.material=mat.glass;
 box(doorGroup,.09,.06,1.68,mat.trim,x,1.57,0);
}
const entry=new THREE.Group();vehicle.add(entry);
for(const x of [-.68,.68])box(entry,.07,.035,.92,mat.accent,x,.61,-1.78);
const ramp=box(entry,1.28,.08,.9,mat.shell,0,.18,-2.12);ramp.rotation.x=.08;
const rampEdge=box(entry,1.3,.035,.06,mat.accent,0,.23,-2.56);

const systems=new THREE.Group();vehicle.add(systems);
for(let i=0;i<3;i++){const x=-.7+i*.7;box(systems,.52,.32,.5,mat.trim,x,.48,-1.45);box(systems,.38,.18,.035,mat.accent,x,.5,-1.19)}
const hvac=new THREE.Group();vehicle.add(hvac);
for(let i=0;i<5;i++)box(hvac,.23,.025,.045,mat.accent,-.46+i*.23,1.38,1.48);
const luggage=box(systems,1.4,.48,.78,mat.shell,0,.9,-1.42);
box(systems,1.1,.025,.04,mat.accent,0,1.15,-1.02);

const pickables=[];
function register(group,id,label,desc){
 platform.interactions.register(group,{id,onHover:()=>{hint.textContent="Нажмите, чтобы изучить: "+label;mount.style.cursor="pointer"},onLeave:()=>{hint.textContent="Вращайте модель и выбирайте функциональные зоны";mount.style.cursor=""},onSelect:()=>showPanel(id,label,desc)});
 pickables.push(group);
}
register(interior,"interior","Пассажирский салон","Два индивидуальных кресла, широкий центральный проход, регулируемые положения посадки, персональные настройки света и климата. Салон проектируется как спокойное личное пространство, а не просто место в транспортном средстве.");
register(legZone,"legroom","Пространство для ног","Перед креслами оставлена свободная зона для естественного положения ног и изменения позы. Следующий этап — антропометрическая проверка по диапазонам роста, длине бедра, колена и стопы, включая разные положения кресла.");
register(entry,"access","Посадка и доступность","Низкий порог, широкая дверная зона и выдвижная/откидная рампа показаны как направления исследования. Нужно проверить коляску, ходунки, детское кресло, безопасный захват, ширину прохода и ручное открытие при отказе питания.");
register(systems,"systems","Багаж и технические модули","Зоны хранения и технические отсеки показаны схематично. Их расположение предстоит проверить на доступность, развесовку, ремонтопригодность, пожарное разделение и защиту пассажирского пространства.");
register(hvac,"climate","Климат и атмосфера","Распределённая подача воздуха, фильтрация, обогрев и охлаждение должны поддерживать комфорт без сильных локальных потоков. Для зимнего климата отдельно исследуются быстрый прогрев, удаление запотевания и обогрев контактных поверхностей.");
register(doorGroup,"doors","Двери и безопасность","Дверной проём должен быть широким и понятным, с защитой от защемления и препятствий. Механизм обязан иметь безопасный ручной сценарий при потере питания и понятную индикацию состояния.");
function showPanel(id,name,desc){title.textContent=name;description.textContent=desc;type.textContent="EVA MOBILITY / DESIGN ZONE";maturity.textContent="CONCEPT / RESEARCH REQUIRED";panel.classList.add("open")}
const modes={
 overview:{caption:"Пространство, созданное вокруг человека",title:"Eva Mobility",type:"PERSONAL AUTONOMOUS TRANSPORT",desc:"Персональный пассажирский модуль. Главная задача — освободить время и силы пассажира: просторный салон, удобная посадка, тихая поездка, индивидуальный климат и понятное управление.",cam:[7.6,5.5,8.8],target:[0,1,0]},
 interior:{caption:"Салон — личное пространство в движении",title:"Салон и свободное пространство",type:"PASSENGER COMFORT",desc:"Два кресла с возможностью менять положение, свободная зона для ног, мягкая подсветка, климатические зоны, хранение личных вещей и удобный интерфейс. Геометрия условная: требуется эргономическая проверка.",cam:[4.2,3.6,5.8],target:[0,1.15,.2]},
 access:{caption:"Посадка без лишних усилий",title:"Доступность и посадка",type:"ACCESSIBILITY & ENTRY",desc:"Исследуем низкий порог, широкий проём, рампу, устойчивые поручни и возможность самостоятельной посадки. Важны альтернативный ручной режим, безопасное закрытие двери и эвакуация.",cam:[5.5,3.3,-5.8],target:[0,.9,-1.5]},
 systems:{caption:"Комфорт зависит от всей системы",title:"Инженерные системы",type:"CLIMATE · STORAGE · SERVICE",desc:"Климат, фильтрация воздуха, отопление, охлаждение, багаж и сервисные отсеки. Каждая система должна быть доступной для обслуживания, изолированной от пассажирской зоны и иметь резервный безопасный режим.",cam:[6.5,5.8,5.5],target:[0,1.1,-.4]}
};
let currentMode="overview";
function setMode(key){const m=modes[key];if(!m)return;currentMode=key;caption.textContent=m.caption;title.textContent=m.title;description.textContent=m.desc;type.textContent=m.type;maturity.textContent="CONCEPT / RESEARCH REQUIRED";panel.classList.add("open");controls.target.set(...m.target);platform.camera.position.set(...m.cam);chips.forEach(c=>c.classList.toggle("active",c.dataset.mode===key));hint.textContent="Режим изучения: "+m.title;
 interior.visible=true;entry.visible=true;systems.visible=true;hvac.visible=true;doorGroup.visible=true;
 if(key==="interior"){canopy.material=mat.glass;controls.maxDistance=9.5}else{controls.maxDistance=15}
}
chips.forEach(c=>c.addEventListener("click",()=>setMode(c.dataset.mode)));
document.querySelector("#mob-close").addEventListener("click",()=>panel.classList.remove("open"));
document.querySelector("#mob-reset").addEventListener("click",()=>{setMode("overview");controls.target.set(0,1,0);platform.camera.position.set(7.6,5.5,8.8)});
setMode("overview");
platform.start();
window.addEventListener("pagehide",()=>platform.dispose(),{once:true});
