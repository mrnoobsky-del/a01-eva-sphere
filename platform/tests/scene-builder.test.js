import test from "node:test";
import assert from "node:assert/strict";
import { validateSceneConfig } from "../src/scene-builder.js";

const valid = {
  version: 1,
  name: "Test",
  objects: [{
    id: "box-1",
    geometry: { type: "box", args: [1, 1, 1] },
    material: { color: "#ffffff" },
    transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] }
  }]
};

test("accepts a valid version 1 scene", () => {
  assert.equal(validateSceneConfig(valid), true);
});

test("rejects unsupported scene versions", () => {
  assert.throws(() => validateSceneConfig({ ...valid, version: 2 }), /Unsupported scene config version/);
});

test("rejects duplicate object ids", () => {
  assert.throws(() => validateSceneConfig({ ...valid, objects: [...valid.objects, valid.objects[0]] }), /Duplicate scene object id/);
});

test("rejects unknown geometry types", () => {
  const config = structuredClone(valid);
  config.objects[0].geometry.type = "custom-script";
  assert.throws(() => validateSceneConfig(config), /Unsupported geometry type/);
});

test("rejects non-finite transform values", () => {
  const config = structuredClone(valid);
  config.objects[0].transform.position[1] = Number.NaN;
  assert.throws(() => validateSceneConfig(config), /finite numbers/);
});

test("rejects material values outside supported range", () => {
  const config = structuredClone(valid);
  config.objects[0].material.opacity = 2;
  assert.throws(() => validateSceneConfig(config), /between 0 and 1/);
});
