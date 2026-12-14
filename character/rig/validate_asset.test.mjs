import test from "node:test";
import assert from "node:assert/strict";
import { parseGlbJson, validateEvaGlbDocument } from "./validate_asset.mjs";
import { EVA_FACE_CHANNELS } from "../../platform/src/character-runtime.js";

function makeGlb(document) {
  const json = Buffer.from(JSON.stringify(document));
  const padding = (4 - (json.length % 4)) % 4;
  const chunk = Buffer.concat([json, Buffer.alloc(padding, 0x20)]);
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(12 + 8 + chunk.length, 8);
  const chunkHeader = Buffer.alloc(8);
  chunkHeader.writeUInt32LE(chunk.length, 0);
  chunkHeader.writeUInt32LE(0x4e4f534a, 4);
  return Buffer.concat([header, chunkHeader, chunk]);
}

test("parses a GLB v2 JSON chunk", () => {
  const doc = { asset: { version: "2.0" }, nodes: [] };
  assert.deepEqual(parseGlbJson(makeGlb(doc)), doc);
});

test("rejects invalid GLB headers", () => {
  assert.throws(() => parseGlbJson(Buffer.from("not a glb")), /too small|magic/);
});

test("reports missing production rig requirements without crashing", () => {
  const report = validateEvaGlbDocument({ asset: { version: "2.0" }, nodes: [], meshes: [], skins: [], animations: [] });
  assert.equal(report.valid, false);
  assert.ok(report.errors.some(error => error.includes("No skin")));
  assert.ok(report.errors.some(error => error.includes("Missing facial morph targets")));
  assert.equal(report.metrics.morphTargets, 0);
  assert.equal(EVA_FACE_CHANNELS.length, 25);
});

test("accepts a complete structural contract with canonical bone names", () => {
  const names = ["Hips", "Spine", "Chest", "Neck", "Head", "LeftUpperArm", "RightUpperArm", "LeftUpperLeg", "RightUpperLeg", "Eyes"];
  const doc = {
    asset: { version: "2.0" },
    nodes: names.map(name => ({ name })),
    skins: [{ joints: names.map((_, index) => index) }],
    meshes: [{ extras: { targetNames: [...EVA_FACE_CHANNELS] } }],
    animations: ["idle", "breathing", "wave", "point", "open-palms", "nod", "shake", "listening", "thinking", "speaking", "laugh", "supportive"].map(name => ({ name }))
  };
  const report = validateEvaGlbDocument(doc);
  assert.equal(report.valid, true, report.errors.join("; "));
  assert.equal(report.metrics.morphTargets, 25);
  assert.equal(report.metrics.animations, 12);
});

test("accepts VRM 0.x humanoid mappings with J_Bip bone names", () => {
  const semantic = ["hips", "spine", "chest", "neck", "head", "leftUpperArm", "rightUpperArm", "leftUpperLeg", "rightUpperLeg"];
  const nodes = semantic.map(bone => ({ name: `J_Bip_${bone}` }));
  nodes.push({ name: "J_Bip_C_Eye" });
  const doc = {
    asset: { version: "2.0" },
    nodes,
    skins: [{ joints: nodes.map((_, index) => index) }],
    extensions: { VRM: { humanoid: { humanBones: semantic.map((bone, node) => ({ bone, node })) } } },
    meshes: [{ extras: { targetNames: [...EVA_FACE_CHANNELS] } }],
    animations: []
  };
  const report = validateEvaGlbDocument(doc);
  assert.equal(report.valid, true, report.errors.join("; "));
  assert.equal(report.metrics.humanoidMappings, 9);
});

test("rejects VRM humanoid mappings pointing outside the skin", () => {
  const semantic = ["hips", "spine", "chest", "neck", "head", "leftUpperArm", "rightUpperArm", "leftUpperLeg", "rightUpperLeg"];
  const nodes = semantic.map(bone => ({ name: `J_Bip_${bone}` }));
  const doc = {
    asset: { version: "2.0" }, nodes,
    skins: [{ joints: [0, 1, 2, 3, 4, 5, 6, 7] }],
    extensions: { VRM: { humanoid: { humanBones: semantic.map((bone, node) => ({ bone, node })) } } },
    meshes: [{ extras: { targetNames: [...EVA_FACE_CHANNELS] } }]
  };
  const report = validateEvaGlbDocument(doc);
  assert.equal(report.valid, false);
  assert.ok(report.errors.some(error => error.includes("rightUpperLeg")));
});
