// A-01 L02 service and retail gallery adapter.
// Source-derived concept geometry. Dimensions, occupancy and engineering systems are not verified.
export function createL02Level({THREE,root,registry,invalidate=()=>{},yLevel=3.65}={}){
 if(!THREE||!root||!registry)throw new Error('L02 requires the shared A-01 runtime');
 const group=new THREE.Group();group.name='A01-L02 · Галерея сервисов и торговли';root.add(group);
 const M={
  floor:new THREE.MeshStandardMaterial({color:0xe8ebe8,roughness:.82}),
  shell:new THREE.MeshStandardMaterial({color:0xf3f4f0,roughness:.58,metalness:.08}),
  glass:new THREE.MeshPhysicalMaterial({color:0x9fcbd0,roughness:.17,metalness:.1,transparent:true,opacity:.25,side:THREE.DoubleSide,depthWrite:false,clearcoat:.7}),
  frame:new THREE.MeshStandardMaterial({color:0x26383d,roughness:.32,metalness:.68}),
  trim:new THREE.MeshStandardMaterial({color:0xb58a53,roughness:.38,metalness:.45}),
  wood:new THREE.MeshStandardMaterial({color:0xb28e69,roughness:.78}),
  white:new THREE.MeshStandardMaterial({color:0xf9faf6,roughness:.48}),
  green:new THREE.MeshStandardMaterial({color:0x5c9879,roughness:.8}),
  blue:new THREE.MeshStandardMaterial({color:0x639ab0,roughness:.46,metalness:.12}),
  dark:new THREE.MeshStandardMaterial({color:0x34464b,roughness:.5,metalness:.28}),
  steel:new THREE.MeshStandardMaterial({color:0x829397,roughness:.35,metalness:.72}),
  amber:new THREE.MeshStandardMaterial({color:0xe4b64c,roughness:.42,metalness:.28}),
  light:new THREE.MeshBasicMaterial({color:0xc9f0e4,transparent:true,opacity:.8})
 };
 const inner=5.08,outer=6.98,half=Math.PI/12-.07,offset=Math.PI/12,wallBottom=.12,wallHeight=.78;
 const modules=[
  ['A01-L02-D01','Торговая галерея','Торговля','retail','Общая торговая галерея для небольших магазинов и локальных брендов. Состав арендаторов и торговая модель TBD.'],
  ['A01-L02-D02','Кафе и кухня','Кафе и питание','cafe','Концептуальный модуль кафе с гостевой зоной и отдельной рабочей зоной кухни. Пищевые процессы, вытяжка, вода и санитарные требования TBD.'],
  ['A01-L02-D03','Мастерская 01','Мастерская','workshop','Мастерская для ремонта, локального производства или обучения. Оборудование, шумовой режим и безопасность зависят от выбранного процесса.'],
  ['A01-L02-D04','Энергетический узел','Инфраструктура','energy','Контролируемая инженерная зона распределения и мониторинга энергии. Изображённое оборудование условное; электрические схемы, мощности, защита и доступ TBD.'],
  ['A01-L02-D05','Бутик 03','Магазин','shop','Самостоятельный торговый модуль с витриной и входом со стороны галереи.'],
  ['A01-L02-D06','Мини-маркет','Магазин','market','Компактный магазин товаров ежедневного спроса. Холодильное оборудование, хранение и санитарные требования TBD.'],
  ['A01-L02-D07','Мастерская 02','Мастерская','workshop','Мастерская для локального производства, ремонта или обучения; конкретный профиль не утверждён.'],
  ['A01-L02-D08','Сервисный салон','Сервис','service','Сервисное помещение для полезных услуг жителям и посетителям комплекса. Состав услуг TBD.'],
  ['A01-L02-D09','Кофейня 02','Кафе и питание','cafe','Компактная кофейня с зоной выдачи и несколькими посадочными местами.'],
  ['A01-L02-D10','Магазин 04','Магазин','shop','Самостоятельный торговый модуль с витриной и входом со стороны галереи.'],
  ['A01-L02-D11','Студия ремонта','Мастерская','repair','Ремонтная студия для мелкого ремонта и обслуживания вещей. Допустимые процессы, вентиляция и хранение материалов TBD.'],
  ['A01-L02-D12','Пункт доставки','Сервис','delivery','Пункт приёма и выдачи доставок с концептуальными ячейками хранения и местом ожидания курьера.']
 ];
 function mesh(parent,geo,mat,pos=[0,0,0],name=''){const o=new THREE.Mesh(geo,mat);o.position.set(...pos);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function box(parent,w,h,d,mat,pos,name){return mesh(parent,new THREE.BoxGeometry(w,h,d),mat,pos,name);}
 function cylinder(parent,rTop,rBottom,h,mat,pos,name,n=16){return mesh(parent,new THREE.CylinderGeometry(rTop,rBottom,h,n),mat,pos,name);}
 function footprint(r0,r1,a,depth){
  const shape=new THREE.Shape(),steps=20;
  for(let i=0;i<=steps;i++){const t=-a+2*a*i/steps,x=r1*Math.cos(t),z=r1*Math.sin(t);if(!i)shape.moveTo(x,z);else shape.lineTo(x,z);}
  for(let i=steps;i>=0;i--){const t=-a+2*a*i/steps;shape.lineTo(r0*Math.cos(t),r0*Math.sin(t));}
  shape.closePath();const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:1,bevelSize:.018,bevelThickness:.014,curveSegments:10});g.rotateX(-Math.PI/2);return g;
 }
 function arcWall(parent,r,b,h,a0,a1,mat){return mesh(parent,new THREE.CylinderGeometry(r,r,h,24,1,true,Math.PI/2-a1,a1-a0),mat,[0,b+h/2,0],'Дуговая стена');}
 function register(id,obj,name,description,position,category='Модуль',facts=[]){
  obj.traverse(o=>{if(o.isMesh)o.userData.registryId=id;});obj.userData.registryId=id;
  registry.set(id,{id,object:obj,meta:{status:'Concept',name,description,category,position,facts:[['Spatial ID',id],['Уровень','L02'],['Статус модели','CONCEPT'],...facts]}});
 }
 function shelf(parent,x,z,mat=M.wood){
  box(parent,.66,.78,.28,mat,[x,.51,z],'Торговый стеллаж');
  for(let i=0;i<3;i++)box(parent,.68,.035,.31,M.white,[x,.30+i*.22,z+.02],'Полка');
 }
 function counter(parent,x,z,w=.72){
  box(parent,w,.70,.32,M.white,[x,.46,z],'Стойка обслуживания');
  box(parent,w+.03,.045,.35,M.trim,[x,.83,z],'Столешница');
 }
 function makeCafe(parent,compact=false){
  counter(parent,5.9,0,.68);
  box(parent,.62,.38,.36,M.dark,[5.9,1.04,0],'Условный кофейный модуль');
  box(parent,.68,.055,.38,M.steel,[5.9,1.26,0],'Верхняя полка');
  for(let i=0;i<(compact?1:2);i++){cylinder(parent,.23,.23,.06,M.wood,[5.55+i*.68,.57,.62],'Стол кафе',20);for(let k=0;k<2;k++)box(parent,.18,.38,.18,M.white,[5.38+i*.68+k*.32,.22,.62],'Стул кафе');}
  if(!compact){box(parent,.72,.46,.30,M.dark,[5.9,.95,-.52],'Условный кухонный рабочий блок');box(parent,.78,.08,.34,M.steel,[5.9,1.23,-.52],'Условный вытяжной зонт');}
 }
 function makeWorkshop(parent,repair=false){
  box(parent,.84,.12,.42,M.wood,[5.9,.56,0],'Верстак');
  for(let x of [5.52,6.28])box(parent,.07,.54,.07,M.frame,[x,.27,0],'Опора верстака');
  for(let i=0;i<3;i++){const tool=box(parent,.10,.22,.10,i===1?M.amber:M.steel,[5.62+i*.26,.72,-.02],'Условный инструмент');tool.rotation.z=(i-1)*.18;}
  box(parent,.48,.58,.25,M.dark,[5.9,.38,-.52],repair?'Шкаф хранения ремонта':'Шкаф мастерской');
 }
 function makeEnergy(parent){
  // Visual equipment silhouettes only: no electrical topology or capacity is implied.
  for(let i=0;i<3;i++){
   box(parent,.30,.92,.36,i===1?M.steel:M.dark,[5.40+i*.36,.57,-.06],'Условный распределительный шкаф');
   box(parent,.20,.035,.018,M.amber,[5.40+i*.36,.83,.13],'Индикаторная панель');
   for(let j=0;j<3;j++)box(parent,.045,.045,.018,M.light,[5.34+i*.36+j*.07,.62,.14],'Индикатор состояния');
  }
  for(let i=0;i<2;i++)box(parent,.28,.48,.34,M.blue,[5.58+i*.42,.32,.55],'Условный модуль накопителя');
  const bus=box(parent,.08,.08,.95,M.trim,[5.9,1.14,-.12],'Условная кабельная трасса');bus.rotation.x=Math.PI/2;
  box(parent,.74,.04,.05,M.amber,[5.9,.08,0],'Граница контролируемого доступа');
 }
 function makeDelivery(parent){
  box(parent,.78,.92,.34,M.white,[5.9,.56,0],'Шкаф доставки');
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(parent,.20,.22,.025,M.blue,[5.68+i*.22,.30+j*.29,.18],'Ячейка доставки');
  box(parent,.18,.42,.035,M.dark,[6.34,.48,.19],'Терминал выдачи');
 }
 // Public floor and service-side route occupy the same level but remain visually distinct.
 const slab=mesh(group,new THREE.RingGeometry(4.78,7.30,96),M.floor,[0,yLevel,0],'Плита L02');slab.rotation.x=-Math.PI/2;slab.userData.decorative=true;
 const edge=mesh(group,new THREE.TorusGeometry(7.28,.055,8,96),M.trim,[0,yLevel+.12,0],'Кромка уровня L02');edge.userData.decorative=true;
 const promenade=mesh(group,new THREE.RingGeometry(4.02,4.78,96),M.white,[0,yLevel+.035,0],'Торговая улица');promenade.rotation.x=-Math.PI/2;promenade.userData.decorative=true;
 const serviceLane=mesh(group,new THREE.RingGeometry(6.98,7.22,96),M.dark,[0,yLevel+.035,0],'Сервисный контур');serviceLane.rotation.x=-Math.PI/2;serviceLane.userData.decorative=true;
 // Twelve radial sector shells, rotated by the legacy L02 half-sector offset.
 for(let i=0;i<modules.length;i++){
  const [id,name,kindLabel,kind,description]=modules[i],angle=offset+i*Math.PI/6;
  const unit=new THREE.Group();unit.name=id;unit.position.y=yLevel;unit.rotation.y=-angle;group.add(unit);
  const shell=new THREE.Group();shell.name='Секторная оболочка';unit.add(shell);
  mesh(shell,footprint(inner-.075,outer+.055,half+.01,.105),M.dark,[0,.018,0],'Основание сектора');
  const roof=mesh(shell,footprint(inner-.045,outer+.045,half+.006,.075),M.white,[0,1.02,0],'Потолочная плита');roof.userData.cutaway=true;
  arcWall(shell,outer-.055,wallBottom,wallHeight,-half,half,M.glass);
  for(const sign of [-1,1]){const a=sign*half,mid=(inner+outer)/2;const side=box(shell,outer-inner,wallHeight,.07,M.shell,[mid*Math.cos(a),wallBottom+wallHeight/2,mid*Math.sin(a)],'Радиальная перегородка');side.rotation.y=-a;}
  const portalHalf=.30/inner,wallMat=M.shell.clone();
  arcWall(shell,inner+.018,wallBottom,wallHeight,-half,-portalHalf,wallMat);
  arcWall(shell,inner+.018,wallBottom,wallHeight,portalHalf,half,wallMat);
  for(const a of [-portalHalf,portalHalf]){const post=box(shell,.055,wallHeight,.07,M.frame,[(inner+.02)*Math.cos(a),wallBottom+wallHeight/2,(inner+.02)*Math.sin(a)],'Стойка входного проёма');post.rotation.y=-a;}
  const railPts=[];for(let n=0;n<=16;n++){const a=-half+2*half*n/16;railPts.push(new THREE.Vector3((outer-.055)*Math.cos(a),.88,(outer-.055)*Math.sin(a)));}
  mesh(shell,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts),32,.022,6,false),M.frame,[0,0,0],'Верхняя дуга фасада');
  if(kind==='retail'){shelf(unit,5.65,-.30);shelf(unit,6.18,-.30,M.white);}
  if(kind==='cafe')makeCafe(unit,id==='A01-L02-D09');
  if(kind==='workshop')makeWorkshop(unit,false);
  if(kind==='repair')makeWorkshop(unit,true);
  if(kind==='energy')makeEnergy(unit);
  if(kind==='shop'){shelf(unit,5.88,-.28,M.white);counter(unit,5.9,.42,.56);}
  if(kind==='market'){shelf(unit,5.58,-.28);shelf(unit,6.18,-.28,M.white);box(unit,.48,.40,.34,M.blue,[5.9,.30,.50],'Условная холодильная витрина');}
  if(kind==='service'){counter(unit,5.9,0,.78);box(unit,.54,.48,.25,M.wood,[5.9,.28,-.50],'Шкаф сервиса');}
  if(kind==='delivery')makeDelivery(unit);
  const c=(inner+outer)/2,pos=[c*Math.cos(angle),yLevel+.52,c*Math.sin(angle)];
  register(id,unit,name,description,pos,'Модуль',[['Функция',kindLabel],['Площадь','TBD'],['Оборудование','Концептуальные силуэты'],['Инженерный профиль','TBD'],['Физический статус','Не построен']]);
 }
 // Public promenade is represented by a soft continuous ring.
 const publicRoute=mesh(group,new THREE.TorusGeometry(4.40,.035,6,128),M.trim,[0,yLevel+.10,0],'Маршрут Торговой улицы');publicRoute.rotation.x=Math.PI/2;
 register('A01-ST-L02-01',publicRoute,'Торговая улица','Главный пешеходный маршрут второго уровня вдоль торговой галереи и кафе, с выходами к вертикальным переходам. Геометрия маршрута концептуальная; пропускная способность и эвакуационная пригодность не рассчитаны.',[0,yLevel+.12,0],'Маршрут',[['Тип','Общественная улица'],['Связи','Торговая галерея · кафе · вертикальные холлы']]);
 const points=[new THREE.Vector3(5.02,yLevel+.10,4.85),new THREE.Vector3(5.45,yLevel+.10,5.38),new THREE.Vector3(6.05,yLevel+.10,6.05),new THREE.Vector3(6.45,yLevel+.10,6.72)];
 const serviceRoute=mesh(group,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),32,.035,6,false),M.amber,[0,0,0],'Маршрут Сервисного коридора');
 register('A01-ST-L02-02',serviceRoute,'Сервисный коридор','Концептуальный отдельный маршрут пополнения запасов, технического доступа и работы мастерских. Не является подтверждённым инженерным, пожарным или эвакуационным проектом.',[5.7,yLevel+.12,5.9],'Служебный маршрут',[['Тип','Служебный контур'],['Доступ','Персонал и сервис']]);
 const info={id:'l02',title:'L02 · Галерея сервисов и торговли',moduleCount:12,spatialIds:modules.map(x=>x[0]),routes:['A01-ST-L02-01','A01-ST-L02-02'],status:'concept'};
 invalidate();return {apiVersion:'a01-scene-v1',id:'l02',group,info,dispose(){}};
}
