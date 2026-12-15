# EVA FACE / EVA STUDIO

## Основные точки входа

- [EVA STUDIO — A-01 Character Lab](./eva-studio.html) — локальная загрузка GLB/GLTF, ракурсы, клипы, emotion presets, morph sliders и диагностика.
- [EVA FACE — архитектура realtime renderer](../../docs/EVA-FACE-REALTIME-NEURAL-RENDERER-v0.1_RU.md).
- [EVA STUDIO — утверждённый character brief](../../docs/EVA-STUDIO-A01-CHARACTER-BRIEF_RU.md).
- [Character rig contract](../../character/rig/README.md).
- [Eva Character Runtime](../../platform/src/character-runtime.js).

## Статус

EVA STUDIO preview — готовая оболочка просмотра и первичной проверки загружаемого GLB. Production-модель по утверждённому референсу пока не создана. До появления Blender master и экспортированного GLB лаборатория показывает нейтральную сцену и не выдаёт отсутствие рига/морфов за готовую функциональность.

Единый asset pipeline: character/eva_master.blend → character/eva_master.glb → EvaCharacterRuntime → A-01 / EVA FACE.
