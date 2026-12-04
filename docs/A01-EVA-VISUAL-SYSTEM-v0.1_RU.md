# A-01 / EVA VISUAL SYSTEM — Aperture-inspired direction v0.1

**Status:** approved direction for prototyping; not a construction or engineering specification.  
**Scope:** shared visual language for the A-01 digital experience and EVA EYES LAB.  
**Reference:** the spatial storytelling, industrial scale, modular architecture and readable environmental design of Portal 2 / Aperture Science. This is an inspiration reference, not a request to reproduce Valve's protected art, logos, maps, characters, sounds or assets.

## 1. Design principle

The visitor should feel that they have entered a functioning place, not opened a developer dashboard. The environment communicates the technology; the interface explains only what is necessary. Visual detail must support orientation, trust and discovery.

## 2. Three spatial modes

| Mode | Purpose | Visual language |
|---|---|---|
| CLEAN | Public and visitor-facing A-01 spaces | Warm white architectural panels, soft daylight, glass, precise seams, restrained green status light |
| ENGINEERING | Energy, service, logistics and mechanisms | Graphite, brushed metal, service markings, exposed systems, controlled amber warning accents |
| LIVING | Human comfort, hydroponics and shared spaces | Natural light, planting, water, warm materials, green growth and calm acoustic cues |

These are presentation modes, not claims that a physical facility currently exists.

## 3. Visual tokens

- Primary background: warm architectural white #F2F3EF.
- Surface: clean white #FFFFFF.
- Structural line: cool light grey #D4D8D2.
- Text: deep graphite #202522.
- Secondary text: muted grey-green #68736B.
- Eva identity accent: living green #78C85A / bright highlight #A5F58A.
- Engineering warning accent: restrained amber #D99A43.
- Dark mode: graphite/near-black with the same green identity accent.
- Materials: matte ceramic, powder-coated metal, clear/frosted glass and restrained emissive strips.
- Typography: clear modern sans-serif; technical labels are small and secondary, never the main content.

## 4. Environmental composition

- Use large readable architectural masses before adding small decorative detail.
- Use modular panel seams, service hatches, recessed light channels, rails, lift interfaces and clear maintenance access.
- Keep public circulation, service routes and technical equipment visually distinct.
- Use depth, perspective and controlled camera movement to reveal spaces progressively.
- Nature belongs inside the system as a functional living layer, not as random decoration.
- Avoid floating props, intersecting geometry, impossible door clearances and decorative machinery with no purpose.

## 5. Interaction grammar

- Hover/focus: subtle green edge or material response.
- Select: camera approaches or reframes the selected object; related information appears without obscuring the object.
- Open mechanism: panels move along plausible hinges/rails; reveal the interior in a deliberate sequence.
- Close: restore the exact previous camera state and selection context.
- Status: green = normal/ready; amber = attention; red = fault/emergency. Never communicate safety-critical status by color alone.
- Motion: purposeful, short, smooth and interruptible. No automatic scene spinning.
- Sound: optional and quiet; environmental cues must never be required to understand the interface.

## 6. EVA EYES LAB — first implementation target

The lab is the first test bench for this visual language.

- Keep the eye geometry, SVG clip path and gaze group. The accepted v0.7 direction removes the separate oversized upper curtain completely; do not reintroduce a separate upper-lid plate.
- Keep Eva's green eye as the identity anchor.
- Move the page from a dark developer dashboard toward a clean optical research chamber: warm white surfaces, precise panel seams, subtle technical grid, recessed light, graphite typography and small amber engineering labels.
- The eye preview is the central instrument, presented as an optical module inside a calm architectural frame.
- Motion Studio tests gaze, blinking and expression.
- Emotion Engine documents the event-to-state-to-animation path.
- Format Inspector remains a utility panel and should visually recede.
- Preserve the local, no-CDN baseline until a real Lottie/dotLottie runtime is selected and tested.
- Simulated signals must remain clearly labelled as simulations; no microphone, live voice recognition or Eva API connection is implied.

## 7. Implementation sequence

1. Apply the clean optical-lab visual shell to EVA EYES LAB without replacing the eye engine.
2. Verify responsive layout, contrast, focus states and all existing controls.
3. Test the eye at common desktop/mobile sizes and inspect blink/gaze clipping visually in a browser.
4. Add one purposeful mechanical reveal animation only after the static composition is accepted.
5. Carry the approved tokens and interaction grammar into the A-01 digital twin.
6. Profile frame time and asset cost before adding heavy geometry, post-processing or external animation runtimes.

## 8. Acceptance checklist

- [ ] Eye silhouette remains recognisable and unobstructed.
- [ ] Iris and pupil stay clipped inside the eye during all gaze directions.
- [ ] Upper lid closes cleanly and returns without floating or circular artifacts.
- [ ] Every existing control still works after the visual redesign.
- [ ] Mobile layout has no overlap or hidden controls.
- [ ] Keyboard focus is visible and controls have accessible names.
- [ ] Reduced-motion preference is respected.
- [ ] No external CDN is required for the baseline.
- [ ] No Portal 2 / Aperture Science copyrighted assets or branding are copied.
- [ ] Browser visual acceptance is recorded separately from source-code checks.

## 9. Current status

EVA EYES LAB v0.7 is published as a standalone Wix-hosted prototype. The large separate upper curtain has been removed from the SVG and CSS. The eye, iris, pupil, gaze group, highlights and laboratory controls remain. Curtain-free blinking is implemented by scaling the eye outline itself and reducing eye-content opacity during the blink state. The current published HTML is archived at [previews/eva-eyes-lab-v0.7.html](../previews/eva-eyes-lab-v0.7.html).

The Wix page is the live demonstration: [EVA EYES LAB v0.7](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/eva-eyes-lab.html).

Source-level checks confirm that the upper-lid SVG/CSS selectors are absent and the blink rule is present. Full browser visual acceptance across desktop and mobile remains a separate manual test; this release must not be described as having passed that test until it is performed.
