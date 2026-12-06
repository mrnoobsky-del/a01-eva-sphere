# A-01 v4.14.1 — Release Notes

**Date:** 6 December 2026  
**Status:** Published to GitHub and the A-01 Wix site.

## Public Experience v9.3

- Fixed the fixed-header state: transparent over the dark hero, then translucent white with dark navigation controls and a soft shadow after scrolling.
- Corrected the model section layout by removing a redundant nested grid around the model controls and GitHub digital-twin link.
- Reworked the final black participation block: contributor areas now use a compact responsive grid, followed by clearly grouped contributor-guide and rights links.
- Preserved the RU/EN toggle, section navigation, image gallery, OPEN NUTRITION CHALLENGE and the existing 3D entry flow.
- The hero and all 36 landing images remain on Wix Media Manager URLs; all 36 media uploads returned `READY`.

## Verification and remaining checks

- Wix upload confirmed the updated landing file was published.
- Live landing URL returned HTTP 200 and the expected page title.
- The live content extraction service did not expose the page's inline CSS and JavaScript, so it could not independently confirm the visual state of the new header or footer.
- Manual browser acceptance is still required for header contrast while scrolling, mobile navigation, spacing around the GitHub link, and the bottom participation section.
- The separate model page returned HTTP 200; prior DOM inspection found a Three.js canvas and a hidden loading overlay. Full pointer/rotation and mobile interaction tests remain outstanding.
- The uCoz page at `https://vibeshorts.ru/evasphere/` remains on an earlier build and requires a separate update.

## Product status

EVA POTATO CREAM is a concept and laboratory-prototype brief, not a finished food product. Recipe, allergens, microbiological safety, packaging, storage conditions, shelf life and nutrition labeling must be validated before any distribution. The ONC emblem is a participation mark, not a product certification or quality guarantee.
