# EVA Character — готовый open-source pipeline v0.3

Дата: 16 декабря 2026  
Статус: выбран VRM Avatar Maker как первый рабочий источник для проверки готового лицевого рига и VRM/GLB-пайплайна.

## Главное решение

Не тратим время на создание скелета, если уже есть подходящий персонаж с готовыми костями, skin weights, лицевыми shape keys и анимациями. Сначала берём готовую модель и запускаем её в A-01. Затем заменяем геометрию/внешность на образ Евы, сохраняя проверенный rig/runtime-контракт.

## Кандидаты с готовым скелетом

### 1. Avatar Studio — самый полный тестовый персонаж

- Репозиторий: https://github.com/memoriesrohit/avatar-studio
- Демо: https://memoriesrohit.github.io/avatar-studio/
- Код: MIT.
- Модели и анимации: Microsoft Rocketbox, MIT; notices в THIRD_PARTY_NOTICES.md.
- 20 готовых персонажей, включая 8 женских; GLB экспорт содержит скелет, skinning, 13 mocap-анимаций и 52 ARKit face shapes.
- Есть моргание, 10 выражений лица, eye contact и плавные переходы между движениями.

**Роль в EVA:** первый контрольный asset для проверки body rig + facial blendshapes + expressions + lip-sync pipeline. Внешность реалистичная, не аниме; не выдавать его за финальную Еву. Перед включением конкретной модели в распространяемый билд сохранять Microsoft MIT notice.

### 2. VRM Avatar Maker — готовый VRM/GLB с лицом и физикой

- Репозиторий: https://github.com/ffunch/vrm-avatar-maker
- Демо: https://avatars.somanyrooms.com/
- Код MIT; перечисленные в проекте ассеты CC0.
- Есть готовые стартовые аватары, стандартные humanoid bones, моргание, формы рта, эмоции, направление взгляда и spring bones для волос.
- Экспортирует VRM 1.0 и GLB, сохраняющий кости, skin и face shapes.
- Стиль по умолчанию реалистичный, не anime.

**Роль в EVA:** изучить как готовую систему лицевого рига и VRM-экспорта; проверить, можно ли получить подходящую базу для дальнейшей стилизации.

### 3. Quaternius Universal Base Characters — стилизованный humanoid rig

- Пак: https://quaternius.com/packs/universalbasecharacters
- Каталог/проверка лицензии: https://github.com/TMHSDigital/Free-Game-Dev-Assets/blob/main/catalog/characters/quaternius-universal-base-characters.md
- Шесть игровых баз (в том числе female), humanoid skeleton, 20 причёсок, glTF/FBX/Blend.
- CC0 по указанной странице пакета.
- Анимации не входят в базовый пак; подключаются из Universal Animation Library.
- Визуальный стиль low-poly, не anime.

**Роль в EVA:** запасная стилизованная основа для body rig и retargeting, если Avatar Studio слишком реалистичный и VRM Maker не подходит.

### 4. Open Source Avatars — каталог готовых VRM

- Реестр: https://github.com/ToxSam/open-source-avatars
- Сайт: https://opensourceavatars.com
- Метаданные содержат прямые ссылки на VRM и лицензию коллекции.
- Сам реестр CC0; лицензия каждого аватара определяется его коллекцией в projects.json. Проверять её до использования конкретной модели.
- Поддержка VRM через https://github.com/pixiv/three-vrm.

**Роль в EVA:** поиск подходящего аниме/стилизованного VRM как временной базы. Не скачивать и не включать аватар только по факту нахождения в каталоге — сначала подтвердить лицензию конкретной коллекции и наличие нужных morphs.

## Что делать с нашим Tripo GLB

Ранее проверенный Tripo-файл — статическая геометрия без скелета, skin weights, лицевых morph targets и анимационных клипов. Не выбрасываем его: сохраняем как возможную основу внешности Евы.

Если решим сохранить именно эту геометрию, а не взять готовую rigged-модель как основу, тогда используем готовый auto-rig tool:

### Ekza Studio Auto-Rig — запасной путь для Tripo

- Репозиторий: https://github.com/ekza-space/ekza-studio
- Инструмент: https://studio.ekza.io/autorig
- Руководство: https://github.com/ekza-space/ekza-studio/blob/main/docs/guides/autorig.md
- Исходный код MIT; отдельные каталоги и fixtures имеют собственные условия.
- Принимает humanoid GLB в T-pose/A-pose, строит skeleton и skin weights, позволяет добавить CC0-анимации Quaternius и экспортировать GLB/VRM.
- Не создаёт facial expressions или spring bones; alpha, требует проверки деформаций.

### AnimStudio — отдельный редактор движений

- Репозиторий: https://github.com/Sheggyb/AnimStudio
- AGPL-3.0.
- Можно использовать отдельно для rigging/редактирования клипов и экспорта GLB. Не встраивать код в A-01 без отдельного анализа AGPL-обязательств.

## Runtime-кандидат

### avatar-stage

- Репозиторий: https://github.com/rana-jatin/avatar-stage
- MIT.
- Humanoid rig detection, процедурные idle-анимации, ARKit expression presets и viseme lip-sync.
- Требует уже rigged humanoid; лицевые движения зависят от наличия совместимых morph targets в самой модели.

### three-vrm

- Репозиторий: https://github.com/pixiv/three-vrm
- Использовать для загрузки и управления VRM-специфичными возможностями.
- GLB остаётся основным форматом A-01; VRM — дополнительный вариант, если он даёт необходимые face/hair physics возможности.

## Новый порядок разработки

1. Создать временный женский аватар в VRM Avatar Maker; подобрать короткие светлые волосы и голубые глаза как приближение к референсу.
2. Экспортировать VRM 1.0 и GLB.
3. Загрузить оба файла в EVA Character Lab и сравнить диагностику: humanoid bones, skinned meshes, expressions, visemes, spring bones и размер.
4. Проверить blink, look-at, эмоции, mouth/visemes и физику волос; проверить доступные idle/gesture клипы.
5. Зафиксировать фактические имена костей, expressions, клипы и ограничения экспорта.
6. Если VRM Maker не проходит тест — проверить Avatar Studio как контрольный rig с ARKit face shapes.
7. Выбрать один базовый rig/runtime-контракт.
8. Перенести внешность Евы и аниме-стилизацию: короткие волнистые светло-русые волосы до подбородка и голубые глаза. Тестовый аватар не становится финальной Евой автоматически.
9. Отдельно оценить перенос skin weights на Tripo mesh; при неудаче использовать Ekza как fallback.
10. Сохранить один постоянный Character ID `eva-character-main`; эмоции и анимации не должны создавать отдельные модели.

## Acceptance checklist

- [ ] Найден и скачан готовый rigged GLB/VRM с подтверждённой лицензией.
- [ ] Проверены кости, skin weights и названия joints.
- [ ] Проверены все встроенные animation clips.
- [ ] Проверены facial morph targets: blink, smile, frown, jaw/mouth, visemes.
- [ ] Проверены gaze/eye bones и spring bones, если присутствуют.
- [ ] Модель успешно загружается в EVA Character Lab.
- [ ] Один экземпляр подключён к общей A-01 сцене.
- [ ] Оригинальные файлы и лицензии сохранены; upstream asset не выдаётся за оригинальную модель Евы.
- [ ] Финальная внешность Евы остаётся отдельным этапом; временный тестовый аватар не становится финальным персонажем автоматически.

## Правило интеграции

Сначала используем upstream-проект как готовое приложение или asset. В production A-01 переносим только проверенный экспорт и минимальный адаптер. Не копируем большие сторонние приложения внутрь проекта без необходимости, лицензированной проверки и тестов. Основная ветка main не заменяется экспериментами.

**Текущий приоритет:** VRM Avatar Maker → экспорт VRM/GLB → диагностика в EVA Character Lab → выбор rig contract → создание аниме-образа Евы → интеграция в A-01.