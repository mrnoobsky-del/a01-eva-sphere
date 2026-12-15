"""
EVA A-01 procedural BLOCKOUT builder.
Run:
  blender --background --python character/tools/build_eva_blockout.py
Output:
  character/eva_blockout.blend

This creates a proportion/wardrobe blockout for visual iteration, not a production
realistic character. Face topology, cloth simulation, detailed hands, facial shape
keys and polished hair groom remain artist-authored production tasks.
"""
import bpy, math, os
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "character", "eva_blockout.blend")
TARGET_H = 1.65

def mat(name, color, rough=0.62, metallic=0.0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.roughness=rough; m.metallic=metallic
    return m

SKIN=mat("EVA_Skin_Warm",(.83,.63,.55))
HAIR=mat("EVA_Hair_LightBlonde",(.78,.57,.39))
HAIR_HI=mat("EVA_Hair_Highlights",(.92,.73,.55))
BLUE=mat("EVA_Iris_Blue",(.12,.38,.62),.28)
BLACK=mat("EVA_Black",(.025,.022,.028),.48)
TIGHTS=mat("EVA_Tights",(.045,.04,.05),.36)
PINK=mat("EVA_Sweater_Pink",(.72,.29,.39),.82)
DARK=mat("EVA_Sweater_Black",(.045,.04,.05),.8)
SHOE=mat("EVA_Shoe_Leather",(.025,.022,.028),.3)
WHITE=mat("EVA_EyeWhite",(.94,.9,.86),.3)

def finish(obj,name,material,bone=None):
    obj.name=name
    if material: obj.data.materials.append(material)
    if bone:
        obj["eva_rigid_bone"]=bone
    return obj

def uv(name,loc,scale,material,bone=None,seg=24,rings=16):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, location=loc)
    o=bpy.context.object; o.scale=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(o,name,material,bone)

def loft(name, rings, material, bone=None, segments=32, material_bands=None):
    verts=[]; faces=[]
    for z,rx,ry,cx,cy in rings:
        for i in range(segments):
            a=2*math.pi*i/segments
            verts.append((cx+rx*math.cos(a),cy+ry*math.sin(a),z))
    for r in range(len(rings)-1):
        for i in range(segments):
            a=r*segments+i; b=r*segments+(i+1)%segments
            faces.append((a,b,b+segments,a+segments))
    faces.append(tuple(range(segments-1,-1,-1)))
    start=(len(rings)-1)*segments; faces.append(tuple(start+i for i in range(segments)))
    mesh=bpy.data.meshes.new(name+"_Mesh"); mesh.from_pydata(verts,[],faces); mesh.materials.append(material)
    if material_bands:
        for m in material_bands: mesh.materials.append(m)
        for p in mesh.polygons:
            z=sum(mesh.vertices[v].co.z for v in p.vertices)/len(p.vertices)
            p.material_index=1 if any(lo<=z<hi for lo,hi in material_bands[0]) else 0
    mesh.update(); o=bpy.data.objects.new(name,mesh); bpy.context.collection.objects.link(o)
    for p in mesh.polygons:p.use_smooth=True
    return finish(o,name,material,bone)

def curve_obj(name, points, bevel, material, bone=None):
    c=bpy.data.curves.new(name+"_Curve","CURVE"); c.dimensions="3D"; c.bevel_depth=bevel; c.bevel_resolution=3
    s=c.splines.new("BEZIER"); s.bezier_points.add(len(points)-1)
    for bp,co in zip(s.bezier_points,points): bp.co=co; bp.handle_left_type="AUTO"; bp.handle_right_type="AUTO"
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o); o.data.materials.append(material)
    return finish(o,name,material,bone)

def armature():
    data=bpy.data.armatures.new("EVA_A01_Rig"); rig=bpy.data.objects.new("EVA_A01_Rig",data); bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active=rig; rig.select_set(True); bpy.ops.object.mode_set(mode="EDIT")
    bones={
      "Root":((0,0,0),(0,0,.86),None),
      "Hips":((0,0,.86),(0,0,1.02),"Root"),
      "Spine":((0,0,1.02),(0,0,1.25),"Hips"),
      "Chest":((0,0,1.25),(0,0,1.39),"Spine"),
      "Neck":((0,0,1.39),(0,0,1.46),"Chest"),
      "Head":((0,0,1.46),(0,0,1.61),"Neck"),
      "LeftUpperArm":((-.19,0,1.35),(-.36,0,1.16),"Chest"),
      "LeftLowerArm":((-.36,0,1.16),(-.43,0,.98),"LeftUpperArm"),
      "LeftHand":((-.43,0,.98),(-.44,0,.91),"LeftLowerArm"),
      "RightUpperArm":((.19,0,1.35),(.36,0,1.16),"Chest"),
      "RightLowerArm":((.36,0,1.16),(.43,0,.98),"RightUpperArm"),
      "RightHand":((.43,0,.98),(.44,0,.91),"RightLowerArm"),
      "LeftUpperLeg":((-.105,0,.86),(-.11,0,.48),"Hips"),
      "LeftLowerLeg":((-.11,0,.48),(-.11,0,.12),"LeftUpperLeg"),
      "LeftFoot":((-.11,0,.12),(-.11,-.16,.07),"LeftLowerLeg"),
      "RightUpperLeg":((.105,0,.86),(.11,0,.48),"Hips"),
      "RightLowerLeg":((.11,0,.48),(.11,0,.12),"RightUpperLeg"),
      "RightFoot":((.11,0,.12),(.11,-.16,.07),"RightLowerLeg")
    }
    for name,(head,tail,parent) in bones.items():
        b=data.edit_bones.new(name); b.head=head; b.tail=tail
        if parent:b.parent=data.edit_bones[parent]
    bpy.ops.object.mode_set(mode="OBJECT"); rig.show_in_front=True; rig.display_type="WIRE"
    return rig

def bind_rigid(obj,rig,bone):
    if obj.type!="MESH": return
    group=obj.vertex_groups.new(name=bone)
    group.add(list(range(len(obj.data.vertices))),1.0,"REPLACE")
    mod=obj.modifiers.new("EVA_Rig","ARMATURE"); mod.object=rig
    obj.parent=rig

def build():
    bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete(use_global=False)
    bpy.context.scene.unit_settings.system="METRIC"; bpy.context.scene.unit_settings.scale_length=1
    rig=armature(); parts=[]
    # Legs and shoes, target total height 1.65 m.
    for side,x,boneU,boneL,boneF in [("L",-.11,"LeftUpperLeg","LeftLowerLeg","LeftFoot"),("R",.11,"RightUpperLeg","RightLowerLeg","RightFoot")]:
        parts += [uv("EVA_"+side+"_Thigh",(x,0,.68),(.085,.09,.22),TIGHTS,boneU),
                  uv("EVA_"+side+"_Knee",(x,0,.47),(.067,.075,.075),TIGHTS,boneL),
                  uv("EVA_"+side+"_Calf",(x,-.002,.29),(.06,.07,.19),TIGHTS,boneL),
                  uv("EVA_"+side+"_Ankle",(x,0,.105),(.052,.06,.07),TIGHTS,boneF),
                  uv("EVA_"+side+"_Shoe",(x,-.085,.065),(.075,.16,.065),SHOE,boneF)]
    # Sweater body and sleeves: pink/black alternating bands.
    bands=[(1.19,1.235),(1.275,1.315),(1.355,1.395)]
    parts.append(loft("EVA_OffShoulder_Sweater",[(1.13,.18,.105,0,0),(1.18,.205,.115,0,0),(1.39,.235,.12,0,0),(1.42,.18,.105,0,0)],PINK,"Chest",48,[ (bands,DARK) ]))
    parts.append(loft("EVA_Skirt_Pleated",[(.88,.12,.09,0,0),(.91,.16,.115,0,0),(1.06,.245,.15,0,0)],BLACK,"Hips",48))
    # Torso/neck/head
    parts += [uv("EVA_Neck",(0,0,1.435),(.052,.055,.075),SKIN,"Neck"),
              uv("EVA_Head",(0,-.006,1.535),(.105,.095,.125),SKIN,"Head"),
              uv("EVA_Ear_L",(-.106,0,1.54),(.022,.018,.032),SKIN,"Head"),
              uv("EVA_Ear_R",(.106,0,1.54),(.022,.018,.032),SKIN,"Head")]
    # Eyes and iris: forward is -Y.
    for side,x in [("L",-.043),("R",.043)]:
        parts += [uv("EVA_"+side+"_EyeWhite",(x,-.094,1.55),(.027,.012,.017),WHITE,"Head"),
                  uv("EVA_"+side+"_Iris",(x,-.105,1.55),(.011,.006,.012),BLUE,"Head"),
                  uv("EVA_"+side+"_Pupil",(x,-.110,1.55),(.004,.003,.006),BLACK,"Head")]
    # Hair cap and bob locks.
    parts.append(uv("EVA_Hair_Cap",(0,.005,1.615),(.12,.108,.105),HAIR,"Head"))
    for i in range(13):
        x=-.105+i*.0175
        y=-.035+0.018*math.cos(i*.45)
        z=1.60+0.008*math.sin(i*.6)
        parts.append(curve_obj("EVA_Bob_Lock_%02d"%i,[(x,y,z),(x*1.04,y-.006,1.53),(x*.95,y+.006,1.47+0.012*math.sin(i))],.012,HAIR_HI if i%3==0 else HAIR,"Head"))
    # Choker.
    bpy.ops.mesh.primitive_torus_add(major_radius=.055,minor_radius=.006,major_segments=48,minor_segments=8,location=(0,0,1.405))
    parts.append(finish(bpy.context.object,"EVA_Black_Choker",BLACK,"Neck"))
    # Arms and simple mitten hands in relaxed A pose.
    for side,sign,bu,bl,bh in [("L",-1,"LeftUpperArm","LeftLowerArm","LeftHand"),("R",1,"RightUpperArm","RightLowerArm","RightHand")]:
        parts += [uv("EVA_"+side+"_UpperSleeve",(sign*.275,0,1.285),(.105,.09,.12),PINK,bu),
                  uv("EVA_"+side+"_ForeSleeve",(sign*.385,0,1.08),(.065,.065,.13),PINK,bl),
                  uv("EVA_"+side+"_Hand",(sign*.44,-.005,.94),(.045,.035,.07),SKIN,bh)]
    # Rigid bind all mesh parts to the single rig.
    for o in parts:
        if o and o.type=="MESH": bind_rigid(o,rig,o.get("eva_rigid_bone","Head"))
    # Lighting/camera for a neutral studio preview.
    bpy.ops.object.camera_add(location=(2.8,-4.6,1.35)); cam=bpy.context.object; cam.name="EVA_Studio_Camera"
    cam.rotation_euler=(Vector((0,0,.84))-cam.location).to_track_quat("-Z","Y").to_euler()
    cam.data.lens=52; bpy.context.scene.camera=cam
    for loc,power,size in [((2,-3,3),650,3),((-2,-1,2),400,2),((0,2,2.5),500,2)]:
        bpy.ops.object.light_add(type="AREA",location=loc); light=bpy.context.object; light.data.energy=power; light.data.shape="DISK"; light.data.size=size
        light.rotation_euler=(Vector((0,0,.9))-light.location).to_track_quat("-Z","Y").to_euler()
    # Ground and render settings.
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0)); ground=bpy.context.object; ground.name="EVA_Studio_Ground"; ground.data.materials.append(mat("Studio_Ground",(.28,.27,.29)))
    scene=bpy.context.scene; scene.render.engine="BLENDER_EEVEE_NEXT"; scene.render.resolution_x=1200; scene.render.resolution_y=1200; scene.render.resolution_percentage=100
    scene.world.color=(.22,.22,.22)
    scene.render.image_settings.file_format="PNG"
    scene["eva_asset_status"]="BLOCKOUT_ONLY_NOT_PRODUCTION"
    scene["eva_target_height_m"]=TARGET_H
    # Save a clean project with the rig selected.
    bpy.ops.object.select_all(action="DESELECT"); rig.select_set(True); bpy.context.view_layer.objects.active=rig
    os.makedirs(os.path.dirname(OUT),exist_ok=True); bpy.ops.wm.save_as_mainfile(filepath=OUT)
    print("EVA_BLOCKOUT_CREATED",OUT,"parts",len(parts),"height_target",TARGET_H)

if __name__=="__main__": build()
