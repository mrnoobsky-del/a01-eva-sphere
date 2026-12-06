# A-01 v4.14.2 — Release Notes

**Date:** 6 December 2026  
**Status:** Published to GitHub and the A-01 Wix site.

## Public Experience 9.7

- The landing remains the default public entry and keeps the project presentation in the central content flow.
- The full A-01 v4.14.2 3D workspace loads on demand in the landing's model section.
- The landing now opens the model with the `?embed=1` presentation flag.
- In embedded mode, the duplicate cinematic welcome overlay is suppressed so the visitor moves directly from the landing into the 3D workspace.
- Direct visits to `/model.html` retain the cinematic arrival.
- The replay action remains available from settings.
- The existing Three.js r185 scene, responsive navigation rail, desktop context panel, mobile sheet, level controls, object inspection, themes and Eva chat are preserved.
- The engine and rendering loop are not replaced.

## Verification

- Static source checks confirm that the landing requests `/model.html?embed=1`.
- Static source checks confirm that embedded mode hides the intro overlay and direct-entry mode retains the intro startup path.
- Static source checks confirm that the manual replay hook remains present.
- The Wix landing and model files were updated without replacing the rest of the site's files.
- Manual pointer/touch, embedded-height, responsive and device-performance acceptance remains required. No FPS result is claimed.

## Scope and status

This is a presentation and navigation integration update. It does not change the physical-project status: A-01 remains a concept and digital-twin project, not a completed or operating building.
