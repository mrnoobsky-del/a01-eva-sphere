# A-01 v4.15.0 — Integration Candidate

- Combined Public Experience 9.7 and the A-01 v4.14.2 digital twin in one HTML document.
- Added same-document entry and return between the cinematic presentation and the 3D workspace.
- Replaced the documentation/registry iframe with inline modules backed by the page data already embedded in the source.
- Replaced the L00 interior iframe with an inline module.
- Isolated documentation, registry, book, engineering and L00 module styles in Shadow DOM.
- Preserved the original model source as a separate, unchanged baseline.

Validation: static source checks confirm one HTML document, one body, no iframe tags and no srcdoc attribute. Browser interaction, WebGL, mobile layout and performance acceptance are still pending. External Three.js and model assets remain network dependencies; this is not an offline bundle.
