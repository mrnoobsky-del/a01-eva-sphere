# A-01 Project Changelog

## 2026-12-10 — A-01 v4.15.1 / Public Experience 9.9 visual baseline

- Added the approved interface visual standard in Russian, English and Simplified Chinese.
- Added five SVG diagrams: desktop workspace, mobile workspace, monochrome palette, hero composition and typography/components.
- Recorded the two-theme monochrome rule and the responsive inspector behavior.
- User confirmed the published Wix Public Experience 9.9 and Digital Twin 4.15.1 as the visual baseline.
- PR #39 keeps source synchronization and runtime changes isolated from main until accepted.

Visual standard: [RU](docs/A01-VISUAL-STANDARD-v1.0_RU.md) · [EN](docs/A01-VISUAL-STANDARD-v1.0.md) · [ZH](docs/A01-VISUAL-STANDARD-v1.0_ZH.md).


## 2026-12-10 — Public Experience 9.8 / responsive navigation

- Fixed the Overview / Levels switcher shrinking and wrapping at intermediate viewport widths.
- At 1020–1199 px, long section links collapse into the menu while the view switcher and language control remain on one row.
- Added explicit `aria-controls`, the Russian “Уровни” label and responsive acceptance checks.
- Tested eight viewport widths, both public modes and the separate 3D `overview` / `levels` controls.
- The 3D twin remains A-01 v4.14.2 / Three.js r185. Hands-on physical-device and WebGL acceptance remains open.

Release notes: [Public Experience 9.8 EN](releases/v9.8/RELEASE-NOTES.md) · [RU](releases/v9.8/RELEASE-NOTES_RU.md). Specification: [EN](docs/A01-PUBLIC-EXPERIENCE-RESPONSIVE-NAVIGATION-v1.0.md) · [RU](docs/A01-PUBLIC-EXPERIENCE-RESPONSIVE-NAVIGATION-v1.0_RU.md).

This file records notable changes to the A-01 public project, digital twin and documentation. Detailed implementation notes live in the linked release records. Historical versions remain available; the primary build is identified in the root README.

## 2026-12-06 — A-01 v4.14.2 / Public Experience 9.7

- Set the integrated landing + 3D workspace as the primary public digital build.
- The landing is the default entry and keeps the project story, OPEN NUTRITION CHALLENGE, systems, status and documentation in the central content flow.
- The complete 3D workspace loads lazily in the landing's model section using `/model.html?embed=1`.
- Embedded mode suppresses the duplicate cinematic welcome overlay; direct visits to `/model.html` retain the cinematic arrival and manual replay.
- Preserved the existing Three.js r185 scene and renderer, level/object exploration, responsive panels, themes and Eva chat.
- Published the landing and model to the A-01 Wix site.
- Updated English and Russian project entry points and digital-twin documentation.
- Manual desktop/mobile interaction, responsive embed height and device-performance acceptance remain open. No FPS result is claimed.

Release records: [v4.14.2 EN](releases/v4.14.2/RELEASE-NOTES.md) · [v4.14.2 RU](releases/v4.14.2/RELEASE-NOTES_RU.md).

## 2026-12-02 — A-01 Shared 3D Platform v0.2

- Added a reusable Three.js r185 proof-of-concept runtime and a Retail Campus scene adapter.
- This platform proof-of-concept is distinct from the production A-01 dome workspace; it does not replace or claim migration of the primary 3D build.
- See [platform documentation](digital-twin/platform/README_RU.md) and [Notion architecture record](https://app.notion.com/p/42aebc3a880e81d9af17e96f6421b6ef).
