window.A01CupViewer = {
  mount(host) {
    if (!host || host.dataset.cupModelMounted === '1') return;
    host.dataset.cupModelMounted = '1';
    try {

  const canvas = host.querySelector('#a01WelcomeCupScene');
  const gl = canvas.getContext('webgl', {antialias:true, alpha:true, premultipliedAlpha:false});
  const sideTitle = host.querySelector('#a01WelcomeCupSideTitle');
  const sideDesc = host.querySelector('#a01WelcomeCupSideDesc');
  const buttons = {front:host.querySelector('#a01WelcomeCupFrontBtn'),back:host.querySelector('#a01WelcomeCupBackBtn'),reset:host.querySelector('#a01WelcomeCupResetBtn')};
  if (!gl) {
    canvas.style.display='none';
    host.querySelector('#a01WelcomeCupFallback3d').style.display='flex';
    const cup=host.querySelector('#a01WelcomeCupCSS');
    function updateFallback(side){
      buttons.front.classList.toggle('active',side==='front');buttons.back.classList.toggle('active',side==='back');
      cup.style.transform=`rotateX(-3deg) rotateY(${side==='back'?180:0}deg)`;
      sideTitle.textContent=side==='back'?'Оборотная сторона':'Лицевая сторона';
      sideDesc.textContent=side==='back'?'На обороте показаны поля состава, аллергенов, БЖУ, энергии, массы, даты, срока годности, хранения, партии и изготовителя.':'Синяя полоса #3D3BDC охватывает корпус. Белая надпись «СТАКАНЧИК» стоит над названием блюда.';
    }
    buttons.front.addEventListener('click',()=>updateFallback('front'));
    buttons.back.addEventListener('click',()=>updateFallback('back'));
    buttons.reset.addEventListener('click',()=>updateFallback('front'));
    let active=false,startX=0,startY=0,rx=-3,ry=0;
    cup.addEventListener('pointerdown',e=>{active=true;startX=e.clientX;startY=e.clientY;cup.setPointerCapture(e.pointerId)});
    cup.addEventListener('pointermove',e=>{if(!active)return;ry+=(e.clientX-startX)*.7;rx=Math.max(-15,Math.min(15,rx+(e.clientY-startY)*.18));startX=e.clientX;startY=e.clientY;cup.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;});
    cup.addEventListener('pointerup',()=>active=false);cup.addEventListener('pointercancel',()=>active=false);
    return;
  }
  const vertexShader = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute vec2 aUV;
    uniform mat4 uMVP;
    uniform mat4 uModel;
    varying vec3 vNormal;
    varying vec2 vUV;
    varying vec3 vPosition;
    void main(){
      vec4 world = uModel * vec4(aPosition,1.0);
      gl_Position = uMVP * vec4(aPosition,1.0);
      vNormal = mat3(uModel) * aNormal;
      vUV = aUV;
      vPosition = world.xyz;
    }
  `;
  const fragmentShader = `
    precision mediump float;
    uniform vec3 uColor;
    uniform sampler2D uTexture;
    uniform float uTextured;
    varying vec3 vNormal;
    varying vec2 vUV;
    varying vec3 vPosition;
    void main(){
      vec3 n = normalize(vNormal);
      vec3 lightDir = normalize(vec3(-0.45,0.82,0.62));
      float diffuse = abs(dot(n, lightDir));
      float lighting = 0.63 + 0.37 * diffuse;
      vec3 base = mix(uColor, texture2D(uTexture, vUV).rgb, uTextured);
      vec3 viewDir = normalize(vec3(0.0,0.14,0.42)-vPosition);
      float spec = pow(max(dot(reflect(-lightDir,n),viewDir),0.0),24.0) * 0.12;
      vec3 color = base * lighting + vec3(spec);
      gl_FragColor = vec4(color,1.0);
    }
  `;
  function compile(type, source){
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  }
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER,vertexShader));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER,fragmentShader));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const loc = {
    position:gl.getAttribLocation(program,'aPosition'), normal:gl.getAttribLocation(program,'aNormal'), uv:gl.getAttribLocation(program,'aUV'),
    mvp:gl.getUniformLocation(program,'uMVP'), model:gl.getUniformLocation(program,'uModel'), color:gl.getUniformLocation(program,'uColor'),
    texture:gl.getUniformLocation(program,'uTexture'), textured:gl.getUniformLocation(program,'uTextured')
  };
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE);
  gl.clearColor(0,0,0,0);

  function makeLabelTexture(){
    const c=document.createElement('canvas'); c.width=2048; c.height=1024;
    const x=c.getContext('2d');
    x.fillStyle='#B9A184'; x.fillRect(0,0,c.width,c.height);
    function text(cx,y,str,size,bold,color,align='center'){
      x.font=`${bold?'700':'500'} ${size}px Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif`;
      x.textAlign=align; x.textBaseline='top'; x.fillStyle=color; x.fillText(str,cx,y);
    }
    text(512,64,'EVA SPHERE  /  A-01',28,true,'#292923');
    text(1536,64,'EVA SPHERE  /  A-01',28,true,'#292923');
    x.fillStyle='#3D3BDC'; x.fillRect(0,300,2048,200);
    text(512,346,'СТАКАНЧИК',88,true,'#FFFFFF');
    text(1536,361,'A-01  ·  EVA SPHERE',42,true,'#FFFFFF');
    text(512,548,'Сливочный',48,true,'#292923');
    text(512,608,'картофельный суп',39,false,'#292923');
    text(512,690,'ТЁПЛЫЙ КРЕМ-СУП',22,true,'#51483D');
    text(512,760,'ОБЪЁМ  ·  350 мл*',27,true,'#292923');
    text(512,832,'СФЕРА ЕВЫ',22,true,'#292923');
    const lines=[
      ['СОСТАВ','уточняется после утверждения рецептуры'],
      ['АЛЛЕРГЕНЫ','указываются по фактическому составу'],
      ['ПИЩЕВАЯ ЦЕННОСТЬ','на 100 г: белки ХХ г · жиры ХХ г · углеводы ХХ г'],
      ['ЭНЕРГЕТИЧЕСКАЯ ЦЕННОСТЬ','ХХ ккал / ХХ кДж на порцию'],
      ['МАССА НЕТТО','ХХ г  ·  ОБЪЁМ 350 мл*'],
      ['ИЗГОТОВЛЕНО / ГОДЕН ДО','ДД.ММ.ГГГГ  /  ДД.ММ.ГГГГ'],
      ['ХРАНЕНИЕ','условия устанавливаются после испытаний'],
      ['ПАРТИЯ / ИЗГОТОВИТЕЛЬ','A01-XXXX  /  уточняется']
    ];
    let y=540;
    for(const [a,b] of lines){
      x.textAlign='left'; x.textBaseline='top';
      x.font='700 23px Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif'; x.fillStyle='#292923'; x.fillText(a,1146,y); y+=29;
      x.font='500 19px Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif'; x.fillStyle='#403B34'; x.fillText(b,1146,y); y+=48;
    }
    x.fillStyle='#D8C4A0'; x.fillRect(1146,910,740,76);
    x.fillStyle='#292923'; x.font='700 37px Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif'; x.fillText('[ 1 из 13* ]',1170,920);
    x.font='500 18px Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif'; x.fillText('пример: 192 ккал / стакан при 2500 ккал',1390,930);
    return c;
  }
  const texture = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,makeLabelTexture());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);

  function createMesh(profile, segments, uvOffset=.25){
    const positions=[], uvs=[], faces=[];
    const m=profile.length;
    for(let i=0;i<=segments;i++){
      const u=i/segments, a=(u-uvOffset)*Math.PI*2, s=Math.sin(a), c=Math.cos(a);
      for(let j=0;j<m;j++){
        const [r,y]=profile[j]; positions.push(r*s,y,r*c); uvs.push(u,Math.max(0,Math.min(1,y/.155)));
      }
    }
    for(let i=0;i<segments;i++) for(let j=0;j<m-1;j++){
      const a=i*m+j,b=(i+1)*m+j,c=(i+1)*m+j+1,d=i*m+j+1;
      faces.push(a,b,d,b,c,d);
    }
    const normals=new Array(positions.length).fill(0);
    for(let k=0;k<faces.length;k+=3){
      const ia=faces[k]*3,ib=faces[k+1]*3,ic=faces[k+2]*3;
      const ax=positions[ib]-positions[ia],ay=positions[ib+1]-positions[ia+1],az=positions[ib+2]-positions[ia+2];
      const bx=positions[ic]-positions[ia],by=positions[ic+1]-positions[ia+1],bz=positions[ic+2]-positions[ia+2];
      const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;
      for(const vi of [faces[k],faces[k+1],faces[k+2]]){const q=vi*3;normals[q]+=nx;normals[q+1]+=ny;normals[q+2]+=nz;}
    }
    for(let i=0;i<normals.length;i+=3){const l=Math.hypot(normals[i],normals[i+1],normals[i+2])||1;normals[i]/=l;normals[i+1]/=l;normals[i+2]/=l;}
    return {positions:new Float32Array(positions),normals:new Float32Array(normals),uvs:new Float32Array(uvs),indices:new Uint16Array(faces)};
  }
  function createDisk(radius,y,segments=128){
    const p=[0,y,0],uv=[.5,.5],idx=[];
    for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2;p.push(radius*Math.sin(a),y,radius*Math.cos(a));uv.push(.5+.5*Math.sin(a),.5+.5*Math.cos(a));}
    for(let i=0;i<segments;i++)idx.push(0,i+1,i+2);
    const normals=[];for(let i=0;i<p.length/3;i++)normals.push(0,1,0);
    return {positions:new Float32Array(p),normals:new Float32Array(normals),uvs:new Float32Array(uv),indices:new Uint16Array(idx)};
  }
  function uploadMesh(data,color,usesTexture=false){
    const buffers={};
    for(const [key,arr] of [['position',data.positions],['normal',data.normals],['uv',data.uvs]]){
      const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);buffers[key]=b;
    }
    buffers.index=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buffers.index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,data.indices,gl.STATIC_DRAW);
    return {buffers,count:data.indices.length,color:color.map(v=>v/255),textured:usesTexture};
  }
  const meshes=[
    uploadMesh(createMesh([[0,.002],[.0405,.002],[.0485,.132],[.0467,.132],[.0387,.007],[0,.007]],192),[185,161,132],true),
    uploadMesh(createMesh([[.0072,.134],[.0456,.134],[.0521,.1365],[.0521,.1425],[.0456,.144],[.0072,.144]],128),[216,196,160]),
    uploadMesh(createMesh([[.0052,.139],[.007,.139],[.007,.195],[.0052,.195],[.0052,.139]],96),[198,163,107]),
    uploadMesh(createDisk(.045,.122),[230,215,185])
  ];
  const identity=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  function multiply(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o;}
  function rotationX(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]);}
  function rotationY(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]);}
  function translate(x,y,z){const m=identity();m[12]=x;m[13]=y;m[14]=z;return m;}
  function perspective(fovy,aspect,near,far){const f=1/Math.tan(fovy/2),nf=1/(near-far);return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*nf,-1,0,0,2*far*near*nf,0]);}
  function lookAt(eye,center,up){
    let zx=eye[0]-center[0],zy=eye[1]-center[1],zz=eye[2]-center[2];let l=Math.hypot(zx,zy,zz);zx/=l;zy/=l;zz/=l;
    let xx=up[1]*zz-up[2]*zy,xy=up[2]*zx-up[0]*zz,xz=up[0]*zy-up[1]*zx;l=Math.hypot(xx,xy,xz);xx/=l;xy/=l;xz/=l;
    const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;
    return new Float32Array([xx,yx,zx,0,xy,yy,zy,0,xz,yz,zz,0,-(xx*eye[0]+xy*eye[1]+xz*eye[2]),-(yx*eye[0]+yy*eye[1]+yz*eye[2]),-(zx*eye[0]+zy*eye[1]+zz*eye[2]),1]);
  }
  let yaw=0,pitch=-.04,targetYaw=0,targetPitch=-.04,drag=null;
  function resize(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);}
  function draw(){
    if(!canvas.isConnected) return;
    resize();
    yaw += (targetYaw-yaw)*.16; pitch += (targetPitch-pitch)*.16;
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const aspect=canvas.width/canvas.height;
    const proj=perspective(0.63,aspect,.01,3.0);
    const view=lookAt([0,.155,.44],[0,.091,0],[0,1,0]);
    const model=multiply(translate(0,-.085,0),multiply(rotationY(yaw),multiply(rotationX(pitch),translate(0,.085,0))));
    const mvp=multiply(proj,multiply(view,model));
    gl.uniformMatrix4fv(loc.mvp,false,mvp);gl.uniformMatrix4fv(loc.model,false,model);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(loc.texture,0);
    for(const mesh of meshes){
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffers.position);gl.enableVertexAttribArray(loc.position);gl.vertexAttribPointer(loc.position,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffers.normal);gl.enableVertexAttribArray(loc.normal);gl.vertexAttribPointer(loc.normal,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffers.uv);gl.enableVertexAttribArray(loc.uv);gl.vertexAttribPointer(loc.uv,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.buffers.index);
      gl.uniform3fv(loc.color,mesh.color);gl.uniform1f(loc.textured,mesh.textured?1:0);
      gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_SHORT,0);
    }
    requestAnimationFrame(draw);
  }
  canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:targetYaw,pitch:targetPitch};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;targetYaw=drag.yaw+(e.clientX-drag.x)*.009;targetPitch=Math.max(-.30,Math.min(.30,drag.pitch+(e.clientY-drag.y)*.005));setActive(null);});
  canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
  function setActive(side){buttons.front.classList.toggle('active',side==='front');buttons.back.classList.toggle('active',side==='back');}
  buttons.front.addEventListener('click',()=>{targetYaw=0;targetPitch=-.04;setActive('front');sideTitle.textContent='Лицевая сторона';sideDesc.textContent='Синяя полоса #3D3BDC охватывает корпус. Белая надпись «СТАКАНЧИК» становится главным названием упаковки; ниже остаётся название блюда.';});
  buttons.back.addEventListener('click',()=>{targetYaw=Math.PI;targetPitch=-.04;setActive('back');sideTitle.textContent='Оборотная сторона';sideDesc.textContent='Здесь размещаются состав и аллергены, пищевая ценность, масса нетто, объём, дата изготовления, срок годности, условия хранения, партия и изготовитель. Поля остаются шаблонными до подтверждения продукта.';});
  buttons.reset.addEventListener('click',()=>{targetYaw=0;targetPitch=-.04;setActive('front');sideTitle.textContent='Лицевая сторона';sideDesc.textContent='Синяя полоса #3D3BDC охватывает корпус. Белая надпись «СТАКАНЧИК» становится главным названием упаковки; ниже остаётся название блюда.';});
  const resizeObserver = new ResizeObserver(() => {
    if (!canvas.isConnected) resizeObserver.disconnect();
    else resize();
  });
  resizeObserver.observe(canvas);
  draw();

    } catch (error) {
      console.error('A-01 cup model viewer failed', error);
      const canvas = host.querySelector('#a01WelcomeCupScene');
      const fallback = host.querySelector('#a01WelcomeCupFallback3d');
      if (canvas) canvas.style.display = 'none';
      if (fallback) fallback.style.display = 'flex';
    }
  }
};

window.A01CupDetails = {
  bind(host) {
    if (!host || host.dataset.cupDetailsReady === '1') return;
    host.dataset.cupDetailsReady = '1';
    const openButton = host.querySelector('#a01WelcomeCupMore');
    const dialog = host.querySelector('#a01WelcomeCupDetails');
    const closeButton = host.querySelector('.a01-cup-details-close');
    const doneButton = host.querySelector('.a01-cup-details-done');
    const tabs = Array.from(host.querySelectorAll('[data-cup-tab]'));
    const heading = host.querySelector('.a01-cup-detail-copy strong');
    const copy = host.querySelector('.a01-cup-detail-copy p');
    const panels = [
      { title: 'Зачем он нужен', text: 'Компактная тёплая порция после дороги или прогулки. Это небольшой жест заботы, а не напиток из бара и не замена полноценному рациону.' },
      { title: 'Что будет в составе', text: 'Первый вариант — сливочный картофельный крем-суп. Ингредиенты, аллергены, БЖУ и калорийность укажем после разработки и проверки рецептуры.' },
      { title: 'Как это будет работать', text: 'В целевой модели Сферы порция и стаканчик бесплатны для гостя. Питьевая вода остаётся отдельным бесплатным базовым сервисом. Сейчас это проектная концепция, не действующая услуга.' }
    ];
    if (!openButton || !dialog || !closeButton || !doneButton || !heading || !copy) return;
    const selectTab = (index) => {
      const item = panels[index] || panels[0];
      heading.textContent = item.title;
      copy.textContent = item.text;
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
        tab.tabIndex = i === index ? 0 : -1;
      });
    };
    const close = () => { dialog.hidden = true; openButton.focus(); };
    openButton.addEventListener('click', () => { dialog.hidden = false; selectTab(0); tabs[0]?.focus(); });
    tabs.forEach((tab) => tab.addEventListener('click', () => selectTab(Number(tab.dataset.cupTab))));
    closeButton.addEventListener('click', close);
    doneButton.addEventListener('click', close);
    dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
    dialog.addEventListener('keydown', (event) => { if (event.key === 'Escape') { event.preventDefault(); close(); } });
  }
};


Before your final reply: if this result confirms the requested website edit has finished and is published (including a read-only check after the edit), and you have not yet refreshed the preview for this latest edit, call WixSitePanel once with the same selected site ID, name and its actual live or preview URL to show the updated site. Do this even if the URL is unchanged or a preview is already open. Do not ask the user to refresh. Do not open a preview for failed, pending or draft-only edits, unrelated account changes, an unverified URL, or a standalone read with no requested edit. Never claim the preview was refreshed unless this tool call succeeds.