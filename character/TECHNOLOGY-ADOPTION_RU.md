# EVA Character Technology Stack — решение об интеграции v0.1

Дата: 16 декабря 2026  
Статус: архитектурное решение принято; интеграция отдельных upstream-компонентов и production asset acceptance ещё не выполнены.

## 1. Цель

Развивать одну постоянную внешность и одну модель Евы. Не создавать отдельные модели под эмоции, речь, жесты или разные страницы. Использовать зрелые open-source технологии там, где они решают конкретную задачу, сохраняя A-01 как общий runtime и источник контрактов.

## 2. Что уже есть в A-01

Перед добавлением зависимостей проверен текущий репозиторий:

- `platform/package.json` использует Three.js `0.185.0`.
- `platform/src/platform.js` уже владеет общей сценой, renderer, камерой и render loop.
- `platform/src/character-runtime.js` загружает один GLB в эту сцену, создаёт AnimationMixer, индексирует клипы, применяет 25 EVA facial channels, gaze/head pose и поддерживает VRM 0.x expression bridge.
- `character/manifest.json` закрепляет ID `eva-character-main`, Blender master и имена экспортов `eva_master.glb` / `eva_master.vrm`.
- `character/rig/README.md` определяет единый humanoid rig, 25 морф-каналов и набор клипов.
- Текущий blockout не является production-моделью: у него нет полноценного humanoid rig, skin weights, независимых лицевых shape keys и готовых animation clips.

Следовательно, не нужно переписывать A-01 runtime или создавать второй renderer. Сначала нужно довести единый master asset до требований существующего контракта.

## 3. Принятая архитектура

| Уровень | Технология | Роль |
| --- | --- | --- |
| Авторинг | Blender | Единственный редактируемый master персонажа |
| Основной web asset | GLB / glTF 2.0 | Mesh, материалы, humanoid skeleton, 25 facial channels и клипы |
| Runtime | A-01 Platform + Three.js | Одна сцена, один renderer, один render loop |
| Адаптер персонажа | EvaCharacterRuntime | Загрузка GLB, мимика, взгляд, состояния, клипы |
| VRM compatibility | `@pixiv/three-vrm` | VRM 0.x/1.0 metadata, expressions, look-at и SpringBone там, где это необходимо |
| Поведение | EVA FACE Reaction Controller | Решает, какое состояние и эмоцию передать |
| Поведенческий reference | AIRI | Изучение архитектуры состояний, lip-sync и плавных переходов |
| Анимации | GLB clips; VRMA как дополнительный импорт | Повторно используемые движения одного рига |

### Главное правило форматов

**GLB остаётся основным форматом загрузки в A-01. VRM — дополнительный экспорт/интероперабельный формат из того же Blender master.**

Не вести две независимо редактируемые модели. Изменения внешности, rig и материалов выполняются в master, затем экспортируются в GLB и при необходимости VRM.

## 4. Использование three-vrm

Upstream: https://github.com/pixiv/three-vrm  
Документация: https://pixiv.github.io/three-vrm/

Использовать библиотеку как отдельный VRM adapter/loader, а не замену A-01 Platform. Она нужна для корректной обработки VRM-специфичных частей, которые обычный GLTFLoader сам по себе не гарантирует: VRM expressions, look-at, MToon и SpringBone.

### Версионная совместимость — обязательный gate

- A-01 Platform сейчас закреплён на Three.js `0.185.0`.
- Исследованная ветка `three-vrm` v3.6.1 обновляла совместимость с Three.js r186.
- Поэтому нельзя просто подключить новую версию three-vrm поверх текущей платформы и считать интеграцию совместимой.
- Следующий технический spike: отдельная ветка, одна общая копия Three.js, проверка three-vrm с Three.js r186, затем полный `npm run check`, `npm test`, `npm run build` и browser test.
- Если обновление ломает A-01 или требует второй копии Three.js, интеграцию остановить и оставить GLB runtime основным путём.

Не обновлять production dependency до прохождения тестов.

## 5. Использование AIRI

Upstream: https://github.com/moeru-ai/airi

AIRI рассматривается как reference implementation и источник переносимых идей, а не как приложение, которое нужно целиком встроить в EVA FACE.

Изучать и переносить только изолированные решения после проверки лицензии и зависимостей:

1. Состояния персонажа: idle, listening, thinking, speaking и переходы между ними.
2. Плавное смешивание idle motion, speaking motion и эмоциональных реакций.
3. Синхронизацию артикуляции с аудиопотоком.
4. Реакции на пользователя и управление взглядом.
5. Разделение voice pipeline, character state и renderer.

### Защита от конфликтов

- Только один источник lip-sync управляет каналами рта в каждый момент.
- Только EVA FACE Reaction Controller выбирает эмоцию и состояние.
- AIRI-подобный модуль может вычислять значения, но передаёт их через единый EVA FACE Motion Contract.
- Renderer не должен самостоятельно выводить эмоцию из текста или звука.
- Не добавлять второй Three.js renderer, отдельный avatar loop или вторую копию модели.

## 6. VRMA и анимации

Основной путь — клипы GLB из единого Blender master с именами, заданными в `character/rig/README.md`:

`idle`, `breathing`, `wave`, `point`, `open-palms`, `nod`, `shake`, `listening`, `thinking`, `speaking`, `laugh`, `supportive`.

VRMA рассматривать как дополнительный формат обмена анимациями с VRM-инструментами. Не делать его обязательным для первой production-сборки. Сначала добиться стабильного проигрывания GLB clips через существующий AnimationMixer.

## 7. EVA FACE prototype

Текущий загруженный EVA FACE HTML содержит несколько вариантов отображения персонажа и экспериментальный VRM/GLB loader. Это лабораторная площадка, а не доказательство наличия готовой production-модели.

Целевое направление: один основной режим — канонический персонаж, подключённый к A-01/EvaCharacterRuntime. Резервный 2D fallback допустим для отказоустойчивости, но не должен выглядеть как альтернативная внешность. Удалять лабораторные режимы из пользовательского интерфейса только после успешной проверки canonical asset.

## 8. План внедрения

### Этап A — сохранить и проверить основу
- [x] Закреплён единый character ID `eva-character-main`.
- [x] Определён контракт humanoid skeleton и 25 facial channels.
- [x] Создан A-01 EvaCharacterRuntime для одного GLB в общей сцене.
- [x] Добавлен VRM 0.x expression bridge.
- [x] Зафиксирован основной формат web asset — GLB; VRM — дополнительный экспорт.
- [ ] Подтвердить фактический production master и экспортные файлы.

### Этап B — VRM compatibility spike
- [ ] Создать изолированную ветку для проверки `@pixiv/three-vrm`.
- [ ] Сверить актуальную версию three-vrm и требуемую версию Three.js.
- [ ] Не допустить дублирования Three.js в bundle.
- [ ] Проверить VRM expressions, look-at, MToon и SpringBone на техническом доноре.
- [ ] Принять решение об обновлении зависимости только после CI и браузерного теста.

### Этап C — AIRI behavior study
- [ ] Составить карту подходящих модулей AIRI: state machine, motion blending, lip-sync.
- [ ] Проверить лицензию и транзитивные зависимости каждого выбранного компонента.
- [ ] Перенести только независимые идеи/модули в EVA FACE.
- [ ] Подключить их через единый Motion Contract и проверить отсутствие двойного управления каналами.

### Этап D — единый production character
- [ ] Создать качественную оригинальную модель в одном Blender master.
- [ ] Реализовать skeleton, skin weights, 25 facial shape keys и клипы.
- [ ] Экспортировать GLB и прогнать `npm run validate:eva`.
- [ ] При необходимости экспортировать VRM из того же master.
- [ ] Проверить браузерную загрузку, эмоции, речь, взгляд, волосы, жесты и dispose.
- [ ] Принять desktop/mobile performance и fallback.

## 9. Критерии готовности

Нельзя считать технологию внедрённой только потому, что пакет добавлен в package.json или модель открывается в редакторе.

Для production acceptance нужны:
- один master и один character ID;
- один экземпляр модели и один renderer;
- корректная работа 25 facial channels;
- отсутствие конфликтов между facial animation, lip-sync и body clips;
- корректные look-at и blink;
- отсутствие заметных пересечений волос/лица/одежды;
- проверка desktop и mobile;
- успешные CI checks и визуальный browser test;
- записанные версии зависимостей, лицензии и хэши ассетов.

## 10. Источники

- A-01 platform: https://github.com/mrnoobsky-del/a01-eva-sphere/tree/main/platform
- EVA character contract: https://github.com/mrnoobsky-del/a01-eva-sphere/tree/main/character
- three-vrm: https://github.com/pixiv/three-vrm
- AIRI: https://github.com/moeru-ai/airi
- VRM specification: https://vrm.dev/

---

**Итоговое решение:** не заменять существующий A-01 runtime. Довести единый GLB master; подключить three-vrm как проверяемый compatibility adapter; изучить AIRI для поведения и синхронизации речи; все реакции, эмоции и жесты направлять через единый EVA FACE Motion Contract.


## VRM compatibility spike · 16 декабря 2026

Первый отдельный VRM runtime и браузерная лаборатория реализованы в экспериментальной ветке:

- `platform/src/vrm-character-runtime.js` — `EvaVrmRuntime` и фабрика VRM-enabled GLTFLoader.
- `platform/vrm-lab.html` — локальная browser lab для загрузки пользовательского VRM-файла.
- `platform/tests/vrm-character-runtime.test.js` — проверки базового контракта и карты выражений.
- Three.js `0.186.0` и `@pixiv/three-vrm` `3.6.1` закреплены только в этой ветке.

GitHub Actions run #87 для commit `84fd70bdbf459ae874e4d817f21a16a1335dfd32` завершился успешно: syntax check, unit tests и Vite build. Это подтверждает автоматические проверки исходников и сборки, но не подтверждает визуальное качество на реальном VRM.

Остаются обязательными ручные проверки:
1. Загрузить технический VRM donor и финальный Eva VRM в браузерную лабораторию.
2. Проверить корректность направления взгляда и моргания на реальной геометрии глаз.
3. Проверить SpringBone hair movement и отсутствие пересечений.
4. Проверить клипы тела и совместное управление с EVA FACE.
5. Проверить desktop/mobile и frame-time.

До этого момента VRM adapter остаётся экспериментальным. Основной GLB runtime и production branch не заменяются.
