# A-01 v4.14.1 — Release Notes

**Date:** 6 December 2026  
**Status:** Published to GitHub and the A-01 Wix site.

## Public Experience v9.4

- The public landing embeds the complete A-01 v4.14.0 Integrated Workspace in the digital-twin section, on demand.
- The embedded workspace is the existing full Three.js r185 application, not the lightweight six-frame concept preview. It includes responsive side panels, level navigation, object inspection, appearance controls and Eva chat.
- The hero and final calls to action expand the embedded workspace without navigating away from the public landing.
- Section rendering is isolated so one renderer error does not prevent later sections and the footer from rendering. Genuinely empty sections are hidden.
- The footer version is corrected to v9.4.
- The scrolled header, compact participation footer and Wix-hosted landing images are retained.

## Verification and remaining checks

- Wix upload confirmed the v9.4 landing file was published.
- Landing page returned HTTP 200.
- The live `/model.html` page returned HTTP 200 and its live DOM confirmed the `A-01 v4.14.0` integrated workspace, Three.js r185 canvas, collapsible navigation rail, level panels and Eva chat panel.
- The embed uses the same-site `/model.html` route and is loaded only when requested.
- Manual acceptance is still required to verify the embedded model's pointer/touch interactions, panel behavior, and responsive height inside the landing on desktop and mobile.
- The uCoz page at `https://vibeshorts.ru/evasphere/` remains on an earlier build and requires a separate synchronization.

## Product status

EVA POTATO CREAM is a concept and laboratory-prototype brief, not a finished food product. Recipe, allergens, microbiological safety, packaging, storage conditions, shelf life and nutrition labeling must be validated before any distribution. The ONC emblem is a participation mark, not a product certification or quality guarantee.
