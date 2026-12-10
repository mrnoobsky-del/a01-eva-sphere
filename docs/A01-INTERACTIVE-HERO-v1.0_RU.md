# A-01 Interactive Hero v1.0

**Release:** Public Experience 9.10  
**Status:** implemented in source and published on Wix  
**Canonical key art:** https://static.wixstatic.com/media/f9ecd4_bae92cfa35ed49f8816096725b033f0f~mv2.png

**Live page:** https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/eva-sphere-public-experience-9.html  
**Scope:** public landing-page hero only. The Digital Twin 4.15.1 runtime and its Three.js scene are unchanged.

## Purpose

Present the approved A-01 signature artwork as an unobstructed, image-first opening. The title, explanatory copy and calls to action live in a separate black introduction band below the artwork rather than covering the sphere.

## Interaction

- Desktop pointer movement produces a restrained, smoothed 2.5D tilt and a subtle moving light response.
- Touch and pen input use drag gestures; releasing the pointer eases the image back to neutral.
- The artwork breathes through a slow, low-amplitude scale animation.
- A restrained violet-white light cone reinforces the artwork's existing light direction.
- The image remains centered and uses `object-fit: contain` so its sphere silhouette is not cropped.
- When `prefers-reduced-motion: reduce` is enabled, continuous movement and pointer tilt are disabled.

## Performance and accessibility

- No additional 3D engine, model download, shader pipeline or animation library is introduced.
- Motion uses CSS transforms and a requestAnimationFrame loop that runs only while the pointer state is settling.
- Pointer listeners are passive; vertical page scrolling remains available on touch devices.
- The hero image is decorative and hidden from assistive technology; the section is labelled and the actual page heading remains semantic HTML.
- The interaction is progressive enhancement: the static key art remains visible if JavaScript is unavailable.

## Technical limitation

The current key art is a single raster image. This release creates a controlled 2.5D perspective illusion; it does **not** rotate actual 3D geometry and cannot reveal unseen sides of the sphere. A later true-3D phase requires a separately optimized sphere model, material setup and lighting rig. Do not describe this 2.5D version as a 360-degree 3D viewer.

## Acceptance checklist

- [x] Approved signature artwork is used as the hero master.
- [x] Main title and explanatory copy no longer cover the sphere.
- [x] Desktop pointer tilt and smooth return are implemented.
- [x] Touch drag and smooth return are implemented.
- [x] Slow breathing scale and restrained light treatment are implemented.
- [x] Reduced-motion preference has a static fallback.
- [x] Existing navigation, section content and Digital Twin entry links are preserved.
- [ ] Cross-browser and physical-device testing by the project owner remains required.
- [ ] True 3D rotation is reserved for the next phase.

## Source

`digital-twin/eva-sphere-public-experience-9.html`
