# A-01 Digital Twin Rebuild — changelog

## 2026-12-10 — Source audit and migration map v0.1
- Проверены legacy source v4.95, platform v0.2, R-01 Genkan, 60 Spatial IDs и engineering baseline.
- Подтверждено, что `digital-twin/platform/` уже содержит единый runtime на Three.js r185 и Scene API v1.
- Зафиксировано архитектурное решение: не развивать второй независимый runtime в rebuild; интегрировать portal lifecycle в shared platform.
- Зафиксировано, что полная Dome-сцена ещё не мигрирована; текущий dome adapter в платформе упрощённый.
- Создан аудит legacy-исходников и карта всех 60 Spatial IDs.
- R-01 / Genkan определён первым полноценным интерьерным scene adapter; источник содержит вход Genkan, кухню, мебель-трансформер, инженерный шкаф, водяной узел и UI статуса.
- Уточнено, что 3D-единицы и комментарий о понижении пола не подтверждают строительные размеры.
- Браузерная и мобильная WebGL-приёмка не выполнена.

## 2026-12-10 — Rebuild architecture v0.1
- Создана изолированная ветка rebuild/scene-architecture-v0.1; main не заменялась.
- Зафиксированы программа пересборки, ворота G0–G6 и Definition of Done.
- Описан Scene Manager и переход через дверь/портал с выгрузкой исходной ячейки.
- Описан UI Shell для desktop-панелей и mobile sheet.
- Введён стандарт продуктовых сцен по образцу EVA POTATO CREAM и R-01.
- Добавлен proof of concept Atrium → R-01 → Atrium: lazy-loaded modules, общий renderer/canvas, portal prompt.
- Добавлен dispose геометрии, материалов и текстур.
- Prototype не является основной сборкой и не прошёл браузерную приёмку.


## 2026-12-10 — R-01 shared platform adapter v0.3
- Создана актуальная ветка `rebuild/scene-architecture-v0.2` непосредственно от latest `main`; v0.1 сохранена как историческая ветка.
- Перенесены документы, 60-ID migration map и Scene Portal Lab proof of concept из v0.1.
- В shared platform добавлен `scenes/r01.js` на общем Scene API v1.
- В платформенный интерфейс добавлен выбор R-01, cutaway и переключатель схематических инженерных линий.
- Обновлён platform manifest до v0.3; зарегистрирован Spatial ID A01-L03-D01.
- Добавлен паспорт R-01 с компонентным реестром, интерфейсами, рисками и verification checklist.
- Браузерная WebGL-приёмка, мобильная проверка и визуальное сравнение не выполнены.


## 2026-12-10 — Shared portals v0.4
- Added a selectable entrance portal to the Dome and a return portal to R-01.
- Added shared portal metadata, camera-distance approach threshold, portal action button and E/Enter activation.
- Added transition veil and scene swap through the existing platform renderer/canvas.
- Added a source anatomy and extraction specification for migrating the v4.95 Dome geometry into a shared-runtime adapter.
- Full v4.95 geometry migration remains pending; browser/WebGL QA and physical walking navigation are not yet verified.


## 2026-12-10 — L00 geometry migration v0.5
- Added shared-runtime L00 adapter with 12 canonical modules, sector shell/floor/roof geometry, glazed outer arc, entry openings and indicative function fixtures.
- Added L00 care gallery, service route and waste-service node IDs.
- Reworked Dome concept scale and level elevations around the v4.95 source baseline; L01–L04 remain simplified instances.
- Added canonical module catalog names and Spatial IDs for upper-level placeholders.
- Browser/WebGL and mobile QA remain pending; dimensions and systems are conceptual/TBD.


## 2026-12-10 — L01 geometry migration v0.6
- Added `scenes/l01.js` on the shared runtime with the winter garden, pond, bridge, cascade, planting, public promenade and 12 canonical module shells.
- Migrated L01 module registry IDs and added Atrium Plaza / Garden Walk route IDs.
- Replaced L01 simplified instanced placeholders in the Dome builder with the detailed concept adapter; L02–L04 remain simplified.
- Updated the platform manifest, spatial migration map, migration specification and platform README.
- Browser/WebGL, mobile and visual parity QA remain pending; all dimensions and engineering systems remain conceptual/TBD.


## 2026-12-10 — L02 service and retail migration v0.7
- Added `scenes/l02.js` with 12 canonical module shells and source-aligned half-sector rotation.
- Added indicative retail, cafe/kitchen, workshop, energy-node, mini-market, service, repair and delivery fixtures.
- Added separate Trade Street and service-corridor route markers with canonical IDs.
- Replaced L02 simplified instances in the shared Dome builder with the L02 adapter and passed the active exploded-view elevation.
- Updated platform manifest, migration map, geometry migration specification, README and changelog.
- Energy, food-service, electrical, fire, access and route details remain conceptual/TBD; browser/WebGL and mobile QA remain pending.


## 2026-12-10 — L03 residential and terrace migration v0.8
- Added shared-runtime `scenes/l03.js` with 12 canonical residential, guest, terrace and shared-lounge modules.
- Added concept apartment/guest-room furniture silhouettes, planted terrace and shared lounge fixtures.
- Added source-aligned Residential Walk and Green Boulevard route markers.
- Mounted L03 through the existing shared Dome runtime at the active exploded-view elevation; L04 remains simplified.
- Preserved R-01 as a separately streamed interior; L03-D01 remains the residential sector and portal destination.
- Updated manifest to 0.8.0, migration map and rebuild documentation.
- Browser/WebGL, mobile, visual parity and hit-testing QA remain pending; all areas, dimensions, occupancy and engineering systems remain TBD.


## 2026-12-10 — L04 control and intelligence migration v0.9
- Added shared-runtime `scenes/l04.js` with 12 canonical control, Eva digital center, observation, office, research, learning, workshop and coworking modules.
- Added illustrative operator consoles, equipment cabinets, screens, lab benches and workshop fixtures.
- Added source-aligned Management Gallery and Technical Contour route markers.
- Mounted L04 through the shared Dome runtime at the active exploded-view elevation; all five Dome levels now use dedicated concept adapters.
- Updated platform manifest to 0.9.0, migration map, README and geometry migration specification.
- Browser/WebGL, mobile, visual parity and hit-testing QA remain pending; room areas, equipment specifications and engineering systems remain TBD.


## 2026-12-10 — Static QA and interaction fixes v0.9.1
- Fixed a temporal-dead-zone runtime error in L00: `portalHalf` is now initialized before constructing the inner doorway wall segments.
- Fixed exploded-view state reset during Dome rebuild; the control now preserves and reflects the active state, supporting collapse on the next click.
- Expanded the Dome object list to all 60 modules and all 10 level route IDs.
- Removed the unused simplified module fallback from the five-level Dome loop; unsupported level values now fail explicitly.
- Confirmed the local Three.js module exists at repository-root `vendor/three/build/three.module.min.js`, matching the relative import from the platform page.
- Static source review only. Browser/WebGL, mobile-device, visual, picking and portal interaction QA remain pending.
