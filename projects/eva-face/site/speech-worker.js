import { pipeline, env } from "https://esm.sh/@huggingface/transformers@4.3.1";
const MODEL_ID = "onnx-community/whisper-tiny";
env.allowRemoteModels = true;
env.allowLocalModels = false;
env.useBrowserCache = true;
let transcriberPromise = null;
function send(data){self.postMessage(data);}
function progress(info){if(info&&info.status==="progress"&&typeof info.file==="string")send({type:"progress",file:info.file,progress:typeof info.progress==="number"?info.progress:null});}
async function loadTranscriber(){
 if(transcriberPromise)return transcriberPromise;
 transcriberPromise=(async()=>{
  let device="wasm";
  try{if(navigator.gpu){const adapter=await navigator.gpu.requestAdapter();if(adapter)device="webgpu";}}catch(_){}
  send({type:"status",text:"Подготовка локальной модели Whisper…"});
  try{
   const model=await pipeline("automatic-speech-recognition",MODEL_ID,{device,dtype:"q8",progress_callback:progress});
   send({type:"ready",device,message:device==="webgpu"?"Локальная модель Whisper готова · WebGPU":"Локальная модель Whisper готова · WASM / CPU"});
   return {model,device};
  }catch(error){
   if(device!=="webgpu")throw error;
   send({type:"status",text:"WebGPU недоступен для этой модели. Переключаюсь на WASM / CPU…"});
   const model=await pipeline("automatic-speech-recognition",MODEL_ID,{device:"wasm",dtype:"q8",progress_callback:progress});
   send({type:"ready",device:"wasm",message:"Локальная модель Whisper готова · WASM / CPU"});
   return {model,device:"wasm"};
  }
 })();
 try{return await transcriberPromise;}catch(error){transcriberPromise=null;throw error;}
}
async function transcribe(data){
 try{
  if(!(data.audio instanceof Float32Array)||!data.audio.length)throw new Error("Аудиозапись пустая.");
  const engine=await loadTranscriber();
  send({type:"status",text:"Распознаю русскую речь локально…"});
  const result=await engine.model({raw:data.audio,sampling_rate:data.samplingRate||16000},{language:"russian",task:"transcribe"});
  send({type:"complete",text:(result&&result.text||"").trim(),device:engine.device});
 }catch(error){send({type:"error",message:error instanceof Error?error.message:String(error)});}
}
self.addEventListener("message",event=>{if(event.data?.type==="transcribe")void transcribe(event.data);});
