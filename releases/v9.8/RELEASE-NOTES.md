# A-01 Public Experience 9.8 — Responsive Navigation Fix

**Date:** 10 December 2026  
**3D workspace baseline:** A-01 v4.14.2 / Three.js r185  
**Status:** The public landing source has been updated on GitHub's primary `main` branch. This commit does not deploy to Wix.

## Changes

- The “Overview / Levels” view switcher no longer shrinks or wraps individual characters at tablet widths.
- Between 1020 and 1199 CSS px, the long horizontal section navigation collapses into the menu. The project name, view switcher, language control and menu remain on one row.
- The switcher has content-sized, non-wrapping buttons and explicit `aria-controls` relationships.
- The second Russian label is “Уровни”; the English label is “Levels”.
- Existing view-switching behavior is preserved. The 3D engine, scene, engineering data and A-01 v4.14.2 workspace were not rewritten.

## Verification

Tested viewport widths: **390, 768, 1024, 1054, 1199, 1200, 1280 and 1600 px**.

| Check | Result |
|---|---|
| View buttons remain on one row | Pass |
| Header does not grow from wrapped button text | Pass, 64 px |
| No horizontal page overflow | Pass |
| Long navigation is collapsed and menu is visible at 1020–1199 px | Pass |
| Desktop navigation is visible from 1200 px | Pass |
| Overview/Levels switch updates the active region and `aria-pressed` | Pass |
| Tablet/mobile menu opens | Pass |
| 3D `overview` and `levels` controls reveal their intended panels | Pass at DOM level |

Tests were run in Chromium with Playwright. They verify DOM and CSS behavior, not hands-on acceptance on physical GPUs, phones or touch devices. No FPS measurement is claimed. The physical Sphere remains a concept and digital twin, not a built facility.

## Canonical files

- Public landing: `digital-twin/eva-sphere-public-experience-9.html`
- 3D workspace: `digital-twin/model.html`
- Integration specification: `docs/A01-PUBLIC-EXPERIENCE-AND-3D-INTEGRATION-v1.0.md`
- Navigation specification: `docs/A01-PUBLIC-EXPERIENCE-RESPONSIVE-NAVIGATION-v1.0.md`
