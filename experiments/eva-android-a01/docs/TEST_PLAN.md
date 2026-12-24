# EVA ANDROID A-01 — L00 Test Plan

Status: prototype / not validated as a physical simulator.

## Test environment
- Room: L00, bounded rectangular interior.
- Character: locally loaded canonical Eva.vrm.
- Input: keyboard and touch joystick.
- Visual rig: VRM humanoid skeleton and available expressions.

## Test cases

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| L00-01 | Load a valid VRM 1.0 file | Character appears in the room | Manual test required |
| L00-02 | Move forward/back/left/right | Character moves relative to its facing direction | Implemented; manual test required |
| L00-03 | Turn left/right | Character rotates without changing position | Implemented; manual test required |
| L00-04 | Reach a room boundary | Character does not pass through the boundary | Approximate check; manual test required |
| L00-05 | Approach furniture | Character movement is blocked near obstacle bounds | Approximate check; manual test required |
| L00-06 | Walk | Procedural leg and arm swing is visible | Implemented; manual test required |
| L00-07 | Idle | Character returns to a neutral pose | Partial |
| L00-08 | Change expression | Supported VRM expression is applied | Depends on model |
| L00-09 | Use touch joystick | Character moves on a touch device | Implemented; device test required |
| L00-10 | Reset | Character returns to the origin and distance resets | Implemented |

## Known limitations
- The current obstacle logic is a simple 2D footprint check; it is not a physics engine.
- Procedural limb rotations are a placeholder for a proper animation state machine.
- No foot planting, inverse kinematics, balance controller, joint constraints, or grasping.
- No autonomous planning or real robot control.
- Browser libraries are loaded from a CDN, so first launch requires internet access.
- The VRM is loaded from the user's device and is not uploaded by the page.

## Next implementation sequence
1. Animation state machine: idle → start-walk → walk → stop → idle; turn-in-place.
2. Physics: capsule collider, fixed timestep, collision layers, step/ground handling.
3. Interaction: ray/pointer selection, reach envelope, hand target and object pickup tests.
4. Diagnostics: frame time, movement speed, collision events and scenario log.
5. Repeatable scripted test routes in L00.
