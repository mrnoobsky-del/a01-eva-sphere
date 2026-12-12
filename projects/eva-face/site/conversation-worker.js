import { pipeline, env } from "https://esm.sh/@huggingface/transformers@4.3.1";
const MODEL_ID = "onnx-community/Qwen2.5-0.5B-Instruct";
env.allowRemoteModels = true;
env.allowLocalModels = false;
env.useBrowserCache = true;
const SYSTEM_PROMPT = "Ты — Ева, русскоязычная ИИ-собеседница. Отвечай естественно, ясно и по делу. Учитывай предыдущие сообщения. Не выдумывай факты. Не утверждай, что обладаешь человеческим сознанием или чувствами. Отвечай по-русски, если пользователь сам не перешёл на другой язык.";
let enginePromise = null;
let engineDevice = null;
let forceWasm = false;
let active = false;
let history = [];
function send(data) { self.postMessage(data); }
function progress(info) {
  if (info && info.status === "progress" && typeof info.file === "string") send({ type: "progress", file: info.file, progress: typeof info.progress === "number" ? info.progress : null });
}
async function loadEngine() {
  if (enginePromise) return enginePromise;
  enginePromise = (async () => {
    let device = "wasm";
    let dtype = "q4";
    if (!forceWasm && navigator.gpu) {
      try {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) {
          device = "webgpu";
          dtype = adapter.features.has("shader-f16") ? "q4f16" : "q4";
        }
      } catch (_) {}
    }
    send({ type: "status", text: device === "webgpu" ? "Подключаю локальную модель через WebGPU…" : "Подключаю локальную модель через CPU/WASM…" });
    let model;
    try {
      model = await pipeline("text-generation", MODEL_ID, { device, dtype, progress_callback: progress });
    } catch (error) {
      if (device !== "webgpu") throw error;
      forceWasm = true;
      device = "wasm";
      send({ type: "status", text: "Не удалось запустить WebGPU. Переключаю модель на CPU/WASM…" });
      model = await pipeline("text-generation", MODEL_ID, { device: "wasm", dtype: "q4", progress_callback: progress });
    }
    engineDevice = device;
    send({ type: "ready", device, message: device === "webgpu" ? "Локальная модель Евы загружена · WebGPU" : "Локальная модель Евы загружена · CPU/WASM" });
    return model;
  })();
  try { return await enginePromise; }
  catch (error) { enginePromise = null; throw error; }
}
function extractAnswer(output) {
  const generated = output && output[0] && output[0].generated_text;
  const last = Array.isArray(generated) ? generated[generated.length - 1] : generated;
  if (typeof last === "string") return last.trim();
  if (last && typeof last.content === "string") return last.content.trim();
  return "";
}
async function runModel(model, messages) {
  return model(messages, { max_new_tokens: 160, do_sample: true, temperature: 0.7, top_p: 0.85, repetition_penalty: 1.08 });
}
async function chat(data) {
  if (active) return;
  const prompt = String(data.text || "").trim().slice(0, 3000);
  if (!prompt) return;
  active = true;
  try {
    let model = await loadEngine();
    const content = data.visionContext ? prompt + "\n\nКонтекст выбранного изображения (может содержать ошибки): " + String(data.visionContext).slice(0, 1200) : prompt;
    history.push({ role: "user", content });
    if (history.length > 12) history = history.slice(-12);
    const messages = [{ role: "system", content: SYSTEM_PROMPT }, ...history];
    let output;
    try { output = await runModel(model, messages); }
    catch (error) {
      if (engineDevice !== "webgpu") throw error;
      forceWasm = true;
      enginePromise = null;
      engineDevice = null;
      send({ type: "status", text: "WebGPU не завершил генерацию. Переключаю Еву на CPU/WASM…" });
      model = await loadEngine();
      output = await runModel(model, messages);
    }
    const answer = extractAnswer(output);
    if (!answer) throw new Error("Модель не вернула текст. Попробуй ещё раз.");
    history.push({ role: "assistant", content: answer });
    if (history.length > 12) history = history.slice(-12);
    send({ type: "complete", answer, device: engineDevice });
  } catch (error) {
    send({ type: "error", message: error instanceof Error ? error.message : String(error) });
  } finally { active = false; }
}
self.addEventListener("message", event => {
  const data = event.data || {};
  if (data.type === "chat") void chat(data);
  if (data.type === "reset") history = [];
});