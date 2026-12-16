# A-01 Unified C++ — план реализации

## v0.1 — выполнено в коде
- [x] C++20 core library.
- [x] Концептуальная модель 5 × 12.
- [x] Стабильные module IDs.
- [x] Режимы цифрового двойника.
- [x] Контракт сенсорных значений и evidence levels.
- [x] CLI и CTest.
- [ ] CI build/test — ожидает выполнения workflow.

## v0.2 — Canonical data registry
- Импортировать OLF-05 crosswalk и 60-space registry без переименования ID.
- JSON Schema для сцен, модулей, зон, датчиков и evidence.
- Единый каталог GLB/GLTF/VRM и CAD asset IDs.

## v0.3 — Runtime bridge
- Стабильный C ABI, Emscripten target.
- Browser bindings, DTO versioning и contract tests.

## v0.4 — Scene consolidation
- Dome / A-01 primary scene.
- Campus / Park / Yard / Dolka как scene adapters.
- Общие renderer, camera, controls, picking, LOD и disposal.
- Удалять дублирующие render loops только после регрессионной проверки.

## v0.5 — Eva character
- VRM/GLB manifest и asset validation.
- Единый runtime персонажа и анимаций.
- Камера по плечи, portrait framing.
- Локальные fallback assets и корректное состояние загрузки.

## v0.6 — EMS and infrastructure
- EMS adapters; energy, water, food, mobility, olfactory scenarios.
- Источник, единицы, timestamp, quality и evidence для каждого значения.
- Статус безопасности только с утверждёнными порогами и независимой проверкой.

## v1.0 — Release gate
- Native + WASM build, CI matrix.
- Desktop/mobile acceptance.
- Performance/memory budgets.
- Полная документация и release notes.
