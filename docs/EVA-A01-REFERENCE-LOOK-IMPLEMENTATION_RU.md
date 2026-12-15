# EVA A-01 — reference look implementation status

## Applied in EVA STUDIO
- VRM 0.x import through `@pixiv/three-vrm`.
- VRM runtime update on every render frame.
- VRM expression presets are routed to supported VRM expressions.
- An optional EVA material palette preview recolors materials only when their material/object names identify hair, skin, eyes, clothing or accessories.
- The palette action reports how many materials were matched; it does not pretend that missing geometry has been created.

## Visual target
The user-provided EVA A-01 reference sheet defines:
- short, softly wavy light-blonde bob;
- blue eyes and soft facial proportions;
- 1.65 m target height;
- pink/black striped off-shoulder sweater;
- black pleated skirt, dark tights and black shoes;
- black choker;
- front, rear, profile and three-quarter views;
- ten facial expression targets and a small pose/gesture library.

## Donor limitations
The audited VRoid Base Female is a technical donor only. It has a scalp cap rather than the target bob hairstyle, a school-uniform outfit rather than the EVA outfit, and a limited expression set rather than the complete EVA face contract. The palette preview cannot change these mesh shapes or create garment stripes.

## Required production work
1. Create and fit the EVA bob hair mesh and groomed strand layers.
2. Model the sweater with its neckline, sleeve shape and pink/black stripe topology.
3. Model the pleated skirt, tights, shoes and choker as separate rigged meshes.
4. Refine face proportions, eye shape and blue iris material against the reference.
5. Bind all meshes to one canonical 1.65 m humanoid rig.
6. Author the full facial shape-key set and body animation clips.
7. Validate deformation, silhouettes and materials in front/back/profile/three-quarter views.
8. Only then mark the GLB/VRM as the production master.

## Acceptance rule
A donor preview or recolored donor is never labelled as the final EVA character. The production asset remains pending until the actual EVA geometry has been authored and visually accepted.
