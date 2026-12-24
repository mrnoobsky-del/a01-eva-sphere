# EVA ANDROID A-01 — Test Room L00

Experimental browser prototype for testing the canonical Eva VRM character in a simple indoor environment.

## Run
1. Download this folder or clone the repository.
2. Open it with a local web server (for example, VS Code Live Server).
3. Choose **Загрузить Eva.vrm** and select your local model.

The VRM model is intentionally not committed to this public repository. Keep the original model private and load it locally.

## Current prototype
- Three.js scene with a minimal L00 test room.
- VRM loading via `@pixiv/three-vrm`.
- WASD movement, arrow-key turning and a mobile virtual joystick.
- Basic room boundaries and furniture collision checks.
- Procedural leg/arm swing, head movement and blink.
- Expression buttons (availability depends on the VRM expression set).

## Controls
- W / A / S / D — move
- Left / Right — turn
- Shift — slow movement
- Touch joystick — mobile movement

## Scope and limitations
This is an experimental visual/movement prototype, not a validated robotics simulator. Joint motion is procedural and simplified; collisions are approximate XZ checks, not full rigid-body physics. No autonomous behavior, voice control, grasping, or real-world hardware control is implemented.

## Next milestones
1. Add a proper animation state machine (idle, walk, turn, stop).
2. Replace approximate collision checks with a physics engine and capsule collider.
3. Add object interaction and grasping tests.
4. Add scenario recording, diagnostics and reproducible test cases.
5. Connect Eva's dialogue/voice layer separately from the character renderer.
