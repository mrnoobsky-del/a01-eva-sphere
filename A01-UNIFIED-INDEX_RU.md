# EVA SPHERE A-01 — единый индекс проекта

**Каноническая ветка:** `main`  
**Текущая редакция ядра:** C++ Core 0.1.0  
**Назначение:** единая точка входа в код, 3D-сцены, инженерные документы, данные, персонажа Еву и экспериментальные ветки.

## Основные разделы

| Направление | Каноническое расположение |
|---|---|
| C++ доменное ядро | [core/](core/), [архитектура](docs/A01-CPP-UNIFIED-CORE-v0.1_RU.md) |
| План перехода | [Roadmap](docs/A01-CPP-UNIFIED-ROADMAP-v0.1_RU.md) |
| Реестр всех разработок | [Development Register](docs/A01-UNIFIED-DEVELOPMENT-REGISTER-v0.1_RU.md) |
| Цифровой двойник Сферы | [digital-twin/](digital-twin/) |
| Общая 3D-платформа | [platform/](platform/) и [digital-twin/platform/](digital-twin/platform/) |
| Сцены, объекты и модули | [spheres/](spheres/), [geometry/](geometry/), [components/](components/), [cad/](cad/) |
| Ева — модель и риг | [character/](character/), [EVA FACE bridge](eva-face/) |
| EMS и среда | [ems/](ems/), [документация ENV](docs/) |
| Запахи и пространственные профили | [data/](data/), [schemas/](schemas/) |
| Энергия, вода, питание, мобильность | [docs/](docs/), [lunar/](lunar/) |
| Сценарий размещения A-01 | [Советская, 201 — интеграция канонического цифрового двойника](platform/yard-sovetskaya-201.html), [спецификация v0.2](docs/A01-URBAN-YARD-SOVETSKAYA-201-v0.1_RU.md) |
| Открытые выпуски и исследования | [releases/](releases/), [labs/](labs/) |
| Стандарты и бренд | [standards/](standards/), [brand/](brand/) |

## Принцип единого A-01

1. `main` — единственный канонический источник опубликованного состояния.
2. C++ Core владеет доменной логикой, состоянием, командами и валидацией.
3. Three.js r185 Shared 3D Platform владеет WebGL renderer, камерой, picking, LOD и отображением сцен.
4. Dome, Campus, Park, Yard, Dolka и другие пространства подключаются как scene adapters к одному runtime.
5. Ева — один персонаж с одним master asset и одним runtime; GLB — основной формат, VRM — дополнительный формат совместимости.
6. EMS, OLF, энергия, вода, питание и мобильность подключаются через версионированные данные и адаптеры.
7. Уровень доказательности данных никогда не повышается автоматически.

## Текущий статус

C++ Core 0.1.0 уже влит в `main`; локальная сборка и тесты прошли, GitHub Actions matrix Windows/Linux/macOS завершился успешно. Полный перенос legacy-сцен, WASM bridge и browser acceptance остаются следующими этапами. См. [реестр разработок](docs/A01-UNIFIED-DEVELOPMENT-REGISTER-v0.1_RU.md).
