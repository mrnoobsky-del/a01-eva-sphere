// A-01 L00 geometry adapter. Dimensions and geometry are conceptual model units.
export function createL00Level({THREE,root,registry,invalidate=()=>{}}={}){
 if(!THREE||!root||!registry)throw new Error('L00 requires the shared A-01 runtime');
 const group=new THREE.Group();group.name='A01-L00 · Пространство заботы и восстановления';root.add(group);
 const materials={
  floor:new THREE.MeshStandardMaterial({color:0xe6e9e4,roughness:.82}),
  shell:new THREE.MeshStandardMaterial({color:0xf0f3ef,roughness:.62,metalness:.08}),
  glass:new THREE.MeshPhysicalMaterial({color:0x9ecbd0,roughness:.16,metalness:.12,transparent:true,opacity:.30,side:THREE.DoubleSide,depthWrite:false,clearcoat:.7}),
  frame:new THREE.MeshStandardMaterial({color:0x26363b,roughness:.32,metalness:.68}),
  trim:new THREE.MeshStandardMaterial({color:0xb98b50,roughness:.38,metalness:.42}),
  wood:new THREE.MeshStandardMaterial({color:0xc49b72,roughness:.82}),
  white:new THREE.MeshStandardMaterial({color:0xf7f8f4,roughness:.48}),
  green:new THREE.MeshStandardMaterial({color:0x719b82,roughness:.78}),
  blue:new THREE.MeshStandardMaterial({color:0x659bb2,roughness:.48,metalness:.12}),
  dark:new THREE.MeshStandardMaterial({color:0x34444a,roughness:.54,metalness:.25}),
  light:new THREE.MeshStandardMaterial({color:0xfafbf8,roughness:.5})
 };
 const ids=[
  ['A01-L00-D01','Стойка приветствия','Общественная навигация','welcome','Открытая стойка приветствия, первой навигации и помощи с маршрутом.'],
  ['A01-L00-D02','Станция вкусов','Вода и напитки','hydration','Бесплатная питьевая вода и опциональные питательные стаканчики.'],
  ['A01-L00-D03','Общий стол','Общее питание','nutrition-lounge','Общее пространство питания. Меню, безопасность продуктов и снабжение требуют отдельной проработки.'],
  ['A01-L00-D04','Свободные санитарные комнаты','Санитарная инфраструктура','restrooms','Универсальные общественные туалеты. Внутри санитарных помещений камеры не предусматриваются.'],
  ['A01-L00-D05','Семейная и заботливая комната','Семейная зона','family-care','Приватная семейная комната для ухода за ребёнком, переодевания и спокойного восстановления.'],
  ['A01-L00-D06','Душевые и раздевальные','Гигиена и восстановление','showers','Бесплатные душевые и раздевалки с безопасными маршрутами и отдельными приватными зонами.'],
  ['A01-L00-D07','Тихая гостиная','Отдых и общение','quiet-lounge','Общая тихая гостиная для отдыха и общения.'],
  ['A01-L00-D08','Зал бесплатного отдыха','Бесплатный отдых','rest-hall','Бесплатное пространство отдыха со свободными креслами и открытыми нишами.'],
  ['A01-L00-D09','Комнаты тишины','Тихая зона','calm-rooms','Тихие помещения с низкой сенсорной нагрузкой для спокойного пребывания.'],
  ['A01-L00-D10','Гардероб заботы и шкафчики','Гостевой комплект','comfort-wardrobe-lockers','Добровольный личный комплект одежды гостя. Выданный комплект остаётся у человека.'],
  ['A01-L00-D11','Пункт первой помощи','Помощь посетителям','first-aid','Точка первой помощи и поддержки посетителей; состав услуг и требования к персоналу уточняются.'],
  ['A01-L00-D12','Сервисная и санитарная команда','Эксплуатация','operations','Служебная зона персонала и операционной поддержки. Доступ посетителей регулируется.']
 ];
 const inner=5.08,outer=6.98,half=Math.PI/12-.07,yLevel=.65,baseY=.10,height=.98,wallBottom=.13,wallHeight=.70;
 function mesh(parent,geo,mat,pos=[0,0,0],name=''){
  const o=new THREE.Mesh(geo,mat);o.position.set(...pos);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
 }
 function curvedFootprint(r0,r1,a,depth){
  const shape=new THREE.Shape(),steps=20;
  for(let i=0;i<=steps;i++){const t=-a+2*a*i/steps,x=r1*Math.cos(t),z=r1*Math.sin(t);if(i===0)shape.moveTo(x,z);else shape.lineTo(x,z);}
  for(let i=steps;i>=0;i--){const t=-a+2*a*i/steps;shape.lineTo(r0*Math.cos(t),r0*Math.sin(t));}
  shape.closePath();const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.018,bevelThickness:.014,curveSegments:10});g.rotateX(-Math.PI/2);return g;
 }
 function arcWall(parent,radius,bottom,h,a0,a1,mat){
  const span=Math.max(.001,a1-a0),segments=Math.max(10,Math.ceil(radius*span*30));
  const g=new THREE.CylinderGeometry(radius,radius,h,segments,1,true,Math.PI/2-a1,span);
  return mesh(parent,g,mat,[0,bottom+h/2,0],'Дуговая стена');
 }
 function register(id,object,name,description,position,category='Модуль',facts=[]){
  object.traverse(o=>{if(o.isMesh)o.userData.registryId=id;});
  object.userData.registryId=id;
  registry.set(id,{id,object,meta:{status:'Concept',name,description,category,position,facts:[['Spatial ID',id],['Уровень','L00'],['Статус модели','CONCEPT'],...facts]}});
 }
 function addFixture(parent,kind){
  const add=(geo,mat,pos,name)=>mesh(parent,geo,mat,pos,name);
  const box=(w,h,d,mat,pos,name)=>add(new THREE.BoxGeometry(w,h,d),mat,pos,name);
  if(kind==='welcome'){
   box(.46,.72,.36,materials.white,[5.92,.52,0],'Стойка навигации');
   box(.48,.035,.38,materials.trim,[5.92,.90,0],'Столешница стойки');
   box(.32,.25,.035,materials.dark,[5.92,.73,.19],'Экран приветствия');
  }else if(kind==='hydration'){
   box(.44,.76,.42,materials.white,[5.95,.52,0],'Станция воды');
   for(let i=0;i<2;i++)add(new THREE.CylinderGeometry(.07,.07,.18,16),materials.blue,[5.83+i*.23,.98,0],'Дозатор напитка');
   box(.30,.22,.025,materials.dark,[5.95,.72,.22],'Панель станции');
  }else if(kind==='nutrition-lounge'){
   add(new THREE.CylinderGeometry(.32,.32,.09,32),materials.wood,[5.95,.56,0],'Общий стол');
   for(let i=0;i<4;i++){const a=i*Math.PI/2;box(.22,.42,.22,materials.white,[5.95+Math.cos(a)*.52,.31,Math.sin(a)*.52],'Стул');}
  }else if(kind==='restrooms'||kind==='family-care'||kind==='showers'){
   box(.40,.60,.34,materials.white,[5.92,.48,0],'Санитарный или приватный блок');
   box(.30,.08,.25,materials.blue,[5.92,.82,0],'Маркер функции');
   for(let i=0;i<2;i++)box(.10,.46,.035,materials.trim,[5.72+i*.40,.43,.19],'Дверная стойка');
  }else if(kind==='quiet-lounge'||kind==='rest-hall'||kind==='calm-rooms'){
   box(.68,.16,.32,materials.green,[5.9,.35,0],'Мягкая скамья');
   box(.68,.08,.32,materials.white,[5.9,.47,0],'Подушка');
   for(let i=0;i<2;i++)box(.12,.58,.12,materials.green,[5.64+i*.52,.29,-.22],'Перегородка');
  }else if(kind==='comfort-wardrobe-lockers'){
   box(.64,.78,.34,materials.wood,[5.88,.55,0],'Гардероб заботы');
   for(let i=0;i<4;i++)box(.13,.72,.025,materials.trim,[5.64+i*.16,.55,.18],'Фасад шкафчика');
  }else if(kind==='first-aid'){
   box(.56,.66,.34,materials.white,[5.9,.49,0],'Пункт первой помощи');
   box(.26,.045,.025,materials.green,[5.9,.68,.19],'Маркер первой помощи');
   box(.06,.24,.025,materials.green,[5.9,.68,.20],'Знак первой помощи');
  }else{
   box(.62,.72,.42,materials.dark,[5.9,.52,0],'Сервисный шкаф');
   box(.40,.20,.025,materials.blue,[5.9,.78,.22],'Панель обслуживания');
  }
 }
 const floor=mesh(group,curvedFootprint(inner-.08,outer+.08,half+.012,.105),materials.floor,[0,yLevel,0],'Плита L00');
 floor.userData.decorative=true;
 const gallery=mesh(group,new THREE.RingGeometry(3.78,4.88,96,1),materials.floor,[0,yLevel+.015,0],'Внутренняя галерея L00');gallery.rotation.x=-Math.PI/2;gallery.userData.decorative=true;
 for(const [id,name,description,kind,detail] of ids){
  const index=Number(id.slice(-2))-1,angle=index*Math.PI/6;
  const unit=new THREE.Group();unit.name=id;unit.position.y=yLevel;unit.rotation.y=-angle;group.add(unit);
  const shell=new THREE.Group();shell.name='Сборка оболочки';unit.add(shell);
  const base=mesh(shell,curvedFootprint(inner-.075,outer+.055,half+.010,.105),materials.dark,[0,.018,0],'Несущий пол дольки');
  const roof=mesh(shell,curvedFootprint(inner-.045,outer+.045,half+.006,.085),materials.white,[0,.99,0],'Потолочная плита дольки');roof.userData.cutaway=true;
  arcWall(shell,outer-.055,wallBottom,wallHeight,-half,half,materials.glass);
  const sideMat=materials.shell.clone();
  for(const sign of [-1,1]){
   const a=sign*half,mid=(inner+outer)/2;
   const side=mesh(shell,new THREE.BoxGeometry(outer-inner,wallHeight,.075),sideMat,[mid*Math.cos(a),wallBottom+wallHeight/2,mid*Math.sin(a)],sign<0?'Левая радиальная перегородка':'Правая радиальная перегородка');
   side.rotation.y=-a;
  }
  const frameMat=materials.frame;
  const innerWallLeft=arcWall(shell,inner+.018,wallBottom,wallHeight,-half,-portalHalf,sideMat);
  const innerWallRight=arcWall(shell,inner+.018,wallBottom,wallHeight,portalHalf,half,sideMat);
  innerWallLeft.name='Левая часть внутренней стены';innerWallRight.name='Правая часть внутренней стены';
  innerWallLeft.userData.cutaway=true;innerWallRight.userData.cutaway=true;
  const portalWidth=.52,portalHalf=portalWidth/(2*inner);
  for(const a of [-portalHalf,portalHalf]){
   const post=mesh(shell,new THREE.BoxGeometry(.055,wallHeight,.07),frameMat,[(inner+.02)*Math.cos(a),wallBottom+wallHeight/2,(inner+.02)*Math.sin(a)],'Косяк входа');post.rotation.y=-a;
  }
  const railPoints=[];for(let i=0;i<=16;i++){const a=-half+2*half*i/16;railPoints.push(new THREE.Vector3((outer-.055)*Math.cos(a),.84,(outer-.055)*Math.sin(a)));}
  const rail=mesh(shell,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPoints),32,.025,6,false),frameMat,[0,0,0],'Верхняя дуга фасада');
  for(let n=1;n<5;n++){const a=-half+2*half*n/5,r=outer-.055;const mullion=mesh(shell,new THREE.BoxGeometry(.035,wallHeight,.035),frameMat,[r*Math.cos(a),wallBottom+wallHeight/2,r*Math.sin(a)],'Стойка панорамного фасада');mullion.rotation.y=-a;}
  const door=mesh(shell,new THREE.BoxGeometry(.045,.70,.38),materials.dark,[inner+.035,.49,0],'Входная дверь');
  door.rotation.y=Math.PI/2;
  addFixture(unit,kind);
  const center=(inner+outer)/2,worldPos=[center*Math.cos(angle),yLevel+.55,center*Math.sin(angle)];
  register(id,unit,name,detail,worldPos,'Модуль',[['Функция',kind],['Площадь','TBD'],['Инженерный профиль','TBD']]);
 }
 const route=mesh(group,new THREE.TorusGeometry(4.34,.025,6,128),materials.trim,[0,yLevel+.11,0]);route.rotation.x=Math.PI/2;route.userData.decorative=true;
 const waste=new THREE.Group();waste.name='A01-WASTE-L00';waste.position.set(-6.1,yLevel,0);group.add(waste);
 mesh(waste,new THREE.BoxGeometry(.74,.88,.66),materials.dark,[0,.48,0],'Закрытый сервисный узел');
 for(let i=0;i<4;i++){const x=(i-1.5)*.15;mesh(waste,new THREE.BoxGeometry(.12,.38,.42),[materials.green,materials.blue,materials.trim,materials.white][i],[x,.40,.04],'Раздельная кассета');}
 register('A01-WASTE-L00',waste,'Сервисная долька сортировки · L00','Концептуальный закрытый узел сортировки и временного хранения отходов. Отдельный грузовой маршрут и регламент требуют инженерной проработки.',[-6.1,yLevel+.5,0],'Инженерный узел',[['Маршрут','Служебный'],['Статус','CONCEPT']]);
 const routeMeta=new THREE.Group();routeMeta.position.set(0,yLevel,0);group.add(routeMeta);
 const routeMarker=mesh(routeMeta,new THREE.TorusGeometry(4.35,.035,6,96),materials.blue,[0,.13,0]);routeMarker.rotation.x=Math.PI/2;
 register('A01-ST-L00-01',routeMeta,'Галерея заботы','Общественная галерея L00: вода, отдых, гигиена, помощь и навигация.',[0,yLevel+.2,0],'Маршрут',[['Тип','Общественная галерея']]);
 const serviceRoute=mesh(group,new THREE.TorusGeometry(7.35,.018,5,128),materials.trim,[0,yLevel+.02,0]);serviceRoute.rotation.x=Math.PI/2;
 const serviceGroup=new THREE.Group();serviceGroup.position.set(0,yLevel,0);group.add(serviceGroup);
 register('A01-ST-L00-02',serviceGroup,'Служебный контур L00','Концептуальный отдельный маршрут пополнения запасов, уборки и работы персонала. Не является подтверждённым инженерным проектом.',[0,yLevel+.1,0],'Маршрут',[['Тип','Служебный маршрут']]);
 const info={id:'l00',title:'L00 · Пространство заботы',moduleCount:12,spatialIds:ids.map(x=>x[0]),status:'concept'};
 invalidate();
 return {apiVersion:'a01-scene-v1',id:'l00',group,info,dispose(){}};
}
