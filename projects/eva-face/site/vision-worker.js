import {
  AutoProcessor,
  AutoModelForImageTextToText,
  load_image,
  env
} from "https://esm.sh/@huggingface/transformers@4.3.1";

const MODEL_ID = "onnx-community/LFM2.5-VL-450M-ONNX";
env.allowRemoteModels = true;
env.allowLocalModels = false;
env.useBrowserCache = true;

let pipelinePromise = null;
let active = false;

function send(message) {
  self.postMessage(message);
}

function progress(info) {
  if (info && info.status === "progress" && typeof info.file === "string") {
    send({
      type: "progress",
      file: info.file,
      progress: typeof info.progress === "number" ? info.progress : null
    });
  }
}

async function getPipeline() {
  if (pipelinePromise) return pipelinePromise;
  pipelinePromise = (async () => {
    let device = "wasm";
    let fp16 = false;

    try {
      if (navigator.gpu) {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) {
          device = "webgpu";
          fp16 = adapter.features.has("shader-f16");
        }
      }
    } catch (_) {}

    send({ type: "status", text: "Загрузка модели визуального понимания…" });

    const processor = await AutoProcessor.from_pretrained(MODEL_ID, {
      progress_callback: progress
    });

    const dtype = device === "webgpu" && fp16
      ? {
          embed_tokens: "fp16",
          vision_encoder: "fp16",
          decoder_model_merged: "q4f16"
        }
      : {
          embed_tokens: "q4",
          vision_encoder: "q4",
          decoder_model_merged: "q4"
        };

    const model = await AutoModelForImageTextToText.from_pretrained(MODEL_ID, {
      dtype,
      device,
      progress_callback: progress
    });

    try {
      if (processor.image_processor) {
        processor.image_processor.do_image_splitting = false;
      }
    } catch (_) {}

    send({
      type: "ready",
      device,
      message: device === "webgpu"
        ? "Модель готова · ускорение WebGPU"
        : "Модель готова · режим CPU/WASM"
    });

    return { processor, model, device };
  })();

  try {
    return await pipelinePromise;
  } catch (error) {
    pipelinePromise = null;
    throw error;
  }
}

async function analyze(data) {
  if (active) {
    send({ type: "error", message: "Ева уже анализирует предыдущий кадр. Подожди завершения." });
    return;
  }

  active = true;
  try {
    const pipeline = await getPipeline();
    send({ type: "status", text: "Ева рассматривает изображение…" });

    const image = await load_image(data.image);
    const prompt = (data.question || "Опиши, что видно на изображении.").slice(0, 700);

    const messages = [
      {
        role: "system",
        content: [{
          type: "text",
          text: "Ты — модуль визуального восприятия Евы. Отвечай по-русски и строго по тому, что действительно видно на изображении. Не угадывай невидимые детали, не определяй личность человека и не делай выводов о чувствительных личных характеристиках. Если не уверена — прямо скажи об этом. Сначала дай краткий ответ, затем при необходимости уточни детали."
        }]
      },
      {
        role: "user",
        content: [
          { type: "image" },
          { type: "text", text: prompt }
        ]
      }
    ];

    const formatted = pipeline.processor.apply_chat_template(messages, {
      add_generation_prompt: true
    });
    const inputs = await pipeline.processor(image, formatted, {
      add_special_tokens: false
    });

    const output = await pipeline.model.generate({
      ...inputs,
      do_sample: true,
      temperature: 0.1,
      min_p: 0.15,
      repetition_penalty: 1.05,
      max_new_tokens: 180,
      return_dict_in_generate: true
    });

    const promptLength = inputs.input_ids.dims.at(-1);
    const generated = output.sequences.slice(null, [promptLength, null]);
    const decoded = await pipeline.processor.batch_decode(generated, {
      skip_special_tokens: true
    });

    send({
      type: "complete",
      answer: (decoded[0] || "").trim(),
      device: pipeline.device
    });
  } catch (error) {
    send({
      type: "error",
      message: error instanceof Error ? error.message : String(error)
    });
  } finally {
    active = false;
  }
}

self.addEventListener("message", event => {
  if (event.data && event.data.type === "analyze") {
    void analyze(event.data);
  }
});