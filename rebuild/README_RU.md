# A-01 Digital Twin Rebuild — рабочая ветка

**Ветка:** `rebuild/scene-architecture-v0.1`  
**База:** текущий `main`, A-01 v4.14.3  
**Статус:** архитектурное проектирование и подготовка новой реализации. Не production-релиз.

## Решение

Не переписывать и не заменять текущую `main` сразу. Она остаётся контрольной и доступной версией. Новая реализация создаётся изолированно в этой ветке, проходит функциональную и браузерную приёмку, затем может быть предложена к слиянию.

## Документы

- [Программа пересборки](docs/A01-DIGITAL-TWIN-REBUILD-PLAN-v0.1_RU.md)
- [Архитектура сцен и переходов через двери](docs/A01-SCENE-RUNTIME-AND-PORTAL-TRANSITIONS-v0.1_RU.md)
- [Спецификация интерфейса и панелей](docs/A01-UI-SHELL-AND-PANEL-SYSTEM-v0.1_RU.md)
- [Система продуктовых паспортов и 3D-модулей](docs/A01-PRODUCT-MODULE-DOCUMENTATION-STANDARD-v0.1_RU.md)

## Исходные проектные документы

Новая реализация обязана сверяться с:
- `docs/A01-MASTER-PROJECT-PACKAGE-v0.1_RU.md`
- `docs/A01-MASTER-SPACES-SYSTEMS-MATRIX-v0.1_RU.csv`
- `docs/A01-MOD-ENGINEERING-BASELINE-v0.1_RU.md`
- `docs/A01-MOD-LOAD-REGISTER-v0.1_RU.csv`
- паспортами W-01, R-01 и EVA POTATO CREAM;
- существующей общей 3D-платформой `digital-twin/platform/`.

Ни один числовой инженерный параметр не переносится из условной 3D-геометрии как реальный размер или расчётная нагрузка.
