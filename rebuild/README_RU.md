# A-01 Digital Twin Rebuild — рабочая ветка

**Ветка:** `rebuild/scene-architecture-v0.2` · **База:** main / A-01 v4.95 source audit  
**Статус:** архитектурное проектирование и proof of concept. Не production-релиз.

## Решение
Текущая main остаётся контрольной версией. Новая реализация создаётся изолированно, проходит функциональную и браузерную приёмку, и только затем может быть предложена к слиянию.

## Проверочный прототип
- [Scene Portal Lab](../digital-twin/rebuild/index.html) — галерея → R-01 → галерея через действие у двери.
- Один renderer/canvas, динамическая загрузка модулей сцен, общий Three.js runtime.
- Это proof of concept, не замена основной модели.

## Документы
- [Программа пересборки](docs/A01-DIGITAL-TWIN-REBUILD-PLAN-v0.1_RU.md)
- [Аудит legacy-исходников](docs/A01-LEGACY-SOURCE-AUDIT-v0.1_RU.md)
- [Карта миграции 60 Spatial IDs](docs/A01-SPATIAL-MIGRATION-MAP-v0.1_RU.csv)
- [Scene Runtime и порталы](docs/A01-SCENE-RUNTIME-AND-PORTAL-TRANSITIONS-v0.1_RU.md)
- [UI Shell и панели](docs/A01-UI-SHELL-AND-PANEL-SYSTEM-v0.1_RU.md)
- [Стандарт продуктовых модулей](docs/A01-PRODUCT-MODULE-DOCUMENTATION-STANDARD-v0.1_RU.md)
- [Changelog](../digital-twin/rebuild/CHANGELOG_RU.md)

## Вывод аудита
В репозитории уже есть общая платформа `digital-twin/platform/` v0.2 на Three.js r185: один renderer/canvas/camera/scheduler и Scene API v1. Её следует сделать единственной основой runtime. Scene Portal Lab остаётся временным proof of concept для lifecycle порталов; не нужно поддерживать второй движок.

Полная Dome-сцена v4.95 ещё не мигрирована в платформу. R-01 / Genkan уже существует отдельным HTML-источником и должен стать независимым адаптером `createScene(context)`. 60 Spatial IDs сохранены в отдельной карте миграции.

## Источники истины
Использовать мастер-матрицу Spatial IDs, A01-MOD-ENGINEERING-BASELINE, реестр нагрузок, паспорта W-01/R-01 и документы EVA POTATO CREAM. Не переносить условные 3D-единицы в строительные размеры. Не превращать CONCEPT/TBD/SYNTHETIC в подтверждённые данные.

## Актуальная база и первый перенесённый модуль
Ветка v0.2 создана от актуальной `main`, чтобы включить существующую shared platform v0.2. В `digital-twin/platform/` добавлены адаптеры R-01 / Genkan и уровней L00–L03: `scenes/r01.js`, `scenes/l00.js`–`scenes/l03.js`. L00–L03 имеют детальную концептуальную геометрию; L04 остаётся упрощённым уровнем. В платформе доступны переключение сцены R-01, выбор компонентов, cutaway и схема инженерных линий.

- [Паспорт R-01 / Genkan](docs/A01-MOD-R01-GENKAN-RESIDENTIAL-MODULE-v0.1_RU.md)
- [Общая платформа](../digital-twin/platform/)

## Миграция L03 — v0.8
- [Адаптер L03](../digital-twin/platform/scenes/l03.js) — 12 жилых/гостевых модулей, зелёная терраса, общая гостиная, жилая аллея и зелёный бульвар.
- R-01 остаётся отдельной потоковой интерьерной сценой; L03-D01 отображается как сектор жилого уровня и сохраняет отдельный входной портал.
- Площадь, планировки, вместимость, доступность, конструкции и инженерные параметры — TBD.

## Текущий статус проверки
Структура и ключевые исходники изучены через GitHub. Браузерный запуск, WebGL, визуальное сравнение и тесты на реальных ПК/телефонах не выполнены. Эта ветка не является production-релизом.
