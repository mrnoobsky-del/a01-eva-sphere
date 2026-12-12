# EVA FACE — реестр технологий и лицензий

**Дата проверки:** 2026-12-12  
**Назначение:** не допустить скрытых расходов, неподходящих лицензий и неверных заявлений о приватности.

| Компонент | Роль | Статус | Лицензия / условие |
|---|---|---|---|
| Wix Headless | Статический хостинг текущего прототипа | Используется | Условия Wix |
| Transformers.js 4.3.1 | Запуск моделей в браузере | Используется | Проверять лицензию версии и транзитивных зависимостей |
| LFM2.5-VL-450M ONNX | Локальное понимание изображения | Подключена, требуется device QA | Проверить лицензию model card и весов перед дальнейшим распространением |
| WebGPU | Ускорение инференса | Используется при наличии | API браузера; зависит от браузера/устройства |
| WASM | Резервный runtime | Используется как fallback | Проверять лицензии runtime и пакетов |
| MediaDevices API | Доступ к камере | Используется | Требует разрешения пользователя и secure context |
| Web Speech API | Распознавание речи | Не используется в текущем UI после 0.4.2 | Предыдущая реализация могла зависеть от облака браузера |
| speechSynthesis | Озвучивание текста | Подключено как переключаемая функция | Системные голоса и их доступность зависят от ОС; нет API-ключа |
| Whisper Tiny ONNX | Локальное распознавание речи | Подключено через Transformers.js; требуется device QA | Модельный репозиторий ONNX Community ссылается на openai/whisper-tiny; проверить условия модели и ONNX-конвертации отдельно перед распространением |
| Qwen2.5-0.5B-Instruct ONNX | Локальная генерация текста | Подключена в версии 0.5.0; требуется end-to-end QA | Базовая модель Qwen/Qwen2.5-0.5B-Instruct — Apache-2.0; ONNX-конверсию и пакет весов проверять отдельно. q4f16 около 483 МБ, q4 около 786 МБ |
| sherpa-onnx Web | Альтернативный локальный STT/TTS | Исследовать | Проверить Apache-2.0 для кода и лицензию каждой модели отдельно |
| Transformers.js 4.3.1 | Локальная генерация, STT и VLM в браузере | Используется | Apache-2.0 для библиотеки; лицензии весов проверяются отдельно |
| WebLLM | Альтернативный локальный LLM runtime | Исследовать | Проверить Apache-2.0 и лицензию выбранных весов отдельно |
| Avatarz | Browser-only audio-driven talking head | Первый кандидат для лабораторного прототипа | MIT для кода; lip-sync модель указана Apache-2.0; sample heads не считать production-ready без подтверждения лицензии конкретного ассета. Мобильные браузеры не проверены в опубликованных тестах |
| Talking Avatar | Локальный lip-sync для 3D-персонажа | Альтернативный кандидат для rigged GLB | Репозиторий указывает MIT для SDK, модели и встроенных аватаров; собственный GLB и все его материалы проверять отдельно |
| MediaPipe | Трекинг лица/рук/жестов | Исследовать | Apache-2.0 для соответствующих библиотек; модели/ассеты проверять отдельно |

## Запреты

- Не помещать секретные API-ключи в HTML, JavaScript, GitHub или браузерное хранилище.
- Не считать бесплатный тариф облачного API гарантированно бесплатным навсегда.
- Не включать сторонние модельные веса и аватары в релиз, пока не проверена лицензия именно этих файлов.
- Не использовать пользовательские кадры для обучения или сторонней передачи без отдельного согласия.

## Внешние первоисточники

- Transformers.js: https://huggingface.co/docs/transformers.js
- Qwen2.5-0.5B-Instruct: https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct
- ONNX Community conversion: https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct
- LFM2.5-VL model: https://huggingface.co/onnx-community/LFM2.5-VL-450M-ONNX
- WebGPU: https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API
- MediaDevices: https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia
- Web Speech API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API
- sherpa-onnx: https://github.com/k2-fsa/sherpa-onnx
- WebLLM: https://github.com/mlc-ai/web-llm
- Avatarz: https://github.com/payner35/avatarz
- Talking Avatar: https://github.com/InterviewFlowAI/talking-avatar
- MediaPipe Face Landmarker: https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker
- Подробное сравнение: [FACE_ANIMATION_RESEARCH_RU.md](FACE_ANIMATION_RESEARCH_RU.md)
