# A-01 v4.14.1 — Release Notes

**Date:** 6 December 2026  
**Status:** Published to GitHub and the A-01 Wix site.

## Scope

- Public Experience updated to v9.2.
- The hero image and all 36 landing images were uploaded to Wix Media Manager. Every upload returned `READY`.
- All landing image references now use the returned Wix CDN URLs rather than missing relative `assets/landing/` paths.
- OPEN NUTRITION CHALLENGE remains part of the main landing page; its primary action opens the participant form directly at `/#join`.
- The active A-01 food concept remains **EVA POTATO CREAM**, a warm potato cream soup in a 350–400 ml portion cup. The earlier soy-and-oat Nutrient Cup v0.1 is archived.
- The Wix `model.html` entry now uses the direct-entry A-01 model source with the existing Three.js r185 engine and local module bundle. The model's return navigation points to the current public landing.

## Verification

- Landing page: HTTP 200; live HTML references the uploaded Wix CDN hero image; no relative landing image paths remain.
- Hero CDN image: HTTP 200.
- All 36 media uploads: `READY`.
- Model page: HTTP 200; live DOM inspection found a Three.js r185 canvas and a hidden loading overlay.
- Four local Three.js module assets used by the model returned HTTP 200.
- Full pointer/rotation and mobile interaction tests were not completed because the browser automation wallet was unavailable. Manual browser acceptance is still required.
- The uCoz page at `https://vibeshorts.ru/evasphere/` remains on an earlier build and requires a separate update.

## Product status

EVA POTATO CREAM is a concept and laboratory-prototype brief, not a finished food product. Recipe, allergens, microbiological safety, packaging, storage conditions, shelf life and nutrition labeling must be validated before any distribution. The ONC emblem is a participation mark, not a product certification or quality guarantee.
