# A-01 Portal & Walk System v0.1

**Status:** implemented prototype on an experimental branch; manual browser acceptance is pending.  
**Platform:** Three.js r185, shared A-01 runtime.  
**Scenes:** EVA Dome (L03 portal approach) and R-01 · Genkan Living.

## Purpose

This note records the first implementation of entering residential module R-01 from the shared A-01 Sphere through a portal, and returning to the original approach point. It extends the existing scene architecture and Spatial ID registry; it does not introduce a separate engine.

## User flow

1. In EVA Dome, the user selects `A01-PORTAL-R01` in the 3D scene or object catalogue.
2. The platform switches from orbit inspection to first-person walking on the L03 approach.
Before walking starts, the sphere is aligned to the canonical level orientation so an orbit-tilted model is not carried into first-person navigation.
3. The user approaches the door with WASD or arrow keys; mouse dragging controls the view.
4. Within interaction range, the entry action becomes available. E / Enter starts the transition.
5. The door swings open, the transition overlay appears, and R-01 is mounted using the same renderer and canvas.
6. R-01 opens in walk mode. The inner sliding partition is retracted and the entry door is closed behind the visitor.
7. The user explores the interior with approximate collision boundaries. The return action is available at the entry door.
8. On return, the door opens and EVA Dome is restored with the saved L03 approach position and view orientation.

## Controls

| Action | Desktop | Phone |
|---|---|---|
| Move | WASD / arrow keys | On-screen joystick |
| Look | Drag on the scene | Touch drag on the scene |
| Interact | E / Enter | On-screen action button |
| Sprint | Shift | — |

Walk mode is activated by selecting the portal in EVA Dome and is enabled automatically when R-01 mounts. Orbit inspection remains the default mode for the sphere.

## Architecture and limitations

- One shared Three.js renderer, one PerspectiveCamera, one canvas and one requestAnimationFrame scheduler.
- Scenes remain mounted through `sceneBuilders` and the shared registry.
- Transitions use `meta.portal` metadata; no second WebGL context is created.
- Movement is delta-time based.
- L03 approach movement is constrained to a circular walkable area.
- R-01 uses room bounds and approximate furniture AABB colliders.
- The R-01 door is mounted on a hinge group; the inner partition can slide aside.
- The return transform is held in memory for the current session. It is not persisted across page reloads.
- A rigid-body engine, gravity, jumping, full capsule collision and generated navigation mesh are not implemented.
- Collision geometry and spawn points are prototypes and require manual browser testing on desktop and mobile.

## Identifiers

- Sphere portal: `A01-PORTAL-R01`
- Destination module: `A01-L03-D01`
- Interior profile: `R-01`
- Return door: `A01-R01-PORTAL`

## Implementation files

- `digital-twin/platform/index.html` — shared runtime, walking mode, input, transitions and return-state restoration.
- `digital-twin/platform/scenes/r01.js` — hinged door, sliding partition and R-01 collision bounds.
- `digital-twin/platform/platform-manifest.json` — capability and limitation declarations.

## Acceptance checklist

- [ ] Desktop: select portal, approach the door, enter and return.
- [ ] Desktop: WASD, arrows, mouse, Shift and E / Enter.
- [ ] Phone: joystick does not conflict with camera touch-drag or page scrolling.
- [ ] Phone: interaction button is available within range.
- [ ] Verify the player cannot pass through room boundaries and major R-01 furniture.
- [ ] Verify L03 position restoration after returning.
- [ ] Verify keyboard and joystick state reset on blur or pointercancel.
- [ ] Check performance and console errors on real devices.

**Important:** this is an interactive digital prototype. It does not validate construction dimensions, physical accessibility or engineering suitability.
