# EVA A-01 v4.11.5 — Dark Cinematic & Multilingual Entry

**Project:** EVA SPHERE / A-01  
**Build:** 4.11.5-dark-cinematic-i18n  
**Base:** 4.11.4-ready (Three.js r185 runtime retained)  
**Status:** local HTML prototype assembled; browser/device acceptance and Wix publication are pending  
**Date:** 2026-12-04

## 1. Decision

The default entry becomes a short, dark cinematic sequence. The visitor does not land on a technical welcome wizard. The sequence finishes by revealing the already initialized A-01 3D workspace and its existing navigation.

The primary visual theme is deep black/graphite with restrained cyan/turquoise light. The light theme remains available as an explicit preference.

## 2. Entry sequence

1. **Black frame.** The viewport is covered by a pure near-black layer.
2. **Brand title.** “СФЕРА ЕВЫ” appears centrally, then fades sharply.
3. **Eva Eyes.** The original eye symbol appears, blinks and shifts its gaze. Existing Lottie orbital accents are invoked where the Lottie player is available.
4. **Reveal.** The overlay fades away and exposes the existing A-01 3D scene and menus.

The intro is an overlay over the existing scene, not a separate 3D scene or a camera fly-through. The 3D runtime is initialized first; the cinematic layer controls only the presentation and handoff. The exterior sphere view is prepared for the reveal.

## 3. Motion and fallback

- The main eye is inline SVG with CSS blink/look motion in this prototype.
- The existing Lottie runtime supplies optional orbital motion around the eye.
- If the Lottie player or its CDN fallback is unavailable, the SVG/CSS eye remains visible and the intro still completes.
- A dedicated original Eva Eyes Lottie JSON animation set is still a follow-up asset task; the current build does not claim that the full Eva Motion Lottie library is complete.
- The sequence respects `prefers-reduced-motion`; in that mode the overlay closes without the full animation.
- The visitor can skip the sequence, disable it on future visits, and replay it from interface settings.
- The existing five-step guided introduction is not shown automatically; it remains available as an optional “Replay the Eva introduction” action in settings.

## 4. Theme

- First-visit default: dark.
- Dark surfaces use near-black/graphite with soft cyan/turquoise highlights.
- Light and space themes remain available.
- A previously saved visitor preference takes precedence over the new default.

## 5. Automatic language selection

Automatic selection reads `navigator.languages` in priority order and chooses the first supported language:

- `ru` — Russian
- `en` — English
- `zh` — Simplified Chinese

Unsupported browser languages fall back to English. Visitors can also choose a language manually; the choice is stored locally. The compact language control cycles Auto → RU → EN → ZH → Auto, and the settings panel exposes the same choices.

The current localization pass covers the main navigation, common controls, settings, key labels, and Eva's welcome interface. Some long engineering descriptions, specialized technical labels, and certain dynamically generated messages still need complete editorial translation. Chinese is a first supported localization pass, not a claim that every technical string has been translated.

## 6. Existing systems preserved

- Three.js r185 scene/runtime and existing A-01 geometry are retained.
- Existing desktop/mobile navigation, object inspection, scene controls, Eva chat, theme system and settings remain in the same build.
- No engine replacement or new renderer is introduced.
- The public 5.2 page remains a separate presentation layer; this build is the actual interactive 3D twin.

## 7. Verification and limits

- Inline JavaScript syntax check: passed for all executable inline scripts.
- HTML IDs: 457 checked; no duplicate IDs.
- Runtime acceptance on physical desktop/mobile devices: pending.
- WebGL startup, Lottie CDN availability, frame pacing and Wix-hosted behavior: must be checked in the target environment.
- No 60/120 FPS claim is made without device measurements.
- This HTML is a local prototype and has not been published to Wix. The GitHub change in this task is documentation only.

## 8. Deliverable

Local Library file: `eva-sphere-a01-v4115-dark-cinematic-i18n.html`

Next acceptance pass:
1. Verify the intro timing and eye rendering on desktop and mobile.
2. Test Auto/RU/EN/ZH switching and the fallback behavior.
3. Confirm that the overlay never blocks the 3D workspace after scene initialization.
4. Test the build in the Wix hosting environment before replacing the current live version.
