# EVA SPHERE A-01 — Universal Offline Edition v0.8

**Release artifact:** `eva-sphere-a01-universal-offline-v08.html`  
**Base:** A-01 Digital Twin v4.14.2  
**Build date:** 2026-12-08

## Included

- Complete single-file HTML artifact.
- Three.js r185 core, module build, OrbitControls and BufferGeometryUtils embedded in the document.
- Project UI, engineering panels, level navigation, object inspection, integrated workspace and documentation shell.
- Embedded olfactory crosswalk registry, atlas and reference document.
- Responsive desktop/mobile layout, system-font fallback, light/dark themes.
- No Wix bootstrap, CDN, remote font, external Three.js fetch, or platform-specific relative asset path.

## Offline behavior

The 3D model and embedded project data are available without network access. Eva's remote AI conversation endpoint and external sharing destinations remain optional online features; they are not required to open or explore the model. Lottie animation is optional and is disabled in this offline build so it cannot block startup.

## Run

1. Download the HTML file.
2. Open it directly in a modern browser.
3. If the browser blocks WebGL, use a browser with WebGL enabled; the file itself does not require a local server.

## Validation scope

The release was checked for embedded dependency presence, removal of external script tags, removal of Wix host references, and elimination of remote Three.js / olfactory registry fetches. A full interactive browser QA pass on physical desktop and mobile devices is still required before replacing the public production page.

This is a conceptual digital twin. Simulated values are not live telemetry, and UI controls do not operate physical building equipment.
