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
