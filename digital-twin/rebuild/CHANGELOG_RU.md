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
