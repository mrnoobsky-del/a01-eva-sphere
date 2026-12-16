import test from "node:test";
import assert from "node:assert/strict";
import { EvaVrmRuntime, mapEvaChannelsToVrmExpressions } from "../src/vrm-character-runtime.js";

test("maps supported EVA face channels to VRM preset expressions", () => {
  assert.deepEqual(mapEvaChannelsToVrmExpressions({
    jawOpen: 0.7,
    mouthSmileLeft: 0.25,
    mouthSmileRight: 0.8,
    mouthFrownLeft: 0.1,
    eyeBlinkLeft: 1
  }), { aa: 0.7, happy: 0.8, sad: 0.1 });
});

test("clamps expression channel values", () => {
  assert.deepEqual(mapEvaChannelsToVrmExpressions({
    jawOpen: 4,
    mouthSmileLeft: -1
  }), { aa: 1, happy: 0 });
});

test("requires the shared A-01 scene and a VRM-enabled loader", () => {
  assert.throws(() => new EvaVrmRuntime(), /shared THREE namespace/);
  assert.throws(() => new EvaVrmRuntime({ THREE: {} }), /shared Three.js scene/);
  assert.throws(() => new EvaVrmRuntime({ THREE: {}, scene: { add() {} }, loader: null }), /VRM-enabled GLTFLoader/);
  assert.throws(() => new EvaVrmRuntime({
    THREE: {}, scene: { add() {} }, loader: { loadAsync() {} }
  }), /VRM asset URL/);
});

test("keeps one stable character identity and exposes lifecycle methods", () => {
  const runtime = new EvaVrmRuntime({
    THREE: {},
    scene: { add() {}, remove() {} },
    loader: { loadAsync() {} },
    url: "/assets/eva/eva_master.vrm"
  });
  assert.equal(runtime.characterId, "eva-character-main");
  assert.equal(runtime.vrm, null);
  assert.equal(typeof runtime.load, "function");
  assert.equal(typeof runtime.update, "function");
  assert.equal(typeof runtime.setMotionFrame, "function");
  assert.equal(typeof runtime.dispose, "function");
  runtime.dispose();
  assert.equal(runtime.disposed, true);
});


test("loads one VRM into the shared scene and updates expressions, gaze and lifecycle", async () => {
  const THREE = await import("three");
  const scene = new THREE.Scene();
  const values = new Map([["aa", 0], ["happy", 0], ["blink", 0]]);
  let updateCount = 0;
  const vrmScene = new THREE.Group();
  const vrm = {
    scene: vrmScene,
    meta: { metaVersion: "1", name: "Test Eva" },
    expressionManager: {
      getValue(name) { return values.has(name) ? values.get(name) : null; },
      setValue(name, value) { values.set(name, value); },
      resetValues() { for (const name of values.keys()) values.set(name, 0); }
    },
    humanoid: { getNormalizedBoneNode() { return null; } },
    lookAt: { target: null },
    springBoneManager: {},
    update() { updateCount += 1; }
  };
  const runtime = new EvaVrmRuntime({
    THREE,
    scene,
    url: "/test/eva.vrm",
    loader: { async loadAsync() { return { userData: { vrm }, animations: [] }; } }
  });
  await runtime.load();
  assert.equal(scene.children.includes(vrmScene), true);
  assert.equal(runtime.getDiagnostics().title, "Test Eva");
  assert.equal(runtime.getDiagnostics().hasLookAt, true);
  assert.equal(runtime.getDiagnostics().hasSpringBones, true);
  runtime.setMotionFrame({
    expressions: { happy: 0.9 },
    channels: { jawOpen: 0.8 },
    gaze: { x: 0.5, y: -0.25 }
  });
  runtime.update(1 / 30);
  assert.ok(values.get("happy") > 0);
  assert.ok(values.get("aa") > 0);
  assert.ok(updateCount > 0);
  assert.equal(vrm.lookAt.target, runtime.lookTarget);
  assert.ok(runtime.lookTarget.position.x > 0);
  runtime.dispose();
  assert.equal(scene.children.length, 0);
  assert.equal(runtime.disposed, true);
});
