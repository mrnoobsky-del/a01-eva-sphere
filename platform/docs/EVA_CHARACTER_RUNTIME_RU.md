# EVA Character Runtime — интеграция с A-01 3D Platform v0.1

Дата: 14 декабря 2026  
Статус: первый программный адаптер добавлен; подключение rigged production asset и визуальная приёмка не выполнены.

## Решение

Ева использует общий runtime A-01. Приложение создаёт один `A01Platform`, передаёт его Three.js namespace, scene и GLTFLoader в `EvaCharacterRuntime`. Адаптер добавляет одну модель в существующую сцену и обновляется из уже работающего render loop.

Адаптер не создаёт второй WebGLRenderer, canvas, requestAnimationFrame, копию Three.js или отдельную сцену. Он не содержит собственную логику диалога и не генерирует геометрию персонажа.

## Реализовано

Файл: `platform/src/character-runtime.js`.

- Постоянный ID по умолчанию: `eva-character-main`.
- Асинхронная загрузка GLB через переданный GLTFLoader; повторный вызов `load()` возвращает тот же Promise.
- Добавление модели в переданную Three.js scene.
- Создание AnimationMixer и индексация клипов GLB.
- Переключение состояний с плавным cross-fade через `setState()`.
- Приём EVA FACE motion contract через `setMotionFrame()`.
- Сглаживание morph channels, применение head pose и gaze к найденным костям.
- Настраиваемые `morphMap`, `boneMap` и `clipMap`, так как имена рига должны быть подтверждены на финальном asset.
- Диагностика доступных клипов, найденных morph channels и костей.
- `dispose()` удаляет модель и освобождает принадлежащие ей геометрию, материалы и текстуры.

Экспорт адаптера: `platform/src/index.js`.

## Подключение

```js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { A01Platform, EvaCharacterRuntime } from "./src/index.js";

const platform = new A01Platform({
  THREE,
  mount: document.querySelector("#viewport"),
  background: 0xf3f5f7
});

const character = new EvaCharacterRuntime({
  THREE,
  loader: new GLTFLoader(),
  scene: platform.scene,
  url: "/assets/eva/eva_master.glb",
  characterId: "eva-character-main"
});

await character.load();
platform.setUpdate((deltaSeconds) => character.update(deltaSeconds));
platform.start();

// When the existing EVA FACE motion source is available:
// character.setMotionFrame(motionFrame);

// On teardown:
// character.dispose();
// platform.dispose();
```

Путь `/assets/eva/eva_master.glb` в примере — ожидаемый адрес будущей опубликованной сборки, не утверждение о существующем production-файле.

## Контракт и ответственность

- EVA FACE / Reaction Controller решает, что Ева делает.
- EVA FACE Motion Contract передаёт нормализованные каналы, взгляд, позу головы и состояние.
- EvaCharacterRuntime применяет эти значения к одной загруженной модели.
- A-01 Platform управляет renderer, камерой, resize, ресурсами и общим циклом.
- GLB содержит mesh, skeleton, morph targets и animation clips, созданные из одного Blender master.

Не подключать второй audio-to-face extractor к тем же каналам. Не заставлять renderer принимать решения о личности, эмоциях или содержании ответа.

## Ограничения и следующие проверки

Текущий `eva-character-main` v0.1 — процедурный blockout без humanoid skeleton, skin weights, morph targets и готовых animation clips. Поэтому адаптер пока является интеграционным каркасом: отсутствие соответствующих костей/каналов не превращается в ложное обещание анимации.

Следующий asset milestone:
1. Один Blender master с утверждённой внешностью и постоянным ID.
2. Humanoid skeleton и корректные skin weights.
3. Facial shape keys с именами, сопоставленными с EVA FACE contract.
4. Короткие клипы idle, breathing, wave, point, open-palms, nod и listening.
5. Экспорт GLB; VRM — только как дополнительный экспорт из того же master.
6. Подключение одного GLB в эту реализацию и проверка desktop/mobile.

Критерии приёмки: один renderer; одна модель на runtime; отсутствие повторной загрузки при смене состояния; плавное смешивание клипов; отсутствие конфликта animation mixer и head/gaze offsets; корректный dispose; reduced-motion и 2D fallback; проверка лицензий; измерения FPS, frame-time и памяти на реальных устройствах.

## Текущий статус

**Готово:** базовый адаптер добавлен в общий 3D-пакет и экспортируется из его публичного index.  
**Не готово:** rigged master asset, фактическая привязка имён костей/morph targets, browser acceptance и подключение к публичной EVA FACE странице.


## VRM 0.x expression bridge · 14 декабря 2026

Runtime дополнен адаптером стандартных `VRM.blendShapeMaster.blendShapeGroups`:

- При загрузке GLB/VRM-контейнера читает VRM 0.x extension из `gltf.parser.json`.
- Через `gltf.parser.associations` сопоставляет VRM `bind.mesh` со всеми Three.js primitives соответствующего glTF mesh и применяет `bind.index` / `bind.weight` к каждому подходящему `morphTargetInfluences`.
- Motion frame может передавать `expressions: { a, i, u, e, o, blink, blink_l, blink_r, joy, angry, sorrow, fun, surprised }` с весами 0–1.
- При одновременном включении групп, которые ссылаются на один morph index, применяется максимальный вес, чтобы общий blink и отдельный blink_l/blink_r не складывались выше 1.
- Диагностика сообщает список реально найденных VRM expression groups.

Пример:

```js
character.setMotionFrame({
  expressions: { a: 0.65, blink_l: 0.8, joy: 0.25 }
});
```

Это дополнительный путь для VRoid donor, а не подмена EVA FACE contract. VRM preset expressions не равны 25 независимым EVA channels; для финального лица всё равно нужны свои shape keys. Также этот bridge сам по себе не реализует MToon, SpringBone или VRM look-at — визуальная совместимость материалов и физики волос требует отдельного loader/plugin и браузерной проверки. Он использует уже существующие scene/renderer/render loop и не создаёт вторую модель.

Добавлен unit test на mesh association, expression weights и совместное использование blink morph index. Пока не заявлять прохождение CI или browser acceptance, пока GitHub Actions и реальная модель не проверены.


## VRoid eye-helper mapping · 14 декабря 2026

В проверенном VRoid Base Female humanoid map глаза ссылаются на отдельные nodes `J_Adj_L_FaceEye` и `J_Adj_R_FaceEye`, а голова — на `J_Bip_C_Head`. Runtime теперь индексирует настроенные transform nodes по имени, даже если конкретный node не помечен Three.js как `isBone`.

Для технического VRoid donor:

```js
const character = new EvaCharacterRuntime({
  THREE,
  loader: new GLTFLoader(),
  scene: platform.scene,
  url: "/assets/eva/vroid-base-female.vrm",
  boneMap: {
    head: "J_Bip_C_Head",
    leftEye: "J_Adj_L_FaceEye",
    rightEye: "J_Adj_R_FaceEye"
  }
});
```

Если задан общий `eyes` helper, он имеет приоритет. Иначе gaze offset применяется отдельно к `leftEye` и `rightEye`. Это проверка соответствия имён/узлов; реальное направление взгляда и локальные оси ещё требуется проверить визуально на загруженном файле.


## CI verification · 14 декабря 2026

GitHub Actions run #71 для commit `cbaf306112175c22e48b7de2c5f1c59fa7b83d1e` завершился успешно. Workflow `.github/workflows/a01-platform-check.yml` выполнил:
- `npm run check` — JavaScript syntax checks;
- `npm test` — platform tests, включая VRM expression mapping, VRoid head/eye mapping и GLB validator tests;
- `npm run build` — сборка web entry points.

Run: https://github.com/mrnoobsky-del/a01-eva-sphere/actions/runs/49225454413

Это подтверждает автоматические unit/build проверки программного адаптера. Это **не** подтверждает загрузку реального VRM/GLB в браузере, Blender inspection, качество skin weights или визуальную приёмку.


## VRM adapter spike · 16 декабря 2026

Отдельный адаптер добавлен в `platform/src/vrm-character-runtime.js` и экспортирован из `platform/src/index.js` как `EvaVrmRuntime`. Он не заменяет основной GLB runtime `EvaCharacterRuntime`.

### Подключение

```js
import * as THREE from "three";
import { A01Platform, EvaVrmRuntime } from "./src/index.js";
import { createEvaVrmLoader } from "./src/vrm-character-runtime.js";

const platform = new A01Platform({
  THREE,
  mount: document.querySelector("#viewport")
});

const character = new EvaVrmRuntime({
  THREE,
  scene: platform.scene,
  loader: createEvaVrmLoader(),
  url: "/assets/eva/eva_master.vrm"
});

await character.load();
platform.setUpdate(delta => character.update(delta));
platform.start();
```

### Возможности прототипа

- VRM loader plugin подключается к GLTFLoader; VRM instance берётся из `gltf.userData.vrm`.
- VRM 0.x orientation normalization выполняется через `VRMUtils.rotateVRM0`.
- Humanoid, expressions, look-at, spring bones и VRM materials обновляются через единый `vrm.update(delta)`.
- Взгляд управляется через объект-цель `vrm.lookAt.target`.
- Доступные animation clips проигрываются через Three.js AnimationMixer с cross-fade состояний.
- `getDiagnostics()` возвращает фактически обнаруженные expressions, humanoid bones, clips, look-at и spring bone manager.
- `dispose()` останавливает mixer, удаляет target и VRM scene, освобождает ресурсы через `VRMUtils.deepDispose`.

### Ограниченная карта EVA FACE → VRM

VRM presets не дают эквивалент всех 25 EVA facial channels. Начальная карта ограничена:
- `jawOpen` → `aa`;
- `mouthSmileLeft/Right` → `happy` (максимум из сторон);
- `mouthFrownLeft/Right` → `sad`;
- `eyeBlinkLeft/Right` → `blink_l/blink_r`, если эти выражения есть, иначе общий `blink`.

Все прочие каналы остаются в исходном EVA FACE contract и не имитируются неподходящими VRM presets. Прямые VRM expression values можно передавать через `setMotionFrame({ expressions })` или `setExpression(name, weight)`.

### Browser lab

`platform/vrm-lab.html` — отдельный ручной стенд. Пользователь выбирает локальный `.vrm`; файл не загружается на сервер. Стенд проверяет загрузку, presets, mouth `aa`, gaze и наличие компонентов/клипов.

### Версии и compatibility gate

- Three.js: `0.186.0`.
- `@pixiv/three-vrm`: `3.6.1`.
- Используется одна npm-копия Three.js из общего пакета.
- Эти версии находятся только в экспериментальной ветке. Не переносить их в основную ветку до CI и браузерного теста.

### Ограничения

Наличие SpringBone manager не гарантирует, что конкретная модель содержит корректно настроенные волосы. Наличие LookAt не гарантирует естественное направление глаз. Наличие клипов не гарантирует правильный retarget или отсутствие конфликтов с rig. Это проверяется на реальном VRM-файле визуально.

**Статус:** код и браузерная лаборатория добавлены в экспериментальную ветку; автоматические тесты и production browser acceptance ещё должны быть выполнены.
