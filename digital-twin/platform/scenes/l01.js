// A-01 L01 geometry adapter. Source-derived concept geometry; dimensions and systems remain unverified.
export function createL01Level({THREE,root,registry,invalidate=()=>{}}={}){
 if(!THREE||!root||!registry)throw new Error('L01 requires the shared A-01 runtime');
 const group=new THREE.Group();group.name='A01-L01 · Атриум и общественные пространства';root.add(group);
 const M={
  floor:new THREE.MeshStandardMaterial({color:0xe7ebe6,roughness:.82}),
  shell:new THREE.MeshStandardMaterial({color:0xf2f4ef,roughness:.62,metalness:.06}),
  glass:new THREE.MeshPhysicalMaterial({color:0x9ecbd0,roughness:.16,metalness:.12,transparent:true,opacity:.27,side:THREE.DoubleSide,depthWrite:false,clearcoat:.7}),
  frame:new THREE.MeshStandardMaterial({color:0x26363b,roughness:.32,metalness:.68}),
  trim:new THREE.MeshStandardMaterial({color:0xb98b50,roughness:.38,metalness:.42}),
  wood:new THREE.MeshStandardMaterial({color:0xb89570,roughness:.78}),
  white:new THREE.MeshStandardMaterial({color:0xf8f9f5,roughness:.48}),
  green:new THREE.MeshStandardMaterial({color:0x5b9878,roughness:.82}),
  green2:new THREE.MeshStandardMaterial({color:0x8db99a,roughness:.82}),
  blue:new THREE.MeshStandardMaterial({color:0x659bb2,roughness:.48,metalness:.12}),
  dark:new THREE.MeshStandardMaterial({color:0x34444a,roughness:.54,metalness:.25}),
  water:new THREE.MeshPhysicalMaterial({color:0x83cbd0,transparent:true,opacity:.68,roughness:.12,metalness:.08,clearcoat:1,side:THREE.DoubleSide}),
  glow:new THREE.MeshBasicMaterial({color:0xa6e5d9,transparent:true,opacity:.72})
 };
 const yLevel=2.0,inner=5.08,outer=6.98,half=Math.PI/12-.07,wallBottom=.12,wallHeight=.78;
 const modules=[
  ['A01-L01-D01','Зимний сад','Зелёная зона','garden','Внутренний зимний сад с посадками, водным элементом, прогулочными связями и местами отдыха.'],
  ['A01-L01-D02','Тихая гостиная','Общественная зона','lounge','Спокойная общественная гостиная с мягкой мебелью и низкой сенсорной нагрузкой.'],
  ['A01-L01-D03','Бутик 01','Магазин','shop','Концептуальное торговое помещение. Ассортимент, площадь и коммерческая модель TBD.'],
  ['A01-L01-D04','Кафе 01','Кафе и питание','cafe','Кафе с посадочной зоной; кухня, вытяжка, санитарные и пищевые требования TBD.'],
  ['A01-L01-D05','Магазин 02','Магазин','shop','Концептуальное торговое помещение. Инженерный профиль требует проверки.'],
  ['A01-L01-D06','Сервисная точка 01','Сервис','service','Общественная сервисная точка с прилавком и зоной ожидания.'],
  ['A01-L01-D07','Магазин 03','Магазин','shop','Концептуальное торговое помещение. Инженерный профиль требует проверки.'],
  ['A01-L01-D08','Кофейня 01','Кафе и питание','cafe','Кофейня с компактной зоной обслуживания; пищевые и инженерные решения TBD.'],
  ['A01-L01-D09','Пункт выдачи','Сервис','pickup','Пункт выдачи заказов с местом кратковременного ожидания и хранения.'],
  ['A01-L01-D10','Бутик 02','Магазин','shop','Концептуальное торговое помещение. Инженерный профиль требует проверки.'],
  ['A01-L01-D11','Галерея локальных брендов','Торговая галерея','retail','Общая экспозиционная галерея локальных брендов и небольших производителей.'],
  ['A01-L01-D12','Семейная гостиная','Общественная зона','lounge','Общественная семейная гостиная с гибкой посадкой и местом для колясок.']
 ];
 function mesh(parent,geo,mat,pos=[0,0,0],name=''){const o=new THREE.Mesh(geo,mat);o.position.set(...pos);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function box(parent,w,h,d,mat,pos,name){return mesh(parent,new THREE.BoxGeometry(w,h,d),mat,pos,name);}
 function footprint(r0,r1,a,depth){
  const shape=new THREE.Shape(),steps=20;
  for(let i=0;i<=steps;i++){const t=-a+2*a*i/steps,x=r1*Math.cos(t),z=r1*Math.sin(t);if(!i)shape.moveTo(x,z);else shape.lineTo(x,z);}
  for(let i=steps;i>=0;i--){const t=-a+2*a*i/steps;shape.lineTo(r0*Math.cos(t),r0*Math.sin(t));}
  shape.closePath();const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:1,bevelSize:.018,bevelThickness:.014,curveSegments:10});g.rotateX(-Math.PI/2);return g;
 }
 function arcWall(parent,r,b,h,a0,a1,mat){const span=Math.max(.001,a1-a0),n=Math.max(12,Math.ceil(r*span*30));return mesh(parent,new THREE.CylinderGeometry(r,r,h,n,1,true,Math.PI/2-a1,span),mat,[0,b+h/2,0],'Дуговая стена');}
 function register(id,obj,name,description,position,category='Модуль',facts=[]){
  obj.traverse(o=>{if(o.isMesh)o.userData.registryId=id;});obj.userData.registryId=id;
  registry.set(id,{id,object:obj,meta:{status:'Concept',name,description,category,position,facts:[['Spatial ID',id],['Уровень','L01'],['Статус модели','CONCEPT'],...facts]}});
 }
 function addTree(parent,x,z,s=1,variant=0){
  const trunk=mesh(parent,new THREE.CylinderGeometry(.10*s,.15*s,1.15*s,8),M.wood,[x,.68*s,z],'Ствол');
  const geo=variant%2?new THREE.SphereGeometry(.72*s,10,8):new THREE.IcosahedronGeometry(.76*s,1);
  const crown=mesh(parent,geo,variant%3===0?M.green:M.green2,[x,1.55*s,z],'Крона зимнего сада');crown.scale.y=1.35;
 }
 function addFurniture(parent,kind){
  if(kind==='lounge'){box(parent,.88,.22,.42,M.green,[5.88,.28,0],'Диван');box(parent,.88,.08,.42,M.white,[5.88,.43,0],'Подушки');}
  else if(kind==='cafe'){box(parent,.42,.08,.42,M.wood,[5.9,.58,0],'Стол кафе');for(let i=0;i<2;i++)box(parent,.22,.42,.22,M.white,[5.62+i*.56,.25,.02],'Стул кафе');}
  else if(kind==='pickup'){box(parent,.72,.82,.32,M.white,[5.9,.52,0],'Шкаф выдачи');for(let i=0;i<3;i++)box(parent,.18,.18,.025,M.blue,[5.66+i*.23,.60,.18],'Ячейка выдачи');}
  else if(kind==='service'){box(parent,.70,.72,.32,M.white,[5.9,.48,0],'Сервисная стойка');box(parent,.72,.04,.34,M.trim,[5.9,.86,0],'Столешница');}
  else if(kind==='retail'){box(parent,.72,.78,.34,M.wood,[5.9,.50,0],'Экспозиционный стеллаж');for(let i=0;i<3;i++)box(parent,.16,.62,.035,M.white,[5.66+i*.24,.53,.19],'Полка');}
  else if(kind==='garden'){box(parent,.68,.18,.36,M.wood,[5.9,.24,0],'Скамья сада');}
  else if(kind==='shop'){box(parent,.72,.78,.34,M.white,[5.9,.50,0],'Торговый стеллаж');box(parent,.70,.04,.36,M.trim,[5.9,.90,0],'Верхняя полка');}
 }
 // L01 ring plate and inner public promenade.
 const slab=mesh(group,new THREE.RingGeometry(4.78,7.30,96),M.floor,[0,yLevel,0],'Плита L01');slab.rotation.x=-Math.PI/2;slab.userData.decorative=true;
 const edge=mesh(group,new THREE.TorusGeometry(7.28,.055,8,96),M.trim,[0,yLevel+.12,0],'Кромка уровня L01');edge.userData.decorative=true;
 const promenade=mesh(group,new THREE.RingGeometry(3.72,4.82,96),M.floor,[0,yLevel+.025,0],'Кольцевая галерея L01');promenade.rotation.x=-Math.PI/2;promenade.userData.decorative=true;
 // Central atrium garden: pond, stepping stones, bridge, cascade and layered planting.
 const garden=new THREE.Group();garden.name='Зимний сад A-01';garden.position.y=yLevel;group.add(garden);
 mesh(garden,new THREE.CircleGeometry(3.62,96),M.floor,[0,.018,0],'Площадка зимнего сада').rotation.x=-Math.PI/2;
 mesh(garden,new THREE.CylinderGeometry(1.40,1.46,.12,64),M.white,[0,.075,0],'Чаша водоёма');
 const pond=mesh(garden,new THREE.CircleGeometry(1.30,64),M.water,[0,.142,0],'Зеркальный водоём');pond.rotation.x=-Math.PI/2;
 const rim=mesh(garden,new THREE.TorusGeometry(1.36,.035,8,96),M.glow,[0,.15,0],'Световой контур водоёма');rim.rotation.x=Math.PI/2;
 for(let i=0;i<7;i++){const a=-Math.PI*.28+i*(Math.PI*.56/6),r=1.52;mesh(garden,new THREE.CylinderGeometry(.17,.20,.07,12),M.shell,[Math.cos(a)*r,.18,Math.sin(a)*r],'Шаговый камень');}
 const bridge=box(garden,1.12,.10,.34,M.wood,[0,.23,1.49],'Пешеходный мостик');bridge.rotation.y=-.10;
 for(let side of [-1,1]){const rail=box(garden,1.12,.055,.045,M.white,[0,.34,1.49+side*.17],'Борт мостика');rail.rotation.y=-.10;}
 const fall=mesh(garden,new THREE.PlaneGeometry(.48,.86),M.water,[0,.63,-1.48],'Водный каскад');fall.rotation.y=.12;
 const lip=box(garden,.68,.08,.22,M.trim,[0,1.06,-1.48],'Кромка каскада');
 for(let i=0;i<12;i++){const a=i*Math.PI*2/12,r=2.72+(i%2)*.18;addTree(garden,Math.cos(a)*r,Math.sin(a)*r,.66+(i%3)*.10,i);}
 for(let i=0;i<8;i++){const a=i*Math.PI/4,r=2.12;const planter=mesh(garden,new THREE.CylinderGeometry(.32,.36,.22,16),M.shell,[Math.cos(a)*r,.12,Math.sin(a)*r],'Кашпо');mesh(garden,new THREE.SphereGeometry(.32,10,8),M.green2,[Math.cos(a)*r,.48,Math.sin(a)*r],'Кустарник');}
 register('A01-L01-GARDEN',garden,'Зимний сад · атриум','Концептуальная центральная зелёная зона: водоём, мостик, каскад, посадки и места тихого отдыха. Состав растений, водоподготовка, влажностный режим и нагрузки не рассчитаны.',[0,yLevel+.4,0],'Общественная зона',[['Состав','Водоём · посадки · прогулка'],['Инженерный статус','TBD']]);
 // Twelve source-catalogue modules retain canonical IDs and individual selectable shells.
 for(let i=0;i<modules.length;i++){
  const [id,name,kindLabel,kind,description]=modules[i],angle=i*Math.PI/6;
  const unit=new THREE.Group();unit.name=id;unit.position.y=yLevel;unit.rotation.y=-angle;group.add(unit);
  const shell=new THREE.Group();shell.name='Секторная оболочка';unit.add(shell);
  mesh(shell,footprint(inner-.075,outer+.055,half+.01,.105),M.dark,[0,.018,0],'Основание сектора');
  const roof=mesh(shell,footprint(inner-.045,outer+.045,half+.006,.075),M.white,[0,1.02,0],'Потолочная плита');roof.userData.cutaway=true;
  arcWall(shell,outer-.055,wallBottom,wallHeight,-half,half,M.glass);
  const sideMat=M.shell.clone();
  for(const sign of [-1,1]){const a=sign*half,mid=(inner+outer)/2;const side=box(shell,outer-inner,wallHeight,.07,sideMat,[mid*Math.cos(a),wallBottom+wallHeight/2,mid*Math.sin(a)],'Радиальная перегородка');side.rotation.y=-a;}
  const portalHalf=.30/inner;
  const left=arcWall(shell,inner+.018,wallBottom,wallHeight,-half,-portalHalf,sideMat);
  const right=arcWall(shell,inner+.018,wallBottom,wallHeight,portalHalf,half,sideMat);left.userData.cutaway=right.userData.cutaway=true;
  for(const a of [-portalHalf,portalHalf]){const post=box(shell,.055,wallHeight,.07,M.frame,[(inner+.02)*Math.cos(a),wallBottom+wallHeight/2,(inner+.02)*Math.sin(a)],'Стойка проёма');post.rotation.y=-a;}
  const railPts=[];for(let n=0;n<=16;n++){const a=-half+2*half*n/16;railPts.push(new THREE.Vector3((outer-.055)*Math.cos(a),.88,(outer-.055)*Math.sin(a)));}
  mesh(shell,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts),32,.022,6,false),M.frame,[0,0,0],'Верхняя дуга фасада');
  addFurniture(unit,kind);
  const c=(inner+outer)/2,pos=[c*Math.cos(angle),yLevel+.52,c*Math.sin(angle)];
  register(id,unit,name,description,pos,'Модуль',[['Функция',kindLabel],['Площадь','TBD'],['Инженерный профиль','TBD'],['Физический статус','Не построен']]);
 }
 // Shared public routes on L01; they are navigation concepts, not certified egress paths.
 const route1=mesh(group,new THREE.TorusGeometry(3.92,.026,6,128),M.trim,[0,yLevel+.10,0],'Площадь Атриума');route1.rotation.x=Math.PI/2;
 register('A01-ST-L01-01',route1,'Площадь Атриума','Главная общественная площадь вокруг центрального атриума; связывает зимний сад, тихую гостиную и вертикальные переходы.',[0,yLevel+.12,0],'Маршрут',[['Тип','Внутренняя площадь']]);
 const route2=mesh(group,new THREE.TorusGeometry(4.62,.018,5,128),M.green,[0,yLevel+.105,0],'Садовая аллея');route2.rotation.x=Math.PI/2;
 register('A01-ST-L01-02',route2,'Садовая аллея','Концептуальная прогулочная связь между зимним садом, общественными зонами и атриумом.',[0,yLevel+.12,0],'Маршрут',[['Тип','Прогулочная улица']]);
 const info={id:'l01',title:'L01 · Атриум и общественные пространства',moduleCount:12,spatialIds:modules.map(x=>x[0]),status:'concept'};
 invalidate();return {apiVersion:'a01-scene-v1',id:'l01',group,info,dispose(){}};
}
