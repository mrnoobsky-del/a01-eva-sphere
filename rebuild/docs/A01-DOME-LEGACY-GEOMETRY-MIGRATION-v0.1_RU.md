# A-01 Dome — legacy geometry migration specification

**Revision:** 0.1 · **Date:** 10 December 2026  
**Target:** `digital-twin/platform/scenes/dome.js`  
**Source baseline:** `digital-twin/eva-sphere-a01-v495-pbr-reflection-preview.html`  
**Secondary reference:** `digital-twin/eva-sphere-a01-v400-primary-architecture-baseline.html`  
**Stable space registry:** `docs/A01-MASTER-SPACES-SYSTEMS-MATRIX-v0.1_RU.csv`  
**Status:** source audited; L00–L02 concept geometry migrated; L03–L04 extraction and browser QA pending

## 1. Migration decision

The v4.95 file is the current detailed geometry and interaction reference for the dome. It is a complete web experience, not a portable scene module: its main 3D script includes renderer/camera setup, adaptive rendering, orbit and first-person walking, UI and DOM references, selection and hover systems, material/theme bindings, LOD, shell service animations, engineering overlays, and scene construction in one large runtime.

Do not copy the entire HTML into an iframe or mount its renderer inside the new platform. Extract only geometry, stable data, and scene-local interactions; reimplement them against the shared A-01 Scene API.

## 2. Source anatomy confirmed

The v4.95 main scene script includes:
- five level elevations in `levelY` and level metadata in `levelInfo`;
- the 60-space catalog assembled from `coreItems`, `unitItems`, and `moduleCatalog`;
- street / circulation features in `streetFeatures`;
- service and envelope feature registries in `shellPanelFeatures`, `skyPanelFeatures`, and `allFeatures`;
- stable feature lookup through `featureById`, `itemGroups`, and `itemMeshes`;
- per-module curved geometry helpers, including `makeDolekArcWall`, `makeDolekArcRail`, `curvedFootprint`, `makeBuilding`, and the R-01-related door / vestibule geometry;
- level-specific and global systems such as the central core, waste nodes, energy and climate concepts, crown ventilation, shell cassettes, sky panels, tower, galleries and streets;
- LOD batching and pick proxies for repeated modules, including `buildDolekLodBatches`, `setDolekLodMode`, and `updateDolekLod`;
- walking interactions such as `createWalkDoor`, `findNearbyWalkDoor`, stairs, and `interactWalkTarget`.

This inventory is a source map, not a claim that all functions have already been migrated.

## 3. Required adapter boundary

The new `createDomeScene(context)` must receive the shared `THREE`, `root`, `registry`, `invalidate`, and capability services. It must not create a new WebGLRenderer, canvas, camera, global animation loop, or duplicate app shell.

Recommended internal groups:
- `shell`: primary envelope, lattice, doors, serviceable cassettes;
- `levels/L00-L04`: floor plates, ring galleries, 60 spaces and furniture;
- `core`: atrium, vertical circulation and shared risers;
- `streets`: public and service routes;
- `systems`: air, water, energy, waste, thermal and ICT overlays;
- `landscape`: gardens and planted areas;
- `interaction`: selection proxies, portal and stair metadata.

All geometry must be attached under the supplied scene root and disposed by the scene manager. Materials/textures must be owned by the scene or explicitly shared through an asset/material registry to avoid cross-scene disposal bugs.

## 4. Migration order

1. **Data contract:** parse and reconcile the 60 IDs against the master matrix. No renumbering; preserve source IDs and aliases.
2. **Silhouette:** envelope, structural ring / support concept, five floor levels, central atrium and crown.
3. **Spatial layout:** map each L00–L04 record to a group, transform and source geometry family.
4. **Dolek modules:** port high-detail geometry and create MID/FAR representations plus selection proxies; verify that LOD transitions preserve selectable IDs.
5. **Circulation:** public streets, service routes, vertical links, stairs and lifts as concept geometry.
6. **Systems:** air, energy, water, waste, thermal, ICT and fire/alarm interface markers. All routes remain illustrative until engineered.
7. **Interaction:** object inspection, level focus, door portals, walk mode and safe transitions.
8. **Performance:** reuse shared geometry/materials, instance repeatable components, limit high-detail modules by camera distance, dispose correctly and profile on target devices.
9. **Parity review:** compare screenshots and interaction behaviour against v4.95 on desktop and mobile before replacing any existing platform scene.

## 5. Acceptance gates

- All 60 Spatial IDs resolve to exactly one canonical feature or a documented alias.
- The five levels and their names match the current matrix and source baseline.
- Every interactive module retains its stable ID through HIGH/MID/FAR LOD.
- Portal, stairs and lift interactions work on mouse, keyboard and touch.
- No per-scene renderer, canvas or independent RAF loop is created.
- Scene exit disposes scene-owned geometry, materials, textures, instanced buffers, event listeners and timers.
- Repeated Dome → R-01 → Dome transitions do not accumulate GPU resources.
- Mobile performance is measured, not inferred from desktop.
- All physical dimensions, engineering loads and compliance claims remain TBD until validated.

## 6. Current boundary

The platform now mounts `scenes/l00.js:createL00Level` from the shared Dome builder. L00 contains 12 source-derived conceptual module shells, canonical IDs, two route markers and the L00 waste-service node. The other four levels remain simplified instanced concept geometry; the complete v4.95 shell, high-detail module interiors, LOD, streets, systems and legacy walk interactions are not yet migrated. The portal remains a shared-runtime proof of concept and uses orbit-camera proximity, not the legacy walking controller.


## 7. L01 concept geometry migration — v0.6

The L01 source catalogue was reconciled against the master spatial matrix. The adapter `digital-twin/platform/scenes/l01.js` now owns the 12 canonical module IDs `A01-L01-D01..D12` and the two route IDs `A01-ST-L01-01` / `A01-ST-L01-02`.

Migrated concept elements:
- central winter garden with a low oval pond, stepping stones, footbridge, cascade, layered planting and planters;
- ring floor plate and inner public promenade;
- 12 sector shells with glazed outer arc, radial partitions, roof plates and entry openings;
- indicative fixtures for quiet lounge, retail, cafe, service counter and pickup point;
- Atrium Plaza and Garden Walk route markers;
- stable selection metadata, descriptions and explicit CONCEPT / TBD boundaries.

The source v4.95 contains a richer garden and full Dome construction. This adapter is a focused geometry extraction, not a pixel-identical port. The 3D model units are not calibrated construction dimensions. Water treatment, humidity, drainage, plant lighting, structural loads, food-service exhaust, fire strategy, accessibility and all utility capacities remain TBD.

L02–L04 remain simplified placeholders. Browser/WebGL QA, mobile interaction/performance, visual parity and geometry hit-testing have not been performed.


## 8. L02 service and retail migration — v0.7

The v4.95 level-2 catalogue and master spatial matrix were reconciled. The new adapter `digital-twin/platform/scenes/l02.js` owns the 12 canonical module IDs `A01-L02-D01..D12` and route IDs `A01-ST-L02-01..02`.

Migrated concept elements:
- ring floor plate, radial sector shells, glazed outer arc, partitions, roof plates and entry openings;
- retail gallery, cafe/kitchen, two workshops, energy node, boutique, mini-market, service salon, coffee point, shop, repair studio and delivery point;
- indicative fixtures: shelving, counters, workshop benches, symbolic energy cabinets and storage modules, food-service silhouettes and delivery lockers;
- separate public Trade Street and service-corridor route markers;
- registry descriptions and explicit CONCEPT / TBD metadata.

The adapter preserves the v4.95 L02 half-sector rotation offset. The energy node's cabinets and storage blocks are visual placeholders, not an electrical single-line diagram, battery specification or verified power system. Kitchen hood, cold display and service equipment are illustrative only.

No floor area, occupancy, retail capacity, energy capacity, electrical protection, battery chemistry, food safety, ventilation, drainage, fire compartmentation, accessibility or egress performance is calculated or approved. The service corridor is not a certified fire or evacuation route. At the time of that earlier audit, L03–L04 were simplified placeholders; L03 and L04 have since been migrated to dedicated concept adapters. The separate R-01 interior adapter remains independent. Browser/WebGL QA, mobile performance, visual parity and hit-testing remain pending.


## 9. L03 residential and green terrace migration — v0.8

The v4.95 module catalogue and master spatial matrix were reconciled for all 12 L03 IDs. The adapter `digital-twin/platform/scenes/l03.js` owns `A01-L03-D01..D12` and route IDs `A01-ST-L03-01..02`. The source level rotation offset is zero; the adapter preserves the source's 12-sector sequence and common ring radii.

Migrated concept elements:
- ring floor plate, radial sector shells, glazed outer arc, partitions, roof plates and inner entry openings;
- seven residential apartment modules, three guest-apartment modules, a shared green terrace and a common lounge;
- indicative transformable-bed/storage silhouettes for residential modules, guest storage detail, lounge furniture, terrace deck, planters and vegetation;
- Residential Walk and Green Boulevard route markers;
- canonical registry IDs and explicit CONCEPT / TBD metadata.

R-01 / Genkan remains a separate streamed interior scene and is not duplicated inside the L03 adapter. L03-D01 is the corresponding residential sector and retains the existing portal destination relationship. Portal proximity remains camera-based in the shared runtime, not character-walking based.

This migration is concept geometry, not a validated apartment design. Floor areas, occupancy, privacy/acoustic performance, daylight, ventilation, water and drainage, structural loads, accessibility, fire compartmentation, escape routes, terrace waterproofing, guardrails and landscape maintenance remain TBD. Browser/WebGL QA, mobile performance, visual parity, portal interaction and hit-testing remain pending. L04 remains simplified.


## 10. L04 control and intelligence migration — v0.9

The v4.95 module catalogue and master spatial matrix were reconciled for all 12 L04 IDs. The source rotation offset is `Math.PI/12`; the adapter `digital-twin/platform/scenes/l04.js` owns `A01-L04-D01..D12` and route IDs `A01-ST-L04-01..02`.

Migrated concept elements:
- ring floor plate, sector shells, radial partitions, glazed outer facade, inner access openings and roof plates;
- control tower, Eva digital center, observation deck, four office blocks, two laboratories, learning studio, technology workshop and coworking;
- indicative operator consoles, display surfaces, cabinet/rack silhouettes, lab bench and apparatus placeholders, learning presentation screen and workshop prototype stand;
- Management Gallery and Technical Contour route markers;
- stable registry IDs with CONCEPT/TBD metadata.

No actual control-room architecture, data-center topology, compute capacity, cooling strategy, electrical single-line diagram, laboratory specialization, machine schedule, occupancy, room area, acoustic treatment, structural design, guardrail, accessibility, fire strategy or egress calculation is represented as verified. The technical route is conceptual and is not a certified evacuation route. Browser/WebGL QA, mobile performance, visual parity, route and hit-testing remain pending.


## 11. Static integration QA — v0.9.1

The source audit identified and corrected a startup-blocking temporal-dead-zone error in L00: the `portalHalf` constant was referenced while constructing the two inner wall segments before its declaration. Its declaration now precedes both geometry calls.

The Dome scene rebuild previously reset `exploded` unconditionally after mounting. The state is now preserved when rebuilding Dome, and the control's `aria-pressed` and active class reflect the actual exploded state. Switching to a non-Dome scene still resets the exploded state.

The Dome navigation list now contains all 60 module IDs and all ten L00–L04 route IDs. The legacy simplified module-instance fallback was removed from the five-level mount loop; unsupported level numbers fail explicitly instead of silently rendering placeholder geometry.

The platform imports Three.js from `../../vendor/three/build/three.module.min.js`, resolving to the repository-root `vendor/three/build/three.module.min.js` file. The local file was confirmed present on the active rebuild branch.

### QA boundary

Completed: repository source review; required module and route ID checks; local dependency existence check; shared-renderer architecture checks (no additional `WebGLRenderer` or `requestAnimationFrame` in the level adapters); navigation-state source fixes.

Not completed: browser execution, JavaScript runtime/console inspection, WebGL rendering, pointer picking, portal transitions, mobile viewport/device performance, visual parity and GPU/resource profiling. The browser automation run did not start because the connected browser wallet balance was insufficient. No claim of browser verification is made.

Known design limitation retained: portal approach is measured by camera-to-portal distance, not a first-person character collider or walking position. All geometry, routes, occupancy and systems remain conceptual until independently engineered and verified.
