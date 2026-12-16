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
