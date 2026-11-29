# A-01 Digital Twin

This directory contains the evolving A-01 digital workspace and software prototypes. A digital model is not evidence that physical systems have been built, commissioned or validated.

## Current primary build — A-01 v4.11.1

A-01 v4.11.1 is the current primary build in GitHub main and Wix hosting. It preserves the existing digital twin and loads Three.js r185, OrbitControls and BufferGeometryUtils from this site's Wix Media Manager. A small loader rewrites the module dependencies to Blob URLs, avoiding the blocked jsDelivr import. It closes the contextual drawer on startup, removes the duplicate grab handle and repeated Levels heading, and retains responsive right-side desktop inspectors and mobile bottom sheets.

- [Primary HTML build v4.11.1](eva-sphere-a01-v4111-stable-interface.html)
- [Russian documentation](README_RU_v4111.md) · [Changelog](CHANGELOG_v4111.md) · [Release notes](../releases/v4.11.1/RELEASE-NOTES_RU.md)
- [Preserved previous primary build v4.11.0](eva-sphere-a01-v411-adaptive-interface.html)

The Three.js r185 source files are included in the GitHub repository under `vendor/three/`; their MIT license is preserved. Static structure and module-import wiring checks passed. Browser/WebGL rendering and acceptance on desktop, iPhone/iPad and Android remain pending; no frame-rate result is claimed. The physical Sphere remains a concept and no equipment control is connected.
A-01 v4.9.4 is preserved as a historical primary build and is no longer current. It preserves the v4.9.3 Three.js scene, requestAnimationFrame cadence, no-auto-rotation behavior, object-inspection layout, LOD, geometry batching and adaptive pixel ratio. It adds EVA Resource Loop, a local scenario model for water, food, electricity and reserve comparisons. Inputs are illustrative assumptions, not measurements. 120 Hz remains a hardware-dependent target, not a measured result.

- [Primary HTML build v4.9.4](eva-sphere-a01-v494-resource-loop.html)
- [Russian documentation](README_RU_v494.md) · [Changelog](CHANGELOG_v494.md) · [Release notes](../releases/v4.9.4/RELEASE-NOTES_RU.md)
- [EVA Resource Loop technical note](../docs/A01-RESOURCE-LOOP-DIGITAL-TWIN-v0.1_RU.md)
- [GitHub analogue and license review](../docs/OPEN-SOURCE-ANALOGUES-REVIEW-v0.1_RU.md)
- [Preserved v4.9.3 snapshot](eva-sphere-a01-v493-120hz-unobstructed-study.html)

The resource model runs locally in the browser. No sensors, live telemetry, building controllers or physical equipment commands are connected. It does not replace the existing Climate, Energy or Engineering modules.

**Verification:** static HTML structure, unique IDs and scenario formula control values are checked for this release. Browser/device acceptance of WebGL, touch input, visual layout and frame-time percentiles remains a separate task. No 120 FPS result is claimed. The physical Sphere remains a concept, not a commissioned building.

## Experimental rendering preview — A-01 v4.9.5 (not primary)

- [PBR and reflection preview HTML](eva-sphere-a01-v495-pbr-reflection-preview.html)
- [Russian documentation](README_RU_v495.md) · [Changelog](CHANGELOG_v495.md) · [Release notes](../releases/v4.9.5/RELEASE-NOTES_RU.md)
- [PBR / image-based lighting engineering note](../docs/A01-PBR-REFLECTION-RENDERING-v0.1_RU.md)

This parallel preview adds a procedural interior environment prefiltered once with PMREM, tunes environment response on existing PBR materials, and adds an opt-in Bloom pass. It preserves the existing scene and single requestAnimationFrame loop. SSR, SSAO, dynamic cube-camera reflections and extra dynamic shadows are deliberately excluded. Browser/device validation and frame-time measurements are still pending. The v4.9.4 primary build remains unchanged.



## External GLB assets — isolated test v0.1 (not primary)

- [A-01 Asset Test Scene v0.1](a01-asset-test-scene-v0.1.html)
- [Audit pack index](a01-asset-reports/README_RU.md)
- [Optimization manifest and SHA-256](a01-asset-reports/OPTIMIZATION-MANIFEST-v0.1_RU.md)
- [Delivery Robot audit JSON](a01-asset-reports/delivery-robot-audit-v0.1.json)
- [Axiom Starliner audit JSON](a01-asset-reports/axiom-starliner-audit-v0.1.json)

The two user-supplied GLB files have been structurally inspected offline. Derived runtime copies preserve geometry and scene bounds; the robot retains its skin and animation channels. This is a separate asset test workspace. The primary v4.9.4 scene and v4.9.5 preview were not changed. Browser/WebGL rendering, mobile acceptance and frame-time profiling remain pending; no 120 FPS result is claimed.


## Preserved previous release — A-01 v4.1.4

- [Wix HTML build](eva-sphere-a01-v414-wix-preview.html)
- [VibeShorts canonical original](eva-sphere-a01-v414-vibeshorts-original.html)
- [EvaSphere canonical original](eva-sphere-a01-v414-evasphere-original.html)
- [Russian documentation](README_RU_v414.md) · [Changelog](CHANGELOG_v414.md) · [Release notes](../releases/v4.1.4/RELEASE-NOTES_RU.md)

## Preserved previous scene — A-01 v4.1.3

- [Open the v4.1.3 primary HTML snapshot](eva-sphere-a01-v413-primary-digital-twin.html)
- [Wix original](eva-sphere-a01-v413-wix-original.html) · [VibeShorts original](eva-sphere-a01-v413-vibeshorts-original.html) · [EvaSphere original](eva-sphere-a01-v413-evasphere-original.html)
- [Russian documentation](README_RU_v413.md) · [Changelog](CHANGELOG_v413.md) · [Release notes](../releases/v4.1.3/RELEASE-NOTES_RU.md)

## Preserved architecture foundation — A-01 v4.0.0

- [Open the v4.0.0 architecture baseline](eva-sphere-a01-v400-primary-architecture-baseline.html)
- [Russian documentation](README_RU_v400.md) · [English documentation](README_v400.md)
- [Changelog](CHANGELOG_v400.md) · [Architecture note](../architecture/A01-V400-PRIMARY-ARCHITECTURE-BASELINE_RU.md)

v4.0.0 remains the preserved architectural reference for radial modules, entrance openings, vestibules and the human circulation path. Earlier companion studies remain available in the historical archive.

**Deployment:** GitHub changes do not automatically deploy to Wix or uCoz. Each platform's own HTML file must be uploaded to its matching destination.
