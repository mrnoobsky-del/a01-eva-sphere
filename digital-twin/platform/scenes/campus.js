export function createCampusScene(ctx={}) {
 const {THREE,scene,root,renderer,registry,invalidate=()=>{}}=ctx;
 if(!THREE||!scene||!root||!renderer||!registry)throw new Error('Campus scene requires the shared A-01 runtime context');
 const campusRoot=new THREE.Group();campusRoot.name='scene-retail-campus';root.add(campusRoot);
 const reducedMotion=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const onPickupStep=ctx.onPickupStep;
 const onPickupState=ctx.onPickupState;
 const onOrderComplete=ctx.onOrderComplete;
 const onTimeChange=ctx.onTimeChange;
 const onRoofChange=ctx.onRoofChange;
 const hemi=new THREE.HemisphereLight(0xdfeefa,0x8a9a86,1.0);campusRoot.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff2dc,2.4);
 sun.position.set(90,140,60);sun.castShadow=renderer.shadowMap.enabled;
 sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-130;sun.shadow.camera.right=130;sun.shadow.camera.top=130;sun.shadow.camera.bottom=-130;
 sun.shadow.camera.near=10;sun.shadow.camera.far=420;sun.shadow.bias=-0.0004;sun.shadow.normalBias=0.6;
 campusRoot.add(sun);campusRoot.add(sun.target);

const L={};
['site','mobility','arch','commons','systems','flow'].forEach(name=>{L[name]=new THREE.Group();L[name].name='layer-'+name;campusRoot.add(L[name]);});
const LAYER_NAMES={site:'Территория',mobility:'Транспорт',arch:'Архитектура',commons:'Commons и зелень',systems:'Системы',flow:'Потоки'};

const seedState={v:20261201};
function rnd(){
 let t=(seedState.v+=0x6D2B79F5)|0;
 t=Math.imul(t^t>>>15,t|1);
 t^=t+Math.imul(t^t>>>7,t|61);
 return((t^t>>>14)>>>0)/4294967296;
}
const dummy=new THREE.Object3D();
function m4(x,y,z,ry,sx,sy,sz){
 dummy.position.set(x,y,z);
 dummy.rotation.set(0,ry||0,0);
 dummy.scale.set(sx===undefined?1:sx,sy===undefined?1:sy,sz===undefined?1:sz);
 dummy.updateMatrix();
 return dummy.matrix.clone();
}
function std(color,rough,metal,extra){
 return new THREE.MeshStandardMaterial(Object.assign({color,roughness:rough===undefined?.85:rough,metalness:metal||0},extra||{}));
}
const glassOpts={transparent:true,opacity:.34,depthWrite:false};
const MAT={
 ground:std(0xcfd9c8,1),
 grass:std(0xa9c79a,1),
 site:std(0xe4e8e1,1),
 asphalt:std(0x5f666b,.95),
 asphaltDark:std(0x4f565b,.95),
 paving:std(0xe9e4d8,.95),
 walk:std(0xf2eee4,.9),
 white:std(0xf6f7f5,.7),
 store:std(0xefece4,.8),
 storeDark:std(0x39464d,.7),
 timber:std(0xb88a5a,.8),
 accent:std(0x2f7d63,.7),
 orange:std(0xd9893b,.7),
 blue:std(0x3b7fb8,.7),
 red:std(0xc7503f,.7),
 steel:std(0x9aa5aa,.5,.6),
 roof:std(0xf8faf9,.6,0,{transparent:true,opacity:.62,depthWrite:false}),
 glass:std(0x9fd0e0,.1,.1,glassOpts),
 glassWarm:std(0xa8d6e4,.1,.1,Object.assign({emissive:0x000000,emissiveIntensity:0},glassOpts)),
 water:std(0x6fb8d8,.1,.2,{transparent:true,opacity:.72}),
 leaf:std(0x4f8f58,.9),
 leaf2:std(0x6fa56a,.9),
 trunk:std(0x7b5d45,.9),
 line:new THREE.MeshBasicMaterial({color:0xf5f5ee}),
 yellow:new THREE.MeshBasicMaterial({color:0xe5c04a}),
 evGreen:new THREE.MeshBasicMaterial({color:0x35b886}),
 accessBlue:new THREE.MeshBasicMaterial({color:0x3b7fb8}),
 fire:new THREE.MeshBasicMaterial({color:0xd24a3a,transparent:true,opacity:.32,depthWrite:false}),
 lampPole:std(0x4c565b,.6,.5),
 lampHead:new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffe2a8,emissiveIntensity:0,roughness:.4}),
 carBody:std(0xffffff,.4,.25),
 carGlass:std(0x1f2f36,.2,.4),
 person:std(0x35505a,.8),
 snow:std(0xffffff,1)
};
const themed=[
 {m:MAT.ground,day:new THREE.Color(0xcfd9c8)},
 {m:MAT.grass,day:new THREE.Color(0xa9c79a)},
 {m:MAT.site,day:new THREE.Color(0xe4e8e1)},
 {m:MAT.paving,day:new THREE.Color(0xe9e4d8)},
 {m:MAT.walk,day:new THREE.Color(0xf2eee4)},
 {m:MAT.store,day:new THREE.Color(0xefece4)},
 {m:MAT.roof,day:new THREE.Color(0xf8faf9)},
 {m:MAT.leaf,day:new THREE.Color(0x4f8f58)},
 {m:MAT.leaf2,day:new THREE.Color(0x6fa56a)},
 {m:MAT.asphalt,day:new THREE.Color(0x5f666b)},
 {m:MAT.asphaltDark,day:new THREE.Color(0x4f565b)}
];

function mesh(geo,mat,x,y,z,parent,cast){
 const o=new THREE.Mesh(geo,mat);
 o.position.set(x,y,z);
 o.castShadow=cast!==false;
 o.receiveShadow=true;
 parent.add(o);
 return o;
}
function box(w,h,d,mat,x,y,z,parent,cast){
 return mesh(new THREE.BoxGeometry(w,h,d),mat,x,y+h/2,z,parent,cast);
}
function plane(w,d,mat,x,y,z,parent){
 const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);
 o.rotation.x=-Math.PI/2;
 o.position.set(x,y,z);
 o.receiveShadow=true;
 parent.add(o);
 return o;
}
function cyl(rt,rb,h,seg,mat,x,y,z,parent,cast){
 return mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat,x,y+h/2,z,parent,cast);
}
function instanced(geo,mat,matrices,colors,parent,cast){
 const im=new THREE.InstancedMesh(geo,mat,Math.max(1,matrices.length));
 im.count=matrices.length;
 matrices.forEach((mx,i)=>im.setMatrixAt(i,mx));
 if(colors){colors.forEach((c,i)=>im.setColorAt(i,c));if(im.instanceColor)im.instanceColor.needsUpdate=true;}
 im.instanceMatrix.needsUpdate=true;
 im.castShadow=cast!==false;
 im.receiveShadow=true;
 parent.add(im);
 return im;
}
const pickProxies=[];
const ZONES={};
function proxy(zoneId,layer,w,h,d,x,y,z,label){
 const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));
 o.position.set(x,y+h/2,z);
 o.userData={zone:zoneId,layer,label:label||'',registryId:zoneId,sceneId:'campus'};
 L[layer].add(o);
 pickProxies.push(o);
 const zone=ZONES[zoneId];
 if(zone&&!registry.has(zoneId))registry.set(zoneId,{id:zoneId,object:o,meta:{status:'Concept',name:zone.name,description:zone.text,position:zone.target.toArray(),category:'Зона',facts:[]}});
 return o;
}
function sprite(text,w,h,x,y,z,parent,bg,fg){
 const c=document.createElement('canvas');
 c.width=512;c.height=Math.round(512*h/w);
 const g=c.getContext('2d');
 g.fillStyle=bg||'#2f7d63';
 g.fillRect(0,0,c.width,c.height);
 g.fillStyle=fg||'#ffffff';
 g.font='bold '+Math.round(c.height*0.5)+'px Inter,Segoe UI,Arial,sans-serif';
 g.textAlign='center';g.textBaseline='middle';
 g.fillText(text,c.width/2,c.height/2+2);
 const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;
 t.anisotropy=4;
 const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));
 o.position.set(x,y,z);
 o.userData.isLabel=true;
 parent.add(o);
 return o;
}
const state={
 playing:!reducedMotion,
 hour:13,
 winter:false,
 snow:0,
 night:0,
 labels:true,
 roof:'canopy',
 selected:null,
 hovered:null,
 needsRender:true,
 simTime:0,
 orders:0,
 theme:'light'
};

const ZDEF=[
 ['ANCHOR','Гипермаркет','arch','Якорный магазин кампуса. Отсюда начинается пешеходная ось и сюда ведут защищённые маршруты от парковочных секций.',[0,6,-47],[0,0,-40],95],
 ['RC-01','Park Fields','mobility','Парковочные ряды и маневровые проезды под повторяемыми секциями навесов. Разделение на модули снижает риск одного огромного пролёта и позволяет реконструировать территорию очередями.',[-46,5,13],[0,0,14],150],
 ['RC-02','Arrival Gate','site','Въезд, выезд, контроль и ориентирование. Локальный навес без блокировки видимости.',[0,6,84],[0,0,70],80],
 ['RC-03','Retail Walk','arch','Главная пешеходная ось от парковок к магазину. Непрерывная галерея со световым навесом; без случайных пересечений с парковочными проездами.',[0,7,20],[0,0,14],110],
 ['RC-04','Retail Commons','commons','Центральная площадь: лавочки, вода, тень, встречи и отдых. Часть площади крытая, часть открытая.',[0,5,-21],[0,0,-21],70],
 ['RC-05','Storefront Edge','arch','Пространство у фасада: козырьки, витрины, входы и витринное освещение.',[0,5,-33],[0,0,-33],70],
 ['RC-06','Food & Rest','arch','Кафе, столы и террасы, питьевая вода. Защищённые площадки снаружи; закрытые помещения проектируются отдельно.',[-42,6,-22],[-42,0,-22],55],
 ['RC-07','Pickup & Returns','arch','Click & Collect: выдача заказов и возвратов. Отдельная автомобильная полоса и пешеходный доступ.',[58,7,-46],[58,0,-40],60],
 ['RC-08','Accessible Route','commons','Доступные места и непрерывный маршрут к входу. Крыша на приоритетных участках, без опор в проходе.',[-17,3,-3],[-12,0,-14],70],
 ['RC-09','Family Pocket','arch','Семейная зона и ожидание. Отдельная безопасная зона вне транспортных траекторий.',[48,5,-20],[48,0,-20],55],
 ['RC-10','EV & Mobility','mobility','Зарядка электромобилей, велопарковка и микромобильность. Внутренний электрокар или шаттл рассматривается только как исследование для длинных путей.',[14,3,56],[0,0,52],90],
 ['RC-11','Logistics','arch','Грузовой подъезд, разгрузка, мусор и сервис. Не включается в пользовательскую ось.',[0,6,-62],[0,0,-60],80],
 ['RC-12','Green & Water','commons','Деревья, тень, дождевые сады и дренаж. Местами открытые; кровля не обязательна.',[-68,4,-21],[-66,0,-21],75],
 ['RC-13','Emergency','systems','Пожарные проезды, доступ служб и эвакуация. Постоянно свободны по проекту.',[88,3,40],[84,0,30],130],
 ['RC-14','Operations','arch','Хранение уборочной техники, персонал и ремонт. Отдельные сервисные зоны.',[-62,6,-46],[-62,0,-46],55]
];
ZDEF.forEach(z=>{ZONES[z[0]]={id:z[0],name:z[1],layer:z[2],text:z[3],anchor:new THREE.Vector3(...z[4]),target:new THREE.Vector3(...z[5]),dist:z[6],facts:()=>[]};});

const SITE={w:184,d:144};
const planGround=new THREE.Mesh(new THREE.PlaneGeometry(900,800),MAT.grass);
planGround.rotation.x=-Math.PI/2;planGround.position.y=-0.02;planGround.receiveShadow=true;
L.site.add(planGround);
plane(SITE.w,SITE.d,MAT.site,0,0.01,0,L.site);
plane(10,70,MAT.asphalt,0,0.03,106,L.site);
const ringMeshes=[];
function ringRoad(w,d,x,z){const o=box(w,.08,d,MAT.asphalt,x,0,z,L.site,false);o.position.y=.04;ringMeshes.push(o);return o;}
ringRoad(184,8,0,68);ringRoad(184,8,0,-68);ringRoad(8,128,-88,0);ringRoad(8,128,88,0);
const dash=[];
for(let x=-84;x<=84;x+=6){dash.push(m4(x,.09,68,0,3,1,.25));dash.push(m4(x,.09,-68,0,3,1,.25));}
for(let z=-58;z<=58;z+=6){dash.push(m4(-88,.09,z,0,.25,1,3));dash.push(m4(88,.09,z,0,.25,1,3));}
for(let z=72;z<=140;z+=6)dash.push(m4(0,.09,z,0,.25,1,3));
instanced(new THREE.BoxGeometry(1,.04,1),MAT.yellow,dash,null,L.site,false);

const fieldAsphalt=std(0x59616a,.95);
const FIELDS=[
 {id:'NW',x0:-80,x1:-12,z0:-6,z1:26},
 {id:'NE',x0:12,x1:80,z0:-6,z1:26},
 {id:'SW',x0:-80,x1:-12,z0:28,z1:60},
 {id:'SE',x0:12,x1:80,z0:28,z1:60}
];
const stats={stalls:0,ev:0,access:0,parked:0};
const parkedBody=[],parkedColors=[],stallMarks=[],evMarks=[],evPylons=[],accMarks=[];
const carPalette=[0xf2f2ee,0x2b3037,0x8a9299,0xb23a3a,0x2f5d8a,0xd9d4c4,0x3f6b57,0x6a6f75].map(c=>new THREE.Color(c));
FIELDS.forEach(f=>{
 const w=f.x1-f.x0,d=f.z1-f.z0,cx=(f.x0+f.x1)/2,cz=(f.z0+f.z1)/2;
 plane(w,d,fieldAsphalt,cx,.05,cz,L.site);
 const n=Math.floor(w/2.5);
 const startX=f.x0+(w-n*2.5)/2;
 for(let mod=0;mod<2;mod++){
  const z0=f.z0+mod*16;
  [{zc:z0+2.5,face:0,row:0},{zc:z0+13.5,face:Math.PI,row:1}].forEach(r=>{
   for(let i=0;i<=n;i++)stallMarks.push(m4(startX+i*2.5,.07,r.zc,0,.12,1,5));
   for(let i=0;i<n;i++){
    const sx=startX+i*2.5+1.25;
    stats.stalls++;
    const inner=(f.x0<0)?(i>=n-6):(i<6);
    const isEv=(f.id==='SW'||f.id==='SE')&&mod===1&&r.row===1&&inner;
    const isAcc=(f.id==='NW'||f.id==='NE')&&mod===0&&r.row===0&&(f.x0<0?i>=n-4:i<4);
    if(isEv){stats.ev++;evMarks.push(m4(sx,.075,r.zc,0,2.2,1,4.6));evPylons.push(m4(sx,.7,r.zc+2.2*(r.row?1:-1),0,.4,1.4,.3));}
    if(isAcc){stats.access++;accMarks.push(m4(sx,.075,r.zc,0,2.2,1,4.6));}
    const occupied=rnd()<(isAcc?.35:isEv?.5:.64);
    if(occupied){
     stats.parked++;
     const jitter=(rnd()-.5)*.25;
     parkedBody.push(m4(sx+jitter,0,r.zc+(r.row?-.2:.2),r.face,1,1,1));
     parkedColors.push(carPalette[Math.floor(rnd()*carPalette.length)]);
    }
   }
  });
 }
});
const carBodyGeo=new THREE.BoxGeometry(1.8,.75,4.3);carBodyGeo.translate(0,.62,0);
const carCabinGeo=new THREE.BoxGeometry(1.62,.6,2.3);carCabinGeo.translate(0,1.28,-.1);
const parkedBodyMesh=instanced(carBodyGeo,MAT.carBody,parkedBody,parkedColors,L.mobility,true);
const parkedCabinMesh=instanced(carCabinGeo,MAT.carGlass,parkedBody,null,L.mobility,false);
const stallGeo=new THREE.BoxGeometry(1,.02,1);
instanced(stallGeo,MAT.line,stallMarks,null,L.site,false);
instanced(stallGeo,MAT.evGreen,evMarks,null,L.mobility,false);
instanced(stallGeo,MAT.accessBlue,accMarks,null,L.mobility,false);
instanced(new THREE.BoxGeometry(1,1,1),MAT.steel,evPylons,null,L.mobility,true);

const roofSets={canopy:new THREE.Group(),shelter:new THREE.Group(),dome:new THREE.Group()};
Object.values(roofSets).forEach(g=>L.arch.add(g));
const colInst={canopy:[],shelter:[]};
const domeMat=std(0xdff1f6,.15,.1,{transparent:true,opacity:.2,depthWrite:false,side:THREE.DoubleSide});
const domeRibMat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.55});
FIELDS.forEach(f=>{
 const w=f.x1-f.x0,cx=(f.x0+f.x1)/2,cz=(f.z0+f.z1)/2,d=f.z1-f.z0;
 for(let mod=0;mod<2;mod++){
  const zc=f.z0+mod*16+8;
  const roof=box(w,.3,15.6,MAT.roof,cx,4.7,zc,roofSets.canopy,true);
  const roof2=box(w,.3,15.6,MAT.roof,cx,4.7,zc,roofSets.shelter,true);
  for(let x=f.x0+4;x<=f.x1-3;x+=8)colInst.canopy.push(m4(x,2.35,zc,0,.45,4.7,.45));
  [roof,roof2].forEach(r=>{r.userData.noPick=true;});
  const rib=box(w,.35,.3,MAT.white,cx,4.55,zc,roofSets.canopy,false);
  const rib2=box(w,.35,.3,MAT.white,cx,4.55,zc,roofSets.shelter,false);
 }
 const outerX=f.x0<0?f.x0:f.x1;
 const wallA=box(.25,4.4,d,MAT.glass,outerX,.2,cz,roofSets.shelter,false);
 const wallB=box(w,4.4,.25,MAT.glass,cx,.2,f.z0<10?f.z0:f.z1,roofSets.shelter,false);
 const dome=new THREE.Mesh(new THREE.SphereGeometry(1,40,14,0,Math.PI*2,0,Math.PI/2),domeMat);
 dome.scale.set(w/2+1,9.5,d/2+1);
 dome.position.set(cx,0,cz);
 roofSets.dome.add(dome);
 const edges=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(1,16,6,0,Math.PI*2,0,Math.PI/2)),domeRibMat);
 edges.scale.copy(dome.scale);edges.position.copy(dome.position);
 roofSets.dome.add(edges);
 const pr=proxy('RC-01','mobility',w,5,d,cx,0,cz,'Park Fields · секция '+f.id);
});
instanced(new THREE.BoxGeometry(1,1,1),MAT.steel,colInst.canopy,null,roofSets.canopy,true);
instanced(new THREE.BoxGeometry(1,1,1),MAT.steel,colInst.canopy,null,roofSets.shelter,true);

function building(zoneId,cx,cz,w,d,h,opts){
 const o=opts||{};
 const g=new THREE.Group();
 g.position.set(cx,0,cz);
 L.arch.add(g);
 box(w,h,d,o.mat||MAT.store,0,0,0,g,true);
 box(w+.6,.45,d+.6,MAT.white,0,h,0,g,true);
 const glassFront=box(w-3,Math.min(h-1.6,3.4),.2,MAT.glassWarm,0,.4,d/2+.06,g,false);
 g.userData.glass=glassFront;
 if(o.accent){box(w+.7,.5,d+.7,o.accent,0,h-1.2,0,g,false);}
 return g;
}
const glassMats=[MAT.glassWarm];

const store=building('ANCHOR',0,-47,70,22,11,{accent:MAT.accent});
sprite('ГИПЕРМАРКЕТ',22,3.2,0,8.4,-47+11.35,L.arch,'#2f7d63','#ffffff');
box(4,3.6,.3,MAT.storeDark,0,.2,-47+11.2,L.arch,false);
for(let i=0;i<6;i++)box(5,1.2,3,MAT.steel,-26+i*10.4,11.45,-47,L.arch,true);
proxy('ANCHOR','arch',70,11,22,0,0,-47,'Гипермаркет');

const edgeCanopy=box(70,.3,5.2,MAT.roof,0,4.3,-33.6,L.arch,true);
const edgeCols=[];for(let x=-34;x<=34;x+=8.5)edgeCols.push(m4(x,2.15,-31.2,0,.4,4.3,.4));
instanced(new THREE.BoxGeometry(1,1,1),MAT.steel,edgeCols,null,L.arch,true);
proxy('RC-05','arch',70,5,5.5,0,0,-33.6,'Storefront Edge');

const svc=building('RC-14',-62,-46,19,12,6,{mat:MAT.store});
sprite('OPERATIONS',9,1.8,-62,4.6,-46+6.12,L.arch,'#4c565b','#ffffff');
proxy('RC-14','arch',19,6,12,-62,0,-46,'Operations');

const dock=new THREE.Group();L.arch.add(dock);
plane(66,6,MAT.asphaltDark,0,.05,-61,L.site);
for(let i=0;i<3;i++){box(4.6,3.6,.3,MAT.storeDark,-18+i*18,.2,-58.2,L.arch,false);}
function truck(x,z,ry,color){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;L.mobility.add(g);
 box(2.6,3.2,7.5,std(color,.6),0,.6,-1.5,g,true);
 box(2.5,2.3,2.2,MAT.white,0,.6,3.1,g,true);
 box(2.1,1,.12,MAT.carGlass,0,1.6,4.25,g,false);
 [[-1.15,-3],[1.15,-3],[-1.15,2.8],[1.15,2.8]].forEach(p=>cyl(.5,.5,.4,12,MAT.lampPole,p[0],0,p[1],g,false).rotation.z=Math.PI/2);
 return g;
}
truck(-18,-61.3,Math.PI,0xe3e6e8);
truck(18,-61.3,Math.PI,0xd0d8dc);
proxy('RC-11','arch',66,6,6,0,0,-61,'Logistics');

const pickupHub=building('RC-07',58,-46,22,12,6,{accent:MAT.orange});
sprite('PICKUP',9,1.8,58,4.6,-46+6.12,L.arch,'#d9893b','#ffffff');
const lane=plane(46,4,MAT.asphaltDark,64,.06,-37,L.site);
const laneCanopy=box(30,.3,6,MAT.roof,56,4.4,-37,L.arch,true);
const laneCols=[];for(let x=42;x<=70;x+=7)laneCols.push(m4(x,2.2,-39.6,0,.4,4.4,.4));
instanced(new THREE.BoxGeometry(1,1,1),MAT.steel,laneCols,null,L.arch,true);
const bayMarks=[];for(let i=0;i<4;i++){bayMarks.push(m4(46+i*8,.09,-37,0,.15,1,3.6));}
instanced(new THREE.BoxGeometry(1,.02,1),MAT.line,bayMarks,null,L.site,false);
proxy('RC-07','arch',44,6,16,58,0,-42,'Pickup & Returns');

const food=building('RC-06',-42,-22,18,11,5,{accent:MAT.timber});
sprite('FOOD & REST',9,1.8,-42,4,-22+5.6,L.arch,'#b88a5a','#ffffff');
const tables=[],umbrellas=[];
for(let i=0;i<5;i++)for(let j=0;j<2;j++){
 const tx=-31+j*5,tz=-27+i*3.6;
 tables.push(m4(tx,.75,tz,0,1,1,1));
 umbrellas.push(m4(tx,2.7,tz,0,1,1,1));
}
instanced(new THREE.CylinderGeometry(.8,.8,.08,16),MAT.white,tables,null,L.arch,true);
instanced(new THREE.ConeGeometry(2.1,.9,10),MAT.orange,umbrellas,null,L.arch,true);
instanced(new THREE.CylinderGeometry(.05,.05,2.7,6),MAT.steel,umbrellas.map(u=>{const q=new THREE.Matrix4().copy(u);q.elements[13]=1.35;return q;}),null,L.arch,false);
proxy('RC-06','arch',30,5,16,-37,0,-22,'Food & Rest');

const famG=new THREE.Group();L.arch.add(famG);
plane(22,18,std(0xd9c9a6,.95),48,.06,-20,L.commons);
const fence=[];for(let x=37;x<=59;x+=2)fence.push(m4(x,.5,-29,0,.12,1,.12),m4(x,.5,-11,0,.12,1,.12));
for(let z=-29;z<=-11;z+=2)fence.push(m4(37,.5,z,0,.12,1,.12),m4(59,.5,z,0,.12,1,.12));
instanced(new THREE.BoxGeometry(1,1,1),MAT.accent,fence,null,L.arch,false);
box(22,.12,.1,MAT.accent,48,.95,-29,L.arch,false);box(22,.12,.1,MAT.accent,48,.95,-11,L.arch,false);
box(.1,.12,18,MAT.accent,37,.95,-20,L.arch,false);box(.1,.12,18,MAT.accent,59,.95,-20,L.arch,false);
box(7,3.4,3,MAT.store,48,0,-15,L.arch,true);
box(7.6,.35,3.6,MAT.orange,48,3.4,-15,L.arch,true);
box(2,2.2,5,MAT.blue,42,.1,-24,L.arch,true);
box(2.4,.25,2.4,MAT.red,42,2.2,-26,L.arch,true);
cyl(.15,.15,3,8,MAT.steel,52,0,-24,L.arch,true);cyl(.15,.15,3,8,MAT.steel,55,0,-24,L.arch,true);
box(3.3,.15,.15,MAT.orange,53.5,3,-24,L.arch,false);
cyl(1.4,1.4,.6,16,MAT.accent,52,0,-19,L.arch,true);
proxy('RC-09','arch',22,5,18,48,0,-20,'Family Pocket');

const walkLen=96;
plane(12,walkLen,MAT.walk,0,.07,13,L.commons);
plane(6,walkLen,MAT.paving,-9,.065,13,L.commons);
plane(6,walkLen,MAT.paving,9,.065,13,L.commons);
const archGroup=new THREE.Group();L.arch.add(archGroup);
const archGeo=new THREE.TorusGeometry(6,.14,8,28,Math.PI);
const archMat=MAT.steel;
const archMatrices=[];
for(let z=-30;z<=58;z+=8)archMatrices.push(m4(0,.1,z,0,1,1,1));
instanced(archGeo,archMat,archMatrices,null,archGroup,true);
const membrane=new THREE.Mesh(new THREE.CylinderGeometry(6,6,88,32,1,true,Math.PI/2,Math.PI),std(0xeaf6fa,.2,.1,{transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));
membrane.rotation.x=Math.PI/2;membrane.position.set(0,.1,14);
archGroup.add(membrane);
const ridge=box(.3,.3,88,MAT.steel,0,6.1,14,archGroup,false);
proxy('RC-03','arch',12,6.2,88,0,0,14,'Retail Walk');
box(6.4,.1,8,MAT.walk,0,.02,-34,L.commons,false);

plane(48,26,MAT.paving,0,.068,-21,L.commons);
const pool=cyl(4.2,4.2,.5,32,MAT.white,0,0,-21,L.commons,true);
const poolWater=cyl(3.7,3.7,.52,32,MAT.water,0,0,-21,L.commons,false);
const jets=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2;jets.push(m4(Math.cos(a)*1.8,1,-21+Math.sin(a)*1.8,0,.12,1.4,.12));}
const jetMesh=instanced(new THREE.CylinderGeometry(.5,.5,1,6),MAT.water,jets,null,L.commons,false);
const pergola=new THREE.Group();L.commons.add(pergola);
[[-23,-33],[-9,-33],[-23,-23],[-9,-23]].forEach(p=>cyl(.25,.25,4,8,MAT.timber,p[0],0,p[1],pergola,true));
box(15.5,.25,11.5,MAT.timber,-16,4,-28,pergola,true);
for(let i=0;i<9;i++)box(.2,.2,12,MAT.timber,-23+i*1.75,4.25,-28,pergola,false);
const benches=[];
for(let z=-30;z<=56;z+=12){benches.push(m4(-7.4,.5,z,0,.5,1,2.4),m4(7.4,.5,z,0,.5,1,2.4));}
for(let a=0;a<8;a++){const an=a/8*Math.PI*2;benches.push(m4(Math.cos(an)*7.5,.5,-21+Math.sin(an)*7.5,-an,.5,1,2.4));}
instanced(new THREE.BoxGeometry(1,.9,1),MAT.timber,benches,null,L.commons,true);
proxy('RC-04','commons',48,1,26,0,0,-21,'Retail Commons');

const treeTrunk=[],treeCrown=[],treeCrown2=[];
function tree(x,z,s){const h=2.4*s;treeTrunk.push(m4(x,h/2,z,0,.28*s,h,.28*s));(rnd()<.5?treeCrown:treeCrown2).push(m4(x,h+1.6*s,z,0,2.4*s,2.1*s,2.4*s));}
for(let z=-28;z<=58;z+=9){tree(-10.5,z,1.05);tree(10.5,z,1.05);}
for(let a=0;a<10;a++){const an=a/10*Math.PI*2+.3;tree(Math.cos(an)*19,-21+Math.sin(an)*10.5,1.1);}
for(let x=-80;x<=80;x+=10){if(Math.abs(x)<14)continue;tree(x,-74.5,1.15);}
for(let z=-60;z<=60;z+=12){tree(-95,z,1.2);tree(95,z,1.2);}
for(let x=-70;x<=-58;x+=6)for(let z=-31;z<=-11;z+=7)tree(x+rnd()*2,z+rnd()*2,1+rnd()*.3);
for(let x=60;x<=76;x+=6)for(let z=-31;z<=-11;z+=7)tree(x+rnd()*2,z+rnd()*2,1+rnd()*.3);
const sphereLow=new THREE.IcosahedronGeometry(1,1);
instanced(new THREE.CylinderGeometry(1,1.2,1,7),MAT.trunk,treeTrunk,null,L.commons,true);
instanced(sphereLow,MAT.leaf,treeCrown,null,L.commons,true);
instanced(sphereLow,MAT.leaf2,treeCrown2,null,L.commons,true);

[[-68,-21],[68,-21]].forEach(p=>{
 plane(24,26,std(0x7fa77a,1),p[0],.068,p[1],L.commons);
 plane(18,20,std(0x5d8a63,1),p[0],.075,p[1],L.commons);
 const shrubs=[];for(let i=0;i<26;i++)shrubs.push(m4(p[0]+(rnd()-.5)*16,.4,p[1]+(rnd()-.5)*19,0,.9+rnd()*.7,.55+rnd()*.4,.9+rnd()*.7));
 instanced(sphereLow,MAT.leaf2,shrubs,null,L.commons,true);
 proxy('RC-12','commons',24,1.4,26,p[0],0,p[1],'Green & Water · дождевой сад');
});

const lampPoles=[],lampHeads=[];
function lamp(x,z){lampPoles.push(m4(x,3.3,z,0,.18,6.6,.18));lampHeads.push(m4(x,6.7,z,0,.95,.5,.95));}
for(let x=-84;x<=84;x+=24){lamp(x,62.5);lamp(x,-62.5);}
for(let z=-50;z<=50;z+=25){lamp(-82.5,z);lamp(82.5,z);}
for(let z=-30;z<=58;z+=10){lamp(-6.6,z);lamp(6.6,z);}
for(const x of[-46,46])for(const z of[12,27,44]){lamp(x,z);}
const lampPoleMesh=instanced(new THREE.CylinderGeometry(1,1,1,6),MAT.lampPole,lampPoles,null,L.systems,true);
const lampHeadMesh=instanced(new THREE.SphereGeometry(1,10,8),MAT.lampHead,lampHeads,null,L.systems,false);

const fireBands=[
 plane(176,3,MAT.fire,0,.1,62.4,L.systems),
 plane(176,3,MAT.fire,0,.1,-62.4,L.systems),
 plane(3,120,MAT.fire,-82.4,.1,0,L.systems),
 plane(3,120,MAT.fire,82.4,.1,0,L.systems)
];
proxy('RC-13','systems',176,.8,3,0,0,62.4,'Emergency · пожарный проезд');
proxy('RC-13','systems',176,.8,3,0,0,-62.4,'Emergency · пожарный проезд');
proxy('RC-13','systems',3,.8,120,-82.4,0,0,'Emergency · пожарный проезд');
proxy('RC-13','systems',3,.8,120,82.4,0,0,'Emergency · пожарный проезд');
const hydrants=[];for(let x=-72;x<=72;x+=36){hydrants.push(m4(x,.4,59.5,0,.3,.8,.3),m4(x,.4,-59.5,0,.3,.8,.3));}
instanced(new THREE.CylinderGeometry(1,1,1,8),MAT.red,hydrants,null,L.systems,false);

const gate=new THREE.Group();gate.position.set(0,0,84);L.site.add(gate);
[-7,7].forEach(x=>box(1.4,5.2,1.4,MAT.white,x,0,0,gate,true));
box(16,.7,2.2,MAT.white,0,5.2,0,gate,true);
box(16.2,.25,2.4,MAT.accent,0,5.9,0,gate,false);
sprite('ARRIVAL GATE',10,1.5,0,5.55,1.14,gate,'#2f7d63','#ffffff');
[-3,3].forEach(x=>{box(.3,1.1,.3,MAT.steel,x,0,3.5,gate,false);box(3,.12,.12,MAT.red,x+(x<0?1.5:-1.5)*-1,1,3.5,gate,false);});
proxy('RC-02','site',16,6,5,0,0,84,'Arrival Gate');

const shelter=new THREE.Group();shelter.position.set(0,0,61);L.arch.add(shelter);
box(10,.25,3.2,MAT.roof,0,3.1,0,shelter,true);
[-4.6,4.6].forEach(x=>cyl(.12,.12,3.1,8,MAT.steel,x,0,1.3,shelter,true));
box(6,.4,.8,MAT.timber,0,.5,.9,shelter,true);
const racks=[];for(let i=0;i<8;i++){racks.push(m4(-10.5+(i%4)*1.2,.45,58+Math.floor(i/4)*2,0,.7,.9,.15),m4(10.5-(i%4)*1.2,.45,58+Math.floor(i/4)*2,0,.7,.9,.15));}
instanced(new THREE.TorusGeometry(.5,.05,6,12,Math.PI),MAT.steel,racks,null,L.mobility,false);
proxy('RC-10','mobility',16,3.4,6,0,0,60,'EV & Mobility · остановка и велопарковка');
proxy('RC-10','mobility',15,2.2,5,21,0,57.5,'EV & Mobility · зарядные места');
proxy('RC-10','mobility',15,2.2,5,-21,0,57.5,'EV & Mobility · зарядные места');
proxy('RC-08','commons',10,2,6,-19,0,-3.5,'Accessible Route · доступные места');
proxy('RC-08','commons',10,2,6,19,0,-3.5,'Accessible Route · доступные места');

function rectLoop(x0,x1,z0,z1,r,y,reverse){
 const pts=[];
 const arc=(cx,cz,a0,a1)=>{for(let i=1;i<=4;i++){const a=a0+(a1-a0)*i/4;pts.push(new THREE.Vector3(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r));}};
 pts.push(new THREE.Vector3(x0+r,y,z0),new THREE.Vector3((x0+x1)/2,y,z0),new THREE.Vector3(x1-r,y,z0));
 arc(x1-r,z0+r,-Math.PI/2,0);
 pts.push(new THREE.Vector3(x1,y,(z0+z1)/2),new THREE.Vector3(x1,y,z1-r));
 arc(x1-r,z1-r,0,Math.PI/2);
 pts.push(new THREE.Vector3((x0+x1)/2,y,z1),new THREE.Vector3(x0+r,y,z1));
 arc(x0+r,z1-r,Math.PI/2,Math.PI);
 pts.push(new THREE.Vector3(x0,y,(z0+z1)/2),new THREE.Vector3(x0,y,z0+r));
 arc(x0+r,z0+r,Math.PI,Math.PI*1.5);
 pts.pop();
 if(reverse)pts.reverse();
 return new THREE.CatmullRomCurve3(pts,true,'centripetal');
}
function ovalLoop(xa,xb,zc,half,y){
 const mid=(xa+xb)/2;
 const pts=[
  new THREE.Vector3(xb-half,y,zc-half),new THREE.Vector3(mid,y,zc-half),new THREE.Vector3(xa+half,y,zc-half),
  new THREE.Vector3(xa,y,zc),
  new THREE.Vector3(xa+half,y,zc+half),new THREE.Vector3(mid,y,zc+half),new THREE.Vector3(xb-half,y,zc+half),
  new THREE.Vector3(xb,y,zc)
 ];
 return new THREE.CatmullRomCurve3(pts,true,'centripetal');
}
const curveA=rectLoop(-86,86,-66,66,8,.12,false);
const curveB=rectLoop(-90,90,-70,70,10,.12,true);
const curveC=ovalLoop(30,82,36,1.6,.12);
const curveD=ovalLoop(-82,-30,18,1.6,.12);
const curveP=(()=>{
 const pts=[new THREE.Vector3(86,.12,-38),new THREE.Vector3(66,.12,-38),new THREE.Vector3(46,.12,-38),new THREE.Vector3(41.6,.12,-37),new THREE.Vector3(46,.12,-36),new THREE.Vector3(66,.12,-36),new THREE.Vector3(86,.12,-36),new THREE.Vector3(89.4,.12,-37)];
 return new THREE.CatmullRomCurve3(pts,true,'centripetal');
})();
const lenP=curveP.getLength();
const stopP=28/lenP;

const flowMats={
 a:new THREE.MeshBasicMaterial({color:0x3b7fb8,transparent:true,opacity:.85}),
 b:new THREE.MeshBasicMaterial({color:0x7fb3d9,transparent:true,opacity:.85}),
 p:new THREE.MeshBasicMaterial({color:0xd9893b,transparent:true,opacity:.9}),
 w:new THREE.MeshBasicMaterial({color:0x2f9d6f,transparent:true,opacity:.9}),
 acc:new THREE.MeshBasicMaterial({color:0x2d63c8,transparent:true,opacity:.9})
};
function tube(curve,mat,r,seg,closed){const t=new THREE.Mesh(new THREE.TubeGeometry(curve,seg,r,6,closed),mat);L.flow.add(t);return t;}
tube(curveA,flowMats.a,.28,260,true);tube(curveB,flowMats.b,.28,300,true);tube(curveC,flowMats.a,.22,90,true);tube(curveD,flowMats.a,.22,90,true);tube(curveP,flowMats.p,.26,120,true);
tube(new THREE.LineCurve3(new THREE.Vector3(0,.35,-31),new THREE.Vector3(0,.35,58)),flowMats.w,.2,2,false);
[[1],[-1]].forEach(s=>{
 const k=s[0];
 const route=new THREE.CatmullRomCurve3([new THREE.Vector3(k*17,.4,-5),new THREE.Vector3(k*11,.4,-9),new THREE.Vector3(k*7,.4,-15),new THREE.Vector3(k*6.5,.4,-25),new THREE.Vector3(k*2.5,.4,-31),new THREE.Vector3(0,.4,-36)],false,'centripetal');
 tube(route,flowMats.acc,.2,60,false);
});

const carCount=13;
const carBodyMesh=new THREE.InstancedMesh(carBodyGeo,MAT.carBody,carCount);
const carCabinMesh=new THREE.InstancedMesh(carCabinGeo,MAT.carGlass,carCount);
[carBodyMesh,carCabinMesh].forEach(im=>{im.frustumCulled=false;im.castShadow=true;im.receiveShadow=true;L.mobility.add(im);});
const movers=[];
function addMovers(curve,n,speed,offset){for(let i=0;i<n;i++)movers.push({curve,len:curve.getLength(),u0:offset+i/n,speed});}
addMovers(curveA,4,6.2,.05);addMovers(curveB,3,5.4,.4);addMovers(curveC,2,3.2,.1);addMovers(curveD,2,3.2,.2);
const moverColors=[0xf2f2ee,0x2f5d8a,0xb23a3a,0x3f6b57,0xd9d4c4,0x2b3037,0x8a9299,0xf2f2ee,0x2f5d8a,0x3f6b57,0xb23a3a,0xd9d4c4].map(c=>new THREE.Color(c));
moverColors.forEach((c,i)=>carBodyMesh.setColorAt(i,c));
carBodyMesh.setColorAt(12,new THREE.Color(0xd9893b));
carBodyMesh.instanceColor.needsUpdate=true;
const tmpV=new THREE.Vector3();
function placeCar(i,curve,u){
 curve.getPointAt(u,tmpV);
 const tan=curve.getTangentAt(u);
 const ry=Math.atan2(tan.x,tan.z);
 const mx=m4(tmpV.x,tmpV.y,tmpV.z,ry,1,1,1);
 carBodyMesh.setMatrixAt(i,mx);carCabinMesh.setMatrixAt(i,mx);
}
const hiddenMx=m4(0,-50,0,0,.001,.001,.001);
carBodyMesh.setMatrixAt(11,hiddenMx);carCabinMesh.setMatrixAt(11,hiddenMx);
carBodyMesh.setMatrixAt(12,hiddenMx);carCabinMesh.setMatrixAt(12,hiddenMx);
carBodyMesh.instanceMatrix.needsUpdate=true;carCabinMesh.instanceMatrix.needsUpdate=true;
const pickup={active:false,t:0,done:false,step:-1,u:0};
const STEPS=['Заказ принят','Сборка заказа','Подъезд к выдаче','Выдача заказа','Выезд'];
function setStep(n){
 if(pickup.step===n)return;
 pickup.step=n;
 onPickupStep?.(n,STEPS);
}
const parcel=box(.7,.6,.7,MAT.orange,0,0,0,L.flow,false);
parcel.visible=false;
const hubGlow=new THREE.PointLight(0xffb15c,0,24);
hubGlow.position.set(58,4,-40);
L.arch.add(hubGlow);
const SPEEDP=5;
function updatePickup(dt){
 if(!pickup.active){carBodyMesh.setMatrixAt(12,hiddenMx);carCabinMesh.setMatrixAt(12,hiddenMx);return;}
 pickup.t+=dt;
 const t=pickup.t;
 const tApproach=4.5,drive=28/SPEEDP,tHand=tApproach+drive,tLoad=tHand+4,loopRest=(lenP-28)/SPEEDP,tEnd=tLoad+loopRest;
 parcel.visible=false;
 if(t<2){setStep(0);carBodyMesh.setMatrixAt(12,hiddenMx);carCabinMesh.setMatrixAt(12,hiddenMx);hubGlow.intensity=40*Math.min(1,t);return;}
 if(t<tApproach){setStep(1);carBodyMesh.setMatrixAt(12,hiddenMx);carCabinMesh.setMatrixAt(12,hiddenMx);hubGlow.intensity=40;return;}
 if(t<tHand){setStep(2);placeCar(12,curveP,((t-tApproach)*SPEEDP)/lenP);return;}
 if(t<tLoad){
  setStep(3);
  placeCar(12,curveP,stopP);
  const k=(t-tHand)/4;
  parcel.visible=true;
  parcel.position.set(58,1.2+Math.sin(Math.min(1,k*1.2)*Math.PI)*.8,-40+Math.min(1,k*1.5)*2);
  return;
 }
 if(t<tEnd){
  setStep(4);
  placeCar(12,curveP,(28+(t-tLoad)*SPEEDP)/lenP);
  hubGlow.intensity=Math.max(0,40*(1-(t-tLoad)/6));
  return;
 }
 pickup.active=false;pickup.done=true;state.orders++;
 setStep(-1);hubGlow.intensity=0;
 carBodyMesh.setMatrixAt(12,hiddenMx);carCabinMesh.setMatrixAt(12,hiddenMx);
 onPickupState?.(false);
 onOrderComplete?.(state.orders);
}

const pedCount=44;
const pedBody=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.28,.9,3,8),MAT.person,pedCount);
pedBody.frustumCulled=false;pedBody.castShadow=true;L.commons.add(pedBody);
const pedColors=[0x35505a,0xb34a3c,0x3b7fb8,0xd9893b,0x2f7d63,0x6a5a8a,0x555d64].map(c=>new THREE.Color(c));
const peds=[];
for(let i=0;i<pedCount;i++){
 const kind=i<26?'walk':i<36?'ring':'idle';
 const p={kind,phase:rnd()*100,speed:(.9+rnd()*.7)*(rnd()<.5?-1:1),lane:(rnd()-.5)*9,z0:-30,z1:58,r:9+rnd()*8,cx:0,cz:-21,x:0,z:0,c:pedColors[i%pedColors.length]};
 if(kind==='idle'){const spots=[[-30,-24],[-28,-20],[-31,-27],[-28,-30],[-33,-22],[44,-18],[47,-23],[52,-16],[41,-25],[55,-21]];const s=spots[i-36]||[0,0];p.x=s[0];p.z=s[1];}
 peds.push(p);pedBody.setColorAt(i,p.c);
}
pedBody.instanceColor.needsUpdate=true;
function updatePeds(time){
 for(let i=0;i<pedCount;i++){
  const p=peds[i];
  let x,z,ry=0;
  if(p.kind==='walk'){
   const span=p.z1-p.z0;
   const s=((time*p.speed*.6+p.phase*3)%(span*2)+span*2)%(span*2);
   const f=s<span?s:span*2-s;
   z=p.z0+f;x=p.lane+Math.sin(time*.8+p.phase)*.5;ry=s<span?0:Math.PI;
  }else if(p.kind==='ring'){
   const a=time*p.speed*.07+p.phase;
   x=p.cx+Math.cos(a)*p.r*1.15;z=p.cz+Math.sin(a)*p.r*.62;
   if(Math.hypot(x,z-p.cz)<5){x*=1.6;}
   ry=-a;
  }else{
   x=p.x+Math.sin(time*.5+p.phase)*.6;z=p.z+Math.cos(time*.4+p.phase)*.6;ry=p.phase;
  }
  pedBody.setMatrixAt(i,m4(x,1.0+Math.abs(Math.sin(time*5+p.phase))*.04,z,ry,1,1,1));
 }
 pedBody.instanceMatrix.needsUpdate=true;
}

const SNOW_N=1400;
const snowGeo=new THREE.BufferGeometry();
const snowPos=new Float32Array(SNOW_N*3);
for(let i=0;i<SNOW_N;i++){snowPos[i*3]=(rnd()-.5)*260;snowPos[i*3+1]=rnd()*70;snowPos[i*3+2]=(rnd()-.5)*240;}
snowGeo.setAttribute('position',new THREE.BufferAttribute(snowPos,3));
const snowPts=new THREE.Points(snowGeo,new THREE.PointsMaterial({color:0xffffff,size:.7,transparent:true,opacity:.85,depthWrite:false,sizeAttenuation:true}));
snowPts.frustumCulled=false;snowPts.visible=false;
campusRoot.add(snowPts);
function updateSnow(dt){
 const a=snowGeo.attributes.position.array;
 for(let i=0;i<SNOW_N;i++){
  a[i*3+1]-=dt*(3+(i%7)*.4);
  a[i*3]+=dt*(.8+(i%5)*.15);
  if(a[i*3+1]<0){a[i*3+1]=70;a[i*3]=(rnd()-.5)*260;a[i*3+2]=(rnd()-.5)*240;}
 }
 snowGeo.attributes.position.needsUpdate=true;
}
const white=new THREE.Color(0xffffff);
const slush=new THREE.Color(0xe3eaed);
const snowK=new Map([[MAT.ground,.88],[MAT.grass,.92],[MAT.site,.9],[MAT.paving,.85],[MAT.walk,.35],[MAT.store,.5],[MAT.roof,.2],[MAT.leaf,.45],[MAT.leaf2,.5],[MAT.asphalt,.45],[MAT.asphaltDark,.45]]);
function applySnow(k){
 themed.forEach(t=>{
  const kk=snowK.get(t.m)||0;
  t.m.color.copy(t.day).lerp(t.m===MAT.asphalt||t.m===MAT.asphaltDark?slush:white,kk*k);
 });
 snowPts.visible=k>0.02;
}
const skyDay=new THREE.Color(0xcfe3ef),skyDusk=new THREE.Color(0xf2b98c),skyNight=new THREE.Color(0x0b1424);
const skyTmp=new THREE.Color();
function smooth(a,b,x){const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);}
function applyTime(h){
 const ang=(h-6)/12*Math.PI;
 const elev=Math.sin(ang);
 const dayF=smooth(-.12,.35,elev);
 const duskF=Math.max(0,1-Math.abs(elev)/.4)*(h>4&&h<20?1:0);
 state.night=1-dayF;
 skyTmp.copy(skyNight).lerp(skyDay,dayF).lerp(skyDusk,duskF*.55);
 scene.background.copy(skyTmp);if(scene.fog)scene.fog.color.copy(skyTmp);
 const ex=Math.cos(ang),ey=Math.max(elev,.06);
 sun.position.set(ex*150,ey*150+10,60+ -ex*20);
 sun.intensity=dayF*2.6+(1-dayF)*.55;
 sun.color.set(dayF>.5?0xfff2dc:0xa9bff2).lerp(skyDusk,duskF*.5);
 hemi.intensity=.5+.55*dayF;
 MAT.lampHead.emissiveIntensity=4*state.night;
 MAT.glassWarm.emissive.set(0xffd79a);MAT.glassWarm.emissiveIntensity=1.1*state.night;
 const hh=Math.floor(h),mm=Math.round((h-hh)*60);
 onTimeChange?.(h,hh,mm%60);
 invalidate();
}
const roofNotes={
 canopy:'Открытый навес: простой модульный вариант. Защищает от осадков и солнца, но ветер и косой снег заходят с боков.',
 shelter:'Шелтер: навес с боковой защитой. Лучше против ветра и косого снега, но хуже проветривание и сложнее обслуживание.',
 dome:'Купол: закрытая оболочка над секцией. Максимальная защита и микроклимат, но самые высокие требования к вентиляции, пожарной безопасности, нагрузкам и обслуживанию. Это один из вариантов, а не обязательная форма проекта.'
};
const roofNames={canopy:'Навес',shelter:'Шелтер',dome:'Купол'};
function setRoof(type){
 state.roof=type;
 Object.entries(roofSets).forEach(([k,g])=>{g.visible=k===type;});
 invalidate();
 onRoofChange?.(type,roofNotes[type]);
}
const pct=Math.round(stats.parked/stats.stalls*100);
const FACTS={
 'ANCHOR':()=>[['Размер (иллюстрация)','70 × 22 м'],['Высота (иллюстрация)','11 м'],['Площадь торгового зала','TBD']],
 'RC-01':()=>[['Секций в модели','4'],['Машиномест (иллюстрация)',String(stats.stalls)],['Занято (модель)',pct+'%'],['Кровля сейчас',roofNames[state.roof]],['Реальная вместимость','TBD до обмеров']],
 'RC-02':()=>[['Въезд','1 (иллюстрация)'],['Контроль и навигация','TBD'],['Пропускная способность','TBD']],
 'RC-03':()=>[['Ширина оси (иллюстрация)','12 м'],['Длина (иллюстрация)','≈ 90 м'],['Конструкция навеса','Concept']],
 'RC-04':()=>[['Площадь (иллюстрация)','48 × 26 м'],['Крытая часть','пергола ≈ 16 × 11 м'],['Вода','декоративная, без расчёта']],
 'RC-05':()=>[['Козырёк (иллюстрация)','70 × 5 м'],['Витринное освещение','ночью включается'],['Входы','TBD']],
 'RC-06':()=>[['Здание (иллюстрация)','18 × 11 м'],['Террасы','с зонтами'],['Посадка','TBD']],
 'RC-07':()=>[['Полоса выдачи','отдельная'],['Мест выдачи (иллюстрация)','4'],['Заказов выдано (модель)',String(state.orders)],['Время выдачи','не рассчитано']],
 'RC-08':()=>[['Доступных мест (иллюстрация)',String(stats.access)],['Маршрут','отмечен синей линией в слое «Потоки»'],['Проверка по нормам','TBD']],
 'RC-09':()=>[['Площадка (иллюстрация)','22 × 18 м'],['Ограждение','да, вне траекторий машин'],['Нормы безопасности','TBD']],
 'RC-10':()=>[['EV-мест (иллюстрация)',String(stats.ev)],['Велопарковка','16 мест (иллюстрация)'],['Мощность и сети','TBD']],
 'RC-11':()=>[['Разгрузочных ворот (иллюстрация)','3'],['Грузовых мест','2 (иллюстрация)'],['Разделение с потоком гостей','да']],
 'RC-12':()=>[['Дождевых садов','2 (иллюстрация)'],['Водоотведение','TBD'],['Посадки','деревья, кустарники']],
 'RC-13':()=>[['Пожарный проезд','по периметру'],['Гидранты (иллюстрация)','10'],['Согласование','TBD']],
 'RC-14':()=>[['Блок (иллюстрация)','19 × 12 м'],['Состав','хранение техники, персонал'],['Инженерия','TBD']]
};
Object.keys(ZONES).forEach(id=>{ZONES[id].facts=FACTS[id]||(()=>[]);const entry=registry.get(id);if(entry)entry.meta.facts=ZONES[id].facts();});

 L.flow.visible=false;
 function update(dt){
  const snowTarget=state.winter?1:0;
  if(Math.abs(state.snow-snowTarget)>.001){state.snow+=Math.sign(snowTarget-state.snow)*Math.min(Math.abs(snowTarget-state.snow),dt*1.2);applySnow(state.snow);}
  if(state.playing){
   state.simTime+=dt;
   const t=state.simTime;
   for(let i=0;i<movers.length;i++){const m=movers[i];const u=(((m.u0+m.speed*t/m.len)%1)+1)%1;placeCar(i,m.curve,u);}
   updatePickup(dt);
   carBodyMesh.instanceMatrix.needsUpdate=true;carCabinMesh.instanceMatrix.needsUpdate=true;
   updatePeds(t);
   if(state.snow>.02)updateSnow(dt);
  }
 }
 function isRunning(){return state.playing||pickup.active||Math.abs(state.snow-(state.winter?1:0))>.001;}
 function startPickup(){if(pickup.active){pickup.active=false;setStep(-1);hubGlow.intensity=0;parcel.visible=false;carBodyMesh.setMatrixAt(12,hiddenMx);carCabinMesh.setMatrixAt(12,hiddenMx);carBodyMesh.instanceMatrix.needsUpdate=true;carCabinMesh.instanceMatrix.needsUpdate=true;onPickupState?.(false);invalidate();return false;}pickup.active=true;pickup.t=0;pickup.step=-2;state.playing=true;onPickupState?.(true);invalidate();return true;}
 function setPlaying(value){state.playing=!!value;invalidate();return state.playing;}
 function setWinter(value){state.winter=!!value;invalidate();return state.winter;}
 function setLayer(name,value){if(!L[name])return false;L[name].visible=!!value;invalidate();return L[name].visible;}
 function setLabels(value){campusRoot.traverse(o=>{if(o.userData.isLabel)o.visible=!!value;});invalidate();}
 setRoof('canopy');applySnow(0);applyTime(state.hour);update(0);
 const list=Object.values(ZONES).map(z=>[z.id,z.name]);
 return {
  apiVersion:'a01-scene-v1',id:'campus',title:'Retail Campus',
  intro:'Полная концептуальная геометрия Retail Campus A-01: гипермаркет, четыре парковочные секции, 15 функциональных зон, Retail Walk, Commons, транспортные и инженерные слои.',
  home:{target:[0,2,8],az:.76,pol:1.16,rad:230},list,
  metrics:{parkingSpaces:stats.stalls,occupied:stats.parked,occupancyPercent:pct,evSpaces:stats.ev,accessibleSpaces:stats.access,movingVehicles:movers.length,visitors:pedCount,zones:Object.keys(ZONES).length},
  update,isRunning,
  actions:{setPlaying,setWinter,setRoof,startPickup,setTime(value){state.hour=THREE.MathUtils.clamp(Number(value)||0,0,24);applyTime(state.hour);invalidate();return state.hour;},setLayer,setLabels,
   togglePlaying(){return setPlaying(!state.playing);},toggleWinter(){return setWinter(!state.winter);}},
  getState(){return {playing:state.playing,winter:state.winter,roof:state.roof,hour:state.hour,orders:state.orders,pickup:pickup.active,pickupStep:pickup.step,snow:state.snow};},
  dispose(){state.playing=false;pickup.active=false;},
  getZone(id){return ZONES[id]||null;}
 };
}
