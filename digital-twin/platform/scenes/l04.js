// A-01 L04 control, intelligence and research level adapter.
// Source-derived concept geometry only. No engineering or performance values are verified.
export function createL04Level({THREE,root,registry,invalidate=()=>{},yLevel=6.95}={}){
 if(!THREE||!root||!registry)throw new Error('L04 requires the shared A-01 runtime');
 const group=new THREE.Group();group.name='A01-L04 · Управление и интеллект';root.add(group);
 const M={
  floor:new THREE.MeshStandardMaterial({color:0xe8eceb,roughness:.78}),
  shell:new THREE.MeshStandardMaterial({color:0xf5f6f3,roughness:.52,metalness:.08}),
  glass:new THREE.MeshPhysicalMaterial({color:0x9fc7d0,roughness:.18,metalness:.12,transparent:true,opacity:.25,side:THREE.DoubleSide,depthWrite:false,clearcoat:.7}),
  frame:new THREE.MeshStandardMaterial({color:0x34444b,roughness:.32,metalness:.62}),
  gold:new THREE.MeshStandardMaterial({color:0xb99763,roughness:.36,metalness:.48}),
  white:new THREE.MeshStandardMaterial({color:0xfafbf8,roughness:.42}),
  dark:new THREE.MeshStandardMaterial({color:0x27373e,roughness:.46,metalness:.28}),
  screen:new THREE.MeshStandardMaterial({color:0x315c67,emissive:0x173b43,emissiveIntensity:.35,roughness:.25,metalness:.1}),
  blue:new THREE.MeshStandardMaterial({color:0x799eaa,roughness:.5}),
  wood:new THREE.MeshStandardMaterial({color:0xb99570,roughness:.72}),
  green:new THREE.MeshStandardMaterial({color:0x789b80,roughness:.86}),
  fabric:new THREE.MeshStandardMaterial({color:0xd8ddd9,roughness:.94})
 };
 const inner=5.08,outer=6.98,half=Math.PI/12-.07;
 const modules=[
  ['A01-L04-D01','Башня управления','Управление / контролируемый доступ','control','Концептуальная диспетчерская и координационная зона. Состав смен, сценарии управления, резервирование и требования безопасности TBD.'],
  ['A01-L04-D02','Центр Евы','Цифровая инфраструктура / контролируемый доступ','eva','Концептуальное пространство цифрового ядра Евы, операторских интерфейсов и навигации. Архитектура вычислений, охлаждение, питание и защита TBD.'],
  ['A01-L04-D03','Обзорная площадка','Общественная зона с регулируемым доступом','view','Общая обзорная зона. Несущая способность, ограждения, доступность, ветровые и эвакуационные требования не рассчитаны.'],
  ['A01-L04-D04','Офисный блок 01','Офис / рабочее пространство','office','Рабочий модуль команды. Число рабочих мест, площадь и акустические параметры TBD.'],
  ['A01-L04-D05','Лаборатория 01','Исследовательская / контролируемый доступ','lab','Исследовательский модуль без закреплённой специализации. Оборудование, вещества, вытяжка и режим доступа TBD.'],
  ['A01-L04-D06','Офисный блок 02','Офис / рабочее пространство','office','Рабочий модуль команды. Число рабочих мест, площадь и акустические параметры TBD.'],
  ['A01-L04-D07','Учебная студия','Обучение / общая зона','studio','Общая учебная и презентационная зона. Вместимость, акустика, AV-система и доступность TBD.'],
  ['A01-L04-D08','Офисный блок 03','Офис / рабочее пространство','office','Рабочий модуль команды. Число рабочих мест, площадь и акустические параметры TBD.'],
  ['A01-L04-D09','Технологическая мастерская','Мастерская / контролируемый доступ','workshop','Концептуальная мастерская для прототипирования и обслуживания. Станки, пылеудаление, шум, пожарная и электрическая безопасность TBD.'],
  ['A01-L04-D10','Коворкинг','Рабочее пространство','cowork','Общая гибкая рабочая зона. Вместимость, сценарии бронирования и акустика TBD.'],
  ['A01-L04-D11','Офисный блок 04','Офис / рабочее пространство','office','Рабочий модуль команды. Число рабочих мест, площадь и акустические параметры TBD.'],
  ['A01-L04-D12','Лаборатория 02','Исследовательская / контролируемый доступ','lab','Исследовательский модуль без закреплённой специализации. Оборудование, вещества, вытяжка и режим доступа TBD.']
 ];
 function mesh(parent,geo,mat,pos=[0,0,0],name=''){const o=new THREE.Mesh(geo,mat);o.position.set(...pos);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function box(parent,w,h,d,mat,pos,name){return mesh(parent,new THREE.BoxGeometry(w,h,d),mat,pos,name);}
 function cylinder(parent,rTop,rBottom,h,mat,pos,name,n=16){return mesh(parent,new THREE.CylinderGeometry(rTop,rBottom,h,n),mat,pos,name);}
 function sectorGeometry(r0,r1,a,depth){
  const s=new THREE.Shape(),steps=20;
  for(let i=0;i<=steps;i++){const t=-a+2*a*i/steps,x=r1*Math.cos(t),z=r1*Math.sin(t);if(!i)s.moveTo(x,z);else s.lineTo(x,z);}
  for(let i=steps;i>=0;i--){const t=-a+2*a*i/steps;s.lineTo(r0*Math.cos(t),r0*Math.sin(t));}
  s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:1,bevelSize:.016,bevelThickness:.012,curveSegments:10});g.rotateX(-Math.PI/2);return g;
 }
 function register(id,obj,name,description,pos,category,facts=[]){
  obj.traverse(o=>{if(o.isMesh)o.userData.registryId=id;});obj.userData.registryId=id;
  registry.set(id,{id,object:obj,meta:{status:'Concept',name,description,category,position:pos,facts:[['Spatial ID',id],['Уровень','L04'],['Статус модели','CONCEPT'],...facts]}});
 }
 function screen(parent,x,y,z,w=.48,h=.30){const panel=box(parent,w,h,.035,M.dark,[x,y,z],'Операторский дисплей');box(parent,w*.91,h*.82,.012,M.screen,[x,y,z+.024],'Экран · условная графика');}
 function consoleDesk(parent,x,z,wide=false){
  const w=wide?1.0:.68;
  box(parent,w,.10,.42,M.dark,[x,.40,z],'Рабочая консоль');
  box(parent,w,.035,.42,M.gold,[x,.47,z],'Кромка консоли');
  screen(parent,x,.76,z-.11,wide?.38:.28,.22);
  box(parent,.06,.34,.06,M.frame,[x-w*.38,.19,z],'Опора консоли');
  box(parent,.06,.34,.06,M.frame,[x+w*.38,.19,z],'Опора консоли');
 }
 function rack(parent,x,z){
  box(parent,.30,.72,.36,M.dark,[x,.39,z],'Технологический шкаф · концепт');
  for(let n=0;n<4;n++){box(parent,.23,.055,.012,M.frame,[x,.18+n*.15,z+.19],'Фронтальная панель');box(parent,.035,.018,.014,M.green,[x-.07,.18+n*.15,z+.205],'Индикатор состояния');}
 }
 function table(parent,x,z,w=.62){
  box(parent,w,.07,.42,M.wood,[x,.46,z],'Рабочий стол');
  for(const dx of [-w*.42,w*.42])box(parent,.045,.42,.045,M.frame,[x+dx,.22,z],'Опора стола');
  box(parent,.34,.025,.26,M.white,[x,.51,z],'Рабочая поверхность');
 }
 // Main floor, inner circulation and outer control gallery.
 const slab=mesh(group,new THREE.RingGeometry(4.78,7.30,96),M.floor,[0,yLevel,0],'Плита L04');slab.rotation.x=-Math.PI/2;slab.userData.decorative=true;
 const edge=mesh(group,new THREE.TorusGeometry(7.28,.055,8,96),M.gold,[0,yLevel+.12,0],'Кромка L04');edge.userData.decorative=true;
 const innerWalk=mesh(group,new THREE.RingGeometry(4.02,4.78,96),M.white,[0,yLevel+.035,0],'Галерея управления');innerWalk.rotation.x=-Math.PI/2;innerWalk.userData.decorative=true;
 const outerWalk=mesh(group,new THREE.RingGeometry(6.98,7.22,96),M.blue,[0,yLevel+.035,0],'Внешняя техническая галерея');outerWalk.rotation.x=-Math.PI/2;outerWalk.userData.decorative=true;
 for(let i=0;i<modules.length;i++){
  const [id,name,kindLabel,kind,description]=modules[i],angle=Math.PI/12+i*Math.PI/6;
  const unit=new THREE.Group();unit.name=id;unit.position.y=yLevel;unit.rotation.y=-angle;group.add(unit);
  const shell=new THREE.Group();shell.name='Секторная оболочка';unit.add(shell);
  mesh(shell,sectorGeometry(inner-.07,outer+.055,half+.008,.105),M.dark,[0,.018,0],'Основание сектора');
  const roof=mesh(shell,sectorGeometry(inner-.045,outer+.04,half+.005,.07),M.white,[0,1.12,0],'Потолочная плита');roof.userData.cutaway=true;
  // Outer glazed wall and radial opaque partitions.
  const outerMid=(inner+outer)/2;
  for(let n=0;n<18;n++){
   const a=-half+2*half*n/18,da=2*half/18;
   const p1=new THREE.Vector3(outer*Math.cos(a),.16,outer*Math.sin(a));
   const p2=new THREE.Vector3(outer*Math.cos(a+da),.16,outer*Math.sin(a+da));
   const mid=p1.clone().add(p2).multiplyScalar(.5),len=p1.distanceTo(p2);
   const pane=box(shell,len,.78,.045,M.glass,[mid.x,.56,mid.z],'Панель фасадного остекления');pane.rotation.y=Math.PI/2-a-da/2;
   const mullion=box(shell,.035,.84,.07,M.frame,[outerMid*Math.cos(a),.56,outerMid*Math.sin(a)],'Фасадный импост');mullion.rotation.y=-a;
  }
  for(const sign of [-1,1]){const a=sign*half;const wall=box(shell,outer-inner,.88,.075,M.shell,[outerMid*Math.cos(a),.56,outerMid*Math.sin(a)],'Радиальная перегородка');wall.rotation.y=-a;}
  const doorHalf=.31/inner;
  for(const [a0,a1] of [[-half,-doorHalf],[doorHalf,half]]){
   const mid=(a0+a1)/2,len=inner*(a1-a0);
   const wall=box(shell,len,.88,.075,M.shell,[inner*Math.cos(mid),.56,inner*Math.sin(mid)],'Внутренняя стена входного проёма');wall.rotation.y=Math.PI/2-mid;
  }
  for(const a of [-doorHalf,doorHalf]){const post=box(shell,.055,.88,.07,M.frame,[(inner+.02)*Math.cos(a),.56,(inner+.02)*Math.sin(a)],'Стойка входного проёма');post.rotation.y=-a;}
  // Functional silhouettes by room type.
  if(kind==='control'){
   consoleDesk(unit,5.78,-.12,true);consoleDesk(unit,6.30,.52,false);rack(unit,5.55,.62);
   cylinder(unit,.42,.42,.08,M.gold,[5.95,.12,-.72],'Координационная платформа',32);
  }else if(kind==='eva'){
   cylinder(unit,.42,.42,.10,M.dark,[5.95,.14,0],'Центральный вычислительный пост',32);
   cylinder(unit,.29,.29,.18,M.gold,[5.95,.27,0],'Световое кольцо интерфейса',32);
   for(let n=0;n<4;n++){const a=n*Math.PI/2;const x=5.95+Math.cos(a)*.78,z=Math.sin(a)*.78;consoleDesk(unit,x,z,false);}
   rack(unit,5.42,.72);rack(unit,6.38,.72);
   cylinder(unit,.055,.055,.48,M.green,[5.95,.68,0],'Световой маркер Евы',16);
  }else if(kind==='view'){
   const plinth=cylinder(unit,.66,.66,.09,M.white,[5.98,.13,0],'Площадка обзора',48);plinth.userData.decorative=true;
   for(let n=0;n<7;n++){const a=-.9+n*.3;const x=5.98+Math.cos(a)*.9,z=Math.sin(a)*.9;box(unit,.12,.06,.12,M.green,[x,.18,z],'Озеленение площадки');}
   for(let n=0;n<5;n++){const a=-half+2*half*n/4;const x=6.75*Math.cos(a),z=6.75*Math.sin(a);box(unit,.035,.55,.035,M.frame,[x,.43,z],'Стойка ограждения');}
  }else if(kind==='office'||kind==='cowork'){
   table(unit,5.72,-.18,.62);table(unit,6.30,.46,.62);
   for(const z of [-.48,.68])box(unit,.38,.34,.36,M.fabric,[5.72,.19,z],'Рабочее кресло');
   if(kind==='cowork')table(unit,6.22,-.52,.74);
  }else if(kind==='lab'){
   table(unit,5.72,-.15,.78);table(unit,6.30,.48,.54);rack(unit,5.48,.72);
   for(let n=0;n<3;n++){const x=5.52+n*.34;box(unit,.13,.24,.13,M.blue,[x,.62,-.15],'Лабораторный прибор · условный');cylinder(unit,.055,.055,.16,M.white,[x,.82,-.15],'Колба · условная',12);}
  }else if(kind==='studio'){
   box(unit,.92,.10,.38,M.dark,[5.95,.42,-.20],'Стол преподавателя');
   screen(unit,5.95,1.02,-.52,.72,.42);
   for(let row=0;row<2;row++)for(let col=0;col<2;col++){const x=5.62+col*.66,z=.38+row*.48;box(unit,.42,.07,.28,M.wood,[x,.38,z],'Учебный стол');box(unit,.28,.34,.28,M.fabric,[x,.18,z+.25],'Стул');}
  }else if(kind==='workshop'){
   table(unit,5.92,-.16,.9);rack(unit,5.48,.62);rack(unit,6.38,.62);
   box(unit,.42,.28,.34,M.blue,[5.95,.66,-.16],'Прототипный стенд · условный');
  }
  const c=(inner+outer)/2,pos=[c*Math.cos(angle),yLevel+.54,c*Math.sin(angle)];
  register(id,unit,name,description,pos,'Модуль L04',[['Функция',kindLabel],['Площадь','TBD'],['Оборудование','Иллюстративные модели'],['Инженерный профиль','TBD'],['Физический статус','Не построен']]);
 }
 // Route overlays correspond to source route catalogue.
 const gallery=mesh(group,new THREE.TorusGeometry(4.40,.032,6,128),M.gold,[0,yLevel+.10,0],'Галерея управления · маршрут');gallery.rotation.x=Math.PI/2;
 register('A01-ST-L04-01',gallery,'Галерея управления','Общественный переход к обзорной площадке и контролируемым точкам доступа башни управления и Центра Евы. Пропускная способность и доступность не рассчитаны.',[0,yLevel+.12,0],'Маршрут',[['Тип','Внутренняя галерея'],['Связи','Обзорная площадка · Центр Евы · Башня управления']]);
 const pts=[new THREE.Vector3(4.8,yLevel+.10,4.8),new THREE.Vector3(5.5,yLevel+.10,5.45),new THREE.Vector3(6.1,yLevel+.10,6.0),new THREE.Vector3(6.8,yLevel+.10,6.7)];
 const service=mesh(group,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,.035,6,false),M.blue,[0,0,0],'Технический контур · маршрут');
 register('A01-ST-L04-02',service,'Технический контур','Концептуальная служебная связь для обслуживания инженерных зон и доступа персонала. Не является подтверждённым маршрутом эвакуации или инженерным проектом.',[5.8,yLevel+.12,5.8],'Маршрут',[['Тип','Служебный маршрут'],['Связи','Башня управления · технические зоны']]);
 const info={id:'l04',title:'L04 · Управление и интеллект',moduleCount:12,spatialIds:modules.map(x=>x[0]),routes:['A01-ST-L04-01','A01-ST-L04-02'],status:'concept'};
 invalidate();return {apiVersion:'a01-scene-v1',id:'l04',group,info,dispose(){}};
}
