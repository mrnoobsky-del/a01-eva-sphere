# A-01 v4.14.2 — Release Notes

**Date:** 6 December 2026  
**Status:** Primary digital build; published to GitHub and the A-01 Wix site.

## Public Experience 9.7

- The landing is the default public entry and contains the project story, OPEN NUTRITION CHALLENGE, systems, status and documentation.
- The complete A-01 v4.14.2 3D workspace loads on demand in the landing's central model section.
- The landing opens the model with the `?embed=1` presentation flag.
- Embedded mode suppresses the duplicate cinematic welcome overlay and enters the 3D workspace directly.
- Direct visits to `/model.html` retain the cinematic arrival; the replay action remains available in settings.
- The existing Three.js r185 scene and renderer, responsive navigation and context panels, level navigation, object inspection, themes and Eva chat are preserved.
- The engine and rendering loop were not replaced.

## Architecture

The landing and model are separate, cacheable HTML documents on the same Wix site. The model remains directly addressable and is loaded into the landing only after the visitor chooses to explore. This keeps the public presentation and the technical exploration distinct while providing one continuous experience.

The separate Shared 3D Platform v0.2 remains a proof-of-concept runtime for future scene reuse. It is not the production dome scene and has not replaced or absorbed this build.

## Verification and open acceptance

- Static source checks confirm the landing requests `/model.html?embed=1`.
- Static source checks confirm the embedded intro gate, direct-entry intro startup and manual replay hook.
- Published Wix source was checked for the latest landing and model markers.
- Manual pointer/touch, responsive embed-height and device-performance acceptance remains required.
- No 60/120 FPS result is claimed.

## Project status boundary

A-01 remains a concept and digital-twin project. This software release does not imply that the physical building or its infrastructure has been constructed, commissioned or made operational.
