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

import * as THREE from "three";
import { SceneBuilder } from "../src/scene-builder.js";

test("builds, updates, serializes and removes scene objects", () => {
  const builder = new SceneBuilder(THREE, { name: "Test Builder" });
  builder.load(valid);
  assert.equal(builder.objects.size, 1);
  const mesh = builder.getObject("box-1");
  assert.ok(mesh.isMesh);
  builder.updateObject("box-1", { name: "Updated box", transform: { position: [2, 1, 0] }, material: { color: "#55b89a" } });
  assert.deepEqual(mesh.position.toArray(), [2, 1, 0]);
  assert.equal(builder.serialize().objects[0].name, "Updated box");
  assert.equal(builder.removeObject("box-1"), true);
  assert.equal(builder.objects.size, 0);
  builder.dispose();
  assert.throws(() => builder.addObject({ id: "after-dispose", geometry: { type: "box" } }), /disposed/);
});
