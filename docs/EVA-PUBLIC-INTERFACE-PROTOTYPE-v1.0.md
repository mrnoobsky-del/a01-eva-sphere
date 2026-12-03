# EVA PUBLIC INTERFACE — Prototype v1.0

**Project:** EVA / EVA SPHERE  
**Date:** 2026-12-03  
**Status:** standalone HTML interaction prototype; not connected to the production bot and not published to Wix.

## Purpose

Translate the approved EVA Identity & Motion System into a user-facing interface that feels approachable rather than like a developer console.

## Included in v1.0

- Responsive single-page layout for desktop and mobile.
- Original SVG/CSS eye mark inside a soft glass-like sphere.
- Animated eye states: idle, thinking, listening, speaking, surprise, sleep, focus and smile.
- Automatic gentle blinking while idle.
- Light and dark themes.
- Demo chat with prompt suggestions.
- Reduced-motion support.
- No external JavaScript or animation dependencies.

## Important limitation

The chat is a visual demonstration only. It does not send messages to the production Eva bot, access user memory, use voice input, or represent a live connection status. The header labels the page as a prototype to avoid implying that these services are connected.

## Next implementation steps

1. Review the visual direction on desktop and mobile.
2. Refine the eye geometry and create original Eva Eyes variants.
3. Replace demo responses with the existing Eva chat endpoint after its interface and security constraints are confirmed.
4. Bind eye states to actual chat lifecycle events; do not show listening, thinking or speaking unless those states are real.
5. Add Lottie assets selectively where they improve expression; keep CSS/SVG fallbacks.
6. Integrate into the correct Wix page without modifying the A-01 3D scene.
7. Test accessibility, reduced motion, responsive behavior and performance before publication.

## Related documentation

- [EVA IDENTITY & MOTION SYSTEM v1.0](./EVA-IDENTITY-MOTION-SYSTEM-v1.0.md)
- [EVA SPHERE 5.0 — Public Experience](https://app.notion.com/p/42aebc3a880e81c9b9e7fa8340fc674e)

## Artifact

The standalone file `eva-public-interface-v1.html` was generated as a conversation attachment for review. It is not yet committed as a repository asset or deployed to Wix.
