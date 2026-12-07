# A-01 v4.15.1 — Release Notes

- Added a separate platform-neutral copy of the v4.15.0 unified build.
- Updated build metadata and identifier to 4.15.1.
- Removed the Wix business setup bootstrap from the core.
- Set canonical/Open Graph URLs to the VibeShorts /evasphere/ entry.
- Retained external media and data until a verified migration is available.
- Added automated HTML DOM, inline JavaScript syntax, Chromium navigation, five embedded-module and mobile-overflow checks.

Automated Chromium acceptance passed at commit e7d89a07d5b230a3dee2b7c5f0a8002c144a24cc: 441 unique live DOM IDs, 19 syntax-checked scripts, five embedded modules, WebGL2 and no horizontal overflow at mobile 390×844. The acceptance gate has since been strengthened to fail on application console errors and missing WebGL2; rerun is pending.

Status: integration candidate. Not production-approved. WebGL, performance, real mobile devices, offline operation and physical engineering are not validated by this release.
