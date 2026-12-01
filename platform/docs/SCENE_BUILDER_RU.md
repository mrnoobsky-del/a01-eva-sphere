# Scene Builder — формат сцены v1

Scene Builder переводит описание сцены из JSON в Three.js объекты. Конфигурация хранит только данные: геометрию из разрешённого списка, материал и трансформацию. Исполняемый JavaScript, произвольные импорты и HTML в конфигурации не поддерживаются.

## Поддерживаемые геометрии

- `box`: `[width, height, depth]`
- `sphere`: `[radius, widthSegments, heightSegments]`
- `cylinder`: `[radiusTop, radiusBottom, height, radialSegments]`
- `cone`: `[radius, height, radialSegments]`
- `torus`: `[radius, tube, radialSegments, tubularSegments]`

## Формат объекта

```json
{
  "id": "energy-ring",
  "name": "Энергетическое кольцо",
  "geometry": { "type": "torus", "args": [1.35, 0.055, 12, 64] },
  "material": {
    "color": "#55b89a",
    "metalness": 0.5,
    "roughness": 0.24,
    "transparent": false,
    "opacity": 1
  },
  "transform": {
    "position": [0, 0.8, 0],
    "rotation": [1.5708, 0, 0],
    "scale": [1, 1, 1]
  }
}
```

Все вращения задаются в радианах. Позиция, вращение и масштаб — массивы из трёх конечных чисел. Цвет может быть CSS-строкой или числом. Metalness, roughness и opacity должны быть в диапазоне 0–1. ID объектов уникальны.

## API

```js
import { SceneBuilder, validateSceneConfig } from "../src/index.js";

const builder = new SceneBuilder(THREE, { name: "My Scene" });
builder.load(sceneConfig);
platform.scene.add(builder.root);

builder.addObject({
  id: "test-box",
  geometry: { type: "box", args: [1, 1, 1] },
  transform: { position: [2, 0.5, 0] },
  material: { color: "#dce6ec" }
});

builder.updateObject("test-box", {
  transform: { position: [3, 0.5, 0] },
  material: { color: "#55b89a" }
});

const savedConfig = builder.serialize();
builder.removeObject("test-box");
builder.dispose();
```

- `validateSceneConfig(config)` — проверка версии, ID, геометрий, материалов и трансформаций.
- `addObject(config)` — добавить mesh.
- `updateObject(id, patch)` — обновить имя, материал и трансформацию.
- `removeObject(id)` — удалить объект и освободить его geometry/material.
- `getObject(id)` — получить mesh.
- `listObjects()` — получить копию списка конфигураций.
- `serialize()` — экспортировать JSON-совместимую конфигурацию.
- `load(config, { replace = true })` — загрузить сцену.
- `clear()` / `dispose()` — удалить объекты и освободить ресурсы.

## Безопасность и ограничения

JSON считается недоверенными данными. Builder не выполняет код из конфигурации и не поддерживает имена классов Three.js, eval, сетевые загрузки, пользовательские шейдеры или произвольные URL. Загружаемые GLB/GLTF-модели будут отдельным адаптером с ограничениями размера и проверкой источника.

В v1 не реализованы иерархические parent-child трансформации, физика, CSG, редактор UV и сохранение файлов на сервере. Текущая версия — редактор базовых геометрических блоков и данных сцены.
