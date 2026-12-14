import { readFile } from "node:fs/promises";
import { EVA_FACE_CHANNELS } from "../../platform/src/character-runtime.js";

const GLB_MAGIC = 0x46546c67;
const JSON_CHUNK = 0x4e4f534a;

export function parseGlbJson(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 20) throw new Error("GLB is too small or is not a Buffer");
  if (buffer.readUInt32LE(0) !== GLB_MAGIC) throw new Error("Invalid GLB magic; expected glTF");
  const version = buffer.readUInt32LE(4);
  if (version !== 2) throw new Error(`Unsupported GLB version: ${version}`);
  const declaredLength = buffer.readUInt32LE(8);
  if (declaredLength !== buffer.length) throw new Error("GLB header length does not match file length");

  let offset = 12;
  while (offset + 8 <= buffer.length) {
    const chunkLength = buffer.readUInt32LE(offset);
    const chunkType = buffer.readUInt32LE(offset + 4);
    const start = offset + 8;
    const end = start + chunkLength;
    if (end > buffer.length) throw new Error("GLB chunk exceeds file boundary");
    if (chunkType === JSON_CHUNK) {
      const jsonText = buffer.subarray(start, end).toString("utf8").replace(/[\\u0000\\u0020]+$/g, "");
      return JSON.parse(jsonText);
    }
    offset = end;
  }
  throw new Error("GLB JSON chunk was not found");
}

export function validateEvaGlbDocument(gltf) {
  const errors = [];
  const warnings = [];
  if (!gltf || gltf.asset?.version !== "2.0") errors.push("glTF asset.version must be 2.0");

  const nodes = Array.isArray(gltf.nodes) ? gltf.nodes : [];
  const nodeNames = new Set(nodes.map(node => node.name).filter(Boolean));
  const skins = Array.isArray(gltf.skins) ? gltf.skins : [];
  if (!skins.length) errors.push("No skin/armature found");

  const skinnedJointNames = new Set();
  for (const skin of skins) {
    for (const index of skin.joints || []) {
      const name = nodes[index]?.name;
      if (name) skinnedJointNames.add(name);
    }
  }
  const requiredBones = ["Hips", "Spine", "Chest", "Neck", "Head", "LeftUpperArm", "RightUpperArm", "LeftUpperLeg", "RightUpperLeg"];
  for (const bone of requiredBones) {
    if (!skinnedJointNames.has(bone)) errors.push(`Required humanoid joint missing from skin: ${bone}`);
  }
  if (!nodeNames.has("Eyes") && !nodeNames.has("LeftEye") && !nodeNames.has("RightEye")) {
    warnings.push("No Eyes/LeftEye/RightEye helper node found; configure gaze mapping or add eye helpers");
  }

  const morphNames = new Set();
  for (const mesh of gltf.meshes || []) {
    for (const name of mesh.extras?.targetNames || []) morphNames.add(name);
  }
  const missingMorphs = EVA_FACE_CHANNELS.filter(name => !morphNames.has(name));
  if (missingMorphs.length) errors.push(`Missing facial morph targets (${missingMorphs.length}/25): ${missingMorphs.join(", ")}`);

  const clips = new Set((gltf.animations || []).map(animation => animation.name).filter(Boolean));
  const requiredClips = ["idle", "breathing", "wave", "point", "open-palms", "nod", "shake", "listening", "thinking", "speaking", "laugh", "supportive"];
  const missingClips = requiredClips.filter(name => !clips.has(name));
  if (missingClips.length) warnings.push(`Missing recommended animation clips: ${missingClips.join(", ")}`);

  const result = {
    valid: errors.length === 0,
    errors,
    warnings,
    metrics: {
      nodes: nodes.length,
      skins: skins.length,
      joints: skinnedJointNames.size,
      meshes: (gltf.meshes || []).length,
      morphTargets: morphNames.size,
      animations: clips.size,
      animationNames: [...clips]
    }
  };
  return result;
}

async function main() {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error("Usage: node character/rig/validate_asset.mjs <path-to-eva.glb>");
    process.exitCode = 2;
    return;
  }
  try {
    const gltf = parseGlbJson(await readFile(filePath));
    const report = validateEvaGlbDocument(gltf);
    console.log(JSON.stringify(report, null, 2));
    if (!report.valid) process.exitCode = 1;
  } catch (error) {
    console.error(`EVA asset validation failed: ${error.message}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) await main();
