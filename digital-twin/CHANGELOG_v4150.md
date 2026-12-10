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
