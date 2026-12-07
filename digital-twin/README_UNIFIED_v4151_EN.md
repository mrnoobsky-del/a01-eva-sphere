# A-01 v4.15.1 — acceptance plan

## Build status

- Candidate: digital-twin/eva-sphere-a01-unified-v4151.html
- Base: v4.15.0 integration candidate, combining Public Experience 9.7 and the v4.14.2 digital twin.
- Control baseline: published v4.14.2 on main.
- Status: integration candidate; not production-approved.

## Changes in v4.15.1

- Created a separate copy; v4.14.2 and original v4.15.0 remain unchanged.
- Updated build metadata to 4.15.1.
- Corrected the description to identify Three.js r185 and media as external/network dependencies.
- Set canonical and Open Graph URLs to the VibeShorts project entry.
- Removed the Wix business setup bootstrap from the platform-neutral core.
- Kept Wix-hosted media and data URLs until assets can be migrated and verified.
- Added automated DOM, inline JavaScript, Chromium navigation, five-module mounting, return navigation and mobile overflow checks.

## Last verified CI run

<badge>PASS · strengthened Chromium acceptance</badge>

- Run: https://github.com/mrnoobsky-del/a01-eva-sphere/actions/runs/47812859920
- Verified commit: 3c753b29ed2f6cb88618d5442f9c4a17f1e15d9f
- 441 unique live DOM IDs; 19 inline scripts compile; no iframe/srcdoc.
- Landing CTA, all five embedded modules and return navigation pass.
- WebGL canvas and WebGL2 context initialize.
- Application console errors: 0.
- Desktop 1440×1000 and mobile 390×844 show no horizontal overflow in landing or workspace.

This is a headless Chromium result, not proof of FPS or physical-phone behavior. Real devices, long sessions and performance remain NOT TESTED.

## Acceptance boundaries

Automated checks do not prove 60/90/120 FPS, real iOS/Android behavior, long-session memory stability, full offline support, WCAG conformance or physical engineering safety. Each requires separate evidence and, where applicable, real-device or independent specialist review.

Use only PASS, FAIL, NOT TESTED or BLOCKED. A workflow that has not completed successfully is NOT TESTED.
