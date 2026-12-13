# EVA FACE — Real-Time Neural Face Renderer v0.1

Дата: 13 декабря 2026  
Статус: архитектурное решение и motion-output прототип. AvatarZ пока не подключён к основной странице.

## Цель
Разделить систему на два слоя:
1. Eva Motion Engine определяет действие: моргание, взгляд, эмоцию, артикуляцию, поворот головы.
2. Face Renderer превращает эти команды в непрерывное объёмное движение и изображение лица.

Основной runtime — real-time GPU rendering, а не генерация отдельного видеоролика на каждую реакцию. Видео-генерацию можно исследовать отдельно, но она не должна быть обязательной для диалога.

## Что уже есть в EVA FACE 0.8.2
- Состояния интерфейса и реакции.
- Базовая мимика, взгляд и сглаживание.
- Внешний вход blendshape-подобных параметров.
- Локальный аудио-прототип через Web Audio API.
- Основной визуализатор всё ещё процедурный 2D; он не даёт объёмной деформации кожи и фотореалистичного освещения.

## Выбранный кандидат: AvatarZ
Upstream: https://github.com/payner35/avatarz

По README и исходникам AvatarZ предоставляет:
- browser runtime на TypeScript / WebGL;
- аудиоисточник через Web Audio AudioNode;
- neural wav2arkit extractor с 52 ARKit-каналами, заявлено 30 fps;
- более лёгкие headaudio и formant варианты;
- Life layer: моргание, взгляд, брови, движение головы, дыхание, глотание и эмоции;
- Gaussian splat, GLB с ARKit morph targets, VRM и sprite renderers;
- motion recorder и инструменты оценки движения.

### Ограничения, подтверждённые upstream
- README указывает около 500 ms audible delay для neural extractor и около 100 ms для classifier fallback.
- Модель neural extractor около 101 MB плюс runtime assets.
- Upstream сообщает о тестировании на M-series Mac в Chrome; Safari, Firefox и телефоны не протестированы.
- Лицензия кода заявлена MIT, но отдельные модели/зависимости имеют отдельные лицензии.
- Демо-головы не имеют полностью подтверждённой production-лицензии; для Евы нужен собственный или юридически очищенный asset.
- Публичный API не содержит метода передачи внешнего per-frame motion frame. Он предоставляет state, emotion, webcam attention, audio extractor и renderer.

## Интеграционная схема
EVA dialog/reaction logic → Eva Motion Engine → EvaFaceMotion output contract → EvaAvatarZBridge → AvatarZ external-motion extension → Gaussian/GLB renderer → EVA-owned head asset.

## EVA FACE 0.9.0 output API
`window.EvaFaceMotion.subscribe(callback)` публикует уже сглаженные значения:
- timestamp;
- normalized ARKit-like channels, доступные текущему лицевому движку;
- validChannels — явный список реально предоставляемых каналов;
- gaze vector;
- head pose;
- state и emotion.

Остальные ARKit-каналы не выдаются за распознанные. Поток работает локально и не отправляет данные в сеть.

## Необходимое расширение AvatarZ
Bridge требует целевой renderer с методом `setExternalMotionFrame(frame)` и опциональным `clearExternalMotionFrame()`. В upstream такого публичного метода сейчас нет. Нужна небольшая собственная extension/fork на уровне Life:
- нормализация и ограничение значений;
- смешивание внешних каналов с idle-life;
- приоритет внешнего взгляда и head pose без конфликта с морганием;
- timestamp и защита от устаревших кадров;
- плавный возврат к idle;
- отсутствие monkey-patching приватных полей.

Не запускать второй audio-to-face extractor, если Eva Motion Engine уже формирует артикуляцию. AvatarZ в целевой архитектуре прежде всего renderer; повторный анализ звука можно отключить.

## Права на модель Евы
Не использовать случайную демо-голову в публичной версии. Production asset должен быть создан для Евы или лицензирован с правами на изменение и распространение. Зафиксировать автора, источник, лицензию и разрешение на публикацию.

## Критерии допуска
1. External frame extension без приватных monkey patches.
2. Естественная мимика без резких скачков и uncanny valley.
3. Измеренные FPS, frame-time p50/p95, audio-to-mouth sync, память и GPU.
4. Проверка Chrome, Firefox, Safari, Android и iOS.
5. Понятный reduced-motion режим и рабочий 2D fallback.
6. Подтверждённые права на голову и все runtime assets.

## Решение
Продолжить AvatarZ как отдельную экспериментальную renderer-ветку. Не заменять основной EVA FACE, пока не пройдены технические, визуальные, производительные и лицензионные проверки.

## Источники
- https://github.com/payner35/avatarz
- https://github.com/payner35/avatarz/blob/main/src/types.ts
- https://github.com/payner35/avatarz/blob/main/src/index.ts
- https://github.com/payner35/avatarz/blob/main/src/render/glb.ts
- https://github.com/payner35/avatarz/blob/main/src/render/splat.ts
- https://developer.apple.com/documentation/arkit/arfaceanchor/blendshapes
