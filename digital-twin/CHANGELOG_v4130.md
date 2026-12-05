# A-01 v4.13.0 — Changelog

**Date:** 2026-12-05  
**Deployment:** Published to Wix and read back from the live static site.

## Welcome cup experience
- Replaced the complete cup-page iframe with a native canvas mounted inside the welcome step.
- Reused the existing WebGL procedural cup renderer and material/label composition.
- Added direct manipulation and front/back/reset controls.
- Added WebGL fallback presentation.
- Added compact “Ознакомиться подробнее” dialog with three tabs: Idea, Recipe, Serving.
- Replaced the long cup-offer paragraph/cards with a concise welcome sentence.
- Kept the eye hidden only while the cup step is active; other welcome steps and Eva chat remain unchanged.
- Added ResizeObserver sizing and a render-loop guard so the canvas stops drawing after the welcome step removes it.

## Preserved
- Desktop right-hand context panel in a dedicated grid column.
- Mobile bottom-sheet context panel.
- Main 3D scene and the rest of the welcome flow.

## Validation
- Live Wix source read-back confirms v4.13.0, direct canvas markup, external renderer source, detail tabs, and removal of the dynamically generated cup-page iframe.
- Browser/device visual QA has not yet been performed; no FPS or device-performance claim is made.
