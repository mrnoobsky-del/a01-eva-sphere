# EVA A-01 — production build workflow

## What this stage delivers
The repository now contains a repeatable Blender export/validation tool at
`character/tools/export_eva_master.py`. It exports the authored Blender master
to a packed GLB and writes a machine-readable validation report next to it.

It deliberately does not generate fake geometry and label it as the final Eva.
The supplied reference sheet remains the visual acceptance target.

## Build order
1. Model the adult character to the reference: front, back, profile and 3/4.
2. Author separate but rig-bound meshes for hair, sweater, skirt, tights, shoes and choker.
3. Create one humanoid armature with finger bones and stable deformation weights.
4. Create the 25 EVA FACE shape keys listed in `character/rig/README.md`.
5. Author the 12 body clips listed in `character/manifest.json`.
6. Run the exporter and resolve every missing item in the JSON report.
7. Load the resulting GLB into `digital-twin/eva-face/eva-studio.html`.
8. Run browser and device acceptance before updating the production manifest.

## Blender command
```bash
blender character/eva_master.blend --background --python character/tools/export_eva_master.py
```

Custom output:
```bash
blender character/eva_master.blend --background --python character/tools/export_eva_master.py -- --output character/eva_master.glb
```

## Acceptance gates
- Height: 1.650 m ± 0.015 m.
- Exactly one canonical armature.
- Required torso, limb, hand and foot bones present.
- All 25 named facial channels present.
- All 12 named animation clips present.
- GLB is packed, with no external texture dependency.
- JSON report records SHA-256, mesh count and triangle count.

A successful export is not the same as visual acceptance. The reference sheet must
still be checked in Blender and EVA STUDIO at all required angles. The GLB is not
production-ready until the visual and runtime gates pass.
