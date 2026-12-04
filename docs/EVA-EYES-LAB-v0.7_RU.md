# EVA EYES LAB v0.7 — Curtain-Free Eye

**Release date:** 2026-12-04  
**Status:** published Wix prototype; source archived in the A-01 repository.  
**Live demo:** https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/eva-eyes-lab.html  
**Source:** [previews/eva-eyes-lab-v0.7.html](../previews/eva-eyes-lab-v0.7.html)  
**Design system:** [A-01 EVA Visual System](A01-EVA-VISUAL-SYSTEM-v0.1_RU.md)

## Summary

EVA EYES LAB v0.7 removes the oversized separate curtain above Eva's eye. This is a geometry and interaction correction, not a redesign of the eye identity.

## Accepted visual and motion rules

- The eye remains fully open in its resting state.
- The eye silhouette, SVG clipping, iris, pupil, gaze movement and highlights are retained.
- The oversized upper curtain is removed from the SVG and its CSS selectors are removed.
- Blinking is performed by compressing the eye outline itself; the eye content fades during the closed phase.
- No separate upper curtain, flap or lid plate should be reintroduced.
- The lower contour remains part of the eye design.
- Existing laboratory sections and controls remain in the page.

## Implementation notes

- Published page: `eva-eyes-lab.html` on Wix Headless hosting.
- Release label in the page: `OPTICAL MOTION STUDIO V0.7`.
- Blink selector: `#eye.blink .eye-outline`.
- During blink, the eye outline scales vertically to `0.08`; the eye content opacity is reduced to `0.02`.
- The live HTML source is preserved in this repository under `previews/eva-eyes-lab-v0.7.html`.

## Verification

Source-level verification of the published HTML:
- [x] Full HTML document retrieved.
- [x] Version label v0.7 present.
- [x] No `upper-lid` SVG or CSS remains.
- [x] Curtain-free blink rule is present.
- [x] Laboratory page remains a complete document.

Not yet claimed:
- [ ] Manual visual acceptance in desktop browsers.
- [ ] Manual visual acceptance on mobile devices.
- [ ] Motion quality and reduced-motion behaviour checked in a real browser session.

## Change log

- **v0.7:** removed the oversized upper curtain; retained the eye and gaze system; changed blink to an eye-outline compression instead of a separate lid animation.

## Design decision

The eye itself is the expressive instrument. Its identity must not be hidden behind an independent mechanical shutter. Blinking is a temporary deformation of the eye shape, while gaze, iris and pupil remain the central visual language.
