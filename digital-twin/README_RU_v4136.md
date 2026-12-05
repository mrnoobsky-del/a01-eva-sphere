# A-01 v4.13.6 — Eva Chat Fix

This release note and patch record describe the published A-01 Wix Headless homepage.

- **Live site:** https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/
- **Version:** 4.13.6
- **Build marker:** `4.13.6-eva-chat-fix-1.0`
- **Base live version:** 4.13.5
- **Published HTML:** maintained on the existing Wix Headless site at its root `index.html`

## What was repaired

The light-theme chat panel had a legacy purple/dark gradient override. The welcome eye also had a legacy hue-rotation filter. The chat header contained a second eye illustration and its own animation controller. These were separated: the chat eye was removed, while the welcome eye remains green and animated.

The Wix Headless page did not contain the uCoz user-ID meta tag expected by the chat script. The previous fallback was the literal ID 0. The new fallback creates and persists a random positive numeric visitor ID in local storage. A valid non-zero uCoz ID still takes precedence.

## Scope and limits

The existing Cloudflare Worker endpoint and request contract were intentionally left unchanged. The live page was published and read back successfully. A browser-level chat exchange with the Worker has not yet been verified, so this release does not claim that the remote Worker or its CORS policy has passed an end-to-end test.

The live Wix site retains its existing vendor, model and cup assets. This branch documents the patch and does not replace the entire site asset bundle.
