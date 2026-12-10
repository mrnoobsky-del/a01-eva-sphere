# EVA Sphere A-01 · Shared 3D Platform v0.2

**Статус:** архитектурный прототип общей 3D-платформы. Не production-релиз.

## Запуск

Платформа использует локальную копию Three.js r185 из существующего каталога:

\`vendor/three/build/three.module.min.js\`

Из корня репозитория запустите HTTP-сервер:

\`\`\`bash
python -m http.server 8000
\`\`\`

Откройте \`http://localhost:8000/digital-twin/platform/\`.

Не открывайте страницу через \`file://\`: браузеру нужен HTTP-контекст для ES-модулей и JSON-манифеста.

## Запуск в Windows без ручного ввода команд

1. Скачайте **весь репозиторий** через GitHub → Code → Download ZIP и распакуйте архив.
2. Откройте папку `digital-twin/platform`.
3. Дважды щёлкните `OPEN-LOCAL.bat`.
4. Браузер откроет `http://localhost:8000/digital-twin/platform/`. Окно консоли с сервером оставьте открытым; для остановки нажмите Ctrl+C.

Важно: отдельный HTML-файл нельзя запускать двойным щелчком. Ему нужны соседний модуль `scenes/campus.js` и локальная библиотека `vendor/three/build/three.module.min.js`, а ES-модули браузер блокирует на `file://`. Скачивайте весь репозиторий, не один HTML.

## Общий runtime

- Один \`THREE.WebGLRenderer\` на всё приложение.
- Одна общая камера и один canvas.
- Один общий requestAnimationFrame scheduler.
- Единый корневой контейнер, который очищается при смене сцены.
- Общий \`Map\` реестра объектов со стабильными ID и метаданными.
- Raycaster для выбора объектов и отдельных экземпляров \`InstancedMesh\`.
- Локальный Three.js r185; отдельные сцены не импортируют собственную копию и не создают renderer.

## Scene API v1

Адаптер сцены создаётся функцией \`createScene(context)\` и возвращает объект со следующими полями:

- \`apiVersion\`, \`id\`, \`title\`, \`intro\` — паспорт сцены;
- \`home\`, \`list\`, \`metrics\` — начальная камера, список зон и иллюстративные показатели;
- \`update(deltaSeconds, timestamp)\` — обновление состояния сцены из общего цикла;
- \`isRunning()\` — требуется ли непрерывный кадр для анимации;
- \`actions\` — команды, доступные общему интерфейсу;
- \`getState()\` и дополнительные запросы метаданных;
- \`dispose()\` — остановка активности перед удалением объектов.

Контекст передаёт общие \`THREE\`, \`scene\`, \`root\`, \`renderer\`, \`registry\` и \`invalidate()\`. Сцена должна добавлять все свои объекты только внутрь переданного \`root\` и не создавать собственный \`WebGLRenderer\`, камеру управления или цикл рендеринга.

## Retail Campus — реальный адаптер v0.2

\`scenes/campus.js\` переносит более подробную геометрию из предоставленного исходника Retail Campus A-01 v0.1.0 на общий renderer. Сохранены:

- 15 функциональных зон с постоянными ID и карточками;
- площадка, гипермаркет, сервисный блок, Pickup Hub и Food & Rest;
- четыре парковочные секции и три сравниваемых варианта кровли: навес, шелтер и купол;
- Retail Walk, Retail Commons, Family Pocket и доступные маршруты;
- EV & Mobility, логистика, пожарные/аварийные проезды и гидранты;
- отдельные слои SITE, MOBILITY, ARCH, COMMONS, SYSTEMS и FLOW;
- 11 движущихся по модельным маршрутам автомобилей и отдельный экземпляр для Click & Collect;
- 44 упрощённых экземпляра посетителей;
- демонстрационная выдача заказа с этапами, счётчиком завершённых заказов;
- дневной/ночной режим, время суток и зимняя визуализация со снегом.

Код адаптера не создаёт renderer, не создаёт OrbitControls и не запускает собственный \`requestAnimationFrame\`. Обновление автомобилей, посетителей, снега и Click & Collect выполняет общий цикл платформы.

## L01 — атриум и общественные пространства v0.6

`scenes/l01.js` переносит первый уровень на общий runtime: центральный зимний сад с водоёмом, мостиком, каскадом и посадками; кольцевую общественную галерею; 12 секторных оболочек с постоянными Spatial IDs; две маршрутные зоны; базовые функциональные предметы для магазинов, кафе, сервиса и гостиных. Геометрия концептуальная, размеры и инженерные решения не подтверждены. Браузерная и мобильная QA pending.

## L02 — галерея сервисов и торговли v0.7

`scenes/l02.js` переносит 12 модулей второго уровня: торговую галерею, кафе и кухню, две мастерские, энергетический узел, бутик, мини-маркет, сервисный салон, кофейню, магазин, ремонтную студию и пункт доставки. Добавлены отдельные визуальные маршруты торговой улицы и служебного коридора. Энергетические шкафы, накопители, кухонное оборудование и сервисные элементы — только условные 3D-силуэты; схемы, мощности, нагрузки, санитарные и пожарные решения TBD. Браузерная и мобильная QA pending.

## R-01 — первый интерьерный адаптер v0.4

`scenes/r01.js` переносит композицию исходника `eva-dolka-genkan-living-v01.html` на общий runtime. Сохранены Genkan, двойная входная граница, хранение, опциональный мокрый модуль, кухня, кровать, рабочее место, локальные воздушный/электрический/водяной узлы, панель Евы и схематические линии инженерных интерфейсов. Сцена не создаёт собственный renderer, камеру или RAF. Добавлены выбор компонентов, переключение разреза и отображение условных инженерных линий.

Spatial ID: `A01-L03-D01`. Статус: CONCEPT. Геометрия не откалибрована в метрах; инженерные параметры TBD. Браузерная приёмка и визуальное сравнение ещё не выполнены.


## Scene portals — shared runtime

The platform now uses a common portal interaction contract through registry metadata:
`meta.portal = { destination, label, approachDistance, transitionText }`.

- Dome entry: `A01-PORTAL-R01` → `r01`.
- R-01 exit: `A01-R01-PORTAL` → `dome`.
- Select/click the door to focus the camera; zoom or pinch closer until the approach threshold is reached.
- The shared object card exposes the portal action only for a portal object; the action is disabled until the camera is within the approach distance.
- The same action is available by E/Enter when the 3D stage has focus.
- A transition overlay appears, then the platform unloads the current scene root and mounts the destination scene using the existing renderer/canvas/camera.
- No iframe, document reload, second renderer, or per-scene animation loop is created for the transition.
- Scene state currently resets to the destination scene's declared home camera. Persistent position restoration and failure/retry UI remain future work.

The current camera is orbit/zoom based, not a first-person walking controller. “Approach” is therefore a camera-distance interaction, not physical character navigation. Portal visuals and approach thresholds are conceptual and uncalibrated.


## Portal navigation — v0.4

The shared platform implements the first two-way scene transition:
- `A01-PORTAL-R01` on the Dome scene → `r01`.
- `A01-R01-PORTAL` on the R-01 scene → `dome`.
- Both portal objects are selectable through the same registry and appear in the object navigator.
- Selection focuses the camera on the door. Mouse wheel / touch pinch reduces the orbit radius; the action becomes enabled inside the configured approach radius (6.2 model units).
- The action button and E/Enter trigger the same transition path.
- A transition veil appears, then the current root is disposed and the destination adapter is mounted in the existing scene, renderer and canvas.

**Current limitation:** approach is measured by orbit-camera distance, not a character walking controller. Scene transitions reset to the destination's home camera; persistent entry/exit transforms, load failure retry and progress feedback are not yet implemented.

## Текущее состояние других сцен

- **EVA Dome:** в платформе пока остаётся упрощённый процедурный макет v0.1. Он приведён к общему контракту через совместимый wrapper, но полная геометрия, интерфейсы и функции production-сборки A-01 v4.11.x ещё не перенесены.
- **Urban Yard:** пока упрощённая типовая сцена, также приведённая к общему контракту.

Это важно: версия 0.2 не выдаёт упрощённую сцену купола за миграцию действующей версии Евы.

## Ограничения и достоверность

- Геометрия Retail Campus остаётся процедурной и описана в JavaScript; JSON-манифест пока хранит метаданные сцен, а не все параметры геометрии.
- Размеры, вместимость, занятость парковки, движение, количество людей и время выдачи — демонстрационные значения исходной модели, не инженерный расчёт и не live-данные.
- Нет GIS-привязки, BIM/IFC, проверки конфликтов транспортных потоков, физики столкновений, расчётов нагрузок, пожарной стратегии или подтверждённых норм доступности.
- Зимний режим — визуальная иллюстрация, не SnowFlow/теплотехническая модель.
- Реальные FPS, 60/90/120 Hz и расход памяти на целевых устройствах ещё не подтверждены.
- Веб-браузерный WebGL runtime требует проверки на реальных desktop и mobile устройствах.

## Следующие этапы

1. Перенести полную геометрию и функциональность купола v4.11.x на Scene API без второго renderer.
2. Привести Urban Yard и другие типологии к отдельным модульным адаптерам.
3. Вынести параметры зон, повторяющихся объектов и вариантов кровли в версионируемые JSON-схемы.
4. Добавить общий Asset Manager, GLB/glTF pipeline, LOD, потоковую загрузку и полное освобождение ресурсов.
5. Добавить тесты переходов между сценами и профилирование frame time на desktop/mobile.

## Связанные документы

- \`docs/A01-CAMPUS-00-MASTERPLAN-v0.1_RU.md\`
- \`docs/A01-CAMPUS-01-3D-MODEL-SPEC-v0.1_RU.md\`
- \`docs/A01-CAMPUS-02-OPEN-SOURCE-RESEARCH-v0.1_RU.md\`
- \`docs/A01-PLATFORM-00-SHARED-3D-FOUNDATION-v0.2_RU.md\`
- \`Сфера Евы A-01 — Design Basis v1.0\` в Notion


## L00 geometry migration — v0.5

The Dome builder now mounts `scenes/l00.js:createL00Level` inside the shared scene root. The adapter creates 12 individually selectable radial modules with conceptual floors, roof plates, glazed outer arc, radial partitions, inner entry opening and type-specific fixture silhouettes. It also registers the L00 care gallery, separate service route and closed waste-service node.

- Canonical module IDs: `A01-L00-D01` through `A01-L00-D12`.
- Route IDs: `A01-ST-L00-01`, `A01-ST-L00-02`.
- Waste node: `A01-WASTE-L00`.
- Source: v4.95 `moduleCatalog[0]`, `levelY`, `DOLEK_INNER_RADIUS`, `DOLEK_OUTER_RADIUS`, `DOLEK_HALF_ANGLE`, and the master spatial matrix.
- Geometry is a source-derived conceptual reconstruction, not a dimensionally validated BIM model. The module catalogue's functions are preserved; room dimensions and equipment schedules remain TBD.
- L01–L04 still use simplified instanced placeholders and are explicitly not considered migrated.

### L00 validation status

Structural source checks and ID reconciliation are recorded. Browser/WebGL rendering, selection hit-testing, portal operation, mobile performance and visual parity remain pending.
