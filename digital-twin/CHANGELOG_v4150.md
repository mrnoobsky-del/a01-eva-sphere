# A-01 v4.15.0 — Unified Workspace

**Дата:** 10 декабря 2026 года  
**Статус:** review candidate

## Added
- Desktop workspace shell with persistent left navigation.
- Context inspector on the right; the central page narrows while it is open.
- Mobile bottom-sheet inspector and overlay navigation.
- Escape and scrim dismissal.
- Desktop hero composition that keeps the Sphere visible on the right.
- Desktop/mobile layout diagrams and Russian implementation specification.

## Preserved
- Existing Public Experience content and section renderers.
- Overview / Levels mode switching and language controls.
- Existing embedded 3D viewer and digital-twin entry flow.
- Three.js model source and scene geometry.

## Not included
- Moving full section markup into the inspector.
- Lazy-loading individual interior scenes.
- Changes to the digital-twin renderer or engineering model.

## Verification
Static patch inspection only. Browser, touch-device, accessibility and WebGL regression checks remain required before merging to main.


# A-01 v4.15.0 — Digital Twin Workspace repair

## Fixed
- Consolidated the effective desktop drawer layout into a real second grid column.
- Removed desktop fixed-position overlap: the context panel now narrows the 3D stage instead of covering it.
- Restored the mobile bottom-sheet model with a working backdrop scrim.
- Enabled modal semantics on mobile through the shared 780 px breakpoint.
- Synchronized scrim and accessibility role when viewport size changes while the panel is open.
- Updated digital twin version labels to 4.15.0.

## Preserved
- Three.js scene, geometry, model sources, object cards, Eva commands, level controls, themes and interior overlays.

## Verification
Static DOM/CSS/JS inspection only. Browser, touch-device and WebGL regression checks remain required.


## v4.15.1 — visual refinement
- Fixed desktop grid sizing so the inspector occupies a reserved second column and cannot overlap the central 3D workspace.
- Added explicit grid placement and min-width constraints for the scene and inspector.
- Removed the Space theme and System theme choice; only strict white/black and black/white modes remain.
- Removed violet/cosmic UI accents from the active theme layer. 3D model materials remain unchanged.
- Normalized legacy saved theme values to one of the two supported modes.
- Static source verification only; local browser retest is still required.
