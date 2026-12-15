"""
EVA A-01 master asset exporter / validator.
Run inside Blender:
  blender character/eva_master.blend --background --python character/tools/export_eva_master.py
Optional output:
  -- --output character/eva_master.glb
This script does not fabricate the final character mesh. It validates the authored
master, normalizes export settings, packs dependencies and writes a GLB + JSON report.
"""
import bpy, json, os, sys, hashlib
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DEFAULT_OUTPUT = os.path.join(ROOT, "character", "eva_master.glb")
TARGET_HEIGHT = 1.65
REQUIRED_BONES = {
    "hips", "spine", "chest", "neck", "head",
    "leftshoulder", "rightshoulder", "leftupperarm", "rightupperarm",
    "leftlowerarm", "rightlowerarm", "lefthand", "righthand",
    "leftupperleg", "rightupperleg", "leftlowerleg", "rightlowerleg",
    "leftfoot", "rightfoot"
}
FACE_CHANNELS = [
    "jawOpen", "mouthSmileLeft", "mouthSmileRight", "mouthFrownLeft",
    "mouthFrownRight", "mouthStretchLeft", "mouthStretchRight", "mouthFunnel",
    "mouthPressLeft", "mouthPressRight", "mouthLeft", "mouthRight",
    "browInnerUp", "browOuterUpLeft", "browOuterUpRight", "browDownLeft",
    "browDownRight", "eyeBlinkLeft", "eyeBlinkRight", "eyeSquintLeft",
    "eyeSquintRight", "eyeWideLeft", "eyeWideRight", "noseSneerLeft",
    "noseSneerRight"
]
REQUIRED_CLIPS = [
    "idle", "breathing", "wave", "listening", "thinking", "nod", "shake",
    "point", "open-palms", "speaking", "laugh", "supportive"
]

def arg_output():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if "--output" in args:
        return os.path.abspath(args[args.index("--output") + 1])
    return DEFAULT_OUTPUT

def bounds_world(objects):
    points = [obj.matrix_world @ Vector(corner) for obj in objects for corner in obj.bound_box]
    if not points:
        return None
    low = Vector((min(p.x for p in points), min(p.y for p in points), min(p.z for p in points)))
    high = Vector((max(p.x for p in points), max(p.y for p in points), max(p.z for p in points)))
    return low, high

def main():
    bpy.context.scene.unit_settings.system = "METRIC"
    bpy.context.scene.unit_settings.scale_length = 1.0
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    rigs = [o for o in bpy.context.scene.objects if o.type == "ARMATURE"]
    if not meshes:
        raise RuntimeError("No mesh objects found. Author the EVA body, hair, clothing and accessories first.")
    if len(rigs) != 1:
        raise RuntimeError("Expected exactly one canonical humanoid armature; found %d." % len(rigs))

    armature = rigs[0]
    bone_names = {b.name.lower() for b in armature.data.bones}
    missing_bones = sorted(REQUIRED_BONES - bone_names)
    shape_keys = set()
    for obj in meshes:
        if obj.data.shape_keys:
            shape_keys.update(k.name for k in obj.data.shape_keys.key_blocks if k.name != "Basis")
    missing_channels = [name for name in FACE_CHANNELS if name not in shape_keys]
    clips = sorted({a.name for a in bpy.data.actions})
    missing_clips = [name for name in REQUIRED_CLIPS if name not in clips]

    bounds = bounds_world(meshes)
    height = round((bounds[1].z - bounds[0].z), 4) if bounds else 0
    triangle_count = 0
    for obj in meshes:
        depsgraph = bpy.context.evaluated_depsgraph_get()
        evaluated = obj.evaluated_get(depsgraph)
        mesh = evaluated.to_mesh()
        try:
            mesh.calc_loop_triangles()
            triangle_count += len(mesh.loop_triangles)
        finally:
            evaluated.to_mesh_clear()

    os.makedirs(os.path.dirname(arg_output()), exist_ok=True)
    bpy.ops.file.pack_all()
    bpy.ops.export_scene.gltf(
        filepath=arg_output(),
        export_format="GLB",
        use_selection=False,
        export_apply=False,
        export_animations=True,
        export_morph=True,
        export_skins=True,
        export_materials="EXPORT",
        export_image_format="AUTO"
    )

    with open(arg_output(), "rb") as f:
        digest = hashlib.sha256(f.read()).hexdigest()
    report = {
        "characterId": "eva-character-main",
        "source": "character/eva_master.blend",
        "export": os.path.relpath(arg_output(), ROOT).replace(os.sep, "/"),
        "sha256": digest,
        "heightMeters": height,
        "targetHeightMeters": TARGET_HEIGHT,
        "heightPass": abs(height - TARGET_HEIGHT) <= 0.015,
        "meshObjects": len(meshes),
        "triangleCount": triangle_count,
        "armature": armature.name,
        "boneCount": len(armature.data.bones),
        "missingRequiredBones": missing_bones,
        "faceShapeKeyCount": len(shape_keys),
        "missingFaceChannels": missing_channels,
        "animationClips": clips,
        "missingAnimationClips": missing_clips,
        "exported": True
    }
    report_path = os.path.splitext(arg_output())[0] + ".validation.json"
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print("EVA_MASTER_VALIDATION=" + json.dumps(report, ensure_ascii=False))
    if missing_bones or missing_channels or missing_clips or not report["heightPass"]:
        print("WARNING: export created, but production acceptance is incomplete.")
    else:
        print("EVA MASTER PASS: structure, facial channels, clips and scale.")
    return report

if __name__ == "__main__":
    main()
