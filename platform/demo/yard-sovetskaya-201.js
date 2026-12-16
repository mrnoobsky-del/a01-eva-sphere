import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform } from "../src/index.js";
import "./yard-sovetskaya-201.css";

const mount=document.querySelector("#yard-viewport");
const loading=document.querySelector("#yard-loading");
const progressInput=document.querySelector("#yard-progress");
const progressLabel=document.querySelector("#progress-label");
const phaseTitle=document.querySelector("#phase-title");
const playButton=document.querySelector("#yard-play");
const resetButton=document.querySelector("#yard-reset");
const toast=document.querySelector("#yard-toast");
const moduleButtons=[...document.querySelectorAll(".yard-module")];

const platform=new A01Platform({
 THREE,mount,background:0xdce8e2,Controls:OrbitControls,
 camera:{position:[43,34,46],fov:39,near:.1,far:500},pixelRatioLimit:1.5,
 controlsOptions:{enableDamping:true,dampingFactor:.07,minDistance:24,maxDistance:105,maxPolarAngle:Math.PI*.48,target:new THREE.Vector3(0,3,0)}
});
platform.renderer.shadowMap.enabled=true;
platform.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=platform.scene;
scene.add(new THREE.HemisphereLight(0xf4fbff,0x68775d,2.15));
const sun=new THREE.DirectionalLight(0xfff1d9,3.1);sun.position.set(-22,42,18);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-65;sun.shadow.camera.right=65;sun.shadow.camera.top=65;sun.shadow.camera.bottom=-65;scene.add(sun);
const fill=new THREE.DirectionalLight(0xc5e3ef,.8);fill.position.set(32,18,-30);scene.add(fill);

const mats={
 ground:new THREE.MeshStandardMaterial({color:0x9da49b,roughness:1}),
 asphalt:new THREE.MeshStandardMaterial({color:0x626b69,roughness:.95}),
 concrete:new THREE.MeshStandardMaterial({color:0xc7ccc5,roughness:.88}),
 path:new THREE.MeshStandardMaterial({color:0xd8d8ca,roughness:.82}),
 dark:new THREE.MeshStandardMaterial({color:0x263b3b,metalness:.38,roughness:.42}),
 glass:new THREE.MeshPhysicalMaterial({color:0x9bc9bc,roughness:.18,metalness:.05,transparent:true,opacity:.42,transmission:.12}),
 green:new THREE.MeshStandardMaterial({color:0x43815e,roughness:.9}),
 leaf:new THREE.MeshStandardMaterial({color:0x4f9468,roughness:.95}),
 wood:new THREE.MeshStandardMaterial({color:0x9a704a,roughness:.78}),
 white:new THREE.MeshStandardMaterial({color:0xf2f4ee,roughness:.4}),
 amber:new THREE.MeshStandardMaterial({color:0xf0bd65,emissive:0x7a4815,emissiveIntensity:.22}),
 solar:new THREE.MeshStandardMaterial({color:0x254b5e,metalness:.62,roughness:.24}),
 water:new THREE.MeshPhysicalMaterial({color:0x7bb7c4,roughness:.12,metalness:.1,transparent:true,opacity:.78}),
 old:new THREE.MeshStandardMaterial({color:0x4f5654,roughness:1,transparent:true,opacity:.88})
};
const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,82),mats.ground);ground.rotation.x=-Math.PI/2;ground.position.y=-.16;ground.receiveShadow=true;scene.add(ground);

function box(parent,w,h,d,mat,x,y,z,opts={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=opts.cast!==false;m.receiveShadow=true;parent.add(m);return m}
function cylinder(parent,r1,r2,h,mat,x,y,z,segments=16){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),mat);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
function feature(id,title,description,kind){const g=new THREE.Group();g.name=id;g.userData={id,title,description,kind,reveal:0};scene.add(g);features.push(g);platform.interactions.register(g,{id,onHover:()=>{mount.style.cursor="pointer";toast.textContent="Нажмите, чтобы изучить модуль"},onLeave:()=>{mount.style.cursor="";toast.textContent="Перетащите для обзора · колесо или pinch для масштаба"},onSelect:()=>selectFeature(g)});return g}
const features=[];
function selectFeature(g){phaseTitle.textContent=g.userData.title;toast.textContent=g.userData.description;moduleButtons.forEach(b=>b.classList.toggle("active",b.dataset.module===g.userData.kind));}
function setVisible(group,p){group.userData.reveal=p;group.scale.y=Math.max(.001,p);group.visible=p>.003;group.traverse(o=>{if(!o.isMesh||!o.material) return;const materials=Array.isArray(o.material)?o.material:[o.material];for(const m of materials){if(m.userData.baseOpacity===undefined)m.userData.baseOpacity=m.opacity??1;m.transparent=m.transparent||m.userData.baseOpacity<1||p<.999;m.opacity=m.userData.baseOpacity*p;}})}
function pathSegment(parent,x1,z1,x2,z2,width=2){const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz);const m=box(parent,len,.12,width,mats.path,(x1+x2)/2,.06,(z1+z2)/2);m.rotation.y=-Math.atan2(dz,dx);return m}
function tree(parent,x,z,size=1){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);cylinder(g,.12*size,.19*size,1.6*size,mats.wood,0,.8*size,0,10);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.SphereGeometry((.72-i*.08)*size,14,10),mats.leaf);crown.position.set((i%2-.5)*.22*size,(1.55+i*.45)*size,((i+1)%2-.5)*.2*size);crown.castShadow=true;g.add(crown)}return g}
function lamp(parent,x,z){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);cylinder(g,.045,.07,3.2,mats.dark,0,1.6,0,10);box(g,.62,.09,.16,mats.dark,.27,3.1,0);const light=new THREE.PointLight(0xffd99b,0,7,2);light.position.set(.48,3,0);g.add(light);return {group:g,light}}
function building(parent,x,z,w,d,floors,facade){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);const h=floors*2.45;box(g,w,h,d,facade,0,h/2,0);for(let f=0;f<floors;f++){for(let c=0;c<Math.floor(w/2.4);c++){const wx=-w/2+1.2+c*2.4;box(g,.92,1.1,.035,mats.solar,wx,1.0+f*2.45,d/2+.025);box(g,.94,.12,.045,mats.white,wx,1.58+f*2.45,d/2+.03)}}box(g,w*.22,2.2,.12,mats.dark,0,1.1,d/2+.08);return g}
const houseMat=new THREE.MeshStandardMaterial({color:0xc4c6bd,roughness:.9});
building(scene,0,-29,42,7,9,houseMat);
building(scene,-29,-11,15,7,5,new THREE.MeshStandardMaterial({color:0xb9c1bd,roughness:.9}));
building(scene,29,-13,15,7,5,new THREE.MeshStandardMaterial({color:0xc9c8bd,roughness:.9}));
const oldLot=new THREE.Group();scene.add(oldLot);
const oldParking=box(oldLot,38,.08,26,mats.asphalt,0,.01,-1);
for(let i=0;i<4;i++){const car=box(oldLot,3.8,.9,1.8,new THREE.MeshStandardMaterial({color:[0x777b79,0x46545b,0x8a8175,0x56665d][i]}),-13+i*8,.55,-8);car.userData.car=true}
for(let i=0;i<5;i++)pathSegment(oldLot,-16+i*7,-16,-16+i*7,-5,.12);

const safety=feature("safety","Безопасные и доступные маршруты","Безбарьерные пешеходные связи, контрастные края, освещение и обзорность. Параметры требуют проверки по нормам и обследованию участка.","safety");
pathSegment(safety,-17,-20,17,-20,2.5);pathSegment(safety,-17,-20,-17,14,2.5);pathSegment(safety,17,-20,17,14,2.5);pathSegment(safety,-17,0,17,0,2.1);pathSegment(safety,0,-20,0,14,2.1);
for(const [x,z] of [[-15,-17],[-15,-3],[-15,11],[15,-17],[15,-3],[15,11],[-2,-17],[2,11]]){const l=lamp(safety,x,z);l.light.intensity=0;lighting.push(l.light)}
function makeBench(parent,x,z,rot=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;parent.add(g);box(g,2.3,.14,.65,mats.wood,0,.55,0);for(const dx of [-.8,.8])box(g,.12,.55,.5,mats.dark,dx,.27,0);box(g,2.3,.16,.12,mats.wood,0,.88,-.24);return g}
const community=feature("community","Общественное пространство","Зоны отдыха, тихие места, детская площадка, питьевая вода и общественный павильон.","community");
const pavilion=new THREE.Group();community.add(pavilion);box(pavilion,8,.22,5,mats.dark,-10,.15,10);for(const x of [-13.5,-6.5])for(const z of [8,12])box(pavilion,.14,3,.14,mats.dark,x,1.6,z);box(pavilion,8,.18,5,mats.white,-10,3.2,10);box(pavilion,7.5,.08,.08,mats.amber,-10,3.05,7.55);
makeBench(community,-9,7,.1);makeBench(community,-12,13,Math.PI/2);
const play=new THREE.Group();community.add(play);cylinder(play,3.8,3.8,.16,mats.wood,10,.12,9,32);box(play,2.4,.18,2.4,mats.amber,10,1.7,9);for(const x of [8.8,11.2])box(play,.12,3,.12,mats.dark,x,1.5,9);box(play,3.1,.12,.12,mats.dark,10,3,9);
const fountain=cylinder(community,1.5,1.5,.12,mats.water,10,.18,-10,40);
const food=feature("food","Еда и выращивание","Небольшая теплица и сервис выдачи продуктов/наборов питания. Объёмы выращивания и санитарные процессы здесь не рассчитывались.","food");
const greenhouse=new THREE.Group();food.add(greenhouse);box(greenhouse,8,2.8,5,mats.glass,10,1.4,18);for(const x of [6,8,10,12,14])box(greenhouse,.07,2.9,.07,mats.white,x,1.45,18);for(const z of [16,18,20])box(greenhouse,7.8,.06,.08,mats.white,10,2.7,z);
for(let row=0;row<3;row++)for(let col=0;col<4;col++){box(greenhouse,1.35,.22,.8,mats.wood,7.5+col*1.7,.35,16.5+row*1.3);for(let n=0;n<3;n++){const plant=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),mats.leaf);plant.position.set(7.1+col*1.7+n*.34,.7,16.5+row*1.3);greenhouse.add(plant)}}
box(food,6,2.8,3,mats.white,0,1.4,22);box(food,6.1,.12,3.1,mats.solar,0,2.85,22);box(food,2,.8,.08,mats.dark,0,1.2,20.45);
const energy=feature("energy","Энергия и мобильность","Солнечный навес, велопарковка и компактный сервисный энергетический шкаф. Мощность и накопление энергии не заданы.","energy");
const canopy=new THREE.Group();energy.add(canopy);for(const x of [-13,-7,-1,5])for(const z of [-14,-6])cylinder(canopy,.1,.13,4,mats.dark,x,2,z,10);const roof=box(canopy,20,.22,9,mats.solar,-4,4,-10);roof.rotation.z=-.025;
for(let x=-12;x<=4;x+=2.2){const stripe=box(canopy,.035,.035,8,mats.white,x,4.13,-10);stripe.material=new THREE.MeshStandardMaterial({color:0x9bb8c4,metalness:.6,roughness:.25})}
for(let i=0;i<5;i++){const wheel=cylinder(energy,.42,.42,.12,mats.dark,-14+i*2.1,.55,15,20);wheel.rotation.z=Math.PI/2;box(energy,.8,.8,.08,mats.dark,-14+i*2.1,1,15)}
box(energy,2.2,2.6,1.3,mats.white,17,1.3,17);box(energy,1.7,.4,.08,mats.green,17,1.7,16.3);
const environment=feature("environment","Качество среды","Дождевые сады, деревья, раздельный сбор и демонстрационные датчики воздуха, шума и освещённости. Показания не являются реальными измерениями.","environment");
for(const [x,z] of [[-15,7],[-11,-10],[-6,13],[3,8],[7,-4],[15,8],[18,-12],[-20,-2],[20,3]]){const bed=new THREE.Group();environment.add(bed);cylinder(bed,1.8,1.8,.35,mats.wood,x,.18,z,28);cylinder(bed,1.55,1.55,.14,mats.green,x,.4,z,28);tree(bed,x*.0,z*.0,.7);const t=tree(bed,0,0,.85);t.position.y=.45;for(let i=0;i<4;i++){const flower=cylinder(bed,.08,.08,.3,mats.amber,x-1+i*.5,.6,z+.8,8)}}
for(const [x,z] of [[-18,15],[-2,-11],[19,1]]){const t=tree(environment,x,z,1.35);t.scale.setScalar(.001);t.userData.grow=true}
const bins=new THREE.Group();environment.add(bins);for(let i=0;i<4;i++){box(bins,.85,1.3,.85,[mats.green,mats.solar,mats.amber,mats.dark][i],15+i,-0+ .65,-19)}
const sensor=box(environment,.5,2,.5,mats.white,20,1,10);box(environment,.22,.3,.22,mats.green,20,2.15,10);
const rover=feature("rover","Микромобильность и сервис","Небольшой автономный курьерский робот показан как сценарный элемент, не как готовое сертифицированное устройство.","energy");
const robot=new THREE.Group();rover.add(robot);box(robot,1.3,.65,.95,mats.white,-20,.7,7);box(robot,.7,.2,.04,mats.dark,-20,1.02,7.49);for(const x of [-20.4,-19.6])for(const z of [6.55,7.45]){const w=cylinder(robot,.18,.18,.12,mats.dark,x,.35,z,14);w.rotation.z=Math.PI/2}const eye=new THREE.Mesh(new THREE.CircleGeometry(.09,16),mats.green);eye.position.set(-20,1.03,7.52);robot.add(eye);

const lighting=[];
for(const [x,z] of [[-15,-17],[-15,-3],[-15,11],[15,-17],[15,-3],[15,11],[-2,-17],[2,11]]){const l=lamp(safety,x,z);lighting.push(l.light)}
const allNew=[safety,community,food,energy,environment,rover];
function smooth(a,b,x){const t=THREE.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
let progress=0,playing=false,elapsed=0;
const phases=[
 {at:0,title:"Существующий двор"},
 {at:.16,title:"Новые безопасные маршруты"},
 {at:.34,title:"Зелёные зоны и места отдыха"},
 {at:.53,title:"Еда и локальное выращивание"},
 {at:.7,title:"Энергия и мобильность"},
 {at:.86,title:"Умная среда A-01"},
 {at:1,title:"Двор будущего"}
];
function setProgress(p){progress=THREE.MathUtils.clamp(p,0,1);progressInput.value=String(Math.round(progress*1000));progressLabel.textContent=Math.round(progress*100)+"% · "+(progress<.01?"Исходное состояние":progress>.99?"Двор будущего":"Преобразование A-01");phaseTitle.textContent=[...phases].reverse().find(x=>progress>=x.at)?.title||phases[0].title;
oldLot.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.material.opacity=.88*(1-smooth(.04,.28,progress));}});
setVisible(safety,smooth(.05,.28,progress));
setVisible(community,smooth(.2,.53,progress));
setVisible(food,smooth(.43,.7,progress));
setVisible(energy,smooth(.59,.83,progress));
setVisible(environment,smooth(.3,.88,progress));
setVisible(rover,smooth(.8,.98,progress));
lighting.forEach(l=>l.intensity=smooth(.72,1,progress)*1.6);
}
moduleButtons.forEach(button=>button.addEventListener("click",()=>{const target=button.dataset.module;const featureGroup=features.find(f=>f.userData.kind===target);if(!featureGroup)return;setProgress(Math.max(progress,({safety:.3,community:.55,food:.72,energy:.86,environment:.95})[target]));selectFeature(featureGroup);platform.camera.position.set(featureGroup.position.x+23,24,featureGroup.position.z+26);platform.controls.target.set(featureGroup.position.x,1,featureGroup.position.z);platform.controls.update()}));
playButton.addEventListener("click",()=>{if(progress>=.999)setProgress(0);playing=!playing;elapsed=0;playButton.textContent=playing?"Ⅱ Пауза":"▶ Продолжить"});
resetButton.addEventListener("click",()=>{playing=false;setProgress(0);playButton.textContent="▶ Преобразовать двор";platform.camera.position.set(43,34,46);platform.controls.target.set(0,3,0);platform.controls.update()});
progressInput.addEventListener("input",()=>{playing=false;playButton.textContent="▶ Преобразовать двор";setProgress(Number(progressInput.value)/1000)});
platform.setUpdate((delta)=>{if(playing){elapsed+=delta;setProgress(Math.min(1,progress+delta/22));if(progress>=.999){playing=false;playButton.textContent="↺ Повторить преобразование"}}if(rover.visible){robot.position.x=-Math.sin(platform.elapsed*.32)*2.8;robot.rotation.y=Math.sin(platform.elapsed*.32)*.16}});
setProgress(0);platform.start();loading.classList.add("hidden");
window.addEventListener("beforeunload",()=>platform.dispose(),{once:true});
