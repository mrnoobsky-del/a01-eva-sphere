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

## Acceptance boundaries

Automated checks do not prove 60/90/120 FPS, real iOS/Android behavior, long-session memory stability, full offline support, WCAG conformance or physical engineering safety. Each requires separate evidence and, where applicable, real-device or independent specialist review.

Use only PASS, FAIL, NOT TESTED or BLOCKED. A workflow that has not completed successfully is NOT TESTED.
