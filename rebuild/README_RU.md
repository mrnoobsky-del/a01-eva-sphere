# A-01 Digital Twin Rebuild — рабочая ветка

**Ветка:** `rebuild/scene-architecture-v0.1` · **База:** main / A-01 v4.14.3  
**Статус:** архитектурное проектирование и proof of concept. Не production-релиз.

## Решение
Текущая main остаётся контрольной версией. Новая реализация создаётся изолированно, проходит функциональную и браузерную приёмку, и только затем может быть предложена к слиянию.

## Проверочный прототип
- [Scene Portal Lab](../digital-twin/rebuild/index.html) — галерея → R-01 → галерея через действие у двери.
- Один renderer/canvas, динамическая загрузка модулей сцен, общий Three.js runtime.
- Это proof of concept, не замена основной модели.

## Документы
- [Программа пересборки](docs/A01-DIGITAL-TWIN-REBUILD-PLAN-v0.1_RU.md)
- [Scene Runtime и порталы](docs/A01-SCENE-RUNTIME-AND-PORTAL-TRANSITIONS-v0.1_RU.md)
- [UI Shell и панели](docs/A01-UI-SHELL-AND-PANEL-SYSTEM-v0.1_RU.md)
- [Стандарт продуктовых модулей](docs/A01-PRODUCT-MODULE-DOCUMENTATION-STANDARD-v0.1_RU.md)
- [Changelog](../digital-twin/rebuild/CHANGELOG_RU.md)

## Источники истины
Использовать мастер-матрицу Spatial IDs, A01-MOD-ENGINEERING-BASELINE, реестр нагрузок, паспорта W-01/R-01 и документы EVA POTATO CREAM. Не переносить условные 3D-единицы в строительные размеры. Не превращать CONCEPT/TBD/SYNTHETIC в подтверждённые данные.
