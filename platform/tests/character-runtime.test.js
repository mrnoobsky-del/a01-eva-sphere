import test from "node:test";
import assert from "node:assert/strict";
import { EvaCharacterRuntime, EVA_FACE_CHANNELS } from "../src/character-runtime.js";

test("exports the EVA FACE channel contract", () => {
  assert.equal(EVA_FACE_CHANNELS.length, 25);
  assert.ok(EVA_FACE_CHANNELS.includes("jawOpen"));
  assert.ok(EVA_FACE_CHANNELS.includes("eyeBlinkLeft"));
});

test("requires the shared platform dependencies", () => {
  assert.throws(() => new EvaCharacterRuntime(), /shared THREE namespace/);
  assert.throws(() => new EvaCharacterRuntime({ THREE: {} }), /GLTFLoader instance/);
  assert.throws(() => new EvaCharacterRuntime({
    THREE: {}, loader: { loadAsync() {} }
  }), /Three.js scene/);
});

test("does not create its own renderer or animation loop", () => {
  const runtime = new EvaCharacterRuntime({
    THREE: {},
    loader: { loadAsync() {} },
    scene: { add() {}, remove() {} },
    url: "/assets/eva/eva_master.glb"
  });
  assert.equal(runtime.characterId, "eva-character-main");
  assert.equal(runtime.model, null);
  assert.equal(runtime.mixer, null);
  assert.equal(typeof runtime.update, "function");
  assert.equal(typeof runtime.dispose, "function");
  runtime.dispose();
  assert.equal(runtime.disposed, true);
});
