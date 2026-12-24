# EVA ANDROID A-01 × EVA STUDIO — Integration

**Published route:** https://headless-fcnsqtbwzsv-storypad9-1409.wix-site-host.com/eva-android-a01.html  
**Communication interface:** https://headless-fcnsqtbwzsv-storypad9-1409.wix-site-host.com/eva-studio.html

## Shared workflow

1. Open EVA Studio and load the canonical `Eva.vrm` once.
2. EVA Studio stores the selected model in browser IndexedDB under database `eva-character-studio`, object store `assets`, key `eva-character-main`.
3. The L00 test-room page reads that same local record first. If no record exists, it asks the visitor to select the VRM file locally.
4. Both pages link to one another; the communication interface remains the primary chat and voice surface, while L00 remains the movement/environment test surface.

## Responsibilities

- **EVA Studio:** portrait character presentation, facial expression controls, diagnostics, text chat, browser voice input/output and the Cloudflare Worker endpoint.
- **EVA ANDROID A-01 / L00:** room-scale movement, simple furniture/wall collision checks, procedural gait/arm swing, head motion and blink, movement counters.

## Limits

- The L00 room is a visual/movement prototype, not a validated robotics simulator.
- Collisions are approximate room/furniture bounds; there is no full rigid-body physics, grasping, autonomous behavior or hardware control.
- The chat and movement page share the locally stored model, not live runtime state. Chat messages do not yet drive autonomous body actions.
- The VRM file remains local to the visitor's browser and is not included in the public repository or sent to the server by the test-room page.
- Browser rendering, real-device mobile controls and model compatibility still require hands-on acceptance testing.
