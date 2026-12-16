# EVA SPHERE A-01 — единое C++ ядро

- [Единый индекс проекта](A01-UNIFIED-INDEX_RU.md)
- [Полный реестр разработок](docs/A01-UNIFIED-DEVELOPMENT-REGISTER-v0.1_RU.md)
- [Машиночитаемый системный манифест](a01-system-manifest.json)
Рабочая ветка интеграции C++20 domain core в существующую платформу EVA SPHERE A-01.

- [Архитектура Unified Core](docs/A01-CPP-UNIFIED-CORE-v0.1_RU.md)
- [План реализации](docs/A01-CPP-UNIFIED-ROADMAP-v0.1_RU.md)
- [C++ Core](core/README_RU.md)
- [Общая 3D Platform](digital-twin/platform)

## Сборка
```bash
cmake -S core -B build
cmake --build build --config Release
ctest --test-dir build --output-on-failure
```

C++ core централизует предметное состояние и команды, а Three.js r185 продолжает отвечать за браузерную 3D-графику. Интеграция всех сцен и WASM bridge — следующие этапы, не заявленные завершёнными в v0.1.
