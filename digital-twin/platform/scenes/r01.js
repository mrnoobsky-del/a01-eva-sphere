export function createR01Scene(ctx={}){
 const {THREE,root,registry,invalidate=()=>{}}=ctx;
 if(!THREE||!root||!registry)throw new Error('R-01 requires the shared A-01 platform context');
 const room=new THREE.Group();room.name='scene-r01-genkan';root.add(room);
 const systems=new THREE.Group();systems.name='r01-schematic-systems';systems.visible=false;root.add(systems);
 const mat=(color,roughness=.78,metalness=.03,extra={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
 const M={
  floor:mat(0xd9cfc0,.88),tile:mat(0x7d898b,.72),wall:mat(0xf5f5ef,.84,0,{side:THREE.DoubleSide}),
  wood:mat(0xc59c70),woodLight:mat(0xe0c9a8),darkWood:mat(0x79604d),metal:mat(0x89979a,.32,.65),
  white:mat(0xf7f9f6,.3,.05,{clearcoat:.5}),glass:mat(0xa9d3d7,.14,.05,{transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}),
  green:mat(0x5d9e84,.58),fabric:mat(0x9daea5,.92),violet:mat(0x7774c8,.45,.15),blue:mat(0x5ba4c7,.42,.15),
  gold:mat(0xc69a52,.42,.4),black:mat(0x27363b,.48,.24)
 };
 const records=new Map();
 function box(name,size,pos,material,key,parent=room){
  const o=new THREE.Mesh(new THREE.BoxGeometry(...size),material);o.name=name;o.position.set(...pos);o.castShadow=true;o.receiveShadow=true;
  if(key){o.userData.registryId=key;o.userData.sceneId='r01';if(!records.has(key))records.set(key,o);}
  parent.add(o);return o;
 }
 function cylinder(name,rt,rb,h,pos,material,key,parent=room){
  const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,20),material);o.name=name;o.position.set(...pos);o.castShadow=true;o.receiveShadow=true;
  if(key){o.userData.registryId=key;o.userData.sceneId='r01';if(!records.has(key))records.set(key,o);}
  parent.add(o);return o;
 }
 function tube(name,points,radius,material){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  const o=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(24,points.length*8),radius,7,false),material);o.name=name;o.userData.decorative=true;systems.add(o);return o;
 }
 function label(text,pos,color){
  const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');
  g.fillStyle='rgba(249,252,250,.94)';g.strokeStyle='rgba(49,75,77,.16)';g.lineWidth=3;g.beginPath();g.roundRect(5,8,502,110,28);g.fill();g.stroke();
  g.fillStyle=color;g.font='600 31px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,65);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.position.set(...pos);s.scale.set(1.8,.45,1);s.renderOrder=20;s.userData.isLabel=true;root.add(s);
 }
 const grid=new THREE.GridHelper(11,22,0xb7c6c1,0xd8e0dc);grid.position.y=-.025;grid.material.transparent=true;grid.material.opacity=.32;grid.userData.decorative=true;root.add(grid);
 box('Основной пол',[4.5,.12,3],[0,-.02,0],M.floor,null);
 box('Пониженный пол genkan',[1.35,.10,1.32],[-1.48,-.12,-.78],M.tile,'A01-R01-GENKAN');
 box('Порог между грязной и чистой зонами',[.07,.14,1.32],[-.79,-.045,-.78],M.gold,'A01-R01-GENKAN');
 box('Задняя стена',[4.5,2.55,.12],[0,1.25,1.5],M.wall,null);
 box('Левая стена',[.12,2.55,3],[-2.25,1.25,0],M.wall,null);
 const rightWall=box('Правая стена',[.12,2.55,3],[2.25,1.25,0],M.wall,null);
 const lintel=box('Верхняя балка входного фасада',[4.5,.16,.13],[0,2.45,-1.5],M.white,null);
 const roof=box('Съёмная потолочная панель',[4.5,.11,3],[0,2.55,0],M.white,null);
 box('Панорамное окно жилой зоны',[2,1.22,.035],[1.18,1.34,1.425],M.glass,'A01-R01-DESK');
 box('Нижний подоконник',[2.02,.09,.14],[1.18,.72,1.43],M.woodLight,null);
 box('Верхняя рама окна',[2.02,.06,.09],[1.18,1.98,1.43],M.metal,null);
 // Genkan: shoe storage, changing bench and double entry boundary.
 box('Обувной шкаф',[.42,1.62,1],[-2,.83,-.75],M.wood,'A01-R01-GENKAN);
 box('Фасад обувного шкафа',[.035,1.42,.92],[-1.77,.83,-.75],M.woodLight,'A01-R01-GENKAN');
 for(let i=0;i<3;i++)box('Полка обувницы',[.35,.035,.91],[-1.78,.32+i*.42,-.75],M.darkWood,'A01-R01-GENKAN');
 box('Скамья для переобувания',[.5,.11,.94],[-1.48,.47,-.78],M.wood,'A01-R01-GENKAN');
 box('Мягкая подушка скамьи',[.46,.075,.88],[-1.48,.56,-.78],M.fabric,'A01-R01-GENKAN');
 box('Шкаф верхней одежды',[.42,2.18,.62],[-2,1.09,.4],M.wood,'A01-R01-GENKAN');
 box('Дверца шкафа одежды',[.035,2,.58],[-1.77,1.09,.4],M.woodLight,'A01-R01-GENKAN');
 const rail=cylinder('Штанга для одежды',.025,.025,.52,[-1.95,1.84,.4],M.metal,'A01-R01-GENKAN');rail.rotation.z=Math.PI/2;
 for(let i=0;i<3;i++){const hanger=new THREE.Group();hanger.position.set(-2.03,1.73,.17+i*.17);room.add(hanger);const h=new THREE.Mesh(new THREE.TorusGeometry(.07,.012,6,14,Math.PI),M.gold);h.rotation.z=Math.PI;h.position.y=.02;hanger.add(h);box('Плечики',[.22,.025,.025],[0,-.08,0],M.woodLight,'A01-R01-GENKAN',hanger);}
 const entryDoor=new THREE.Group();entryDoor.name='r01-entry-door-hinge';entryDoor.position.set(-1.36,0,-1.915);room.add(entryDoor);
 box('Наружное дверное полотно',[.09,2.16,.93],[0,1.08,.465],M.black,'A01-R01-PORTAL',entryDoor);
 box('Ручка двери',[.025,.16,.035],[.04,1.06,.91],M.gold,'A01-R01-PORTAL',entryDoor);
 const partition=box('Внутренняя раздвижная перегородка',[.045,2.2,.93],[-.52,1.1,-.78],M.glass,'A01-R01-GENKAN');
 box('Верхняя направляющая перегородки',[.07,.06,1],[-.52,2.24,-.78],M.metal,'A01-R01-GENKAN');
 // Optional wet pod, kitchen and transformable living furniture.
 box('Санузел-модуль · оболочка',[1.34,2.35,1.5],[-1.53,1.18,.76],M.glass,'A01-R01-WET');
 box('Душевой поддон',[1.08,.10,.88],[-1.62,.08,1.02],M.tile,'A01-R01-WET');
 box('Душевой экран',[.035,2.05,.9],[-.97,1.10,1.02],M.glass,'A01-R01-WET');
 cylinder('Душевое сиденье',.16,.16,.06,[-1.78,.17,1.27],M.woodLight,'A01-R01-WET');
 box('Унитаз · компактный',[.42,.42,.62],[-1.98,.25,.25],M.white,'A01-R01-WET');
 cylinder('Чаша унитаза',.19,.23,.09,[-1.98,.48,.25],M.white,'A01-R01-WET');
 box('Раковина санузла',[.48,.10,.36],[-1.16,.86,.25],M.white,'A01-R01-WET');
 cylinder('Смеситель санузла',.025,.025,.28,[-1.15,1.02,.37],M.metal,'A01-R01-WET');
 box('Кухонный нижний модуль',[1.6,.76,.58],[-.05,.41,1.18],M.wood,'A01-R01-KITCHEN');
 box('Столешница кухни',[1.66,.08,.66],[-.05,.82,1.15],M.white,'A01-R01-KITCHEN');
 box('Фартук кухни',[1.62,.58,.035],[-.05,1.15,1.45],M.wall,'A01-R01-KITCHEN');
 box('Мойка кухни',[.48,.045,.34],[-.45,.88,1.08],M.metal,'A01-R01-KITCHEN');
 cylinder('Кран кухни',.025,.025,.30,[-.45,1.05,1.25],M.metal,'A01-R01-KITCHEN');
 box('Варочная панель',[.44,.045,.32],[.25,.89,1.08],M.black,'A01-R01-KITCHEN');
 box('Холодильный пенал',[.52,2.1,.62],[.92,1.05,1.12],M.white,'A01-R01-KITCHEN');
 box('Экран холодильника',[.30,.20,.025],[.92,1.73,.79],M.blue,'A01-R01-KITCHEN');
 box('Кровать-трансформер · основание',[.98,.17,1.88],[1.54,.48,-.08],M.wood,'A01-R01-BED');
 box('Матрас',[.92,.16,1.78],[1.54,.64,-.08],M.fabric,'A01-R01-BED');
 box('Подушка',[.74,.13,.34],[1.54,.78,.60],M.white,'A01-R01-BED');
 box('Мягкое изголовье',[.10,1.1,1.94],[2.12,1.15,-.08],M.wood,'A01-R01-BED');
 box('Настенный стол',[.78,.08,.53],[.62,.92,-1.18],M.woodLight,'A01-R01-DESK');
 box('Рабочая полка',[.78,.05,.16],[.62,1.48,-1.29],M.wood,'A01-R01-DESK');
 box('Кресло компактное',[.55,.18,.55],[.65,.34,-.56],M.fabric,'A01-R01-DESK');
 // Local service wall: air, energy, water and Eva interface.
 box('Инженерный шкаф · оболочка',[.56,2.28,.64],[-2,1.14,-.02],M.white,'A01-R01-AIR');
 box('Воздушный блок · лицевая панель',[.045,.52,.43],[-1.70,1.77,-.02],M.blue,'A01-R01-AIR');
 box('Кассета фильтра тонкой очистки',[.06,.38,.40],[-1.70,1.18,-.02],M.green,'A01-R01-AIR');
 box('Сорбционный картридж · опция',[.06,.25,.40],[-1.70,.76,-.02],M.violet,'A01-R01-AIR');
 box('Рекуператор · блок',[.26,.32,.40],[-1.98,1.78,-.02],M.metal,'A01-R01-AIR');
 box('Распределительный электрощит',[.08,.48,.44],[-1.72,1.28,-.02],M.violet,'A01-R01-ENERGY');
 box('Водяной фильтр',[.12,.42,.18],[-2.10,.60,-.20],M.blue,'A01-R01-WATER');
 cylinder('Фильтр питьевой воды',.075,.075,.32,[-1.90,.62,-.20],M.white,'A01-R01-WATER');
 box('Узел счётчика и отсечного клапана',[.20,.22,.20],[-1.92,.93,-.20],M.metal,'A01-R01-WATER');
 box('Датчик протечки',[.16,.035,.16],[-1.88,.05,-.02],M.blue,'A01-R01-WATER');
 box('Сенсорная панель Евы',[.035,.48,.33],[-1.68,1.67,-.88],M.black,'A01-R01-EVA');
 box('Экран Евы',[.018,.32,.25],[-1.655,1.69,-.88],M.green,'A01-R01-EVA');
 box('Световой индикатор статуса',[.025,.035,.16],[-1.64,1.42,-.88],M.gold,'A01-R01-EVA');
 cylinder('Кашпо',.18,.22,.28,[1.87,.14,1.05],M.woodLight,'A01-R01-PLANT');
 cylinder('Стебель растения',.025,.04,.58,[1.87,.55,1.05],M.green,'A01-R01-PLANT');
 for(let i=0;i<5;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),M.green);leaf.scale.set(1.7,.45,.65);leaf.position.set(1.87+Math.cos(i*1.26)*.16,.74+Math.sin(i*1.26)*.08,1.05+Math.sin(i*1.26)*.16);leaf.rotation.z=(i-2)*.18;leaf.userData.registryId='A01-R01-PLANT';leaf.userData.sceneId='r01';room.add(leaf);}
 // Color-coded lines are schematic only, not a coordinated installation drawing.
 const air=mat(0x49a999,.4,.1,{emissive:0x1a6b5f,emissiveIntensity:.28}),water=mat(0x4a9dca,.4,.1,{emissive:0x1e5d86,emissiveIntensity:.25}),heat=mat(0xd28f61,.4,.1,{emissive:0x75421f,emissiveIntensity:.22}),power=mat(0x9a83d9,.4,.1,{emissive:0x594c9e,emissiveIntensity:.24});
 tube('Приток воздуха',[[-1.85,2.3,-.02],[-1.3,2.28,.35],[-.4,2.28,.45],[.55,2.25,.65]],.028,air);
 tube('Вытяжка воздуха',[[-1.85,2.12,.18],[-1.25,2.12,.55],[-.5,2.10,.9],[-.15,2.10,1.35]],.024,air);
 tube('Питьевая вода',[[-2.1,.65,-.2],[-1.35,.65,.45],[-.85,.70,1.1],[-.45,.88,1.1]],.026,water);
 tube('Серая вода · схема',[[-.45,.24,1.1],[-.1,.2,.55],[-.9,.16,.05],[-1.45,.14,-.05]],.022,water);
 tube('Тепловой контур пола',[[1.9,.15,-1.15],[1.9,.14,-.55],[.95,.14,-.55],[.95,.14,.35],[-.55,.14,.35],[-.55,.14,-.55]],.027,heat);
 tube('Электропитание и данные',[[-1.7,1.5,-.02],[-1.55,1.9,-.25],[-1.45,2.1,-.8],[-1.25,1.8,-.88]],.022,power);
 const outline=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4.5,2.55,3)),new THREE.LineBasicMaterial({color:0x91a39e,transparent:true,opacity:.55}));outline.position.y=1.22;outline.userData.decorative=true;root.add(outline);
 label('GENKAN · ВХОД',[-1.15,2.65,-.76],'#9b773c');label('ЖИЛАЯ ЗОНА',[.72,2.70,-.05],'#4e806f');label('ИНЖЕНЕРНЫЙ ШКАФ',[-1.72,2.74,.2],'#4c7790');
 const meta={
  'A01-R01-GENKAN':{name:'Genkan · чистый вход',category:'Входная зона',description:'Японский принцип genkan: уличная обувь и одежда остаются у входа; тамбур отделён от чистой жилой зоны порогом и внутренней раздвижной перегородкой.',facts:[['Функция','Переобувание и хранение'],['Статус','CONCEPT'],['Размеры','TBD · условная 3D-геометрия']]},
  'A01-R01-PORTAL':{name:'Входная дверь R-01',category:'Портал',description:'Внешняя граница жилого модуля. Переход обратно к общей Сфере A-01. Выберите дверь, приблизьте камеру и нажмите кнопку возврата.',facts:[['Сценарий','Возврат в A-01'],['Статус','CONCEPT']],portal:{destination:'dome',label:'Вернуться в Сферу A-01',approachDistance:2.1,transitionText:'ВОЗВРАТ В ОБЩУЮ СФЕРУ',doorObject:entryDoor,openRotation:-1.28}},
  'A01-R01-WET':{name:'Санузел-модуль',category:'Влажная зона',description:'Опциональная конфигурация санитарного блока. Гидроизоляция, вытяжка, доступность, канализация и пожарные требования требуют отдельной проработки.',facts:[['Вариант','Опциональный'],['Расчёты','Не выполнены'],['Статус','CONCEPT']]},
  'A01-R01-KITCHEN':{name:'Компактная кухня',category:'Кухня',description:'Малая кухня с мойкой, индукционной панелью и холодильным пеналом. Вытяжка кухни должна проектироваться отдельно от общей рециркуляции жилого воздуха.',facts:[['Состав','Мойка · панель · холодильник'],['Вытяжка','Отдельная система · TBD']]},
  'A01-R01-BED':{name:'Кровать-трансформер',category:'Мебель',description:'Компактная спальная зона. Механизм трансформации и крепление должны быть разработаны как отдельный продуктовый узел.',facts:[['Режим','День / ночь'],['Механизм','TBD']]},
  'A01-R01-DESK':{name:'Рабочая зона',category:'Мебель',description:'Рабочая поверхность у окна; необходимо проверить свободный проход и доступность.',facts:[['Функция','Работа и дневное использование'],['Габариты','TBD']]},
  'A01-R01-AIR':{name:'Климатическая кассета',category:'HVAC',description:'Локальный интерфейс фильтрации и обработки воздуха. Расходы, шум, фильтры и балансировка рассчитываются в составе общей HVAC-системы.',facts:[['Датчики','Температура · RH · CO₂ · PM2.5'],['Воздуховоды','TBD'],['Статус','CONCEPT']]},
  'A01-R01-ENERGY':{name:'Электрический узел',category:'ENE',description:'Защищённое распределение и учёт в модуле. Основное накопление и резервирование остаются в общем энергетическом центре A-01.',facts:[['Интерфейс','POWER · DATA'],['Параметры','TBD · не рассчитаны']]},
  'A01-R01-WATER':{name:'Водяной узел',category:'WAT',description:'Учёт, питьевой фильтр, отсечной клапан и датчик протечки. Основная водоподготовка и обработка стоков остаются в общих инженерных помещениях.',facts:[['Интерфейсы','WATER · DRAIN'],['Расходы','TBD · не рассчитаны']]},
  'A01-R01-EVA':{name:'Панель Евы',category:'ICT / UX',description:'Интерфейс объясняет состояние среды и сценарии комфорта. Защитная автоматика и обязательные аварийные функции остаются независимыми от Евы.',facts:[['Роль','Информация и комфорт'],['Безопасность','Не является safety controller']]},
  'A01-R01-PLANT':{name:'Зелёный элемент',category:'Интерьер',description:'Декоративное озеленение; не заменяет вентиляцию, фильтрацию и контроль влажности.',facts:[['Роль','Интерьерный элемент'],['Статус','CONCEPT']]}
 };
 for(const [id,object] of records)registry.set(id,{id,object,meta:{status:'CONCEPT',...(meta[id]||{name:id,description:'Концептуальный компонент R-01.',facts:[]})}});
 let cutaway=true,systemsVisible=false,entryDoorOpen=false,partitionOpen=false;
 function setCutaway(value){cutaway=!!value;roof.visible=!cutaway;rightWall.visible=!cutaway;lintel.visible=true;invalidate();return cutaway;}
 function setSystems(value){systemsVisible=!!value;systems.visible=systemsVisible;invalidate();return systemsVisible;}
 function setEntryDoor(value){entryDoorOpen=!!value;entryDoor.rotation.y=entryDoorOpen?-1.28:0;invalidate();return entryDoorOpen;}
 function setPartition(value){partitionOpen=!!value;partition.position.z=partitionOpen?-1.72:-.78;invalidate();return partitionOpen;}
 function getWalkObstacles(){return [
  {minX:-2.18,maxX:-1.72,minZ:.05,maxZ:1.48},
  {minX:-1.76,maxX:-1.20,minZ:-1.26,maxZ:-.30},
  {minX:-.92,maxX:.82,minZ:.82,maxZ:1.48},
  {minX:1.02,maxX:2.18,minZ:-1.10,maxZ:.92},
  {minX:-.56,maxX:-.43,minZ:-1.25,maxZ:-.30,active:!partitionOpen}
 ];}
 return {apiVersion:'a01-scene-v1',id:'r01',title:'R-01 · Genkan Living',intro:'Компактная жилая долька с японским genkan, гибкой мебелью и локальными сервисными узлами. Крупная инженерия остаётся общей для Сферы Евы.',home:{target:[0,1.15,0],az:.78,pol:1.12,rad:8.4},list:[['A01-R01-GENKAN','Genkan · вход'],['A01-R01-PORTAL','Входная дверь · возврат'],['A01-R01-WET','Санузел · опция'],['A01-R01-KITCHEN','Кухня'],['A01-R01-BED','Кровать-трансформер'],['A01-R01-DESK','Рабочее место'],['A01-R01-AIR','Климатическая кассета'],['A01-R01-ENERGY','Электрический узел'],['A01-R01-WATER','Водяной узел'],['A01-R01-EVA','Панель Евы'],['A01-R01-PLANT','Зелёный элемент']],metrics:{spatialId:'A01-L03-D01',profile:'R-01',status:'CONCEPT',units:'Uncalibrated 3D units'},actions:{setCutaway,setSystems,setEntryDoor,setPartition},getWalkObstacles,getState(){return {cutaway,systemsVisible,entryDoorOpen,partitionOpen};},dispose(){systems.visible=false;setEntryDoor(false);setPartition(false);}};
}
