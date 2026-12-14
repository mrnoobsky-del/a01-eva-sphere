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


test("maps VRM 0.x expression groups onto the shared mesh without creating a second character", () => {
  const runtime = new EvaCharacterRuntime({
    THREE: {}, loader: { loadAsync() {} }, scene: { add() {}, remove() {} },
    url: "/assets/eva/eva_master.glb"
  });
  const influences = new Array(16).fill(0);
  const mesh = { isMesh: true, morphTargetInfluences: influences };
  const secondInfluences = new Array(16).fill(0);
  const secondPrimitive = { isMesh: true, morphTargetInfluences: secondInfluences };
  runtime.model = { traverse(callback) { callback(mesh); callback(secondPrimitive); } };
  const associations = new Map([[mesh, { meshes: 0, primitives: 0 }], [secondPrimitive, { meshes: 0, primitives: 1 }]]);
  const gltf = {
    parser: {
      associations,
      json: { extensions: { VRM: { blendShapeMaster: { blendShapeGroups: [
        { name: "A", presetName: "a", binds: [{ mesh: 0, index: 3, weight: 100 }] },
        { name: "Blink", presetName: "blink", binds: [{ mesh: 0, index: 13, weight: 100 }] },
        { name: "Blink_L", presetName: "blink_l", binds: [{ mesh: 0, index: 13, weight: 100 }] },
        { name: "Surprised", presetName: "unknown", binds: [{ mesh: 0, index: 14, weight: 100 }] }
      ] } } } }
    }
  };
  runtime._indexVrm0Expressions(gltf);
  runtime.setMotionFrame({ expressions: { a: 1, blink: 0.4, blink_l: 0.8, surprised: 0.6 } });
  runtime.update(0.1);
  assert.ok(influences[3] > 0.7);
  assert.ok(influences[13] > 0.5);
  assert.ok(influences[14] > 0.4);
  assert.ok(secondInfluences[3] > 0.7);
  assert.ok(secondInfluences[13] > 0.5);
  assert.deepEqual(runtime.getDiagnostics().mappedVrmExpressions, ["a", "blink", "blink_l", "surprised"]);
  runtime.dispose();
});


test("maps VRoid head and independent eye helper nodes for gaze", () => {
  const runtime = new EvaCharacterRuntime({
    THREE: {}, loader: { loadAsync() {} }, scene: { add() {}, remove() {} },
    url: "/assets/eva/eva_master.glb",
    boneMap: {
      head: "J_Bip_C_Head",
      leftEye: "J_Adj_L_FaceEye",
      rightEye: "J_Adj_R_FaceEye"
    }
  });
  const makeNode = name => ({
    name,
    rotation: {
      x: 0, y: 0, z: 0, order: "XYZ",
      set(x, y, z, order) { this.x = x; this.y = y; this.z = z; this.order = order; }
    }
  });
  const head = makeNode("J_Bip_C_Head");
  const leftEye = makeNode("J_Adj_L_FaceEye");
  const rightEye = makeNode("J_Adj_R_FaceEye");
  runtime.model = { traverse(callback) { callback({}); callback(head); callback(leftEye); callback(rightEye); } };
  runtime._indexModel();
  runtime.setMotionFrame({ gaze: { x: 0.5, y: -0.25 } });
  runtime.update(0.1);
  assert.equal(runtime.getDiagnostics().mappedBones.includes("head"), true);
  assert.equal(runtime.getDiagnostics().mappedBones.includes("leftEye"), true);
  assert.equal(runtime.getDiagnostics().mappedBones.includes("rightEye"), true);
  assert.ok(leftEye.rotation.y > 0);
  assert.ok(rightEye.rotation.y > 0);
  runtime.dispose();
});
