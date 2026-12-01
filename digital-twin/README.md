# A-01 Digital Twin

This directory contains the evolving A-01 digital workspace and software prototypes. A digital model is not evidence that physical systems have been built, commissioned or validated.

## Current primary build — A-01 v4.11.3

A-01 v4.11.3 is the primary repository build in the main branch. It preserves the v4.11.2 Three.js r185 scene, independent cursor-hover and walk-gaze state, explicit Pointer Lock, contour-based highlighting, desktop right-side inspector and mobile bottom sheet. It adds an optional five-step Eva welcome after the existing cinematic intro, with skip/Escape, progress, and destination selection for L01–L04. The latest correction sets the welcome layer to z-index 50 and the cinematic intro to z-index 56; destination selection waits for the scene bridge for at most 100 retries at 180 ms intervals.

- [Primary HTML build v4.11.3](eva-sphere-a01-v4113-eva-welcome-guided-experience.html)
- [Russian release overview](README_RU_v4113.md) · [Changelog](CHANGELOG_v4113.md) · [Release notes](../releases/v4.11.3/RELEASE-NOTES_RU.md)
- [Eva Welcome specification and acceptance plan (RU)](../docs/A01-WELCOME-GUIDED-EXPERIENCE-v0.1_RU.md)
- [Previous v4.11.2 — preserved](eva-sphere-a01-v4112-interaction-hotfix.html)
- [Preserved previous build v4.11.1](eva-sphere-a01-v4111-stable-interface.html)

The HTML source passed static checks: 19 inline JavaScript blocks passed Node.js syntax checking and no duplicate IDs were found among 450 IDs. Browser/WebGL rendering and physical-device acceptance remain pending. The 120 Hz value is a target for compatible hardware, not a measured result. The Sphere remains a digital concept; no building telemetry or physical equipment control is connected.

The Three.js r185 source files are also preserved in the repository under vendor/three, with their MIT license. The runtime loader for this published snapshot loads the required modules from the project's Wix Media Manager and rewrites imports to Blob URLs. GitHub and Wix hosting are separate update targets.

A-01 v4.9.4 is preserved as a historical build and is not the current primary version. It preserves the v4.9.3 Three.js scene, requestAnimationFrame cadence, no-auto-rotation behavior, object-inspection layout, LOD, geometry batching and adaptive pixel ratio. It adds EVA Resource Loop, a local scenario model for water, food, electricity and reserve comparisons. Inputs are illustrative assumptions, not measurements. 120 Hz remains a hardware-dependent target, not a measured result.

- [Archived HTML snapshot v4.9.4](eva-sphere-a01-v494-resource-loop.html)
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

This parallel preview adds a procedural interior environment prefiltered once with PMREM, tunes environment response on existing PBR materials, and adds an opt-in Bloom pass. It preserves the existing scene and single requestAnimationFrame loop. SSR, SSAO, dynamic cube-camera reflections and extra dynamic shadows are deliberately excluded. Browser/device validation and frame-time measurements are still pending. The historical v4.9.4 snapshot remains unchanged; v4.11.2 is the current primary build.



## EVA Sphere Retail Campus — standalone digital twin v0.1

- [Open the interactive campus model](campus/index.html)
- [Russian setup and scope](campus/README_RU.md)
- [Initial layout data](campus/campus-layout.json)
- [Campus masterplan and model specification](../docs/A01-CAMPUS-00-MASTERPLAN-v0.1_RU.md) · [3D specification](../docs/A01-CAMPUS-01-3D-MODEL-SPEC-v0.1_RU.md) · [Open-source research](../docs/A01-CAMPUS-02-OPEN-SOURCE-RESEARCH-v0.1_RU.md)

This is a separate Three.js r185 scene. It does not modify the primary A-01 Sphere build. The current campus geometry and traffic are conceptual; no site survey, transport capacity analysis, collision validation or engineering design is claimed.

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
