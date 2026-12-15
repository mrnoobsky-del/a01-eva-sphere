"""
EVA A-01 procedural BLOCKOUT builder.
Run:
  blender --background --python character/tools/build_eva_blockout.py
Output:
  character/eva_blockout.blend
This is an editable proportion/wardrobe blockout, not a production-realistic asset.
"""
import bpy, math, os
from mathutils import Vector
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),"..",".."))
OUT=os.path.join(ROOT,"character","eva_blockout.blend")
def mat(n,c,r=.62):
 m=bpy.data.materials.new(n);m.diffuse_color=(*c,1);m.roughness=r
 m.use_nodes=True
 bsdf=m.node_tree.nodes.get("Principled BSDF")
 if bsdf:
  bsdf.inputs["Base Color"].default_value=(*c,1)
  bsdf.inputs["Roughness"].default_value=r
 return m
SKIN=mat("EVA_Skin_Warm",(.83,.63,.55));HAIR=mat("EVA_Hair_LightBlonde",(.78,.57,.39));HILITE=mat("EVA_Hair_Highlights",(.92,.73,.55));BLUE=mat("EVA_Iris_Blue",(.12,.38,.62),.28);BLACK=mat("EVA_Black",(.025,.022,.028));TIGHTS=mat("EVA_Tights",(.045,.04,.05),.36);PINK=mat("EVA_Sweater_Pink",(.72,.29,.39));DARK=mat("EVA_Sweater_Black",(.045,.04,.05));SHOE=mat("EVA_Shoe",(.025,.022,.028),.3);WHITE=mat("EVA_EyeWhite",(.94,.9,.86),.3)
def finish(o,n,m,b=None):
 o.name=n
 if m:o.data.materials.append(m)
 o["eva_rigid_bone"]=b or "Head"
 return o
def uv(n,loc,sc,m,b):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,location=loc);o=bpy.context.object;o.scale=sc;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return finish(o,n,m,b)
def loft(n,rs,m,b,segments=40,bands=None):
 vs=[];fs=[]
 for z,rx,ry,cx,cy in rs:
  for i in range(segments):
   a=2*math.pi*i/segments;vs.append((cx+rx*math.cos(a),cy+ry*math.sin(a),z))
 for j in range(len(rs)-1):
  for i in range(segments):
   a=j*segments+i;d=j*segments+(i+1)%segments;fs.append((a,d,d+segments,a+segments))
 fs.extend([tuple(range(segments-1,-1,-1)),tuple((len(rs)-1)*segments+i for i in range(segments))])
 me=bpy.data.meshes.new(n+"_Mesh");me.from_pydata(vs,[],fs);me.materials.append(m)
 if bands:
  me.materials.append(DARK)
  for p in me.polygons:
   z=sum(me.vertices[v].co.z for v in p.vertices)/len(p.vertices)
   if any(lo<=z<hi for lo,hi in bands):p.material_index=1
 o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o)
 for p in me.polygons:p.use_smooth=True
 return finish(o,n,m,b)
def curve(n,pts,bevel,m,b):
 c=bpy.data.curves.new(n+"_Curve","CURVE");c.dimensions="3D";c.bevel_depth=bevel;c.bevel_resolution=3;s=c.splines.new("BEZIER");s.bezier_points.add(len(pts)-1)
 for bp,co in zip(s.bezier_points,pts):bp.co=co;bp.handle_left_type="AUTO";bp.handle_right_type="AUTO"
 o=bpy.data.objects.new(n,c);bpy.context.collection.objects.link(o);return finish(o,n,m,b)
def make_rig():
 d=bpy.data.armatures.new("EVA_A01_Rig");r=bpy.data.objects.new("EVA_A01_Rig",d);bpy.context.collection.objects.link(r);bpy.context.view_layer.objects.active=r;r.select_set(True);bpy.ops.object.mode_set(mode="EDIT")
 spec={"Root":((0,0,0),(0,0,.86),None),"Hips":((0,0,.86),(0,0,1.02),"Root"),"Spine":((0,0,1.02),(0,0,1.25),"Hips"),"Chest":((0,0,1.25),(0,0,1.39),"Spine"),"Neck":((0,0,1.39),(0,0,1.46),"Chest"),"Head":((0,0,1.46),(0,0,1.61),"Neck")}
 for side,s in [("Left",-1),("Right",1)]:
  spec[side+"Shoulder"]=((s*.18,0,1.35),(s*.23,0,1.34),"Chest");spec[side+"UpperArm"]=((s*.23,0,1.34),(s*.36,0,1.16),side+"Shoulder");spec[side+"LowerArm"]=((s*.36,0,1.16),(s*.43,0,.98),side+"UpperArm");spec[side+"Hand"]=((s*.43,0,.98),(s*.44,0,.91),side+"LowerArm")
  spec[side+"UpperLeg"]=((s*.105,0,.86),(s*.11,0,.48),"Hips");spec[side+"LowerLeg"]=((s*.11,0,.48),(s*.11,0,.12),side+"UpperLeg");spec[side+"Foot"]=((s*.11,0,.12),(s*.11,-.16,.07),side+"LowerLeg")
 for n,(h,t,p) in spec.items():
  bone=d.edit_bones.new(n);bone.head=h;bone.tail=t
  if p:bone.parent=d.edit_bones[p]
 bpy.ops.object.mode_set(mode="OBJECT");r.show_in_front=True;return r
def bind(o,r):
 if o.type!="MESH":
  bpy.ops.object.select_all(action="DESELECT")
  o.select_set(True);bpy.context.view_layer.objects.active=o
  bpy.ops.object.convert(target="MESH")
  o=bpy.context.object
 b=o.get("eva_rigid_bone","Head")
 g=o.vertex_groups.new(name=b);g.add(list(range(len(o.data.vertices))),1,"REPLACE")
 mod=o.modifiers.new("EVA_Rig","ARMATURE");mod.object=r;o.parent=r
 return o
def build():
 bpy.ops.object.select_all(action="SELECT");bpy.ops.object.delete(use_global=False);bpy.context.scene.unit_settings.system="METRIC";rig=make_rig();parts=[]
 for s,x,bu,bl,bf in [("L",-.11,"LeftUpperLeg","LeftLowerLeg","LeftFoot"),("R",.11,"RightUpperLeg","RightLowerLeg","RightFoot")]:
  parts += [uv("EVA_"+s+"_Thigh",(x,0,.68),(.085,.09,.22),TIGHTS,bu),uv("EVA_"+s+"_Knee",(x,0,.47),(.067,.075,.075),TIGHTS,bl),uv("EVA_"+s+"_Calf",(x,0,.29),(.06,.07,.19),TIGHTS,bl),uv("EVA_"+s+"_Ankle",(x,0,.105),(.052,.06,.07),TIGHTS,bf),uv("EVA_"+s+"_Shoe",(x,-.085,.065),(.075,.16,.065),SHOE,bf)]
 parts.append(loft("EVA_Torso_Base",[(.88,.105,.075,0,0),(1.02,.12,.082,0,0),(1.22,.145,.09,0,0),(1.39,.13,.082,0,0)],SKIN,"Spine",48))
 parts.append(loft("EVA_OffShoulder_Sweater",[(1.13,.18,.105,0,0),(1.18,.205,.115,0,0),(1.39,.235,.12,0,0),(1.42,.18,.105,0,0)],PINK,"Chest",48,[(1.19,1.235),(1.275,1.315),(1.355,1.395)]))
 parts.append(loft("EVA_Skirt_Pleated_Blockout",[(.88,.12,.09,0,0),(.91,.16,.115,0,0),(1.06,.245,.15,0,0)],BLACK,"Hips",48))
 parts += [uv("EVA_Neck",(0,0,1.435),(.052,.055,.075),SKIN,"Neck"),uv("EVA_Head",(0,-.006,1.535),(.105,.095,.125),SKIN,"Head"),uv("EVA_Ear_L",(-.106,0,1.54),(.022,.018,.032),SKIN,"Head"),uv("EVA_Ear_R",(.106,0,1.54),(.022,.018,.032),SKIN,"Head")]
 for s,x in [("L",-.043),("R",.043)]:
  parts += [uv("EVA_"+s+"_EyeWhite",(x,-.094,1.55),(.027,.012,.017),WHITE,"Head"),uv("EVA_"+s+"_Iris",(x,-.105,1.55),(.011,.006,.012),BLUE,"Head"),uv("EVA_"+s+"_Pupil",(x,-.110,1.55),(.004,.003,.006),BLACK,"Head")]
 parts += [curve("EVA_Brow_L",[(-.068,-.099,1.579),(-.043,-.108,1.586),(-.02,-.099,1.579)],.004,HAIR,"Head"),curve("EVA_Brow_R",[(.02,-.099,1.579),(.043,-.108,1.586),(.068,-.099,1.579)],.004,HAIR,"Head"),curve("EVA_Mouth", [(-.018,-.103,1.505),(0,-.108,1.501),(.018,-.103,1.505)],.0025,BLACK,"Head")]
 parts.append(uv("EVA_Hair_Cap",(0,.005,1.615),(.12,.108,.105),HAIR,"Head"))
 for i in range(15):
  x=-.11+i*.015;y=-.035+.018*math.cos(i*.45);z=1.60+.008*math.sin(i*.6)
  parts.append(curve("EVA_Bob_Lock_%02d"%i,[(x,y,z),(x*1.04,y-.006,1.53),(x*.95,y+.006,1.47+.012*math.sin(i))],.012,HILITE if i%3==0 else HAIR,"Head"))
 bpy.ops.mesh.primitive_torus_add(major_radius=.055,minor_radius=.006,major_segments=48,minor_segments=8,location=(0,0,1.405));parts.append(finish(bpy.context.object,"EVA_Black_Choker",BLACK,"Neck"))
 for s,sgn,bu,bl,bh in [("L",-1,"LeftUpperArm","LeftLowerArm","LeftHand"),("R",1,"RightUpperArm","RightLowerArm","RightHand")]:
  parts += [uv("EVA_"+s+"_UpperSleeve",(sgn*.275,0,1.285),(.105,.09,.12),PINK,bu),uv("EVA_"+s+"_ForeSleeve",(sgn*.385,0,1.08),(.065,.065,.13),PINK,bl),uv("EVA_"+s+"_Hand",(sgn*.44,-.005,.94),(.045,.035,.07),SKIN,bh)]
 for o in parts:bind(o,rig)
 bpy.ops.object.camera_add(location=(2.8,-4.6,1.35));cam=bpy.context.object;cam.name="EVA_Studio_Camera";cam.rotation_euler=(Vector((0,0,.84))-cam.location).to_track_quat("-Z","Y").to_euler();cam.data.lens=52;bpy.context.scene.camera=cam
 for loc,power,size in [((2,-3,3),650,3),((-2,-1,2),400,2),((0,2,2.5),500,2)]:
  bpy.ops.object.light_add(type="AREA",location=loc);l=bpy.context.object;l.data.energy=power;l.data.shape="DISK";l.data.size=size;l.rotation_euler=(Vector((0,0,.9))-l.location).to_track_quat("-Z","Y").to_euler()
 bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0));bpy.context.object.name="EVA_Studio_Ground"
 sc=bpy.context.scene;available={item.identifier for item in sc.render.bl_rna.properties["engine"].enum_items};sc.render.engine="BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in available else "BLENDER_EEVEE" if "BLENDER_EEVEE" in available else "BLENDER_WORKBENCH";sc.render.resolution_x=1200;sc.render.resolution_y=1200;sc.render.resolution_percentage=100;sc.view_settings.view_transform="Standard";sc.view_settings.look="Medium High Contrast";sc.view_settings.exposure=0;sc.view_settings.gamma=1;sc["eva_asset_status"]="BLOCKOUT_ONLY_NOT_PRODUCTION";sc["eva_target_height_m"]=1.65
 os.makedirs(os.path.dirname(OUT),exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=OUT);print("EVA_BLOCKOUT_CREATED",OUT,"mesh_parts",len(parts))
if __name__=="__main__":build()
