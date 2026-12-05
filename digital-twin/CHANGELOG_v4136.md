# A-01 v4.13.6 — Eva Chat Fix

**Date:** 2026-12-05  
**Base:** Published Wix A-01 v4.13.5  
**Release:** Eva chat visual cleanup and message identity repair

## Changes

- Replaced the legacy dark-purple chat panel gradient in the light theme with neutral pearl surfaces and restrained green accents.
- Removed the redundant eye graphic from the Eva chat header and removed its chat-only animation controller.
- Preserved the animated green eye on the Eva Welcome screen; disabled the legacy light-theme hue rotation that shifted it toward violet/red.
- Added a persistent anonymous numeric visitor ID fallback for Wix Headless pages where the uCoz user-ID meta tag is not present. Existing non-zero uCoz IDs remain unchanged.
- Kept the existing Cloudflare Worker endpoint, request payload shape, and simple text/plain CORS request unchanged.
- Preserved the 3D scene, welcome flow, cup module, desktop dock and mobile chat layout.

## Verification

- Published to the existing Wix Headless site; URL and site identity unchanged.
- Read back the live homepage after publication.
- Verified v4.13.6 version markers, anonymous-ID fallback, removal of the chat eye markup/controller, preservation of the welcome eye, and presence of the cup module reference.
- A live browser conversation with the Cloudflare Worker was not executed in this environment; Worker connectivity and its CORS response still require an end-to-end browser check.
