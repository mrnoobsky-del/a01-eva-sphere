# EVA Sphere A-01 — Sphere Rotation

## RU

### Назначение
Управление вращает только сборку цифрового двойника EVA Dome. Камера, площадка и внешнее окружение остаются неподвижными.

### Иерархия сцены
- `root` — корень сцены и неподвижное окружение.
- `SpherePivot` — отдельный поворотный узел, установленный в геометрическом центре модели (Y = 4.25).
- `SphereAssembly` — основание, уровни L00–L04, ядро, Smart Sky, портал, стойки и подписи. Локальное смещение Y = -4.25 сохраняет исходные мировые координаты геометрии.
- Ground plane остаётся непосредственным ребёнком `root`, поэтому не вращается вместе со сферой.

### Управление
- ПК: перетаскивание левой кнопкой мыши по модели вращает сборку.
- Телефон / планшет: один палец вращает сборку; два пальца масштабируют камеру.
- Колесо мыши масштабирует камеру.
- После отпускания указателя вращение продолжается с инерцией и постепенно затухает.
- Клик без перетаскивания сохраняет выбор объектов и переход через портал.

### Реализация
Используется virtual trackball: координаты указателя проецируются на виртуальную полусферу, а разница между соседними направлениями преобразуется в quaternion. Кватернионы применяются к `SpherePivot`; камера управляется отдельно через target / azimuth / polar / radius. Внешняя библиотека управления не добавляется.

### Проверка
Выполнена проверка синтаксиса JavaScript-модуля и проверено отсутствие вращения `root.rotation`. Перед выпуском на основную ветку требуется визуальная проверка в браузере на ПК, обычном телефоне и складном устройстве: центр вращения, отсутствие движения пола/окружения, raycast-выбор объектов, pinch zoom и инерция.

Статус: реализовано в рабочей ветке; реальное устройство и браузерный runtime в рамках этого изменения не тестировались.

## EN

### Purpose
The interaction rotates only the EVA Dome digital-twin assembly. The camera, ground plane, and surrounding environment remain stationary.

### Scene hierarchy
- `root`: scene root and static environment.
- `SpherePivot`: dedicated rotation pivot at the model's geometric center (Y = 4.25).
- `SphereAssembly`: foundation, levels L00–L04, core, Smart Sky shell, portal, posts, and labels. Its local Y offset (-4.25) preserves the existing world-space placement.
- The ground plane remains a direct child of `root` and is not rotated.

### Controls
- Desktop: drag with the primary mouse button to rotate the assembly.
- Touch: one finger rotates the assembly; two fingers zoom the camera.
- Mouse wheel zooms the camera.
- Release inertia decays smoothly.
- A tap/click without dragging keeps object selection and portal navigation available.

### Implementation
A virtual trackball projects pointer coordinates onto a virtual hemisphere. The delta between consecutive directions becomes a quaternion applied to `SpherePivot`. Camera orbit and zoom remain separate. No external controls dependency is added.

### Validation
The JavaScript module syntax was checked and no `root.rotation` references remain. Before merging into the main branch, visually test on desktop, a standard phone, and a foldable device: pivot stability, static environment, raycast selection, pinch zoom, and inertia.

Status: implemented on the working branch; browser runtime and physical devices were not tested as part of this change.
