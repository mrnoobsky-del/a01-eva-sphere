# A-01 — Public Experience Responsive Navigation Specification

**Document version:** 1.0  
**Date:** 10 December 2026  
**Applies to:** A-01 Public Experience 9.8  
**3D baseline:** A-01 v4.14.2, Three.js r185

## 1. Purpose

This document defines the public header and its two view modes. The objective is to preserve a readable navigation bar across viewport sizes without changing the 3D scene architecture.

## 2. Two navigation layers

### 2.1. Public page

The header contains the project home link, section links, the **Overview / Levels** switcher, a language control and a menu button for narrow/intermediate widths.

“Overview” displays the public project narrative. “Levels” switches the main content region to the exploration interface and level catalogue. These are not separate pages or URL navigations: the control switches the existing `#experience` and `#explore` containers.

The existing `show(mode)` handler controls visibility, active styling and `aria-pressed`. Each switcher button now references its controlled region through `aria-controls`.

### 2.2. Navigation inside the 3D workspace

The embedded 3D application has its own sidebar, independent of the landing-page switcher:

- `data-nav="overview"` opens the general complex overview and related cards;
- `data-nav="levels"` displays the level panel for floor/zone selection;
- object cards and supporting panels remain controlled by the existing `openPanel(key)` system.

The header fix does not rewrite these handlers. DOM acceptance confirms that `overview` reveals the levels, object and structure panels, while `levels` keeps only the level panel visible.

## 3. Root cause

The original CSS combined global character wrapping for buttons (`overflow-wrap:anywhere`), normal button text wrapping (`white-space:normal`) and the default ability of flex children to shrink. At intermediate widths the long navigation was still visible, leaving too little room for the view switcher. Its text wrapped character by character and increased the header height.

This was a responsive-layout defect, not a click-handler defect: the public view controls and 3D sidebar navigation already responded to clicks. The fix is therefore limited to CSS, accessibility relationships and the Russian label.

## 4. Responsive rules

| Viewport width | Top navigation | View switcher |
|---|---|---|
| Up to 1019 px | Collapsed into menu | Single row |
| 1020–1199 px | Forced into menu | Single row |
| 1200 px and above | Horizontal links | Single row |

The switcher uses `flex: 0 0 auto`, `min-width: max-content` and `flex-wrap: nowrap`. Its buttons use `flex: 0 0 auto`, `white-space: nowrap` and disable character wrapping. The header has a 4rem minimum height.

Between 1020 and 1199 px, the long section links are hidden and the menu button is shown. This avoids width competition between navigation links and essential controls.

## 5. Accessibility and interaction

- The view switcher is a named button group.
- Each button identifies its target region using `aria-controls`.
- Active state is exposed through `aria-pressed` and visual styling.
- The menu button keeps `aria-expanded` synchronized with its open state.
- Escape closes the expanded menu.
- Labels are localized: RU “Обзор / Уровни”, EN “Overview / Levels”.

## 6. Verification matrix

Tested widths: 390, 768, 1024, 1054, 1199, 1200, 1280 and 1600 px. Verified no horizontal overflow, a 64 px header, one-row switcher, correct menu collapse and click behavior for both views. The 3D sidebar controls `overview` and `levels` were also checked.

Automated Chromium/Playwright checks do not validate WebGL performance on physical devices, replace hands-on mouse/touch testing or establish engineering properties of the scene.

## 7. Change boundaries

This patch does not change dome geometry, levels or scene coordinates, engineering calculations, resource assumptions, object systems, Eva chat or the Three.js renderer. The 3D baseline remains A-01 v4.14.2. Historical files are retained.
