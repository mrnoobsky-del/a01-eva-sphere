// A-01 L03 residential and garden terrace adapter.
// Source-aligned concept geometry. Dimensions, occupancy and engineering remain unverified.
export function createL03Level({THREE,root,registry,invalidate=()=>{},yLevel=5.3}={}){
 if(!THREE||!root||!registry)throw new Error('L03 requires the shared A-01 runtime');
 const group=new THREE.Group();group.name='A01-L03 · Жильё и зелёная терраса';root.add(group);
 const M={
  floor:new THREE.MeshStandardMaterial({color:0xe9ece8,roughness:.84}),
  shell:new THREE.MeshStandardMaterial({color:0xf4f4ef,roughness:.58,metalness:.06}),
  glass:new THREE.MeshPhysicalMaterial({color:0xa9d4d7,roughness:.16,metalness:.08,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false,clearcoat:.65}),
  frame:new THREE.MeshStandardMaterial({color:0x344449,roughness:.34,metalness:.55}),
  trim:new THREE.MeshStandardMaterial({color:0xb58c58,roughness:.4,metalness:.35}),
  wood:new THREE.MeshStandardMaterial({color:0xb99570,roughness:.78}),
  white:new THREE.MeshStandardMaterial({color:0xfafaf6,roughness:.48}),
  green:new THREE.MeshStandardMaterial({color:0x609879,roughness:.82}),
  leaf:new THREE.MeshStandardMaterial({color:0x8eae83,roughness:.9}),
  blue:new THREE.MeshStandardMaterial({color:0x789eaa,roughness:.5}),
  dark:new THREE.MeshStandardMaterial({color:0x465459,roughness:.5}),
  fabric:new THREE.MeshStandardMaterial({color:0xd7d8d1,roughness:.96})
 };
 const inner=5.08,outer=6.98,half=Math.PI/12-.07;
 const modules=[
  ['A01-L03-D01','Апартаменты 01','Жилое пространство','home','Базовый жилой модуль. Планировка, площадь, приватность и инженерные подключения требуют отдельного проектирования.'],
  ['A01-L03-D02','Гостевые апартаменты 01','Гостевое размещение','guest','Модуль временного размещения гостей. Вместимость, доступность и сервисная модель TBD.'],
  ['A01-L03-D03','Апартаменты 02','Жилое пространство','home','Жилой модуль с гибкой планировкой; площадь и комплектация не утверждены.'],
  ['A01-L03-D04','Апартаменты 03','Жилое пространство','home','Жилой модуль с гибкой планировкой; площадь и комплектация не утверждены.'],
  ['A01-L03-D05','Зелёная терраса','Общее пространство','terrace','Общая открытая зелёная зона для жителей и гостей, не индивидуальное помещение.'],
  ['A01-L03-D06','Апартаменты 04','Жилое пространство','home','Жилой модуль с гибкой планировкой; площадь и комплектация не утверждены.'],
  ['A01-L03-D07','Гостевые апартаменты 02','Гостевое размещение','guest','Модуль временного размещения гостей. Вместимость, доступность и сервисная модель TBD.'],
  ['A01-L03-D08','Апартаменты 05','Жилое пространство','home','Жилой модуль с гибкой планировкой; площадь и комплектация не утверждены.'],
  ['A01-L03-D09','Апартаменты 06','Жилое пространство','home','Жилой модуль с гибкой планировкой; площадь и комплектация не утверждены.'],
  ['A01-L03-D10','Гостевые апартаменты 03','Гостевое размещение','guest','Модуль временного размещения гостей. Вместимость, доступность и сервисная модель TBD.'],
  ['A01-L03-D11','Общая гостиная','Общее пространство','lounge','Общая гостиная жителей и гостей. Режим доступа, акустика и эксплуатация TBD.'],
  ['A01-L03-D12','Апартаменты 07','Жилое пространство','home','Жилой модуль с гибкой планировкой; площадь и комплектация не утверждены.']
 ];
 function mesh(parent,geo,mat,pos=[0,0,0],name=''){const o=new THREE.Mesh(geo,mat);o.position.set(...pos);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function box(parent,w,h,d,mat,pos,name){return mesh(parent,new THREE.BoxGeometry(w,h,d),mat,pos,name);}
 function cylinder(parent,rTop,rBottom,h,mat,pos,name,n=16){return mesh(parent,new THREE.CylinderGeometry(rTop,rBottom,h,n),mat,pos,name);}
 function footprint(r0,r1,a,depth){
  const s=new THREE.Shape(),steps=20;
  for(let i=0;i<=steps;i++){const t=-a+2*a*i/steps,x=r1*Math.cos(t),z=r1*Math.sin(t);if(!i)s.moveTo(x,z);else s.lineTo(x,z);}
  for(let i=steps;i>=0;i--){const t=-a+2*a*i/steps;s.lineTo(r0*Math.cos(t),r0*Math.sin(t));}
  s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:1,bevelSize:.018,bevelThickness:.014,curveSegments:10});g.rotateX(-Math.PI/2);return g;
 }
 function arc(parent,r,b,h,a0,a1,mat){return mesh(parent,new THREE.CylinderGeometry(r,r,h,24,1,true,Math.PI/2-a1,a1-a0),mat,[0,b+h/2,0],'Дуговая оболочка');}
 function register(id,obj,name,description,pos,category='Жилой модуль',facts=[]){
  obj.traverse(o=>{if(o.isMesh)o.userData.registryId=id;});obj.userData.registryId=id;
  registry.set(id,{id,object:obj,meta:{status:'Concept',name,description,category,position:pos,facts:[['Spatial ID',id],['Уровень','L03'],['Статус модели','CONCEPT'],...facts]}});
 }
 function makeBed(parent,guest=false){
  box(parent,.92,.20,.66,M.white,[5.92,.24,-.18],'Кровать-трансформер · концепт');
  box(parent,.88,.12,.60,M.fabric,[5.92,.39,-.18],'Матрас');
  box(parent,.88,.20,.08,M.wood,[5.92,.50,-.49],'Изголовье');
  box(parent,.38,.46,.34,M.wood,[5.38,.25,.42],'Шкаф хранения');
  if(guest)box(parent,.42,.045,.32,M.blue,[6.36,.48,.38],'Полка гостевого комплекта');
 }
 function makeLounge(parent){
  box(parent,.86,.18,.40,M.fabric,[5.86,.27,-.15],'Диван');
  box(parent,.20,.38,.20,M.white,[5.43,.19,-.15],'Боковая опора дивана');
  box(parent,.20,.38,.20,M.white,[6.29,.19,-.15],'Боковая опора дивана');
  cylinder(parent,.28,.28,.07,M.wood,[5.92,.45,.52],'Стол гостиной',24);
  box(parent,.48,.06,.30,M.green,[5.92,.72,-.55],'Зелёная полка');
 }
 // Ring deck and quiet residential circulation.
 const slab=mesh(group,new THREE.RingGeometry(4.78,7.30,96),M.floor,[0,yLevel,0],'Плита L03');slab.rotation.x=-Math.PI/2;slab.userData.decorative=true;
 const edge=mesh(group,new THREE.TorusGeometry(7.28,.055,8,96),M.trim,[0,yLevel+.12,0],'Кромка уровня L03');edge.userData.decorative=true;
 const innerWalk=mesh(group,new THREE.RingGeometry(4.02,4.78,96),M.white,[0,yLevel+.035,0],'Жилая галерея');innerWalk.rotation.x=-Math.PI/2;innerWalk.userData.decorative=true;
 const outerWalk=mesh(group,new THREE.RingGeometry(6.98,7.22,96),M.green,[0,yLevel+.035,0],'Зелёный внешний контур');outerWalk.rotation.x=-Math.PI/2;outerWalk.userData.decorative=true;
 for(let i=0;i<modules.length;i++){
  const [id,name,kindLabel,kind,description]=modules[i],angle=i*Math.PI/6;
  const unit=new THREE.Group();unit.name=id;unit.position.y=yLevel;unit.rotation.y=-angle;group.add(unit);
  const shell=new THREE.Group();shell.name='Секторная оболочка';unit.add(shell);
  mesh(shell,footprint(inner-.075,outer+.055,half+.01,.105),M.dark,[0,.018,0],'Основание сектора');
  const roof=mesh(shell,footprint(inner-.045,outer+.045,half+.006,.075),M.white,[0,1.02,0],'Потолочная плита');roof.userData.cutaway=true;
  arc(shell,outer-.055,.12,.78,-half,half,M.glass);
  for(const sign of [-1,1]){const a=sign*half,mid=(inner+outer)/2;const wall=box(shell,outer-inner,.78,.07,M.shell,[mid*Math.cos(a),.51,mid*Math.sin(a)],'Радиальная перегородка');wall.rotation.y=-a;}
  const doorHalf=.30/inner;
  arc(shell,inner+.018,.12,.78,-half,-doorHalf,M.shell);arc(shell,inner+.018,.12,.78,doorHalf,half,M.shell);
  for(const a of [-doorHalf,doorHalf]){const post=box(shell,.055,.78,.07,M.frame,[(inner+.02)*Math.cos(a),.51,(inner+.02)*Math.sin(a)],'Стойка входного проёма');post.rotation.y=-a;}
  const rail=[];for(let n=0;n<=16;n++){const a=-half+2*half*n/16;rail.push(new THREE.Vector3((outer-.055)*Math.cos(a),.88,(outer-.055)*Math.sin(a)));}
  mesh(shell,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail),32,.022,6,false),M.frame,[0,0,0],'Верхняя дуга фасада');
  if(kind==='home'||kind==='guest')makeBed(unit,kind==='guest');
  if(kind==='lounge')makeLounge(unit);
  if(kind==='terrace'){
   const deck=box(unit,1.18,.08,1.12,M.wood,[5.95,.10,0],'Настил зелёной террасы');deck.userData.decorative=true;
   for(let k=0;k<4;k++){const x=5.48+(k%2)*.82,z=-.38+Math.floor(k/2)*.76;cylinder(unit,.20,.24,.32,M.white,[x,.30,z],'Кашпо',16);cylinder(unit,.18,.04,.66,M.green,[x,.78,z],'Зелёные растения',9);cylinder(unit,.28,.06,.34,M.leaf,[x,.98,z],'Крона',9);}
   box(unit,.72,.10,.12,M.white,[5.95,.48,.68],'Скамья террасы');
  }
  const c=(inner+outer)/2,pos=[c*Math.cos(angle),yLevel+.52,c*Math.sin(angle)];
  register(id,unit,name,description,pos,'Модуль',[['Функция',kindLabel],['Площадь','TBD'],['Планировка','Концептуальная'],['Инженерный профиль','TBD'],['Физический статус','Не построен']]);
 }
 // Quiet public and garden routes, matching the source route catalogue.
 const living=mesh(group,new THREE.TorusGeometry(4.40,.032,6,128),M.trim,[0,yLevel+.10,0],'Жилая аллея');living.rotation.x=Math.PI/2;
 register('A01-ST-L03-01',living,'Жилая аллея','Тихий внутренний маршрут между жилыми апартаментами, гостевыми комнатами и лифтовыми холлами. Пропускная способность, доступность и эвакуационная пригодность не рассчитаны.',[0,yLevel+.12,0],'Маршрут',[['Тип','Жилая улица'],['Связи','Жилые и гостевые модули']]);
 const pts=[new THREE.Vector3(4.8,yLevel+.10,4.8),new THREE.Vector3(5.4,yLevel+.10,5.35),new THREE.Vector3(6.1,yLevel+.10,6.0),new THREE.Vector3(6.8,yLevel+.10,6.65)];
 const boulevard=mesh(group,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,.035,6,false),M.green,[0,0,0],'Зелёный бульвар');
 register('A01-ST-L03-02',boulevard,'Зелёный бульвар','Концептуальная прогулочная связь от жилого кольца к зелёной террасе и зимнему саду. Геометрия не подтверждает нормативную ширину или доступность.',[5.8,yLevel+.12,5.8],'Маршрут',[['Тип','Прогулочная улица'],['Связи','Жилая галерея · зелёная терраса']]);
 const info={id:'l03',title:'L03 · Жильё и зелёная терраса',moduleCount:12,spatialIds:modules.map(x=>x[0]),routes:['A01-ST-L03-01','A01-ST-L03-02'],status:'concept'};
 invalidate();return {apiVersion:'a01-scene-v1',id:'l03',group,info,dispose(){}};
}
