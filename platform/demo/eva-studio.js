import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform } from "../src/index.js";
import { EvaVrmRuntime, createEvaVrmLoader } from "../src/vrm-character-runtime.js";

const $ = s => document.querySelector(s);
const viewport = $("#viewport");
const platform = new A01Platform({
  THREE, mount: viewport, Controls: OrbitControls,
  controlsOptions: { enableDamping: true, dampingFactor: .075, minDistance: .65, maxDistance: 9, maxPolarAngle: Math.PI * .88, target: new THREE.Vector3(0,1.15,0) },
  background: 0xf4f6f5,
  camera: { position: [0,1.35,3.35], fov: 34, near: .05, far: 80 },
  pixelRatioLimit: 1.6
});
platform.scene.add(new THREE.HemisphereLight(0xffffff,0xaab6b1,2));
const key = new THREE.DirectionalLight(0xffffff,2.25); key.position.set(-3,6,4); platform.scene.add(key);
const fill = new THREE.DirectionalLight(0xd8e8e2,1.15); fill.position.set(4,2,-3); platform.scene.add(fill);
const floor = new THREE.Mesh(new THREE.CircleGeometry(4,64),new THREE.MeshStandardMaterial({color:0xe8eeeb,roughness:.95}));
floor.rotation.x=-Math.PI/2; floor.position.y=-.02; platform.scene.add(floor);
let runtime=null, objectUrl=null, recognition=null, callActive=false, speaking=false, history=[];
let apiEndpoint="";
platform.setUpdate(dt=>runtime?.update(dt)); platform.start();

function setFace(name="relaxed") {
  if(!runtime) return;
  for(const e of ["happy","sad","angry","surprised","relaxed"]) runtime.setExpression(e,e===name?1:0);
  document.querySelectorAll("[data-expression]").forEach(b=>b.classList.toggle("selected",b.dataset.expression===name));
}
function setMouth(v){ runtime?.setExpression("aa",v); }
async function loadModel(file){
  if(!file) return;
  runtime?.dispose(); runtime=null;
  if(objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl=URL.createObjectURL(file);
  $("#model-status").textContent="Загрузка модели…";
  $("#stage-hint").textContent=file.name;
  try{
    if(!file.name.toLowerCase().endsWith(".vrm")) throw new Error("Для мимики, взгляда и физики волос загрузите именно VRM. GLB пока не поддерживается в этой студии.");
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
  if(!endpoint) return "Я получила сообщение. Чтобы я могла отвечать как ИИ, подключи мой сервер в настройках (значок шестерёнки). Сейчас работает интерфейс, 3D-мимика и голосовой ввод/вывод.";
  const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text,history})});
  if(!response.ok) throw new Error("Сервер Евы ответил: "+response.status);
  const data=await response.json();
  return data.reply||data.response||data.text||"Сервер вернул пустой ответ.";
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
$("#api-endpoint").addEventListener("change",e=>{apiEndpoint=e.target.value.trim();$("#connection-status").textContent=apiEndpoint?"Адрес API задан":"Ожидает подключения API";});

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
