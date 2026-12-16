# A-01 Unified C++ Core — архитектура объединения
**Редакция:** 0.1.0 · **Дата:** 16 декабря 2026 года  
**Статус:** первый компилируемый каркас реализован; интеграция существующих подсистем выполняется поэтапно.

## 1. Цель
Свести разработки EVA SPHERE A-01 к единой архитектуре, реестру идентификаторов, контракту состояния и одному 3D runtime. C++ становится доменным ядром и основой нативной/WASM логики. Существующие сцены, модели, документы и UI сохраняются как подключаемые подсистемы и источники данных.

Это не означает переписывание всей графики на C++. WebGL-рендеринг остаётся на Three.js r185: renderer, camera, picking, LOD, InstancedMesh, адаптивное качество и мобильное управление.

## 2. Архитектура
```text
A-01 APPLICATION SHELL (Desktop / Mobile / Web / Native tools)
                         |
                Integration Bridge
                 JSON schema / C ABI
                         |
                A-01 C++ DOMAIN CORE
       Registry | State | Commands | Validation
          Evidence levels | Scenario coordination
                         |
       +-----------------+-------------------+
       |                 |                   |
   DIGITAL TWIN        EVA AI               EMS
   5 levels / 60       VRM / GLB            air / light /
   conceptual modules  interaction          sound / sensors
       |                 |                   |
   CAMPUS / PARK      EXPERIENCE           ENERGY / WATER /
   DOLKA / MODNET     NUTRITION             FOOD / MOBILITY
       |
   Three.js r185 Shared 3D Platform
   One renderer / one canvas / scene adapters
```

## 3. Существующие активы и правила
| Подсистема | Существующая база | Правило интеграции |
|---|---|---|
| Shared 3D | `digital-twin/platform`, Three.js r185 | Один renderer, scene adapters |
| Dome / Digital Twin | `digital-twin/`, v4.x, 5 уровней / 60 модулей | Каноническая сцена, без дублирования геометрии |
| Campus / Park / Yard | `platform/scenes`, masterplans, campus docs | Сцены в том же runtime |
| EMS | `ems/`, ENV-00…07 | Поток значений с source/evidence |
| OLF-05 | `data/a01-olfactory-spatial-crosswalk-v0.1.json`, schemas, validator | Сохранить ID зон и валидируемый crosswalk |
| Eva character | `character/manifest.json`, rig contracts, VRM/GLB pipeline | Единый character adapter; не подменять production модель блок-аутом |
| Energy / water / food | `docs/A01-ENERGY-*`, `docs/A01-NUTRIENT-CUP-*` | Реестры и сценарии без выдуманной телеметрии |
| Mobility / MODNET | `docs/A01-MOBILITY-*`, `docs/A01-MODNET-*` | Сценарные адаптеры и общие ID |
| Public experience | `docs/A01-PUBLIC-EXPERIENCE-*` | Один responsive shell: панель справа на ПК, снизу на телефоне |

## 4. Реализовано в C++ Core v0.1
- Реестр 60 концептуальных слотов на пяти уровнях.
- ID `A01-Lxx-Mxx`, поиск по ID.
- Режимы overview, exterior, interior, section, walk.
- Приём/обновление сенсорных значений и валидация обязательных полей/конечности чисел.
- Evidence levels proposed / simulated / observed / verified.
- CLI и CTest без сторонних библиотек.

Это стартовая абстракция, не замена полного OLF-05/60-space registry. При интеграции приоритет у канонических ID действующих JSON и документов.

## 5. Достоверность и безопасность
- proposed — проектное предложение;
- simulated — модельное или демонстрационное значение;
- observed — измерение с источником, но без автоматического признания точности;
- verified — проверенное значение с документированным методом, калибровкой и ответственным контуром.

Не выводить статус «безопасно» только из наличия сенсора. В v0.1 нет сертифицированных порогов, калибровок, BMS, пожарной автоматики и независимого safety controller. Цифровой двойник не управляет физическим зданием.

## 6. Граница C++ / Three.js
C++ владеет доменной логикой и валидируемым состоянием. Three.js владеет визуальным представлением. Bridge передаёт versioned DTO и команды. Сцены не создают собственный renderer или независимый animation loop.

Цель компиляции ядра — native C++20 и WebAssembly через Emscripten. WASM не объявляется готовым до появления ABI, bindings, сборки и browser tests.

## 7. Миграция
1. C++ core и CI.
2. Импорт OLF-05, EMS, character, module catalog через schemas.
3. C ABI / WASM bindings и browser bridge.
4. Dome v4.x в shared runtime.
5. Campus, Park, Yard и modular dolka.
6. EVA character runtime: согласованная VRM/GLB, portrait framing, мимика, жесты, языковой интерфейс.
7. EMS, energy, water, nutrition, mobility с provenance.
8. Desktop/mobile acceptance, lifecycle, memory, frame-time и безопасность данных.

## 8. Не заявляется готовым
Не выполнены перенос всех артефактов в C++, production-геометрия всех сцен в одном native executable, WASM bindings, BMS/EMS реального объекта, hardware drivers, safety certification и физическая приёмка.
