# A-01 — Interface Visual Standard
**Document:** A01-VISUAL-STANDARD  
**Revision:** 1.0  
**Date:** 10 December 2026  
**Status:** Approved visual baseline based on the user-checked Wix publication  
**Applies to:** Public Experience 9.9 and Digital Twin 4.15.1  
**Master language:** Russian

> This is an interface visual standard, not a building code or construction specification. It records the approved digital experience. The physical Sphere remains a concept and is not represented as built.

## 1. Canonical baseline

- [Wix — Public Experience 9.9](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/eva-sphere-public-experience-9.html)
- [Wix — Digital Twin 4.15.1](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/model.html?embed=1)
- [GitHub — Public Experience source](../digital-twin/eva-sphere-public-experience-9.html)
- [GitHub — Digital Twin source](../digital-twin/model.html)
- [Pull Request #39](https://github.com/mrnoobsky-del/a01-eva-sphere/pull/39)

Public Experience is the visitor-facing presentation and entry point. Digital Twin is the full 3D research environment. They share a visual language but remain separate applications.

## 2. Design principles

1. Content takes priority over chrome.
2. Desktop and mobile preserve the same navigation meaning while adapting the layout.
3. Panels must not cover the working area: desktop content narrows; mobile context opens as a bottom sheet.
4. The Sphere remains the primary visual subject.
5. The interface is strictly monochrome: white/black and black/white only.
6. Scene materials, architectural objects, nature and product renders retain their authored colors.
7. Clearly distinguish concept, visualization, prototype and verified implementation.

## 3. Color system

![A-01 monochrome palette](figures/A01-VISUAL-03-MONOCHROME-PALETTE-v1.0.svg)

### White theme

| Token | HEX | Use |
|---|---|---|
| Background | `#FFFFFF` | Canvas and panels |
| Primary text | `#000000` | Headings, body, active actions |
| Surface | `#F4F4F4` | Neutral cards |
| Secondary text | `#595959` | Captions |
| Divider | `#E6E6E6` | Fine separators |
| Border | `#BDBDBD` | Controls and inactive edges |

### Black theme

| Token | HEX | Use |
|---|---|---|
| Background | `#000000` | Canvas and panels |
| Primary text | `#FFFFFF` | Headings and body |
| Surface | `#111111` | Secondary surfaces |
| Secondary text | `#A8A8A8` | Captions |
| Divider | `#2B2B2B` | Fine separators |
| Border | `#4A4A4A` | Control edges |

No purple, blue, teal, gold, green or red UI accents. Active controls use inversion. Do not communicate state through color alone. Photographs and 3D scene materials are exempt from the interface palette.

## 4. Typography

![Typography and component states](figures/A01-VISUAL-05-TYPOGRAPHY-COMPONENTS-v1.0.svg)

- **Inter:** primary interface font for navigation, headings, body text, buttons and tables.
- **Manrope:** secondary presentation font for selected supporting phrases.
- System sans-serif: fallback. Existing Digital Twin fallbacks must not block startup or require an external CDN.

| Element | Baseline |
|---|---:|
| Hero H1 | Responsive 43–104 px |
| Hero slogan | Responsive 22–34 px |
| Section heading | 24–32 px |
| Body | 17 px, line-height about 1.6 |
| Panel text | 14 px |
| Desktop navigation | 13 px |
| Kicker / metadata | 10–12 px |

Do not shrink body text to fit more controls. Simplify secondary metadata or change the layout first.

## 5. Workspace layouts

![Desktop workspace](figures/A01-VISUAL-01-DESKTOP-WORKSPACE-v1.0.svg)

### Public Experience desktop — 1100 CSS px and wider

- Left navigation rail: **236 px**.
- Context inspector: up to **320 px** actual width.
- Reserved inspector space: **344 px**.
- Gap: **24 px**.
- Inspector outer inset: **18 px**.
- Central content narrows when the inspector opens. Overlap is prohibited.

### Public Experience tablet and phone — 1099 CSS px and below

- Horizontal top bar: **64 px**.
- Long navigation opens as a separate menu.
- Inspector becomes a bottom sheet with **8 px** outer inset.
- Maximum height: **min(72 svh, 620 px)**.
- Scrim blocks the background; the sheet scrolls independently.

![Mobile workspace](figures/A01-VISUAL-02-MOBILE-WORKSPACE-v1.0.svg)

### Digital Twin desktop — 781 CSS px and wider

- Left navigation remains separate from the 3D scene.
- Scene and inspector occupy separate grid columns.
- Open inspector width: **clamp(320 px, 26vw, 390 px)** with a **16 px** gap.
- At 781–1100 px: at least **300 px**, up to approximately **34vw**, with a **12 px** gap.
- The scene and canvas use `min-width: 0`; the inspector must never cover the scene.

### Digital Twin phone — 780 CSS px and below

- The scene remains a single main column.
- Inspector opens as a bottom sheet.
- Maximum height: **min(82 svh, 760 px)**.
- Respect device safe areas, independent vertical scrolling and backdrop scrim.
- Left navigation and bottom inspector are separate layers.

## 6. Signature key art and hero composition

![A-01 — Eva Sphere Signature Key Art](https://static.wixstatic.com/media/f9ecd4_bae92cfa35ed49f8816096725b033f0f~mv2.png)

Canonical artwork and usage rules: [A-01 Signature Key Art v1.0](A01-SIGNATURE-KEY-ART-v1.0.md). Use the clean, uncaptioned master on the website; editorial captions may sit outside the image in documentation and presentations. The violet beam is an artwork accent, not a third UI theme.

## 6. Hero composition

![Hero composition for desktop and mobile](figures/A01-VISUAL-04-HERO-COMPOSITION-v1.0.svg)

![Current production hero image](https://static.wixstatic.com/media/f9ecd4_ecd5450bd47a4b2f89b240f43bfb9842~mv2.webp)

**Desktop:** text column up to approximately **43%**; image focal position `74% 50%`; stronger gradient behind text on the left and lighter overlay over the Sphere on the right.

**Tablet/phone:** image focal position around `68% 50%`; text block becomes compact and must not cover the Sphere silhouette. At widths up to 560 px, the gradient may shift vertically and the text may center.

Never place a large heading over the Sphere's main geometry, use an opaque veil that destroys the image, or replace the hero asset without checking desktop and mobile crops.

## 7. Components and interaction

- Primary action: inverted fill, pill shape; public CTA height at least **48 px**.
- Secondary action: neutral surface and contrasting border.
- Active navigation: background/text inversion, not a colored marker.
- Inspector: title, close action, independently scrollable body and one clear primary action.
- Bottom sheet: visible top edge/handle, title, independent scroll and clear dismissal.
- Cards: neutral surfaces; typical radii 12–28 px.
- Focus: visible outline at least 2 px.
- Touch target: at least **44 × 44 CSS px**.
- States: default, hover, focus, active, disabled and loading; distinguish them through shape, contrast and labels.

## 8. Motion and accessibility

- Panel transitions: approximately **200–280 ms**.
- Opening/closing must preserve the selected object, level and camera context.
- Support close button, Escape and scrim dismissal where implemented.
- Respect `prefers-reduced-motion`; do not auto-rotate the 3D scene.
- Meet WCAG 2.2 AA contrast for applicable text sizes.
- Provide visible keyboard focus, accessible control names and logical tab order.
- Respect mobile safe areas. Do not rely on color alone for status.

## 9. Image and diagram rules

- Hero imagery must show the subject, not merely decorate the page.
- Interface diagrams use monochrome colors and label breakpoints and dimensions.
- Every visual must be identified as a screenshot, illustration, concept or diagram.
- Never present a diagram as browser-test evidence or a concept render as a built facility.
- SVG is the preferred scalable format for interface diagrams.

## 10. Acceptance and governance

The user confirmed that the published Wix Public Experience 9.9 and Digital Twin 4.15.1 were checked and accepted as the baseline. This is user acceptance of the current publication, not an independent audit of every browser/device. No FPS, WebGL performance or WCAG measurement is claimed here.

Changes to colors, breakpoints, panel dimensions, hero crop or typography require updated diagrams and a revision bump. Runtime changes require separate regression testing. GitHub PR #39 contains the source synchronization and panel repair; the protected main branch remains unchanged until the PR is accepted.

| Revision | Date | Change |
|---|---|---|
| 1.0 | 2026-12-10 | Approved monochrome themes, desktop/mobile layouts, hero composition, typography, components and acceptance criteria |
