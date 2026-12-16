import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform } from "../src/index.js";
import { EvaVrmRuntime, createEvaVrmLoader } from "../src/vrm-character-runtime.js";

const $ = s => document.querySelector(s);
const viewport = $("#viewport");
const platform = new A01Platform({
  THREE, mount: viewport, Controls: OrbitControls,
  controlsOptions: { enableDamping: true, dampingFactor: .075, minDistance: .65, maxDistance: 9, maxPolarAngle: Math.PI * .88, target: new THREE.Vector3(0,1.15,0) },
  background: 0x000000,
  camera: { position: [0,1.35,3.35], fov: 34, near: .05, far: 80 },
  pixelRatioLimit: 1.6
});
platform.scene.add(new THREE.HemisphereLight(0xffffff,0x000000,1.35));
const key = new THREE.DirectionalLight(0xffffff,2.25); key.position.set(-3,6,4); platform.scene.add(key);
const fill = new THREE.DirectionalLight(0xffffff,.65); fill.position.set(4,2,-3); platform.scene.add(fill);
const floor = new THREE.Mesh(new THREE.CircleGeometry(4,64),new THREE.MeshBasicMaterial({color:0x000000}));
floor.rotation.x=-Math.PI/2; floor.position.y=-.02; platform.scene.add(floor);
let runtime=null, objectUrl=null, recognition=null, callActive=false, speaking=false, history=[];
const DEFAULT_API_ENDPOINT="https://offvibe-bot.mrnoobsky.workers.dev/site";
let apiEndpoint=localStorage.getItem("eva-studio-api-endpoint")||DEFAULT_API_ENDPOINT;
let apiUserId=localStorage.getItem("eva-studio-user-id")||"0";
const DB_NAME="eva-character-studio";
const DB_STORE="assets";
function openModelDb(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>req.result.createObjectStore(DB_STORE);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function saveCanonicalModel(file){const db=await openModelDb();await new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,"readwrite");tx.objectStore(DB_STORE).put(file,"eva-character-main");tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();}
async function restoreCanonicalModel(){try{const db=await openModelDb();const file=await new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,"readonly");const req=tx.objectStore(DB_STORE).get("eva-character-main");req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});db.close();if(file)await loadModel(file);}catch(error){$("#model-status").textContent="Модель не найдена. Выберите Eva.vrm один раз — она сохранится в этом браузере.";}}
platform.setUpdate(dt=>runtime?.update(dt)); platform.start();

function setFace(name="relaxed") {
  if(!runtime) return;
  for(const e of ["happy","sad","angry","surprised","relaxed"]) runtime.setExpression(e,e===name?1:0);
  document.querySelectorAll("[data-expression]").forEach(b=>b.classList.toggle("selected",b.dataset.expression===name));
}
function setMouth(v){ runtime?.setExpression("aa",v); }
async function loadModel(file, persist=true){
  if(!file) return;
  runtime?.dispose(); runtime=null;
  if(objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl=URL.createObjectURL(file);
  if(persist){try{await saveCanonicalModel(file);}catch(error){$("#stage-hint").textContent="Не удалось сохранить модель локально: "+error.message;}}
  $("#model-status").textContent="Загрузка модели…";
  $("#stage-hint").textContent="ЕДИНСТВЕННЫЙ ПЕРСОНАЖ · "+file.name;
  try{
    if(!file.name.toLowerCase().endsWith(".vrm")) throw new Error("Для единственного персонажа Евы используется формат VRM 1.0. Выберите Eva.vrm.");
    runtime=new EvaVrmRuntime({THREE,scene:platform.scene,loader:createEvaVrmLoader(),url:objectUrl,characterId:"eva-character-main",
      onLoad:data=>{
        $("#model-status").textContent="Ева загружена · VRM "+data.metaVersion;
        $("#connection-status").textContent="3D-персонаж подключён";
        $("#stage-hint").textContent=data.title+" · "+data.humanoidBones.length+" групп костей";
        setFace("relaxed");
      },
      onError:error=>{ $("#model-status").textContent="Ошибка модели"; $("#stage-hint").textContent=error.message; }
    });
    await runtime.load();
    platform.controls.target.set(0,1.15,0); platform.camera.position.set(0,1.35,3.35); platform.controls.update();
  }catch(error){ runtime?.dispose(); runtime=null; $("#model-status").textContent="Не удалось загрузить"; $("#stage-hint").textContent=error.message; }
}
$("#vrm-file").addEventListener("change",e=>loadModel(e.target.files?.[0]));
restoreCanonicalModel();
document.querySelectorAll("[data-expression]").forEach(b=>b.addEventListener("click",()=>setFace(b.dataset.expression)));

function addMessage(role,text){
  const item=document.createElement("div"); item.className="message "+role;
  const avatar=document.createElement("div"); avatar.className="avatar"; avatar.textContent=role==="eva"?"E":"В";
  const body=document.createElement("div"); const label=document.createElement("small"); label.textContent=role==="eva"?"ЕВА":"ВЫ";
  const p=document.createElement("p"); p.textContent=text; body.append(label,p); item.append(avatar,body); $("#messages").append(item); $("#messages").scrollTop=$("#messages").scrollHeight;
}
function setBusy(value){ $("#connection-status").textContent=value?"Ева отвечает…":runtime?"3D-персонаж подключён":"Ожидает модель"; }
async function askEva(text){
  const endpoint=apiEndpoint.trim();
  if(!endpoint) throw new Error("Не указан адрес API Евы.");
  const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:apiUserId.trim()||"0",message:text})});
  if(!response.ok) throw new Error("Сервер Евы ответил: "+response.status);
  const data=await response.json();
  if(data.error) throw new Error(String(data.error));
  return data.answer||"Сервер вернул пустой ответ.";
}
function speak(text){
  if(!("speechSynthesis" in window)) return Promise.resolve();
  window.speechSynthesis.cancel();
  return new Promise(resolve=>{
    const utterance=new SpeechSynthesisUtterance(text); utterance.lang="ru-RU"; utterance.rate=1; utterance.pitch=1.04;
    const voices=window.speechSynthesis.getVoices(); const voice=voices.find(v=>v.lang.toLowerCase().startsWith("ru")); if(voice) utterance.voice=voice;
    utterance.onstart=()=>{speaking=true;setFace("happy");};
    utterance.onend=()=>{speaking=false;setMouth(0);setFace("relaxed");resolve();};
    utterance.onerror=()=>{speaking=false;setMouth(0);setFace("relaxed");resolve();};
    window.speechSynthesis.speak(utterance);
    const started=performance.now();
    const animate=()=>{if(!speaking)return; setMouth(.18+Math.abs(Math.sin((performance.now()-started)/95))*.58); requestAnimationFrame(animate);};
    requestAnimationFrame(animate);
  });
}
async function sendMessage(text,{voice=false}={}){
  const value=text.trim(); if(!value)return;
  addMessage("user",value); history.push({role:"user",content:value}); $("#message-input").value=""; setBusy(true);
  try{
    const reply=await askEva(value); history.push({role:"assistant",content:reply}); addMessage("eva",reply); setFace("happy"); await speak(reply);
  }catch(error){addMessage("eva","Не удалось связаться с сервером: "+error.message);setFace("sad");}
  finally{setBusy(false);if(voice&&callActive) setTimeout(startListening,350);}
}
$("#composer").addEventListener("submit",e=>{e.preventDefault();sendMessage($("#message-input").value);});
$("#clear-chat").addEventListener("click",()=>{history=[];$("#messages").innerHTML="";addMessage("eva","Диалог очищен. Я слушаю.");});
$("#settings-toggle").addEventListener("click",()=>$("#settings").classList.toggle("hidden"));
$("#api-endpoint").value=apiEndpoint;
$("#api-user-id").value=apiUserId;
$("#api-endpoint").addEventListener("change",e=>{apiEndpoint=e.target.value.trim();localStorage.setItem("eva-studio-api-endpoint",apiEndpoint);$("#connection-status").textContent=apiEndpoint?"API Евы настроен":"Ожидает подключения API";});
$("#api-user-id").addEventListener("change",e=>{apiUserId=e.target.value.trim()||"0";localStorage.setItem("eva-studio-user-id",apiUserId);});
$("#connection-status").textContent="ГОСТ · WORKER ПОДКЛЮЧЁН";

const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
function startListening(){
  if(!SpeechRecognition){$("#call-status").textContent="Распознавание речи не поддерживается этим браузером.";return;}
  if(!callActive)return;
  if(recognition){try{recognition.stop();}catch{}}
  recognition=new SpeechRecognition(); recognition.lang="ru-RU"; recognition.interimResults=false; recognition.continuous=false;
  recognition.onstart=()=>{$("#call-status").textContent="Слушаю… говори";$("#call-button").classList.add("listening");};
  recognition.onresult=e=>{const text=e.results?.[0]?.[0]?.transcript||"";if(text)sendMessage(text,{voice:true});};
  recognition.onerror=e=>{$("#call-status").textContent="Микрофон: "+e.error;if(callActive&&e.error!=="not-allowed")setTimeout(startListening,800);};
  recognition.onend=()=>{$("#call-button").classList.remove("listening");if(callActive&&!speaking&&$("#call-status").textContent==="Слушаю… говори")setTimeout(startListening,500);};
  try{recognition.start();}catch{$("#call-status").textContent="Не удалось включить микрофон.";}
}
function stopCall(){
  callActive=false;try{recognition?.stop();}catch{};window.speechSynthesis?.cancel();speaking=false;setMouth(0);
  $("#call-button").classList.remove("active","listening");$("#call-button").querySelector("span").textContent="●";$("#call-status").textContent="Звонок завершён";
}
$("#call-button").addEventListener("click",()=>{
  if(callActive){stopCall();return;}
  callActive=true;$("#call-button").classList.add("active");$("#call-button").querySelector("span").textContent="■";$("#call-status").textContent="Подключаем микрофон…";startListening();
});
$("#mic-button").addEventListener("click",()=>{
  if(!SpeechRecognition){$("#call-status").textContent="Голосовой ввод не поддерживается браузером.";return;}
  const wasCall=callActive; if(!wasCall)callActive=true; startListening();
  if(!wasCall){const stopOnce=()=>{callActive=false;$("#call-button").classList.remove("listening");};recognition.onend=stopOnce;}
});
window.addEventListener("pagehide",()=>{stopCall();runtime?.dispose();if(objectUrl)URL.revokeObjectURL(objectUrl);platform.dispose();},{once:true});
