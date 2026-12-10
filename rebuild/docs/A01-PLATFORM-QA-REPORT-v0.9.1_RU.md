# A-01 Platform QA Report — v0.9.1

**Branch:** `rebuild/scene-architecture-v0.2`  
**Date:** 2026-12-10  
**Scope:** Shared runtime, L00–L04 scene adapters, R-01 portal flow, object navigation, local Three.js dependency and responsive UI source.

## Executive status

**Static source audit: fixes applied. Browser/WebGL QA: BLOCKED / NOT RUN.** This report distinguishes source-level checks from execution in a real browser. No visual, performance or interaction test is marked passed without an actual browser run.

## Defects found and corrected

| ID | Severity | Finding | Correction | Status |
|---|---|---|---|---|
| QA-001 | Blocker | L00 referenced `portalHalf` before its `const` declaration while creating the inner doorway walls. This causes a temporal-dead-zone ReferenceError during Dome startup. | Moved declaration before both wall-geometry calls. | Fixed in branch |
| QA-002 | High | Dome rebuild reset `exploded` unconditionally. The view could be expanded but the control reported false and the next click could not reliably collapse it. | Preserve state for Dome rebuild; sync button state from `exploded`. | Fixed in branch |
| QA-003 | Medium | Dome object list exposed only D01 for L01–L04, despite all 60 modules being registered. | List now enumerates all 60 modules and all ten level routes. | Fixed in branch |
| QA-004 | Low | Unreachable simplified fallback remained in the five-level mount loop after all five levels gained adapters. | Removed fallback generator and fail explicitly for unsupported levels. | Fixed in branch |

## Static checks

| Check | Result |
|---|---|
| Five dedicated level adapters imported and mounted | Source-confirmed |
| Canonical modules | 60 IDs across L00–L04 |
| Level routes | 10 IDs across L00–L04 |
| Shared renderer | One platform renderer; no renderer in level adapters |
| Animation ownership | No independent `requestAnimationFrame` in level adapters |
| Local Three.js dependency | Present at `vendor/three/build/three.module.min.js`; relative import resolves from platform page |
| R-01 scene adapter and return portal metadata | Present in source |
| Mobile layout rules | Source includes <=900px bottom panel and <=520px horizontal scene navigation; device test pending |

## Browser and device checks — pending

- Initial page load and module import execution.
- WebGL context creation, console errors and visual scene rendering.
- Explode/collapse interaction and all-level visibility.
- Module list selection, raycaster picking and detail panel updates.
- Entry into R-01 and return to Dome.
- Light/dark theme switching.
- Desktop and mobile panel, touch drag, pinch zoom and viewport resizing.
- FPS, memory/GPU resource release and long-session scene switching.

A browser automation attempt was not started because the connected browser wallet balance was insufficient. This is a tooling/billing blocker, not a test result. No browser QA is claimed.

## Known limitations and risks

1. Portal proximity is camera-distance based, not character position or collision based.
2. Adapter `dispose()` methods are mostly no-ops; the shared root cleanup disposes attached geometry/materials. GPU leak behavior across repeated scene changes remains unverified.
3. Geometry is conceptual, not validated BIM/IFC or dimensionally coordinated construction data.
4. Areas, occupancy, fire strategy, egress, accessibility, structural loads, HVAC, water, power and equipment specifications remain TBD.
5. The campus scene has separate animation/state behavior and needs its own transition and resource QA.

## Release gate

Do not merge to `main`, publish to Wix, or replace public site builds until browser QA is completed on desktop and mobile, blocker/high defects are closed, and a release candidate is explicitly approved.
