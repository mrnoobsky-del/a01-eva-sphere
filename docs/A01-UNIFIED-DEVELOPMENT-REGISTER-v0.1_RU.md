# A-01 — реестр разработок и план объединения

**Дата аудита:** 16 декабря 2026  
**Каноническая ветка:** `main`  
**Канонический репозиторий:** `mrnoobsky-del/a01-eva-sphere`  
**Статус:** реестр зафиксирован; выборочная миграция экспериментальных веток продолжается.

## 1. Зачем нужен реестр

В репозитории накоплены цифровой двойник, сцены, 3D-платформа, инженерные спецификации, персонаж Ева, EMS, сенсорные схемы, энергетика, питание, мобильность и несколько экспериментальных веток. Нельзя объединять их механическим копированием: некоторые ветки сильно отстают от main, содержат разные версии Three.js или незавершённые прототипы.

Этот документ задаёт единый порядок: сохранить все источники, определить владельца каждого слоя, переносить изменения выборочно и не создавать параллельные runtime.

## 2. Канонические подсистемы в main

| Подсистема | Текущие исходники | Роль в едином A-01 |
|---|---|---|
| C++ Core 0.1.0 | `core/` | Доменное ядро, состояние, команды, валидация, тесты |
| Shared 3D Platform | `platform/`, `digital-twin/platform/` | Единый WebGL runtime на Three.js r185 |
| Digital Twin / Dome | `digital-twin/`, `releases/` | Главная архитектурная сцена; пять уровней и концептуальные модули |
| Sphere registry | `spheres/a01/sphere.json`, `spheres/catalog.json`, `schemas/sphere-manifest.schema.json` | Паспорт Сферы и каталог типологий |
| Geometry / CAD | `geometry/`, `cad/freecad/`, `components/` | Параметры оболочки, кассеты, производственные эскизы |
| Eva character | `character/manifest.json`, `character/rig/` | Один master asset, rig contract и валидация |
| EVA FACE | `eva-face/eva-avatarz-motion-bridge.js` | Мост движения/мимики персонажа |
| EMS | `ems/`, `docs/A01-ENV-*` | Модель среды и будущие адаптеры измерений |
| OLF-05 | `data/a01-olfactory-spatial-crosswalk-v0.1.json`, `schemas/a01-olfactory-*` | Пространственные профили и проверка crosswalk |
| Energy / water / nutrition | `docs/A01-ENERGY-*`, `docs/A01-NUTRIENT-*`, `docs/A01-WPT-*` | Ресурсные системы и сценарии |
| Mobility / MODNET | `docs/A01-MOBILITY-*`, `docs/A01-MODNET-*` | Транспорт, мобильная энергетика, модульная сеть |
| Campus / Park / Yard | `platform/`, `digital-twin/`, `docs/A01-CAMPUS-*`, `docs/A01-PARK-*` | Дополнительные пространства на общем runtime |
| Lunar / AIR-01 | `lunar/air-01/` | Отдельная исследовательская ветка ресурсных и воздушных систем |
| Living World | `digital-twin/modules/`, см. экспериментальную ветку ниже | Персонажи-компаньоны и живая среда |
| Brand / standards | `brand/`, `standards/` | Визуальные правила, доступность и системные стандарты |

## 3. Сценарий размещения A-01 — Советская, 201\n\nРедакция 0.1 с типовым благоустройством не является эталонным образом A-01: она не показывала умный купол и накопленные разработки проекта. В редакции 0.2 страница [platform/yard-sovetskaya-201.html](../platform/yard-sovetskaya-201.html) использует каноническую 3D-модель [digital-twin/model.html](../digital-twin/model.html) через same-origin iframe. В качестве источника геометрии и интерактивности остаётся одна существующая модель; второй renderer и параллельная геометрия купола не создаются. Спецификация: [A01-URBAN-YARD-SOVETSKAYA-201-v0.1_RU.md](A01-URBAN-YARD-SOVETSKAYA-201-v0.1_RU.md), редакция 0.2. Советская, 201 — сценарий размещения, не геодезическая модель участка.\n\n## 4. Экспериментальные ветки, которые нельзя потерять

Эти ветки содержат полезные разработки, но не являются частью текущего main. Их нельзя автоматически считать production-ready.

### EVA Character Tech Stack
Ветка: [eva-character-tech-stack](https://github.com/mrnoobsky-del/a01-eva-sphere/tree/eva-character-tech-stack)  
Последний известный head: `1531c6a49a1f8e1f4a00250cdfaf139328b4d418`.

Содержит VRM runtime, character runtime, EVA Studio, portrait camera, мобильный чат, автоопределение языка, изолированную Vite-сборку и инструкции публикации. В документации ветки отмечено, что публичная загрузка `/eva-master.glb` не была подтверждена, а браузерная приёмка с реальной VRM-моделью не завершена.

**Интеграционный блокер:** эта ветка меняет Three.js с r185 на r186 и добавляет `@pixiv/three-vrm 3.6.1`. Не переносить package.json целиком до проверки совместимости и исключения второй копии Three.js. Сначала перенести безопасные исправления и пройти platform tests.

### EVA A-01 3D Character Studio
Ветка: [feature/eva-a01-3d-character-studio](https://github.com/mrnoobsky-del/a01-eva-sphere/tree/feature/eva-a01-3d-character-studio)  
Последний известный head: `54b7ccf795a8afc9c8fc58ef8781a143725a6de1`.

Содержит React/Three Studio, геометрию, палитру, позы, reference sheet и preview. Ветка diverged относительно main; переносить полезные UI/визуальные решения после проверки с единым Eva runtime.

### Unified Digital Twin v4.15
Ветка: [integration/a01-v4.15.0-unified](https://github.com/mrnoobsky-del/a01-eva-sphere/tree/integration/a01-v4.15.0-unified)  
Последний известный head: `812173ab9e7430715b77f5afb97dd29cc5058cba`.

Содержит объединённую HTML-сборку v4.15.0 и release notes. Ветка сильно diverged относительно main; использовать как источник сцены и интерфейсных решений, не заменять ею main без регрессионной проверки.

### EMS Modular Habitat Network
Ветка: [feature/ems-modular-habitat-network-v0.1](https://github.com/mrnoobsky-del/a01-eva-sphere/tree/feature/ems-modular-habitat-network-v0.1)  
Последний известный head: `e1c48d9c298d7d984172a98c9ee186c6ed8cea8f`.

Содержит EMS masterplan, modular habitat network, digital twin integration и rendering/light transfer. Выборочно перенести документы и модель данных; не объявлять реальные системы подключёнными.

### Product Consolidation
Ветка: [integration/a01-product-consolidation-v1](https://github.com/mrnoobsky-del/a01-eva-sphere/tree/integration/a01-product-consolidation-v1)  
Последний известный head: `c4cd2b79510009659d4062e2d84f4cdefc988897`.

Содержит аудит репозитория, decision records, evidence register и план продуктовой консолидации. Использовать как материал для ADR и единого реестра решений.

### Living World
Ветка: [feature/living-world-v0.1](https://github.com/mrnoobsky-del/a01-eva-sphere/tree/feature/living-world-v0.1)  
Последний известный head: `bc829c10fe3b2d866b7779d5967b2039f90c0b1b`.

Содержит companion AI, motion, registry и интеграционный пример. Сильно отстаёт от main; переносить отдельные модули после проверки лицензий, API и совместимости с EVA FACE.

## 5. Единые архитектурные правила

- Один канонический репозиторий и одна опубликованная ветка main.
- Один C++ domain core; никаких параллельных бизнес-правил в разных HTML-сборках.
- Один Three.js runtime, один renderer, один render loop на приложение.
- Все сцены подключаются адаптерами; адаптер не владеет renderer.
- Один Eva master asset; GLB — основной runtime формат, VRM — дополнительный.
- Идентификаторы модулей, зон, персонажей и сенсоров стабильны и версионируются.
- Каждый показатель содержит source, unit, timestamp/age и evidence level.
- proposed/simulated не выдаются за observed/verified.
- Legacy HTML остаётся compatibility/release asset до завершения миграции, а не превращается автоматически в новый источник истины.

## 6. Очерёдность интеграции

1. **v0.1 — C++ Core:** уже добавлен в main; CMake, CLI, 60 концептуальных слотов, команды, sensor input contract.
2. **v0.2 — Master data:** импортировать sphere manifest, OLF-05 и реестр 60 помещений в единый versioned registry без переименования ID.
3. **v0.3 — Bridge:** C ABI, JSON DTO, Emscripten/WASM, contract tests.
4. **v0.4 — 3D runtime:** подключить Dome v4.x, Campus, Park, Yard и Dolka как сцены общего Three.js runtime.
5. **v0.5 — Eva:** перенести portrait/mobile/language improvements, проверить VRM dependency compatibility, загрузить реальный rigged asset, сохранить единый runtime.
6. **v0.6 — EMS/resources:** EMS, OLF, energy, water, food, mobility и MODNET адаптеры.
7. **v1.0 — acceptance:** native/WASM, browser, Windows/Linux/macOS, desktop/mobile, memory/frame-time, accessibility, asset/license audit.

## 7. Статус проверки C++ Core 0.1.0

- Локальная CMake Release-сборка: успешно.
- Локальный CTest: 1/1 тест пройден.
- GitHub Actions: Ubuntu, Windows и macOS — все три job завершились успешно.
- Pull Request #44 объединён в main.
- Это подтверждает только C++ foundation; не означает завершение интеграции всех сцен, модели Евы или физической инфраструктуры.
