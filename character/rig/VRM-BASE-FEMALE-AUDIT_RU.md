# VRoid Base Female — binary audit

Дата проверки: 14 декабря 2026  
Назначение: технический донор для проверки EVA humanoid runtime; не production-модель Евы.

## Источник и идентификация

- Upstream-файл: https://github.com/zz85/midiviz/blob/gh-pages/pianist/assets/models/vroid-base-female.vrm
- Первоначальный автор: pixiv / VRoid Project.
- Официальные условия VRoid sample models: https://vroid.pixiv.help/hc/en-us/articles/4402614652569-Do-VRoid-Studio-s-sample-models-come-with-conditions-of-use
- Размер бинарника: 16 323 872 байта.
- GitHub blob SHA: `1bdb2cafb3076523eed1890c66343a7e6a825bbc`.
- В upstream-исследовании опубликован усечённый префикс SHA-256: `1995f174f6c8f221`. Это не полный digest и не замена самостоятельному SHA-256 после локального скачивания.
- Встроенная VRM meta: title `Base_Female`, generator `UniGLTF-1.28`, `licenseName=CC0`, `commercialUssageName=Allow`; ссылка разрешений содержит `modification=allow`, `redistribution=allow`, `credit=unnecessary`.

## Фактически прочитанная структура

| Свойство | Значение |
| --- | --- |
| Контейнер | GLB v2 / VRM 0.x |
| Узлы | 87 |
| VRM humanoid mappings | 54 |
| Skin objects | 2 |
| Joints на каждом skin | 83 |
| glTF meshes | 2 |
| Face mesh | 10 primitives, по 56 morph targets на primitive |
| Body mesh | 9 primitives, без morph targets |
| VRM blend-shape groups | 15 |
| Анимационные клипы | 0 |

Humanoid mapping включает тело, руки, ноги, кисти, 30 пальцевых костей, глаза и верхнюю часть груди. Кости имеют VRoid-имена `J_Bip_*`; их нельзя считать совпадающими с именами EVA contract без явного semantic mapping.

## Найденные VRM 0.x expression groups

- Vowel visemes: `a`, `i`, `u`, `e`, `o`.
- Blink: `blink`, `blink_l`, `blink_r`.
- Presets: `angry`, `fun`, `joy`, `sorrow`.
- Custom/unknown presets: `surprised`, `extra`.
- `neutral` присутствует как базовая группа.

Наличие 56 morph target slots на Face mesh не означает наличие 56 независимо названных EVA/ARKit каналов. В VRM metadata доступно 15 групп выражений, поэтому этот донор годится для проверки загрузки humanoid skeleton и базовых preset-эмоций, но не закрывает контракт 25 независимых facial channels.

## Интеграция в A-01

В `platform/src/character-runtime.js` есть индексатор VRM 0.x `blendShapeMaster.blendShapeGroups`. Он использует GLTFLoader associations, сопоставляет VRM mesh indices с загруженными Three.js mesh primitives и принимает выражения через:

```js
runtime.setMotionFrame({
  expressions: {
    blink: 0.7,
    joy: 0.35,
    a: 0.2
  }
});
```

Это совместимость уровня expression metadata. Она сама по себе не обеспечивает:
- правильный VRM MToon shader;
- SpringBone physics;
- production-ready look-at;
- точную артикуляцию на 25 EVA channels;
- анимационные клипы тела — в бинарнике их нет.

Для faithful VRM rendering потребуется отдельный проверенный VRM loader (например, `@pixiv/three-vrm`) либо контролируемый Blender import/conversion. Не считать обычный GLTFLoader достаточным для полной VRM 0.x совместимости.

## Решение

1. Оставить файл как проверенный технический donor reference, не копировать его в production-папку и не подменять им внешность Евы.
2. Использовать его skeleton / expression structure для тестирования VRM 0.x adapter.
3. В едином `character/eva_master.blend` создать оригинальную EVA-внешность: короткие мягкие светло-русые волосы, голубые глаза, утверждённый комплект одежды.
4. Доработать лицо до 25 независимых EVA channels; создать отдельные body clips на одном skeleton.
5. До импорта в production репозиторий выполнить локальное скачивание, полный SHA-256, проверку лицензии, Blender inspection и runtime acceptance.

## Ограничение проверки

JSON chunk бинарника был прочитан через GitHub file response и структурно разобран. Файл не был открыт в Blender и не был загружен в браузерный A-01 runtime. Геометрические деформации, skin weights, внешний вид материалов и физика волос/одежды визуально не принимались.


## Полная карта humanoid bones

54 семантических VRM humanoid entries сопоставлены с фактическими именами glTF nodes. Полная машиночитаемая карта хранится в `character/manifest.json` → `license.baseModel.humanoidNodeMap`. Ключи соответствуют semantic names VRM; значения — точные node names из бинарника.

Карта включает hips/spine/chest/upperChest/neck/head, плечи/руки/кисти, ноги/ступни/пальцы обеих рук и отдельные leftEye/rightEye. Она предназначена для будущего retarget/import pipeline и не означает, что все эти кости уже анимируются в браузере.
