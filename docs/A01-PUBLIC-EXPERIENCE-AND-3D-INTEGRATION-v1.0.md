# A01-PUBLIC-EXPERIENCE-AND-3D-INTEGRATION v1.0

**Date:** 6 December 2026  
**Status:** integration architecture implemented and published; manual device acceptance remains open.  
**Canonical build:** A-01 v4.14.2 / Public Experience 9.7.

## 1. Purpose

This document records the unified public experience architecture for Eva Sphere: the public landing is the default entry point, while the existing full 3D workspace is available inside the central content as the next level of exploration.

The goal is to connect project introduction and technical exploration without reducing the 3D application to a static demo or rewriting its existing engine.

## 2. Canonical artifacts

| Component | Version / path | Purpose |
|---|---|---|
| Public landing | `digital-twin/eva-sphere-public-experience-9.html` | First experience, project story, ONC, systems, status and exploration entry |
| 3D Workspace | `digital-twin/model.html` | Full interactive A-01 scene |
| Primary build | v4.14.2 | Canonical digital build |
| Public Experience | 9.7 | Public presentation version |
| Shared 3D Platform | `digital-twin/platform/` v0.2 | Separate experimental runtime, not a production dome replacement |

Published URLs:
- [Wix primary site](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/)
- [Direct 3D entry](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/model.html)
- [GitHub repository](https://github.com/mrnoobsky-del/a01-eva-sphere)

## 3. Interaction principle

- The landing is the default page.
- Presentation content stays in the central content area and is not replaced by a welcome modal.
- Visitors can enter the model from the central exploration section or a primary call to action.
- The 3D model loads only after the visitor requests it.
- The transition stays within the page; a second tab or separate site is not required.
- The 3D Workspace keeps its own direct URL.

## 4. Embedded-mode contract

The landing creates the iframe for `/model.html?embed=1` only after user action. Before that, the iframe remains on `about:blank` so WebGL and the resource-intensive scene do not start prematurely.

The `embed=1` parameter is a presentation flag, not a reduced-functionality mode.

In embedded mode:
- the duplicate cinematic welcome overlay is hidden;
- the scene opens directly;
- levels, object inspection, context panels, themes, controls and Eva chat remain available.

When `/model.html` is opened directly:
- the normal cinematic arrival remains;
- the replay action remains available in settings.

## 5. Preserved technical foundation

- Existing Three.js r185 scene and renderer.
- Existing render loop and application structure.
- Level navigation and object inspection.
- Desktop right-hand context panel and responsive mobile sheet.
- Appearance settings and Eva chat.

Version 4.14.2 does not replace the 3D engine, migrate production geometry to another runtime, or claim a frame-rate improvement.

## 6. Separation from Shared 3D Platform

Shared 3D Platform v0.2 is a separate proof-of-concept reusable Three.js runtime with a Retail Campus adapter. It is not the primary production dome scene and does not replace `model.html`.

Any future consolidation requires a separate migration plan, feature parity review, performance tests and compatibility checks. Until then, the v4.14.2 scene remains canonical.

## 7. Responsive behavior and performance

Acceptance requirements:
- Desktop: 3D content narrows when the right panel is open; the panel must not cover the workspace.
- Mobile: context controls use a compact bottom sheet while keeping the important part of the 3D scene visible.
- Transitions should not reset state unnecessarily.
- 3D loading must not block reading the landing.
- Avoid horizontal overflow, clipped controls and conflicting scroll behavior.
- Account for reduced motion and keyboard/touch accessibility.

Actual frame rate depends on the browser, device, scene and workload. 60/90/120 FPS are not verified results; they may be targets after measurement.

## 8. Current release verification

**Verified statically and against published source:**
- the landing uses `/model.html?embed=1`;
- embedded mode hides only the duplicate welcome;
- direct entry retains the cinematic intro startup;
- manual intro replay remains available;
- published Wix files contain the current v4.14.2 and Public Experience 9.7 markers.

**Manual acceptance still open:**
- mouse, keyboard and touch controls;
- iframe sizing and scrolling;
- desktop/mobile panels and overlap prevention;
- performance, memory and thermal behavior on real devices;
- reduced-motion and accessibility checks.

## 9. Acceptance checklist

- [ ] Desktop Chrome/Edge: load, navigation, object selection, right panel.
- [ ] Mobile Safari/Chrome: touch, scroll, bottom sheet, scene visibility.
- [ ] Narrow screens: no horizontal scrolling or clipped actions.
- [ ] Re-entering the model: iframe and state behave correctly.
- [ ] Direct model URL: cinematic intro starts.
- [ ] Embedded URL with `embed=1`: cinematic intro does not cover the scene.
- [ ] Settings replay works.
- [ ] Frame time, memory and thermal behavior measured and recorded for test devices.
- [ ] No console errors, leaked handlers or duplicate renderer creation.

## 10. Scope boundary

This is a public-interface and digital-twin architecture. It does not establish that the physical complex has been built, that real engineering systems are connected, or that services are operating or certified.

## 11. Related documents

- [Project README](../README.md)
- [Project changelog](../CHANGELOG.md)
- [v4.14.2 release notes](../releases/v4.14.2/RELEASE-NOTES.md)
- [Digital Twin documentation](../digital-twin/README.md)
- [Shared 3D Platform v0.2](../digital-twin/platform/README_RU.md)
