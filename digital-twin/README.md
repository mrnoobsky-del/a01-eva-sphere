# A-01 Digital Twin

This directory contains the evolving A-01 digital workspace and software prototypes. A digital model is not evidence that physical systems have been built, commissioned or validated.

## Unified integration candidate — A-01 v4.15.1

- [v4.15.1 platform-neutral HTML candidate](eva-sphere-a01-unified-v4151.html)
- [Acceptance and regression plan](README_UNIFIED_v4151_RU.md) · [EN](README_UNIFIED_v4151_EN.md) · [中文](README_UNIFIED_v4151_ZH.md)
- [Deployment profiles and external dependencies](DEPLOYMENT-PROFILES-v4151_RU.md)
- [External dependency and licensing registry](EXTERNAL-DEPENDENCIES-v4151_RU.md)
- [v4.15.0 original integration candidate](eva-sphere-a01-unified-v4150.html) — preserved unchanged.

v4.15.1 removes the Wix business bootstrap from the neutral core and adds automated DOM, JavaScript, Chromium, module-navigation and mobile-overflow acceptance. It remains a review candidate until the GitHub Actions run passes and real-device acceptance is recorded.

## Unified integration candidate — A-01 v4.15.1

- [v4.15.1 platform-neutral HTML candidate](eva-sphere-a01-unified-v4151.html)
- [Acceptance and regression plan](README_UNIFIED_v4151_RU.md)
- [Deployment profiles and external dependencies](DEPLOYMENT-PROFILES-v4151_RU.md)
- [v4.15.0 original integration candidate](eva-sphere-a01-unified-v4150.html) — preserved unchanged.

v4.15.1 removes the Wix business bootstrap from the neutral core and adds automated DOM, JavaScript, Chromium, module-navigation and mobile-overflow acceptance. It remains a review candidate until the GitHub Actions run passes and real-device acceptance is recorded.

## Unified integration candidate — A-01 v4.15.0

- [Single-document candidate](eva-sphere-a01-unified-v4150.html)
- [Russian integration and QA notes](README_UNIFIED_v4150_RU.md)
- [Release notes RU](../releases/v4.15.0/RELEASE-NOTES_RU.md) · [Release notes EN](../releases/v4.15.0/RELEASE-NOTES.md)

v4.15.0 combines Public Experience 9.7 and the v4.14.2 digital twin in one HTML document. It removes internal iframe/srcdoc navigation and mounts five information modules through Shadow DOM. It is preserved as the original integration candidate; it retains Wix-specific bootstrap and network dependencies and has not passed browser/device acceptance.

## Latest published website — A-01 v4.14.2

- [Open live Wix landing](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/)
- [Public Experience v9.7 source](eva-sphere-public-experience-9.html)
- [Full interactive 3D workspace v4.14.2](model.html)
- [Russian release notes](../releases/v4.14.2/RELEASE-NOTES_RU.md)
- [English release notes](../releases/v4.14.2/RELEASE-NOTES.md)
- [Project changelog (EN)](../CHANGELOG.md) · [История изменений (RU)](../CHANGELOG_RU.md)

The landing is the default public entry. Its central 3D section lazily loads `/model.html?embed=1` after the visitor chooses to explore. The embed flag hides only the duplicate cinematic welcome overlay; the full 3D workspace, responsive navigation and context panels, level and object controls, themes and Eva chat remain available. A direct visit to `/model.html` still shows the cinematic arrival, and the replay action remains available from settings.

The landing and model are separate HTML documents on the same Wix site, not a second site or a static preview. The 3D application remains an independent, directly addressable page and is embedded on demand. The existing Three.js r185 scene and renderer are preserved; this change does not replace the engine or claim a performance improvement. Static source checks passed. Manual desktop/mobile interaction and performance acceptance remain open.

## Primary integration specification

- [Public Experience + 3D integration (EN)](../docs/A01-PUBLIC-EXPERIENCE-AND-3D-INTEGRATION-v1.0.md)
- [Спецификация интеграции (RU)](../docs/A01-PUBLIC-EXPERIENCE-AND-3D-INTEGRATION-v1.0_RU.md)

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
