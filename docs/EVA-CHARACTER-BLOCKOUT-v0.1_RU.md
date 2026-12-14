# EVA CHARACTER BLOCKOUT v0.1 — implementation record

Date: 14 December 2026  
Status: first procedural asset generated; not production-ready.

## Delivered
- Character ID: `eva-character-main`.
- Browser preview: [EVA Character Lab](../digital-twin/eva-face/eva-character-preview.html).
- Local package includes `eva_master_v0.1.glb`, the Python/trimesh generator, manifest and standalone preview.
- GLB generation was checked in the working environment: 63 named geometry parts, approximately 215 KiB.
- The preview source passed JavaScript syntax validation.

## Visual direction
Based on the user-provided character sheet: short wavy blonde hair, blue eyes, pink/black striped sweater, black choker, black skirt, dark tights and black shoes.

## Maturity and limitations
This is a procedural blockout assembled from primitive meshes. It is useful as a first 3D scene asset and as a naming/scale reference, but it is not a finished anime character. It has no humanoid skeleton, skin weights, facial morph targets, VRM metadata or baked animation clips. Browser gestures are simple procedural object rotations and are not a substitute for a production rig. The generated GLB is not currently committed as a binary repository object; the reproducible generator and browser preview are in the repository, and the package is supplied separately.

## Next verifiable milestone
Replace the blockout geometry with a coherent, quality-controlled character mesh while retaining the same character ID and visual identity; add a humanoid rig and facial rig; export one GLB/VRM master; then map the existing EVA FACE motion contract to that rig. Do not create separate character assets for emotions.
