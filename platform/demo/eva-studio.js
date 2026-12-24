import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { A01Platform } from "../src/index.js";
import { EvaVrmRuntime, createEvaVrmLoader } from "../src/vrm-character-runtime.js";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const viewport = $("#viewport");
const platform = new A01Platform({
  THREE, mount: viewport, Controls: OrbitControls,
  controlsOptions: { enableDamping: true, dampingFactor: .075, minDistance: .55, maxDistance: 8, minPolarAngle: .08, maxPolarAngle: Math.PI * .92, target: new THREE.Vector3(0,1.12,0) },
  background: 0x000000,
  camera: { position: [0,1.25,3.2], fov: 32, near: .05, far: 80 },
  pixelRatioLimit: 1.6
});
platform.scene.add(new THREE.HemisphereLight(0xffffff,0x111111,1.4));
const keyLight = new THREE.DirectionalLight(0xffffff,2.15); keyLight.position.set(-3,6,4); platform.scene.add(keyLight);
const fillLight = new THREE.DirectionalLight(0xffffff,.72); fillLight.position.set(4,2,-3); platform.scene.add(fillLight);
const rimLight = new THREE.DirectionalLight(0xffffff,.55); rimLight.position.set(0,3,-4); platform.scene.add(rimLight);
const floor = new THREE.Mesh(new THREE.CircleGeometry(4,64),new THREE.MeshBasicMaterial({color:0x000000}));
floor.rotation.x=-Math.PI/2; floor.position.y=-.025; platform.scene.add(floor);

let runtime=null, objectUrl=null, recognition=null, callActive=false, speaking=false, history=[], currentExpression="relaxed", modelDiagnostics=null;
const DEFAULT_API_ENDPOINT="https://offvibe-bot.mrnoobsky.workers.dev/site";
const DEFAULT_MODEL_URL="/eva-master.glb";
let apiEndpoint=localStorage.getItem("eva-studio-api-endpoint")||DEFAULT_API_ENDPOINT;
let apiUserId=localStorage.getItem("eva-studio-user-id")||"0";
const DB_NAME="eva-character-studio", DB_STORE="assets";
function openModelDb(){return new Promise((resolve,reject)=>{const request=indexedDB.open(DB_NAME,1);request.onupgradeneeded=()=>request.result.createObjectStore(DB_STORE);request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
async function saveCanonicalModel(file){const db=await openModelDb();await new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,"readwrite");tx.objectStore(DB_STORE).put(file,"eva-character-main");tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();}
async function getCanonicalModel(){const db=await openModelDb();const file=await new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,"readonly");const request=tx.objectStore(DB_STORE).get("eva-character-main");request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});db.close();return file;}
async function deleteCanonicalModel(){const db=await openModelDb();await new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,"readwrite");tx.objectStore(DB_STORE).delete("eva-character-main");tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();}
function setStatus(text){$("#connection-status").textContent=text;}
function setFace(name="relaxed"){
  if(!runtime)return;
  currentExpression=name;
  const available=runtime.getDiagnostics().expressions;
  for(const expression of ["happy","sad","angry","surprised","relaxed"]) if(available.includes(expression)) runtime.setExpression(expression,expression===name?1:0);
  $$(".emotion-button").forEach(button=>button.classList.toggle("selected",button.dataset.expression===name));
}
function setMouth(value){runtime?.setExpression("aa",Number(value)||0);}
function setBlink(value){if(!runtime)return;const names=runtime.getDiagnostics().expressions;runtime.setExpression(names.includes("blink")?"blink":names.includes("blink_l")?"blink_l":"blink",Number(value)||0);}
function setView(view){
  const head=runtime?.vrm?.humanoid?.getNormalizedBoneNode("head");
  if(head)runtime.vrm.scene.updateMatrixWorld(true);
  const headPosition=head?head.getWorldPosition(new THREE.Vector3()):new THREE.Vector3(0,1.58,0);
  const target=new THREE.Vector3(0,Math.max(1.25,headPosition.y-.16),0);
  const distance=1.08;
  const positions={front:[0,target.y+.025,distance],"three-quarter":[distance*.22,target.y+.025,distance*.98],side:[distance,target.y+.025,0],reset:[0,target.y+.025,distance]};
  const position=positions[view]||positions.front;
  platform.camera.fov=27;platform.camera.updateProjectionMatrix();
  platform.controls.minDistance=.42;platform.controls.target.copy(target);
  platform.camera.position.set(...position);platform.controls.update();
  $$("[data-view]").forEach(button=>button.classList.toggle("active",button.dataset.view===view));
}
$$("[data-view]").forEach(button=>button.addEventListener("click",()=>setView(button.dataset.view)));
function updateDiagnostics(data){
  modelDiagnostics=data;
  $("#diag-bones").textContent=data.humanoidBones.length;
  $("#diag-expressions").textContent=data.expressions.length;
  $("#diag-clips").textContent=data.clips.length;
  $("#diag-lookat").textContent=data.hasLookAt?"YES":"NO";
  $("#diag-spring").textContent=data.hasSpringBones?"YES":"NO";
  $("#diag-name").textContent=data.title;
  $("#diag-format").textContent="VRM "+data.metaVersion;
  $("#runtime-status").textContent="VRM "+data.metaVersion+" · LOADED";
  $("#character-subtitle").textContent="· "+data.title;
  $("#gaze-support").textContent=data.hasLookAt?"LookAt обнаружен. Ползунки управляют целью взгляда.":"В этой модели VRM LookAt отсутствует.";
  $("#gaze-x").disabled=!data.hasLookAt;$("#gaze-y").disabled=!data.hasLookAt;
  const list=$("#clip-list");list.replaceChildren();
  if(!data.clips.length){const empty=document.createElement("div");empty.className="empty-module";empty.textContent="В модели не найдены встроенные анимационные клипы.";list.append(empty);}
  data.clips.forEach(name=>{const button=document.createElement("button");button.type="button";button.className="clip-button";button.textContent=name;button.addEventListener("click",()=>playClip(name));list.append(button);});
  $$(".emotion-button").forEach(button=>{button.disabled=!data.expressions.includes(button.dataset.expression);button.title=button.disabled?"Это выражение отсутствует в модели":"";});
  ["relaxed","happy","sad","angry","surprised"].forEach(name=>{const button=$('[data-expression="'+name+'"]');if(button)button.disabled=!data.expressions.includes(name);});
  if(!data.expressions.includes("aa"))$("#mouth-control").disabled=true;
  if(!data.expressions.some(name=>name.startsWith("blink")))$("#blink-control").disabled=true;
}
async function loadModel(file,persist=true){
  if(!file)return;
  if(!file.name.toLowerCase().endsWith(".vrm")){addMessage("eva","Для канонического персонажа выберите файл .vrm.");return;}
  runtime?.dispose();runtime=null;
  if(objectUrl)URL.revokeObjectURL(objectUrl);
  objectUrl=URL.createObjectURL(file);
  $("#empty-state").classList.add("hidden");
  $("#model-status").textContent="ЗАГРУЗКА МОДЕЛИ";
  $("#stage-hint").textContent="Чтение "+file.name;
  if(persist){try{await saveCanonicalModel(file);}catch(error){$("#stage-hint").textContent="Не удалось сохранить модель: "+error.message;}}
  try{
    runtime=new EvaVrmRuntime({THREE,scene:platform.scene,loader:createEvaVrmLoader(),url:objectUrl,characterId:"eva-character-main",
      onLoad:data=>{updateDiagnostics(data);$("#model-status").textContent="ЕВА · МОДЕЛЬ ЗАГРУЖЕНА";$("#stage-hint").textContent=data.humanoidBones.length+" групп костей · "+data.expressions.length+" выражений";setStatus("3D-ПЕРСОНАЖ ПОДКЛЮЧЁН");setFace("relaxed");},
      onError:error=>{$("#model-status").textContent="ОШИБКА VRM";$("#stage-hint").textContent=error.message;}
    });
    await runtime.load();setView("front");
  }catch(error){runtime?.dispose();runtime=null;$("#empty-state").classList.remove("hidden");$("#model-status").textContent="МОДЕЛЬ НЕ ЗАГРУЖЕНА";$("#stage-hint").textContent=error.message;addMessage("eva","Не удалось загрузить модель: "+error.message);}
}
$("#vrm-file").addEventListener("change",event=>loadModel(event.target.files?.[0]));
async function restoreCanonicalModel(){
  try{
    const saved=await getCanonicalModel();
    if(saved){await loadModel(saved,false);return;}
    $("#stage-hint").textContent="Загрузка канонической модели Евы…";
    const response=await fetch(DEFAULT_MODEL_URL,{cache:"no-cache"});
    if(!response.ok)throw new Error("Мастер-модель недоступна: HTTP "+response.status);
    const blob=await response.blob();
    if(!blob.size)throw new Error("Файл мастер-модели пуст.");
    const file=new File([blob],"Eva.vrm",{type:"model/gltf-binary",lastModified:Date.now()});
    await loadModel(file,false);
  }catch(error){
    $("#stage-hint").textContent=error.message||"Не удалось автоматически загрузить мастер-модель.";
    addMessage("eva","Не удалось автоматически загрузить мастер-модель. "+(error.message||""));
  }
}
platform.setUpdate(delta=>runtime?.update(delta));platform.start();restoreCanonicalModel();

function showEditor(name){
  $$("[data-panel]").forEach(button=>button.classList.toggle("active",button.dataset.panel===name));
  $$("[data-editor]").forEach(panel=>panel.classList.toggle("hidden",panel.dataset.editor!==name));
  const labels={character:["CHARACTER","Управление персонажем","Одна модель · один источник"],face:["FACE & EXPRESSIONS","Мимика и выражения","Только доступные VRM expressions"],motion:["MOTION LIBRARY","Движение и анимации","Клипы, встроенные в Eva.vrm"],diagnostics:["MODEL DIAGNOSTICS","Диагностика модели","Данные из фактически загруженного файла"]};
  const label=labels[name];$("#editor-kicker").textContent=label[0];$("#editor-title").textContent=label[1];$("#editor-note").textContent=label[2];
}
$$("[data-panel]").forEach(button=>button.addEventListener("click",()=>showEditor(button.dataset.panel)));
$$("[data-expression]").forEach(button=>button.addEventListener("click",()=>setFace(button.dataset.expression)));
$("#gaze-x").addEventListener("input",event=>{if(runtime?.vrm?.lookAt)runtime.gaze.x=Number(event.target.value);});
$("#gaze-y").addEventListener("input",event=>{if(runtime?.vrm?.lookAt)runtime.gaze.y=Number(event.target.value);});
$("#mouth-control").addEventListener("input",event=>setMouth(event.target.value));
$("#blink-control").addEventListener("input",event=>setBlink(event.target.value));
function playClip(name){if(!runtime)return;runtime.setState(name,.28);$("#motion-state").value=["idle","listening","wave","nod"].includes(name)?name:"idle";$$(".clip-button").forEach(button=>button.classList.toggle("selected",button.textContent===name));}
$("#motion-state").addEventListener("change",event=>{if(runtime)playClip(event.target.value);});
$("#remove-model").addEventListener("click",async()=>{runtime?.dispose();runtime=null;await deleteCanonicalModel();if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=null;$("#empty-state").classList.remove("hidden");$("#model-status").textContent="МОДЕЛЬ НЕ ЗАГРУЖЕНА";$("#stage-hint").textContent="Локальная модель удалена";$("#runtime-status").textContent="RUNTIME READY";$("#character-subtitle").textContent="· ожидание модели";["diag-bones","diag-expressions","diag-clips","diag-lookat","diag-spring"].forEach(id=>$("#"+id).textContent="—");$("#diag-name").textContent="Не загружен";});
$("#export-profile").addEventListener("click",()=>{
  const profile={schema:"eva-character-profile/v1",characterId:"eva-character-main",model:"Eva.vrm",interface:{theme:"monochrome",primary:"#000000",foreground:"#ffffff"},runtime:modelDiagnostics?{vrmVersion:modelDiagnostics.metaVersion,expressions:modelDiagnostics.expressions,bones:modelDiagnostics.humanoidBones,clips:modelDiagnostics.clips,lookAt:modelDiagnostics.hasLookAt,springBones:modelDiagnostics.hasSpringBones}:null,controls:{expression:currentExpression,gaze:{x:Number($("#gaze-x").value),y:Number($("#gaze-y").value)}}};
  const blob=new Blob([JSON.stringify(profile,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="eva-character-profile.json";a.click();URL.revokeObjectURL(url);
});

function addMessage(role,text){
  const item=document.createElement("div");item.className="message "+role;
  const avatar=document.createElement("div");avatar.className="avatar";avatar.textContent=role==="eva"?"E":"В";
  const body=document.createElement("div"),label=document.createElement("small"),paragraph=document.createElement("p");label.textContent=role==="eva"?"ЕВА":"ВЫ";paragraph.textContent=text;body.append(label,paragraph);item.append(avatar,body);$("#messages").append(item);$("#messages").scrollTop=$("#messages").scrollHeight;
}
function setBusy(value){setStatus(value?"ЕВА ОТВЕЧАЕТ…":runtime?"3D-ПЕРСОНАЖ ПОДКЛЮЧЁН":"ГОСТ · WORKER");}
const LANGUAGE_MARKERS={
  uk:/[ІіЇїЄєҐґ]/,ru:/[А-Яа-яЁё]/,ar:/[\u0600-\u06FF]/,zh:/[\u4e00-\u9fff]/,ja:/[\u3040-\u30ff]/,ko:/[\uac00-\ud7af]/,
  hi:/[\u0900-\u097f]/,th:/[\u0e00-\u0e7f]/,el:/[\u0370-\u03ff]/,he:/[\u0590-\u05ff]/
};
const LANGUAGE_WORDS={
  en:/\b(the|and|you|your|what|how|hello|please|thanks|with|this|that)\b/i,
  es:/\b(el|la|los|las|que|cómo|hola|gracias|por|para|está)\b/i,
  fr:/\b(le|la|les|des|que|comment|bonjour|merci|avec|pour|est)\b/i,
  de:/\b(der|die|das|und|wie|hallo|danke|bitte|nicht|ist)\b/i,
  pt:/\b(o|a|os|as|que|como|olá|obrigado|obrigada|não|com)\b/i,
  it:/\b(il|lo|la|gli|che|come|ciao|grazie|per|non|con)\b/i
};
function detectLanguage(value){
  const text=String(value||"").trim();
  for(const [language,pattern] of Object.entries(LANGUAGE_MARKERS))if(pattern.test(text))return language;
  for(const [language,pattern] of Object.entries(LANGUAGE_WORDS))if(pattern.test(text))return language;
  const locale=(navigator.language||"en").toLowerCase().split("-")[0];
  return locale||"en";
}
let activeLanguage=detectLanguage(navigator.language||"en");
async function askEva(message,language){
  const response=await fetch(apiEndpoint.trim(),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:apiUserId.trim()||"0",message,language})});
  if(!response.ok)throw new Error("Сервер ответил: "+response.status);
  const data=await response.json();if(data.error)throw new Error(String(data.error));return data.answer||"Сервер вернул пустой ответ.";
}
function speak(text,language=activeLanguage){
  if(!("speechSynthesis"in window))return Promise.resolve();
  window.speechSynthesis.cancel();
  const localeMap={ru:"ru-RU",en:"en-US",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",it:"it-IT",uk:"uk-UA",ja:"ja-JP",zh:"zh-CN",ko:"ko-KR",ar:"ar-SA",hi:"hi-IN",th:"th-TH",el:"el-GR",he:"he-IL"};
  return new Promise(resolve=>{const utterance=new SpeechSynthesisUtterance(text);utterance.lang=localeMap[language]||navigator.language||"en-US";utterance.rate=1;utterance.pitch=1.04;const voice=window.speechSynthesis.getVoices().find(item=>item.lang.toLowerCase().startsWith(language));if(voice)utterance.voice=voice;
    utterance.onstart=()=>{speaking=true;if(runtime?.getDiagnostics().expressions.includes("happy"))setFace("happy");};
    utterance.onend=()=>{speaking=false;setMouth(0);if(runtime){setFace("relaxed");if(["gesture","speaking","wave","nod"].includes(runtime.currentState))runtime.setState("idle",.35);}resolve();};utterance.onerror=()=>{speaking=false;setMouth(0);if(runtime&&["gesture","speaking","wave","nod"].includes(runtime.currentState))runtime.setState("idle",.35);resolve();};window.speechSynthesis.speak(utterance);
    const start=performance.now();const animate=()=>{if(!speaking)return;setMouth(.16+Math.abs(Math.sin((performance.now()-start)/95))*.56);requestAnimationFrame(animate);};requestAnimationFrame(animate);
  });
}
function matchCharacterCommand(text) {
  const value = String(text || "").toLowerCase().trim();
  const rules = [
    { state: "walk_to", pattern: /(?:^|\\b)(?:подойди|иди ко мне|приблизься|come here|walk to me|approach)(?:$|\\b)/i, reply: "Подхожу." },
    { state: "stop", pattern: /(?:^|\\b)(?:остановись|стой|стоп|stop|halt)(?:$|\\b)/i, reply: "Останавливаюсь." },
    { state: "turn_left", pattern: /(?:повернись налево|налево|turn left|face left)/i, reply: "Поворачиваюсь налево." },
    { state: "turn_right", pattern: /(?:повернись направо|направо|turn right|face right)/i, reply: "Поворачиваюсь направо." },
    { state: "look", pattern: /(?:посмотри на меня|смотри на меня|взгляни на меня|look at me|look here)/i, reply: "Смотрю на тебя." },
    { state: "wave", pattern: /(?:помаши рукой|помаши|поприветствуй рукой|wave hello|wave to me)/i, reply: "Привет!" },
    { state: "nod", pattern: /(?:кивни|кивок|nod)/i, reply: "Хорошо." }
  ];
  return rules.find(rule => rule.pattern.test(value)) || null;
}

async function sendMessage(text,{voice=false}={}){
  const value=text.trim();if(!value)return;
  activeLanguage=detectLanguage(value);
  addMessage("user",value);history.push({role:"user",content:value});$("#message-input").value="";setBusy(true);
  const command = matchCharacterCommand(value);
  if(command && runtime){
    runtime.setState(command.state,.32);
    history.push({role:"assistant",content:command.reply});
    addMessage("eva",command.reply);
    await speak(command.reply,activeLanguage);
    setBusy(false);
    if(voice&&callActive)setTimeout(startListening,450);
    return;
  }
  try{const answer=await askEva(value,activeLanguage);history.push({role:"assistant",content:answer});addMessage("eva",answer);if(runtime){runtime.setState("gesture",.3);if(runtime.getDiagnostics().expressions.includes("happy"))setFace("happy");}await speak(answer,activeLanguage);}
  catch(error){addMessage("eva","Не удалось связаться с сервером: "+error.message);if(runtime&&runtime.getDiagnostics().expressions.includes("sad"))setFace("sad");}
  finally{setBusy(false);if(voice&&callActive)setTimeout(startListening,450);}
}
$("#composer").addEventListener("submit",event=>{event.preventDefault();sendMessage($("#message-input").value);});
$("#clear-chat").addEventListener("click",()=>{history=[];$("#messages").replaceChildren();addMessage("eva","Диалог очищен. Я слушаю.");});
$("#settings-toggle").addEventListener("click",()=>$("#settings").classList.toggle("hidden"));
$("#api-endpoint").value=apiEndpoint;$("#api-user-id").value=apiUserId;
$("#api-endpoint").addEventListener("change",event=>{apiEndpoint=event.target.value.trim();localStorage.setItem("eva-studio-api-endpoint",apiEndpoint);});
$("#api-user-id").addEventListener("change",event=>{apiUserId=event.target.value.trim()||"0";localStorage.setItem("eva-studio-user-id",apiUserId);});
setStatus("ГОСТ · WORKER");

const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
function startListening(){
  if(!SpeechRecognition){$("#call-status").textContent="Распознавание речи недоступно в этом браузере.";return;}
  if(!callActive)return;if(recognition){try{recognition.stop();}catch{}}
  recognition=new SpeechRecognition();const speechLocale={ru:"ru-RU",en:"en-US",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",it:"it-IT",uk:"uk-UA",ja:"ja-JP",zh:"zh-CN",ko:"ko-KR"};recognition.lang=speechLocale[activeLanguage]||navigator.language||"en-US";recognition.interimResults=false;recognition.continuous=false;
  recognition.onstart=()=>{$("#call-status").textContent="Слушаю…";$("#call-button").classList.add("listening");};
  recognition.onresult=event=>{const value=event.results?.[0]?.[0]?.transcript||"";if(value)sendMessage(value,{voice:true});};
  recognition.onerror=event=>{$("#call-status").textContent="Микрофон: "+event.error;if(callActive&&event.error!=="not-allowed")setTimeout(startListening,900);};
  recognition.onend=()=>{$("#call-button").classList.remove("listening");if(callActive&&!speaking&&$("#call-status").textContent==="Слушаю…")setTimeout(startListening,550);};
  try{recognition.start();}catch{$("#call-status").textContent="Не удалось включить микрофон.";}
}
function stopCall(){callActive=false;try{recognition?.stop();}catch{}window.speechSynthesis?.cancel();speaking=false;setMouth(0);$("#call-button").classList.remove("active","listening");$("#call-button").querySelector("span").textContent="●";$("#call-status").textContent="Разговор завершён";}
$("#call-button").addEventListener("click",()=>{if(callActive){stopCall();return;}callActive=true;$("#call-button").classList.add("active");$("#call-button").querySelector("span").textContent="■";$("#call-status").textContent="Подключение микрофона…";startListening();});
$("#mic-button").addEventListener("click",()=>{if(!SpeechRecognition){$("#call-status").textContent="Голосовой ввод не поддерживается.";return;}const previous=callActive;if(!previous){callActive=true;startListening();const current=recognition;if(current){current.onend=()=>{callActive=false;$("#call-button").classList.remove("listening");$("#call-status").textContent="Голосовое сообщение завершено";};}}else startListening();});
window.addEventListener("pagehide",()=>{stopCall();runtime?.dispose();if(objectUrl)URL.revokeObjectURL(objectUrl);platform.dispose();},{once:true});
