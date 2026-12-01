# A-01 3D Platform — начальный API v0.1

## Создание runtime

```js
import { A01Platform } from "./src/platform.js";

const platform = new A01Platform({
  THREE,
  mount: document.querySelector("#viewport"),
  background: 0xf3f5f7,
  camera: {
    fov: 45,
    near: 0.1,
    far: 2000,
    position: [8, 6, 10]
  },
  pixelRatioLimit: 2
});

// If Controls is supplied, it is constructed with (camera, renderer.domElement, controlsOptions).
// The platform applies controlsOptions to the created controls object, calls controls.update() on each animation frame and controls.dispose() on teardown.

platform.start();
```

Приложение передаёт уже загруженный namespace Three.js. Ядро не загружает зависимости из сети.

## Доступные операции

- `platform.scene` — Three.js Scene.
- `platform.camera` — PerspectiveCamera.
- `platform.renderer` — WebGLRenderer.
- `platform.start()` — запустить цикл.
- `platform.stop()` — остановить цикл.
- `platform.resize()` — пересчитать размер viewport.
- `platform.dispose()` — остановить цикл, отключить listeners и освободить ресурсы ядра.

## Интерактивные объекты

```js
platform.interactions.register(mesh, {
  id: "module-001",
  onHover: ({ object, point }) => {},
  onLeave: ({ object }) => {},
  onSelect: ({ object, point }) => {}
});
```

Метаданные объекта не являются исполняемым кодом. Идентификатор должен быть стабильным в пределах версии сцены.

## Обновление сцены

```js
platform.setUpdate((deltaSeconds, elapsedSeconds) => {
  // Проектная логика обновления кадра.
});
```

Callback должен быть коротким и не создавать крупные временные объекты на каждом кадре.

## Ограничения текущей версии

API предварительный. Контракт будет уточняться после аудита исходной A-01 v4.11.3 и первых браузерных тестов. Не считать этот каркас заменой текущего production HTML.
