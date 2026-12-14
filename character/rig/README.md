# EVA Character Rig Contract v1.0

Status: target specification; not yet present on the v0.1 blockout.
Canonical character ID: `eva-character-main`.

## Single-source asset policy

- One editable source: `character/eva_master.blend`.
- Exported web asset: `character/eva_master.glb`.
- Optional humanoid interchange export: `character/eva_master.vrm`.
- All exports must come from the same Blender master and carry the same character ID and semantic version.
- Never create per-emotion models or independently edit GLB/VRM exports.

## Coordinate and scale

- Blender authoring units: metres.
- Character height target: 1.65 m from floor to crown, adjustable only through a versioned master revision.
- Rest pose: relaxed A-pose, arms 35–45 degrees from torso, palms facing inward, feet parallel.
- Character forward: local -Z for the A-01 scene adapter unless the export pipeline applies a documented conversion.
- Origin: ground plane midway between feet; root bone at pelvis/ground-aligned character origin.
- Apply object transforms before export; preserve a consistent forward/up axis across revisions.

## Humanoid skeleton

The export must include the VRM 1.0 humanoid essentials and these stable semantic bone names (case-sensitive in the A-01 adapter map):

| Semantic key | Canonical bone name | Parent |
|---|---|---|
| hips | Hips | Root |
| spine | Spine | Hips |
| chest | Chest | Spine |
| upperChest | UpperChest | Chest |
| neck | Neck | UpperChest |
| head | Head | Neck |
| leftShoulder | LeftShoulder | UpperChest |
| leftUpperArm | LeftUpperArm | LeftShoulder |
| leftLowerArm | LeftLowerArm | LeftUpperArm |
| leftHand | LeftHand | LeftLowerArm |
| rightShoulder | RightShoulder | UpperChest |
| rightUpperArm | RightUpperArm | RightShoulder |
| rightLowerArm | RightLowerArm | RightUpperArm |
| rightHand | RightHand | RightLowerArm |
| leftUpperLeg | LeftUpperLeg | Hips |
| leftLowerLeg | LeftLowerLeg | LeftUpperLeg |
| leftFoot | LeftFoot | LeftLowerLeg |
| rightUpperLeg | RightUpperLeg | Hips |
| rightLowerLeg | RightLowerLeg | RightUpperLeg |
| rightFoot | RightFoot | RightLowerLeg |

Finger bones are recommended for expressive gestures. Include eye bones/helpers named `Eyes`, `LeftEye`, and `RightEye` if supported by the authoring/exporter. `Head` and `Eyes` are the default helper names currently expected by the runtime; actual exported node names must be confirmed and supplied through `boneMap`.

## Facial expression contract

Use these exact morph target names to match `EVA_FACE_CHANNELS` in `platform/src/character-runtime.js`:

`jawOpen`, `mouthSmileLeft`, `mouthSmileRight`, `mouthFrownLeft`, `mouthFrownRight`, `mouthStretchLeft`, `mouthStretchRight`, `mouthFunnel`, `mouthPressLeft`, `mouthPressRight`, `mouthLeft`, `mouthRight`, `browInnerUp`, `browOuterUpLeft`, `browOuterUpRight`, `browDownLeft`, `browDownRight`, `eyeBlinkLeft`, `eyeBlinkRight`, `eyeSquintLeft`, `eyeSquintRight`, `eyeWideLeft`, `eyeWideRight`, `noseSneerLeft`, `noseSneerRight`.

At minimum, blink must be bilateral and independently addressable. Mouth shapes must deform the same face mesh and remain compatible with speech lip-sync. Keep neutral as the zeroed rest state. Validate that no shape key causes eye, teeth, tongue or hair intersections at full weight.

VRM expressions (happy, angry, sad, relaxed, surprised, aa, ih, ou, ee, oh, blink) may map to combinations of these base channels; do not duplicate facial geometry.

## Animation clip names

Use these exact clip names in the GLB where practical:

- `idle`
- `breathing`
- `wave`
- `point`
- `open-palms`
- `nod`
- `shake`
- `listening`
- `thinking`
- `speaking`
- `laugh`
- `supportive`

Clip naming aliases belong in `clipMap`, not in separately exported character models. Facial expression and gaze channels remain independently controllable during body clips.

## Automated GLB structure check

From the `platform` directory, run:

```bash
npm run validate:eva
```

Or validate an exported file directly:

```bash
node character/rig/validate_asset.mjs path/to/eva.glb
```

The validator reads the GLB v2 JSON chunk without installing dependencies and checks for a skin, core humanoid joints, the 25 named facial morph targets and the recommended animation clips. Missing clips are warnings; missing skin, required joints or facial channels fail validation. This is a structural check, not a substitute for Blender visual inspection or the Khronos glTF Validator.

## Required asset validation before release

1. Confirm the file opens in Blender and exports without warnings.
2. Confirm one armature, expected humanoid bones, valid skin weights and no detached mesh parts.
3. Confirm all 25 facial channels exist on the exported mesh and move the expected regions.
4. Confirm the named animation clips are present and transitions do not snap.
5. Validate GLB with Khronos glTF Validator.
6. Validate VRM humanoid mapping, expressions and look-at if VRM export is produced.
7. Load the exact asset through `EvaCharacterRuntime` in A-01; verify the diagnostic map.
8. Test desktop and mobile frame-time, memory, reduced-motion and 2D fallback.
9. Record version, file size, triangle count, texture budget, licence and SHA-256 in the asset manifest.

A file that merely contains a mesh or a skeleton is not a production-ready EVA master.


## VRM 0.x / VRM 1.0 base-model compatibility

The validator accepts either canonical A-01 bone names or semantic humanoid mappings stored in the VRM 0.x `extensions.VRM.humanoid.humanBones` / VRM 1.0 `extensions.VRMC_vrm.humanoid.humanBones` structures. A mapped humanoid joint must also be present in the glTF skin. This allows a VRoid donor to be checked before its bones are renamed/remapped into the EVA master contract.

The runtime must still receive an explicit `boneMap` for donor-specific names such as VRoid's `J_Bip_*`; passing structural validation does not automatically make the rig compatible with the current runtime.

## Current free donor candidate — VRoid Base Female

Candidate recorded in `character/manifest.json`:
- Official pixiv source/licensing: https://vroid.pixiv.help/hc/en-us/articles/4402614652569-Do-VRoid-Studio-s-sample-models-come-with-conditions-of-use
- Convenient VRM download mirror: https://shapeweld.com/free-vrm-models/vroid-base-female
- Reported format/specs: VRM 0.x, 14,804 triangles, 54 bones, vowel lip-sync, blink and four expression presets.
- License: pixiv explicitly lists VRoid base models among its CC0 sample assets. The mirror states CC0 1.0 and links back to pixiv's official terms.

**Role:** technical donor for testing humanoid mapping, facial animation and a replaceable base mesh. It is not the final EVA appearance: its current hair/wardrobe do not match the approved Eva design. We will replace/adapt hair, materials and clothing in one Blender master. The model is not yet imported into the repository; its embedded metadata and exact downloaded file hash still need verification.

The validator was extended to understand VRM 0.x and VRM 1.0 humanoid maps. Automated tests now cover canonical A-01 bone names, VRM semantic mappings, missing bones and invalid skin references.


## Проверенный VRoid Base Female binary · 14 декабря 2026

Для точной проверки кандидата найден и получен через GitHub коннектор исходный VRM-файл в публичном репозитории `zz85/midiviz`, ветка `gh-pages`:

- Файл: `pianist/assets/models/vroid-base-female.vrm`.
- Размер: 16 323 872 байта.
- Опубликованный SHA-256 prefix: `1995f174f6c8f221` (только первые 16 hex-символов; полный хэш не заявляется).
- Встроенный VRM metadata: `title=Base_Female`, `exporterVersion=VRoidStudio-0.14.0`, `specVersion=0.0`, `licenseName=CC0`, `commercialUsageName=Allow`.
- VRM 0.x `humanoid.humanBones` map присутствует; `blendShapeMaster.blendShapeGroups` содержит vowel visemes `a/i/u/e/o`, blink и пресеты angry/fun/joy/sorrow/surprised/extra.
- Независимый разбор структуры описывает 14 804 треугольника и 54 кости.

Источники: https://github.com/zz85/midiviz/blob/gh-pages/pianist/assets/models/vroid-base-female.vrm и https://zz85.github.io/midiviz/pianist/assets/models/CREDITS.html. Лицензия сверена с официальным списком pixiv: https://vroid.pixiv.help/hc/en-us/articles/4402614652569-Do-VRoid-Studio-s-sample-models-come-with-conditions-of-use.

**Важное ограничение:** VRM blendshape groups — это группы привязок к морфам, а не 25 независимых EVA/ARKit каналов. Vowel visemes и четыре эмоции не заменяют полный лицевой rig. У Base Female нет полноценной причёски; виден scalp cap, одежда — форма. Это проверенный технический donor, но не финальная внешность Евы. Файл пока не добавлен в EVA-репозиторий, не открыт в Blender и не проверен в A-01 браузере.


## Binary audit of the VRoid Base Female donor

The exact upstream binary was retrieved and its GLB/VRM JSON chunk parsed. See [VRM-BASE-FEMALE-AUDIT_RU.md](./VRM-BASE-FEMALE-AUDIT_RU.md) for source, metadata, Git blob SHA, structure and limitations. The complete 54-entry semantic-to-node map is stored in `character/manifest.json` at `license.baseModel.humanoidNodeMap`.

Verified structure:
- 87 nodes; 54 VRM humanoid mappings; 2 skins with 83 joints each.
- Face mesh: 10 primitives, each with 56 morph target slots; Body mesh: 9 primitives without morph targets.
- 15 VRM 0.x expression groups: neutral, a/i/u/e/o, blink/blink_l/blink_r, angry/fun/joy/sorrow, surprised and extra.
- No embedded animation clips.

A-01 runtime now indexes VRM 0.x `blendShapeMaster.blendShapeGroups` using GLTFLoader associations. Expression presets are passed through `setMotionFrame({ expressions: { blink: 0.7, joy: 0.35 } })`. This is a compatibility bridge for preset expressions, not a replacement for the 25 independent EVA facial channels.

The ordinary GLTFLoader path does not by itself implement VRM MToon, SpringBone or complete look-at behavior. A dedicated VRM loader or a controlled Blender conversion is still required for faithful VRM rendering. The donor has not yet passed Blender or browser acceptance.
