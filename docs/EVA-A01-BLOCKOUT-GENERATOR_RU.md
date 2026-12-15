# EVA A-01 procedural blockout

Run inside Blender:
```bash
blender --background --python character/tools/build_eva_blockout.py
```
Creates `character/eva_blockout.blend`.

## Verified pipeline

GitHub Actions run #6 successfully generated the editable Blender scene and rendered a PNG preview:
https://github.com/mrnoobsky-del/a01-eva-sphere/actions/runs/49454907186

The first preview exposed two quality issues: material colors were not connected to Principled BSDF nodes for Cycles, and the torso silhouette needed a base mesh beneath the sweater. The generator has since been updated to use node-based materials, add a torso base, add simple brow/mouth guides, and parent curve details to the head bone. A new render must verify these changes.

## Current scope

The scene is a first editable blockout with a 1.65 m target, semantic armature, basic silhouette, blue eyes, blonde bob guide curves, pink/black sweater bands, skirt, tights, shoes, choker and studio camera/lights.

It is explicitly not production geometry. Primitive meshes and rigid weights are for silhouette and pipeline tests only. It still lacks realistic anatomy, detailed hands/fingers, garment tailoring/folds, groomed hair, facial shape keys, lip sync and animation clips.

## Next art pass

Replace primitives with sculpted/retopologized meshes, author proper skin weights, tailor the knit sweater and pleated skirt, groom the bob, then build the 25 facial channels and 12 animation clips in the rig contract.
