import trimesh, numpy as np, math, os
from trimesh.transformations import rotation_matrix
OUT=os.path.join(os.path.dirname(__file__),'character','eva_master_v0.1.glb')
scene=trimesh.Scene()
# Coordinates: Y up; front is -Z.
SKIN=(242,207,190,255); HAIR=(224,190,143,255); HAIR2=(195,153,105,255)
PINK=(205,125,157,255); BLACK=(30,29,34,255); WHITE=(244,240,235,255); IRIS=(70,130,185,255)
def add(name,mesh,pos=(0,0,0),rot=None):
    if rot is not None: mesh.apply_transform(rot)
    mesh.apply_translation(pos); scene.add_geometry(mesh,geom_name=name,node_name=name)
def uv(name,pos,scale,color,subdiv=2):
    m=trimesh.creation.icosphere(subdivisions=subdiv,radius=1);m.apply_scale(scale);m.visual.face_colors=color;add(name,m,pos)
def cyl(name,a,b,r,color,sections=32):
    v=np.array(b)-np.array(a);m=trimesh.creation.cylinder(radius=r,height=np.linalg.norm(v),sections=sections)
    m.apply_transform(trimesh.geometry.align_vectors([0,0,1],v/np.linalg.norm(v)));m.visual.face_colors=color;add(name,m,(np.array(a)+np.array(b))/2)
def ring(name,y,rx,rz,tube,color):
    m=trimesh.creation.torus(major_radius=1,minor_radius=tube,major_sections=48,minor_sections=10)
    m.apply_transform(rotation_matrix(math.pi/2,[1,0,0]));m.apply_scale([rx,1,rz]);m.visual.face_colors=color;add(name,m,(0,y,0))
for side,x in [('L',-.22),('R',.22)]:
    uv('leg_'+side,(x,.63,0),(.105,.56,.12),SKIN);uv('tights_'+side,(x,.62,0),(.112,.57,.126),(48,43,49,255))
    uv('shoe_'+side,(x,.09,-.07),(.16,.09,.27),BLACK);uv('shoe_sole_'+side,(x,.035,-.07),(.165,.035,.28),(12,12,15,255))
uv('skirt_hip',(0,1.34,0),(.37,.15,.23),BLACK)
m=trimesh.creation.cylinder(radius=.38,height=.48,sections=48);m.visual.face_colors=BLACK;add('skirt',m,(0,1.13,0))
m=trimesh.creation.cylinder(radius=.34,height=.76,sections=48);m.visual.face_colors=PINK;add('sweater_torso',m,(0,1.78,0))
for i,y in enumerate([1.53,1.72,1.91,2.10]):ring('sweater_stripe_'+str(i),y,.33 if y<1.8 else .29,.19 if y<1.8 else .16,.035,BLACK)
for side,x in [('L',-.43),('R',.43)]:
    uv('sleeve_'+side,(x,1.86,0),(.15,.36,.17),PINK);uv('cuff_'+side,(x,1.57,0),(.15,.08,.17),BLACK)
    uv('forearm_'+side,(x*1.22,1.36,-.01),(.085,.27,.09),SKIN);uv('hand_'+side,(x*1.22,1.08,-.02),(.09,.11,.07),SKIN)
cyl('neck',(0,2.12,0),(0,2.42,0),.13,SKIN);uv('shirt_collar',(0,2.13,0),(.25,.08,.20),WHITE);ring('choker',2.38,.145,.145,.025,BLACK)
uv('head',(0,2.78,0),(.39,.48,.34),SKIN,3)
for side,x in [('L',-.39),('R',.39)]:uv('ear_'+side,(x,2.76,0),(.075,.12,.07),SKIN)
for side,x in [('L',-.15),('R',.15)]:
    uv('eye_white_'+side,(x,2.83,-.296),(.105,.12,.045),WHITE);uv('iris_'+side,(x,2.83,-.337),(.062,.078,.026),IRIS)
    uv('pupil_'+side,(x,2.83,-.359),(.031,.05,.014),(30,39,48,255));uv('eye_glint_'+side,(x-.018,2.862,-.374),(.017,.022,.009),WHITE)
    cyl('brow_'+side,(x-.07,3.00,-.30),(x+.07,3.02,-.29),.018,HAIR2,16)
uv('nose',(0,2.73,-.342),(.035,.045,.035),(226,177,160,255))
for i in range(9):
    x=-.075+i*.01875;y=2.61+0.025*(1-(x/.075)**2);uv('smile_'+str(i),(x,y,-.326),(.012,.009,.008),(150,83,89,255),1)
uv('hair_cap',(0,3.12,.015),(.43,.27,.38),HAIR,3)
for i,x in enumerate([-.34,-.24,-.12,0,.12,.24,.34]):
    y=3.10+(.03 if i%2 else -.02);uv('fringe_'+str(i),(x,y,-.18),(.105,.22,.16),HAIR if i%2 else HAIR2)
for side,x in [('L',-.37),('R',.37)]:
    uv('hair_side_'+side,(x,2.83,.02),(.13,.34,.27),HAIR);uv('hair_tip_'+side,(x*1.05,2.59,.04),(.12,.17,.22),HAIR2)
uv('hair_back',(0,2.82,.22),(.39,.39,.25),HAIR);uv('sweater_bow',(0,2.03,-.19),(.08,.04,.025),PINK)
scene.metadata={'asset_id':'eva-character-main','version':'0.1.0','status':'blockout_not_rigged','coordinate_system':'Y-up; front=-Z','source':'Procedural original blockout based on user-provided character sheet dated 2026-12-14'}
scene.export(OUT);print(OUT,os.path.getsize(OUT),len(scene.geometry))
