import * as THREE from "three";
import {OrbitControls} from "../../vendor/three/examples/jsm/controls/OrbitControls.js";
import {SceneManager} from "./SceneManager.js";
const $=id=>document.getElementById(id);
const canvas=$("view");
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));renderer.setSize(innerWidth,innerHeight,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
const world=new THREE.Scene();world.background=new THREE.Color("#d9ded8");
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,180);
const root=new THREE.Group();world.add(root);
const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.08;controls.maxPolarAngle=Math.PI*.49;controls.minDistance=1;controls.maxDistance=18;
const state={last:performance.now(),dirty:true};
const context={THREE,scene:world,root,renderer,camera,controls,invalidate(){state.dirty=true},setLoading(v){$("loading").hidden=!v},notify(s){const el=$("toast");el.textContent=s;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)},setSceneInfo(api){$("sceneName").textContent=api.title;$("sceneCode").textContent=api.id},manifest:{}};
context.manifest={
 "A01-L00-ATRIUM":{load:()=>import("./scenes/atrium.js")},
 "A01-L03-D01-R01":{load:()=>import("./scenes/r01.js")}
};
const manager=new SceneManager(context);
let activePortal=null;
function setPortal(portal){activePortal=portal;$("portalPrompt").hidden=!portal;if(portal)$("portalLabel").textContent=portal.label||"Войти"}
function portalAction(){if(!activePortal||manager.busy)return;const p=activePortal;setPortal(null);manager.open(p.target,{entry:p.entry||"default"}).then(ok=>{if(ok)controls.enabled=true})}
$("enterPortal").addEventListener("click",portalAction);
$("start").addEventListener("click",()=>{$("intro").hidden=true;canvas.requestPointerLock?.();});
$("resetView").addEventListener("click",()=>{const h=manager.active?.home;if(h){camera.position.copy(h.position);controls.target.copy(h.target);controls.update();context.invalidate()}});
document.addEventListener("keydown",e=>{if((e.key==="e"||e.key==="E"||e.key==="Enter")&&activePortal){e.preventDefault();portalAction()}});
document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement!==canvas)controls.enabled=true});
const keys=new Set();document.addEventListener("keydown",e=>{if(["w","a","s","d","W","A","S","D"].includes(e.key))keys.add(e.key.toLowerCase())});document.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
canvas.addEventListener("click",()=>{if(!$("intro").hidden&&document.pointerLockElement!==canvas)canvas.requestPointerLock?.()});
window.addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));renderer.setSize(innerWidth,innerHeight,false);context.invalidate()});
let last=performance.now();
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;
 if(keys.size&&manager.active){const forward=new THREE.Vector3();camera.getWorldDirection(forward);forward.y=0;forward.normalize();const right=new THREE.Vector3().crossVectors(forward,new THREE.Vector3(0,1,0)).normalize();const speed=dt*3.2;if(keys.has("w"))camera.position.addScaledVector(forward,speed);if(keys.has("s"))camera.position.addScaledVector(forward,-speed);if(keys.has("a"))camera.position.addScaledVector(right,speed);if(keys.has("d"))camera.position.addScaledVector(right,-speed);controls.target.addScaledVector(forward,0);context.invalidate()}
 controls.update();manager.update(dt,now);
 const portal=manager.active?.getNearbyPortal?.(camera.position);if(portal?.target!==activePortal?.target)setPortal(portal||null);
 if(state.dirty||manager.isRunning()){renderer.render(world,camera);state.dirty=false}
}
requestAnimationFrame(frame);
manager.open("A01-L00-ATRIUM");
