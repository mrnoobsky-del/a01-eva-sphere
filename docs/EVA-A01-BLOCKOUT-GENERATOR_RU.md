# EVA A-01 procedural blockout

This generator creates a first editable Blender scene for proportion and silhouette iteration.

## Run
```bash
blender --background --python character/tools/build_eva_blockout.py
```
Output: `character/eva_blockout.blend`.

## Included
- 1.65 m scale target and a single semantic humanoid armature.
- Basic body silhouette, face placement, blue eyes, light-blonde bob guide curves.
- Pink/black sweater material bands, skirt, tights, shoes and choker.
- Neutral studio camera, lights and ground.

## Explicit limitations
This is a procedural BLOCKOUT, not the approved realistic EVA model. The mesh primitives and rigid bone weights are for layout and pipeline testing. It does not yet include realistic anatomy, fingers, garment tailoring, true cloth folds, a groomed hairstyle, facial shape keys, lip sync, or animation clips. The sweater band pattern is material segmentation rather than a finished knit garment. The script intentionally labels the saved scene `BLOCKOUT_ONLY_NOT_PRODUCTION`.

## Next art pass
Replace each primitive with sculpted/retopologized meshes, create proper deformation topology and smooth skin weights, model the off-shoulder striped knit sweater and pleated skirt, groom the wavy bob, then author the 25 facial channels and 12 animation clips in the rig contract. Run the production exporter only after those tasks.
