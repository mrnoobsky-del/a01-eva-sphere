# EVA A-01 procedural blockout

Run inside Blender:
```bash
blender --background --python character/tools/build_eva_blockout.py
```
Creates `character/eva_blockout.blend`.

The scene is a first editable blockout with a 1.65 m target, one semantic armature, basic silhouette, blue eyes, blonde bob guide curves, pink/black sweater bands, skirt, tights, shoes, choker and studio camera/lights.

It is explicitly not production geometry. Primitive meshes and rigid weights are for silhouette and pipeline tests only. It lacks realistic anatomy, detailed hands/fingers, garment tailoring/folds, groomed hair, facial shape keys, lip sync and animation clips. The saved scene is marked `BLOCKOUT_ONLY_NOT_PRODUCTION`.

Next art pass: replace primitives with sculpted/retopologized meshes, author proper skin weights, tailored knit sweater and pleated skirt, groom the bob, then build the 25 facial channels and 12 animation clips in the rig contract.
