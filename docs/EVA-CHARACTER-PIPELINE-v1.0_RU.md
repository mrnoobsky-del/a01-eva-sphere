# EVA CHARACTER LAB — единый 3D-персонаж и постоянный runtime v1.0

Дата: 14 декабря 2026  
Статус: архитектурное решение; реализация единого production-персонажа ещё не подтверждена.  
Область: EVA CHARACTER LAB / EVA FACE / EVA EYES LAB.

## 1. Главное решение

**У Евы один канонический персонаж и один основной комплект 3D-ассетов.** Эмоции, позы, жесты, речь, повороты головы и камеры являются состояниями, анимационными клипами или параметрами одной модели. Они не создают новые модели и не меняют личность/внешность персонажа.

Запрещённый рабочий процесс: генерировать новую голову, тело или персонажа для каждой эмоции, страницы, диалога или анимации.

Правильный процесс: один раз создать и проверить EVA Character Master Asset, затем повторно использовать его во всех интерфейсах и сценах. Новые версии создаются только как контролируемые ревизии этого же персонажа.

## 2. Канонический визуальный ориентир

Главный референс v1.0 — character sheet, предоставленный в разговоре 14.12.2026. Он задаёт единую внешность и одежду:

- молодая стилизованная аниме-персонаж;
- короткие волнистые светло-русые/блондинистые волосы;
- голубые глаза;
- розово-чёрный полосатый свитер поверх светлой футболки;
- чёрный чокер;
- чёрная юбка, тёмные колготки и чёрная обувь;
- единые пропорции лица, тела, причёски и костюма на всех ракурсах.

Изображение является визуальным заданием, а не готовой 3D-геометрией. При моделировании нужно сохранить узнаваемость и непротиворечивость ракурсов. Не создавать отдельные варианты лица для каждой эмоции. Варианты одежды, если появятся, оформлять как сменные комплекты на той же базовой модели и скелете.

Этот human-like character sheet заменяет прежнее предварительное направление «компактная капля/Dots-подобный персонаж» как основной образ полноразмерной Евы. Прежний принцип маленького компаньона можно сохранить только как отдельный облегчённый UI-режим/иконку, но он не является второй личностью или заменой основного персонажа.

## 3. Единственный источник истины — EVA Character Master

Предлагаемая структура исходных данных:

- `character/eva_master.blend` — основной редактируемый Blender-проект;
- `character/eva_master.vrm` — стандартный humanoid-экспорт для систем, которым нужны humanoid bones, expressions и look-at;
- `character/eva_master.glb` — web-экспорт для Three.js и EVA FACE;
- `character/manifest.json` — ID, версия, контрольные суммы, дата экспорта, источник и лицензии;
- `character/rig/README.md` — схема скелета, facial controls и правила именования;
- `character/animations/` — исходные клипы/библиотека движений, если они хранятся отдельно;
- `character/references/README.md` — происхождение и назначение референсов без размножения персонажей.

Идентификатор персонажа постоянен: `eva-character-main`. Ревизия меняется только при реальном изменении мастер-модели. Все страницы и приложения должны ссылаться на один опубликованный asset URL/версию, а не иметь собственные копии с расходящимися правками.

Исходный .blend — авторитетный редактируемый мастер. VRM/GLB — воспроизводимые экспортные сборки. Не редактировать экспорт вручную и не выдавать экспорт за новый мастер.

## 4. Риг и единая библиотека движений

Один humanoid skeleton должен обслуживать:

- поворот и наклон головы;
- позвоночник, плечи, руки, кисти и пальцы;
- таз, ноги и стопы;
- взгляд и направление глаз;
- моргание;
- facial expressions / morph targets;
- артикуляцию губ;
- волосы и элементы одежды с ограниченной физикой, если это не ломает производительность.

Минимальная библиотека клипов одной модели:

- idle / спокойное ожидание;
- breathing / дыхание;
- blink / моргание;
- look-left, look-right, look-up, look-down;
- head-turn и head-tilt;
- nod и shake;
- wave / приветствие;
- point / указание;
- open-palms / объяснение;
- thinking / обдумывание;
- listening / слушает;
- speaking / говорит;
- laugh / короткий смех;
- supportive / поддержка;
- success / завершение.

Клипы должны смешиваться и прерываться контроллером состояний. Не нужно создавать отдельный GLB на каждую эмоцию. Анимации тела, головы, глаз и лица должны иметь согласованные каналы и приоритеты.

## 5. Архитектура runtime

`Chat / event` → `Eva Reaction & State Controller` → `Eva Motion Engine` → единый motion contract → `Character Runtime Adapter` → одна загруженная EVA Master Model → Three.js/VRM renderer.

Роли:

1. Character Master — геометрия, материалы, скелет, facial controls и экспорт.
2. Eva Motion Engine — решает, что персонаж делает: эмоция, взгляд, поза, жест, артикуляция.
3. Animation Controller — смешивает клипы и параметры, следит за переходами и приоритетами.
4. Renderer — только отображает ту же модель; не создаёт новую внешность и не определяет личность.
5. EVA FACE — интерфейс и точка подключения рендера, а не отдельный генератор персонажей.

Модель загружается один раз на активный runtime и переиспользуется между состояниями. Для нескольких страниц используется один версионированный asset package/cache. При отсутствии 3D или слабом устройстве остаётся 2D fallback; это деградация представления, а не новый персонаж.

## 6. Выбор открытых технологий

### Базовый авторинг и экспорт

**Blender** — основной бесплатный локальный инструмент для создания и редактирования одного персонажа, скелета, shape keys и анимационных клипов. Экспортировать GLB через glTF 2.0. Документация Blender подтверждает экспорт анимаций костей и shape keys, включая несколько клипов через Actions/NLA.

- Blender glTF manual: https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html
- GLB хранит модель, текстуры и связанные данные в одном бинарном файле.

### Формат humanoid-аватара

**VRM 1.0** — целевой переносимый формат для humanoid-модели, если проверка экспорта подтвердит совместимость рига. Он стандартизирует humanoid bones, expressions, look-at и SpringBone. Для браузерного Three.js использовать официальный проект `@pixiv/three-vrm`.

- Specification: https://github.com/vrm-c/vrm-specification
- Runtime: https://github.com/pixiv/three-vrm
- Expressions и look-at: https://vrm.dev/en/vrm/vrm_features/

GLB остаётся универсальным web-артефактом и fallback. VRM не должен становиться вторым независимо редактируемым персонажем: оба формата экспортируются из одного Blender master.

### NVIDIA — facial animation, а не генератор нового персонажа

Приоритетный исследовательский кандидат: **NVIDIA Audio2Face-3D SDK**.

- Hub: https://github.com/NVIDIA/Audio2Face-3D
- SDK: https://github.com/NVIDIA/Audio2Face-3D-SDK
- Samples: https://github.com/NVIDIA/Audio2Face-3D-Samples
- Training Framework: https://github.com/NVIDIA/Audio2Face-3D-training-framework

Audio2Face-3D принимает аудио и формирует facial animation: lip-sync, движение челюсти/лица/глаз и эмоциональные нюансы. SDK публикуется с C++/Python source под MIT; training framework — под Apache. Лицензии предварительно обученных моделей и датасетов проверяются отдельно: лицензия кода не означает автоматически такую же лицензию весов.

Предполагаемая роль NVIDIA: опциональный локальный facial-performance backend для одной уже созданной и подготовленной EVA-модели. Он не создаёт новый mesh, тело, одежду или постоянную идентичность персонажа. Выходы нужно сопоставить с facial rig / blendshapes Евы и проверить на реальном аудио.

**NVIDIA ACE** — полезный набор примеров и reference workflows, но не базовая обязательная зависимость: в репозитории ACE указано, что многие ACE microservices доступны через NVIDIA AI Enterprise / NGC и соответствующие условия лицензирования. Поэтому платные или закрытые NIM-сервисы не включать в обязательный путь проекта.

### Уже исследуемый AvatarZ

Upstream: https://github.com/payner35/avatarz

AvatarZ остаётся экспериментальной browser renderer веткой, уже отражённой в EVA FACE runtime bridge v0.2. Не заменять им мастер-модель и не считать production-ready до проверки. Требуется стабильный публичный внешний motion-frame API; текущий bridge зависит от конкретных GLB/Splat внутренних точек интеграции и требует повторной проверки при обновлениях.

Не включать одновременно два независимых audio-to-face движка на одни и те же каналы. Если NVIDIA Audio2Face-3D выдаёт артикуляцию, EVA Motion Engine/AvatarZ не должны параллельно перезаписывать те же губные каналы. Для каждого канала фиксируется один владелец.

## 7. Лицензии, стоимость и независимость

- Обязательный рабочий процесс должен быть бесплатным и локально воспроизводимым.
- Не добавлять обязательные платные API, подписки, облачную генерацию или закрытый сервис.
- Blender и открытые runtime-библиотеки — основа.
- NVIDIA SDK и модели допускаются только после отдельной проверки лицензии конкретного компонента и аппаратных требований.
- Любой внешний asset, код, модель или датасет получает запись: source URL, author, license, attribution, modification rights, redistribution rights.
- Не использовать демо-голову AvatarZ или чужой персонаж как production Eva без подтверждённых прав.
- Мастер-модель должна принадлежать проекту или иметь документированные права на использование, изменение и распространение.

## 8. Правила против дублирования

1. Нельзя генерировать новую модель ради новой эмоции, жеста или страницы.
2. Нельзя менять лицо/пропорции между рендерами и считать это той же ревизией.
3. Новые эмоции добавляются как shape keys, VRM expressions или контролируемые motion states.
4. Новые жесты добавляются как клипы на тот же skeleton.
5. Новые ракурсы создаются камерой, а не новой моделью.
6. Новые приложения подключают тот же versioned master asset.
7. Любое изменение мастер-геометрии проходит ревизию, экспорт и регрессионную проверку.
8. Старые проверенные версии сохраняются; активная версия выбирается в manifest, а не заменяется бесследно.

## 9. Этапы внедрения

### A — Asset lock

- принять приложенный character sheet как визуальный ориентир;
- утвердить пропорции, лицо, волосы, одежду и палитру;
- создать одну базовую 3D-модель;
- сохранить исходник Blender и журнал прав.

### B — Rig

- humanoid skeleton;
- facial rig / shape keys;
- глаза, моргание, jaw/lips;
- тестовые позы полного роста;
- экспорт GLB и VRM.

### C — Reusable motion library

- idle, look, blink, nod, wave, point, open-palms, thinking, listening, speaking;
- единые имена клипов;
- тесты смешивания, прерывания и возврата в idle.

### D — Web runtime

- один loader и один asset manifest;
- один экземпляр модели на runtime;
- Three.js + GLB, VRM adapter при необходимости;
- lazy loading, reduced-motion, 2D fallback;
- проверка мобильных устройств и слабых GPU.

### E — NVIDIA facial test

- отдельно запустить Audio2Face-3D SDK на локальном аудио;
- проверить лицензии и аппаратную совместимость;
- сопоставить output с rig Евы;
- измерить задержку, стабильность, качество lipsync и FPS;
- оставить backend необязательным до прохождения тестов.

### F — Acceptance

- одна и та же внешность во всех сценах;
- нет повторной генерации персонажа при переключении эмоций;
- движения головы, глаз, рук и полного тела управляются единообразно;
- все клипы работают на одном скелете;
- 2D fallback сохраняет реакции при недоступном 3D;
- проверены лицензии, производительность и права на ассеты.

## 10. Текущее состояние и честная граница

Подтверждено в существующей документации:
- EVA FACE 0.9.1 имеет motion output contract и состояния/эмоции;
- существует экспериментальный AvatarZ runtime bridge v0.2;
- есть правила единого источника артикуляции и запрет на конфликтующие lip-sync потоки;
- production GLB/Splat rendering, визуальная приёмка и готовая 3D-модель Евы пока не подтверждены.

Не подтверждено:
- готовый EVA master .blend/.vrm/.glb;
- production rig полного тела;
- протестированный web runtime с финальным персонажем;
- подключённый и проверенный NVIDIA Audio2Face-3D backend.

Следующий технический результат — не очередной лист картинок, а **один rigged EVA Master Asset + экспорт GLB/VRM + короткий набор проверочных клипов**.

## 11. Источники

- NVIDIA Audio2Face-3D: https://github.com/NVIDIA/Audio2Face-3D
- NVIDIA Audio2Face-3D SDK: https://github.com/NVIDIA/Audio2Face-3D-SDK
- NVIDIA Audio2Face-3D Samples: https://github.com/NVIDIA/Audio2Face-3D-Samples
- NVIDIA ACE: https://github.com/NVIDIA/ACE
- AvatarZ: https://github.com/payner35/avatarz
- Blender glTF export manual: https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html
- VRM specification: https://github.com/vrm-c/vrm-specification
- three-vrm: https://github.com/pixiv/three-vrm
- EVA FACE motion contract: ../docs/EVA-FACE-MOTION-CONTRACT-v0.1.json
- EVA FACE renderer architecture: ../docs/EVA-FACE-REALTIME-NEURAL-RENDERER-v0.1_RU.md
- EVA FACE AvatarZ bridge: ../docs/EVA-FACE-AVATARZ-RUNTIME-BRIDGE-v0.2_RU.md

## 12. Реализация общего runtime · 14 декабря 2026

В A-01 3D Platform добавлен первый адаптер постоянного персонажа: `platform/src/character-runtime.js`. Он принимает существующий Three.js namespace, GLTFLoader и сцену платформы; загружает один GLB, индексирует клипы и кости, принимает EVA FACE Motion Contract и применяет morph channels, head pose и gaze. Адаптер не создаёт отдельный renderer или render loop.

- [Спецификация EVA Character Runtime](../platform/docs/EVA_CHARACTER_RUNTIME_RU.md)
- [Публичный экспорт платформы](../platform/src/index.js)
- [Тесты контракта адаптера](../platform/tests/character-runtime.test.js)

Это программная интеграционная граница, а не подтверждение готовности модели: текущий blockout v0.1 всё ещё не имеет production skeleton, skin weights, facial morph targets и набора анимационных клипов. Следующий этап — создать rigged master asset и проверить фактическое сопоставление каналов/костей.
## 13. Rig contract и мастер-манифест · 14 декабря 2026

Созданы два канонических файла:
- `character/rig/README.md` — имена humanoid bones, 25 facial morph channels, клипы, координаты, экспортные и приёмочные требования.
- `character/manifest.json` — постоянный `eva-character-main`, версия asset, визуальная идентичность, целевые экспорты и честный статус проверок.

Контракт специально согласован с `EVA_FACE_CHANNELS` из A-01 runtime. Для костей предусмотрены `Head` и `Eyes` как текущие имена по умолчанию; фактические имена экспортируемого рига должны быть подтверждены и заданы через `boneMap`, а не предполагаться.

## 14. Проверка открытого pipeline lochara

Исследован [ANonABento/lochara](https://github.com/ANonABento/lochara), MIT-лицензированный локальный pipeline для стилизованных anime/VTuber персонажей. Его архитектурный принцип полезен: брать готовое rigged VRM/GLB тело с корректными skin weights, а новые жёсткие детали присоединять к костям; не пытаться генерировать полностью слитое тело и угадывать веса.

Но lochara пока не является полностью автономным решением для проекта: workflow требует Blender 4.2+, uv и ручных контрольных точек; рекомендуемый базовый корпус создаётся в VRoid Studio или приносится готовым rigged VRM/GLB. Некоторые этапы генерации деталей зависят от локальных ML-инструментов и больших весов. Поэтому:
- не добавлять обязательную платную облачную зависимость;
- не считать lochara готовым EVA-генератором;
- сохранить его как проверенный кандидат/референс архитектуры для локального build pipeline;
- выбрать совместимый базовый rig только после проверки лицензии, shape keys, topology, export compatibility и возможности заменить волосы/одежду под утверждённый образ Евы.

## 15. Следующий технический milestone

1. Найти и проверить бесплатный humanoid anime base с явной коммерческой лицензией/CC0 и подходящими facial expressions.
2. Зафиксировать происхождение и лицензию в manifest до включения в проект.
3. Привести его к EVA visual identity в одном Blender master, не меняя character ID.
4. Проверить экспорт bone/morph names по `character/rig/README.md`.
5. Только после автоматических проверок обновить GLB URL, подключить asset к runtime и выполнить браузерную приёмку.

**Статус:** архитектура, runtime adapter и rig contract готовы. Production rigged mesh пока не создан и не прошёл Blender/GLB/VRM validation. Не выдавать blockout v0.1 за финальную модель.


## 16. Проверка лицензий базовых VRoid-моделей и GLB validator · 14 декабря 2026

Проверены официальные условия pixiv/VRoid:
- [VRoid sample model licensing](https://vroid.pixiv.help/hc/en-us/articles/4402614652569-Do-VRoid-Studio-s-sample-models-come-with-conditions-of-use): pixiv явно разделяет модели с индивидуальными условиями и отдельные CC0-модели; CC0 список включает base models, HairSample_Male/Female и β Ver AvatarSample_1–4.
- [β Ver AvatarSample_1](https://vroid.pixiv.help/hc/en-us/articles/360012381793): конкретная модель официально указана как CC0.
- [How to use sample models](https://vroid.pixiv.help/hc/en-us/articles/31627266179865-How-to-use-sample-models): скачивание sample через VRoid Studio; само наличие модели в приложении не означает CC0.

**Вывод для EVA:** нельзя считать все VRoid samples свободными автоматически. Для дальнейшей сборки предпочтительнее нейтральный женский CC0 base mesh, а не использовать готового персонажа как личность Евы. Внешность, причёска и одежда должны быть приведены к нашему character sheet. До импорта конкретного бинарного файла фиксировать точное имя модели, официальный URL и лицензию; не брать случайные модели из VRoid Hub без проверки условий конкретной модели.

Добавлен бесплатный структурный валидатор GLB:
- `character/rig/validate_asset.mjs` — проверяет GLB v2, skin, основные humanoid joints, 25 facial morph targets и рекомендуемые animation clips.
- `character/rig/validate_asset.test.mjs` — тесты корректного и неполного GLB.
- `platform/package.json` — тесты валидатора включены в общий `npm test`; добавлена команда `npm run validate:eva`.

Валидатор не заменяет визуальную проверку в Blender, проверку весов/деформаций и Khronos glTF Validator. На данный момент production GLB ещё не существует, поэтому успешный результат проверки реальной модели не заявляется.


## 17. Выбор технического donor base и VRM mapping · 14 декабря 2026

Для первого технического donor-кандидата выбран **VRoid Base Female** (не финальная внешность Евы):
- VRM 0.x, заявлено 14 804 triangles и 54 bones;
- присутствуют vowel lip-sync, blink и четыре expression preset;
- pixiv официально включает base models VRoid Studio в список CC0 sample assets;
- удобная копия для скачивания: https://shapeweld.com/free-vrm-models/vroid-base-female.

Официальные условия pixiv: https://vroid.pixiv.help/hc/en-us/articles/4402614652569-Do-VRoid-Studio-s-sample-models-come-with-conditions-of-use. Описание файла и ссылка на скачивание: https://shapeweld.com/free-vrm-models/vroid-base-female.

Важно: это техническая основа для проверки скелета/мимики, а не готовая Ева. Волосы и одежду нужно заменить в одном Blender master на утверждённый образ. Бинарный VRM пока не включён в репозиторий: загрузка из текущей среды не удалась, поэтому embedded metadata, фактическая структура и SHA-256 ещё не проверены. Manifest фиксирует кандидата и эти ограничения.

Валидатор GLB теперь принимает:
- канонические кости A-01;
- VRM 0.x `extensions.VRM.humanoid.humanBones`;
- VRM 1.0 `extensions.VRMC_vrm.humanoid.humanBones`.

Добавлены тесты VRM semantic mapping и проверки, что назначенные humanoid nodes действительно входят в skin. Это важно, поскольку VRoid использует собственные имена костей вроде `J_Bip_*`; их ещё нужно сопоставить через `boneMap` для runtime.


## 18. Проверка конкретного VRM-бинарника · 14 декабря 2026

Получен бинарник `vroid-base-female.vrm` из публичного upstream `zz85/midiviz` (ветка `gh-pages`, `pianist/assets/models/`). В ответе GitHub коннектора прочитаны GLB/VRM заголовок и JSON metadata chunk. Проверены `Base_Female`, VRoid Studio 0.14.0, VRM 0.x, встроенный `licenseName=CC0`, `commercialUsageName=Allow`, humanoid mapping и blendShapeMaster. Опубликованные размер и SHA-256 prefix: 16 323 872 байта и `1995f174f6c8f221`.

Ключевой вывод по лицу: модель имеет vowel visemes `a/i/u/e/o`, blink и эмоции angry/fun/joy/sorrow/surprised/extra. Это полезная исходная база, но не 25 независимых каналов `EVA_FACE_CHANNELS`; для точной мимики нужен собственный набор shape keys / лицевой rig на мастер-модели. Поэтому не подменяем EVA face contract готовыми VRoid presets.

Публичная upstream-страница проекта midiviz также документирует Base Female как модель без волос (scalp cap) и в школьной форме. Следовательно, она годится только как технический донор скелета/тела. Волосы, одежда, лицо и материалы приводятся к утверждённому образу Евы в одном Blender master.

Файл пока не перенесён в EVA-репозиторий: GitHub коннектор подтвердил доступность и прочитал его содержимое, но бинарник не был сохранён в рабочем файловом окружении для Blender/браузерной приёмки. Статус не повышать до `production` до локального открытия, полного SHA-256, проверки лицензии в самом файле, экспорта и runtime-теста.


## 19. Структурный аудит VRoid Base Female · 14 декабря 2026

Получен и разобран конкретный бинарник `vroid-base-female.vrm` из публичного upstream `zz85/midiviz`. Отдельный отчёт: [VRM-BASE-FEMALE-AUDIT_RU.md](../character/rig/VRM-BASE-FEMALE-AUDIT_RU.md).

Фактические данные из GLB/VRM JSON:
- 87 nodes; 54 humanoid mappings; 2 skin objects по 83 joints.
- Face: 10 primitives по 56 morph target slots; Body: 9 primitives без morph targets.
- 15 VRM expression groups: neutral, пять vowel visemes, три blink-группы, angry/fun/joy/sorrow, surprised и extra.
- 0 body animation clips.

A-01 runtime уже содержит VRM 0.x expression indexer и тест, который проверяет применение expression groups к нескольким mesh primitives через GLTFLoader associations. Это даёт техническую совместимость с VRM preset expressions, но не превращает их в 25 независимых EVA channels. Также не реализует MToon, SpringBone или полноценный VRM look-at.

Идентификатор upstream Git blob: `1bdb2cafb3076523eed1890c66343a7e6a825bbc`. Размер: 16 323 872 байта. Опубликованный upstream SHA-256 prefix `1995f174f6c8f221` — только 16 символов; полный digest нужно вычислить после локального скачивания.

**Решение:** сохранить Base Female как проверенный технический донор и fixture для VRM 0.x adapter. Не выдавать его за финальную Еву и не подключать в production до Blender inspection, проверки полного хеша, визуальной оценки skin weights/materials и browser acceptance. Production-персонаж остаётся одним оригинальным Blender master с 25 независимыми facial channels и собственными body clips.


## 20. CI-проверка VRM expression и eye mapping · 14 декабря 2026

GitHub Actions run #71 для commit `cbaf306112175c22e48b7de2c5f1c59fa7b83d1e` завершился со статусом **success**. Выполнены `npm run check`, `npm test` и `npm run build`. В тестовый набор входят проверки VRM 0.x expression groups, mapping головы/двух глаз VRoid, GLB structural validator и A-01 platform tests.

[GitHub Actions run #71](https://github.com/mrnoobsky-del/a01-eva-sphere/actions/runs/49225454413).

Граница результата: CI подтверждает синтаксис, unit tests и web build. Он не подтверждает реальный browser load donor-файла, Blender inspection, skin-weight deformation, MToon/SpringBone или качество финальной анимации.
