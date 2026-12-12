# A-01 v4.15 — Drawer repair and QA record

## Scope
This build isolates a repair to the contextual side panel in the A-01 digital twin. The existing `main` branch is unchanged. Work is being performed on `fix/v4.15-drawer-audit`.

## Findings from source audit
- The contextual drawer had accumulated multiple generations of CSS overrides with conflicting positioning, visibility, opacity, and transform rules.
- The drawer mode was hard-coded as non-modal, so the mobile backdrop state was never activated by the primary panel controller.
- Desktop and mobile drawer behavior had diverged across late CSS override blocks.

## Changes in v4.15
- Replaced the hard-coded drawer mode with a viewport-aware mode (mobile modal sheet at 780px and below).
- Added a final authoritative responsive CSS state layer for the right-side desktop drawer and bottom-sheet mobile drawer.
- Added defensive close handling for the close button, backdrop, and Escape key.
- Kept the existing panel content, navigation keys, and main 3D scene untouched.
- Added a separately named build at `digital-twin/model-v4.15.html`.

## Static checks
- Confirmed the patch markers and responsive drawer mode are present in the branch source.
- Confirmed there are no duplicate HTML id attributes in the fetched source.
- A browser-level click/viewport test has **not** yet been completed. Do not mark v4.15 as production-ready or merge it into `main` until desktop and mobile checks pass.

## Manual acceptance checklist
### Desktop (width >= 781px)
- [ ] Open with “Подробности”.
- [ ] Close with the X; verify panel disappears and `aria-expanded=false`.
- [ ] Reopen and close with Escape.
- [ ] Reopen and click outside; verify panel closes.
- [ ] Verify panel does not cover essential navigation or trap focus.

### Mobile (width <= 780px)
- [ ] Open as a bottom sheet.
- [ ] Close with the X.
- [ ] Close by tapping the backdrop.
- [ ] Close with Escape where a hardware keyboard is available.
- [ ] Verify scroll, safe-area inset, and touch target sizes.

### Regression
- [ ] Check overview, levels, appearance, climate, energy, resources, help, and selected-object panels.
- [ ] Check light and dark themes.
- [ ] Check 3D interactions remain functional with the panel open and closed.
- [ ] Check no console errors.

## Release rule
Only after all acceptance checks pass should this build be promoted to the primary version. Keep the previous stable build intact until then.
