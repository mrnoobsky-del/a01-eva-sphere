# Changelog — A-01 v4.11.9

## 2026-12-05

### Desktop contextual panel
- Replaced the fixed desktop drawer behavior with a docked second workspace column.
- The open panel reserves an adaptive 300–370 px column; the central scene shrinks instead of being covered.
- Closing the panel collapses the second column and restores the central workspace width.
- Kept sticky drawer header, vertical card flow and internal scrolling.

### Mobile
- No mobile layout changes. The override is limited to min-width: 781px; the existing bottom sheet and safe-area rules remain in control.

### Preserved
- Eva Welcome, EVA POTATO CREAM 3D cup, EVA Eye, Three.js scene and existing site pages.

### Verification
- Wix published the updated index.html and a subsequent read-back confirmed the v4.11.9 metadata, desktop grid override, relative drawer positioning, mobile sheet rules and preserved welcome/cup/eye/drawer markup.
- Browser/device visual QA and WebGL GPU testing remain pending.
