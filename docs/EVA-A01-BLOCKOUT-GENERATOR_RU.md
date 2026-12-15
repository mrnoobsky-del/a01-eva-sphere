# EVA A-01 procedural blockout

Run inside Blender:
```bash
blender --background --python character/tools/build_eva_blockout.py
```
Creates `character/eva_blockout.blend`.

## Verified pipeline

GitHub Actions run #10 successfully generated the editable Blender scene and PNG preview:
https://github.com/mrnoobsky-del/a01-eva-sphere/actions/runs/49455474802

Artifact: `eva-a01-blockout` (Blender scene + PNG). The render was reviewed. It confirms that the Blender build and render pipeline execute, but the scene is still a primitive mannequin/blockout and does not meet the supplied A-01 character reference.

## Review findings from run #10

- Hair guide curves were parented directly to the head bone without preserving their intended world-space placement; the render shows them detached from the head.
- Torso, skirt, limbs and head are still primitive forms; garment silhouette and material presentation are not close to the reference.
- The face lacks sculpted features and detailed eye geometry.
- The preview color management is too washed out for judging the target palette.

A corrective commit converts curve details to mesh before applying the armature modifier and standardizes preview color management. This correction is committed but its next render has not yet been verified.

## Current scope

The scene is a pipeline/proportion test with a 1.65 m target and semantic armature. It is not production geometry. It still lacks realistic anatomy, detailed hands/fingers, tailored clothing, proper hair mesh, facial shape keys, lip sync and animation clips.

## Next art pass

1. Verify corrected curve-to-mesh rig binding and rerender.
2. Replace primitives with sculpted/retopologized body and head meshes.
3. Build the short wavy bob as a fitted hair cap plus layered groomed locks.
4. Tailor the off-shoulder pink/black striped sweater, pleated skirt, tights, platform shoes and choker to the reference sheet.
5. Add detailed hands, proper skin weights, ten expression targets and animation clips.
