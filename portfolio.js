const stories = [
  ["Hey, I'm Harsh Tiwari! I'm a data engineer based in Gurugram, India. I build pipelines that bring healthcare data from different sources together.", "I like tracing a record from its source to the dashboard it feeds. At ZS Associates, that means writing SQL checks, building AWS pipelines and helping teammates troubleshoot data issues."],
  ["I joined ZS Associates as a data engineering intern in January 2025. I integrated four new sources into an ETL pipeline before moving into my full-time role in July 2025.", "I built PreMDM pipelines with AWS Glue, Lambda, EMR and Apache Airflow. For OneKey, I checked how switching data sources would affect healthcare professionals and organizations.", "I led OneKey Email Mastering through testing and its December 7, 2026 release. I validated over 22,000 profiles in testing and supported email data loads covering more than 2.7 million profiles.", "On Elevate, I verified record merges and brand affiliations across Veeva and master data systems. I wrote SQL to reconcile keys and helped teammates troubleshoot pipelines."],
  ["I studied Information Technology at Delhi Technological University from 2021 to 2025. I earned my B.Tech with a minor in Cybersecurity and a CGPA of 8.69.", "My coursework covered algorithms, databases, computer networks and operating systems. I also studied machine learning, natural language processing and compiler design."],
  ["I built LibOnTheGo with Flutter and Firebase. Students could scan barcodes to borrow books, reserve them for up to two hours and track fines.", "I also built a separate Android app for library administrators. Both apps used Firebase Authentication and Firestore, and I tested them on physical devices.", "My first portfolio was a 2D vector site built with React, Tailwind CSS and Framer Motion. I deployed it on Netlify. This time, I wanted you to be able to walk around!"],
  ["I work with Python, SQL and PySpark. I use AWS Glue for data processing, Apache Airflow for scheduling and Amazon Redshift for analytics.", "I work with data models, warehouses and data lakes. My toolkit includes Spark, Hadoop, Amazon S3, EMR and Lambda.", "I check data quality with SQL reconciliation and validate how records change over time using slowly changing dimensions. I also use Git, GitHub, DBeaver, Postman and Jupyter."],
  ["Thanks for visiting! I'm based in Gurugram, Haryana. Want to talk about data engineering or a project? Email me at <a href='mailto:harsh.tiwari.2903@gmail.com'>harsh.tiwari.2903@gmail.com</a>."]
];
const find = selector => document.querySelector(selector);
const world = find('#world'), hero = find('#hero'), target = find('#target');
const speech = find('#speech'), directory = find('#directory');
const ground = find('#ground');
const trafficLayer=document.createElement('canvas');
trafficLayer.style.cssText='position:absolute;inset:0;pointer-events:none';
ground.after(trafficLayer);
const road=trafficLayer.getContext('2d');
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1,1,1,-1,1,1000);
camera.rotation.x = -Math.PI/2;
const texture = new THREE.CanvasTexture(mapArt);
texture.colorSpace = THREE.SRGBColorSpace;
texture.minFilter = texture.magFilter = THREE.NearestFilter;
const plane = new THREE.Mesh(new THREE.PlaneGeometry(1280,800), new THREE.MeshBasicMaterial({map:texture}));
plane.rotation.x = -Math.PI/2;
plane.position.set(320,0,200);
scene.add(plane);
const context = ground.getContext('webgl2') || ground.getContext('webgl');
const renderer = context && new THREE.WebGLRenderer({canvas:ground,context});
const flat = !renderer && ground.getContext('2d');
const dimension=find('#dimension');
let town, spatial=false;
const yaw=.14, tilt=.88;
const ray=new THREE.Raycaster();
const streetLevel=new THREE.Plane(new THREE.Vector3(0,1,0),0);
const player = {x:320,y:211}, view = {x:320,y:200};
let scale, route = [], destination = -1, page = 0, moving = false, drag, audio;
const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const icon = name => `<i data-lucide="${name}"></i>`;
const icons = ['house','briefcase-business','graduation-cap','gamepad-2','code-xml','mail'];
const sites = places.map((place,index) => {
  const button = document.createElement('button');
  button.innerHTML = `<span class="label">${icon(icons[index])}${place.name}</span>`;
  button.className = 'site';
  button.setAttribute('aria-label',place.name);
  button.dataset.index = index;
  find('#sites').append(button);
  const link = document.createElement('button');
  link.innerHTML = icon(icons[index])+place.name;
  link.onclick = () => visit(index);
  directory.append(link);
  button.onclick = event => { if(event.detail===0) visit(index); };
  return button;
});
lucide.createIcons();
const welcome=find('#welcome'), instructions=find('#instructions');
welcome.onclick=()=>{
  audio=new AudioContext();
  welcome.classList.add('opening');
  world.inert=false;find('header').inert=false;
  instructions.hidden=false;
  find('#close-instructions').focus({preventScroll:true});
  setTimeout(()=>welcome.hidden=true,reduced.matches?0:1000);
};
find('#close-instructions').onclick=()=>{instructions.hidden=true;};
const gait = [0,1,2,1,0,-1,-2,-1];
function sprite(canvas,step=0,flip=false) {
  const brush = canvas.getContext('2d');
  brush.clearRect(0,0,20,26);
  const colors = {k:ink,h:'#423145',s:'#d98554',f:'#ffbe80',w:'#fff6dd',j:'#2479c5',b:'#18447c',p:'#495477'};
  const rows = [
    '......kkkkkkkk......','....kkhhhhhhhhkk....','...khhhhhhhhhhhhk...','..khhhkkkkhhhhhhhk..',
    '..khhkkhhkkkkkhhhk..','..kkkfffffffffkkhk..','..kkffkkfffkkffkkk..','.kskfffffffffffsksk.',
    '.kskffkkfffkkffsksk.','.kskffkkfffkkffsksk.','..kkffffffffffsskk..','...ksfffkkkfffssk...',
    '....kssffffffssk....','.....kksssssskk.....','....kjjkkkkkkjjk....','...kjbjjjwwjjjbjk...',
    '...kjbjjjwwjjjbjk...','...kbkjjjwwjjjkbk...','...kskjjjwwjjjksk...',
    '...kkkbbbwwbbbkkk...','.....kkkkkkkkkk.....','.....kpppkkpppk.....'
  ];
  const stride=gait[step];
  const bob=!reduced.matches && Math.abs(stride)===2?1:0;
  rows.forEach((row,level)=>[...row].forEach((pixel,col)=>{
    const arm=level>=16 && (col<5 || col>14);
    const swing=arm&&!reduced.matches?Math.round(stride*(level-15)/8):0;
    if(colors[pixel]) {
      brush.fillStyle=colors[pixel];
      brush.fillRect(flip?19-col-swing:col+swing,level+bob,1,1);
    }
  }));
  for(const side of [-1,1]) {
    const hip=side<0?5:10;
    const foot=hip+side*Math.abs(stride);
    const lift=Math.max(0,side*stride);
    const shoe=23-lift;
    brush.fillStyle=ink;
    brush.fillRect(hip,21+bob,5,4-bob-lift);
    brush.fillRect(foot,shoe,5,3);
    brush.fillStyle=colors.p;
    brush.fillRect(hip+1,21+bob,3,Math.max(0,shoe-20-bob));
    brush.fillStyle=white;
    brush.fillRect(foot+1,shoe+1,3,1);
  }
}
sprite(find('.badge canvas'));sprite(find('#hero canvas'));
function tone(frequency) {
  if(!audio) return;
  const oscillator=audio.createOscillator(), volume=audio.createGain();
  oscillator.type='triangle'; oscillator.frequency.value=frequency;
  volume.gain.setValueAtTime(.12,audio.currentTime);
  volume.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.2);
  oscillator.connect(volume).connect(audio.destination); oscillator.start();oscillator.stop(audio.currentTime+.21);
}
function honk() {
  if(!audio) return;
  const now=audio.currentTime;
  const volume=audio.createGain();
  volume.gain.setValueAtTime(0,now);
  volume.gain.linearRampToValueAtTime(.045,now+.015);
  volume.gain.setValueAtTime(.045,now+.2);
  volume.gain.exponentialRampToValueAtTime(.001,now+.28);
  volume.connect(audio.destination);
  for(const frequency of [405,510]) {
    const note=audio.createOscillator();
    note.type='sawtooth';note.frequency.value=frequency;
    note.connect(volume);note.start(now);note.stop(now+.29);
  }
}
find('#sound').onclick = function() {
  if(audio){audio.close();audio=null;} else {audio=new AudioContext();tone(580);}
  this.innerHTML=icon(audio?'volume-2':'volume-x');lucide.createIcons();
  this.ariaPressed=String(!!audio);this.title=this.ariaLabel=audio?'Mute sound':'Enable sound';
};
function menu(open) {
  directory.hidden=!open;find('#menu').ariaExpanded=String(open);
}
find('#menu').onclick=()=>menu(directory.hidden);
function placeElement(element,point) {
  if(spatial) {
    const projected=new THREE.Vector3(point.x,0,point.y).project(camera);
    element.style.left=`${(1+projected.x)*innerWidth/2}px`;
    element.style.top=`${(1-projected.y)*innerHeight/2}px`;
    return;
  }
  element.style.left=`${innerWidth/2+(point.x-view.x)*scale}px`;
  element.style.top=`${innerHeight/2+(point.y-view.y)*scale}px`;
}
function drawTraffic() {
  if(spatial) {
    for(const vehicle of traffic) vehicle.model.position.set(vehicle.x,0,vehicle.y);
    renderer.render(scene,camera);
    return;
  }
  road.clearRect(0,0,innerWidth,innerHeight);
  for(const {x,y,angle,art} of traffic) {
    road.save();
    road.translate(innerWidth/2+(x-view.x)*scale,innerHeight/2+(y-view.y)*scale);
    road.rotate(angle);road.scale(scale,scale);
    road.drawImage(art,-19,-9);
    road.restore();
  }
}
function paint() {
  const width=innerWidth/scale, height=innerHeight/scale;
  const margin=Math.min(320,width/(spatial?2.4:2));
  view.x=clamp(view.x,margin,640-margin);
  view.y=clamp(view.y,Math.min(200,height/2),Math.max(200,400-height/2));
  if(renderer){
    if(spatial) {
      const center=172-(view.x-320)*Math.tan(yaw);
      camera.position.set(0,0,500).applyQuaternion(camera.quaternion).add(new THREE.Vector3(view.x,0,center));
    } else camera.position.set(view.x,400,view.y);
    if(!spatial) renderer.render(scene,camera);
  } else {
    flat.imageSmoothingEnabled=false;
    flat.drawImage(mapArt,view.x+320-width/2,view.y+200-height/2,width,height,0,0,innerWidth,innerHeight);
  }
  drawTraffic();
  placeElement(hero,player);
  sites.forEach((site,index)=>{
    placeElement(site,{x:places[index].x,y:places[index].y+(spatial?7:16)});
    const label=site.firstElementChild;
    const distance=hero.offsetTop-site.offsetTop;
    const overlaps=spatial && Math.abs(hero.offsetLeft-site.offsetLeft)<label.offsetWidth/2+11*scale && distance>-label.offsetHeight && distance<42*scale;
    label.style.visibility=overlaps?'hidden':'';
    site.tabIndex=site.offsetLeft<45||site.offsetLeft>innerWidth-45?-1:0;
  });
  if(route.length) placeElement(target,route[route.length-1]);
  if(!speech.hidden) {
    const left=clamp(hero.offsetLeft-speech.offsetWidth/2,12,innerWidth-speech.offsetWidth-12);
    const above=hero.offsetTop-hero.offsetHeight-speech.offsetHeight-14;
    const below=above<85 && hero.offsetTop+speech.offsetHeight+20<innerHeight;
    speech.classList.toggle('below',below);
    speech.style.left=left+'px';speech.style.top=(below?hero.offsetTop+14:Math.max(6,above))+'px';
    speech.style.setProperty('--tail',`${hero.offsetLeft-left-10}px`);
  }
}
function resize() {
  trafficLayer.hidden=spatial;
  trafficLayer.width=innerWidth;trafficLayer.height=innerHeight;
  road.imageSmoothingEnabled=false;
  scale=Math.max(innerWidth/1280,innerHeight/800,Math.min(innerWidth/640,innerHeight/400),Math.min(innerHeight/460,innerWidth/205));
  if(spatial) scale=Math.max(innerWidth/1080,innerHeight/525,Math.min(innerWidth/700,innerHeight/460));
  world.style.setProperty('--unit',scale+'px');
  if(renderer) renderer.setSize(innerWidth,innerHeight,false);
  else {ground.width=innerWidth;ground.height=innerHeight;}
  camera.right=innerWidth/(2*scale);camera.left=-camera.right;
  camera.top=innerHeight/(2*scale);camera.bottom=-camera.top;camera.updateProjectionMatrix();
  sites.forEach(site=>{site.style.width=122*scale+'px';site.style.height=(spatial?117:105)*scale+'px';});
  if(!speech.hidden) view.x=player.x;
  paint();
}
function dismiss() {
  speech.hidden=true;sites.forEach(site=>site.classList.remove('active'));
}
function speak() {
  const lines=stories[destination];
  find('#cases').hidden=destination!==1;
  sites[destination].classList.add('active');
  find('.speaker strong').textContent='Harsh: '+places[destination].name;
  find('#speech p').innerHTML=lines[page];
  find('footer span').textContent=`${page+1} / ${lines.length}`;
  find('#next').textContent=page===lines.length-1?'Done':'Next';
  speech.hidden=false;find('#speech p').scrollTop=0;
  paint();tone(720);find('#next').focus({preventScroll:true});
}
find('#next').onclick=()=>{if(++page<stories[destination].length) speak();else dismiss();};
find('#close').onclick=dismiss;
const recordPanel=find('#record');
const topics=recordPanel.querySelectorAll('.topics button');
function selectTopic(selected) {
  topics.forEach((button,index)=>button.setAttribute('aria-pressed',index===selected));
  recordPanel.querySelectorAll('article').forEach((article,index)=>article.hidden=index!==selected);
  find('.record-body').scrollTop=0;
}
topics.forEach((button,index)=>button.onclick=()=>selectTopic(index));
function openWork() {
  menu(false);
  selectTopic(0);
  recordPanel.showModal();
}
find('#work').onclick=openWork;
find('#cases').onclick=openWork;
find('#return').onclick=()=>recordPanel.close();
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!recordPanel.open){menu(false);dismiss();}});
function pathTo(goal) {
  const grid=4, queue=[player], seen=new Set();
  const snap=value=>Math.round(value/grid)*grid;
  let best=player, distance=Infinity;
  for(let index=0;index<queue.length;index++) {
    const point=queue[index];
    const remaining=Math.hypot(point.x-goal.x,point.y-goal.y);
    if(remaining<distance){best=point;distance=remaining;}
    if(remaining<3) break;
    for(const [horizontal,vertical] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]) {
      const x=snap(point.x)+horizontal*grid,y=snap(point.y)+vertical*grid,key=x+1000*y;
      if(seen.has(key)||x<8||x>632||y<36||y>392) continue;
      seen.add(key);
      if(places.some(place=>Math.abs(place.x-x)<64 && y>place.y-78 && y<place.y+18)) continue;
      queue.push({x,y,parent:point});
    }
  }
  const result=[];
  while(best.parent){result.push(best);best=best.parent;}
  return result.reverse();
}
function walk(goal,index=-1) {
  menu(false);dismiss();destination=index;page=0;tone(410);
  route=pathTo(goal);target.hidden=!route.length;
  if(index>=0) sites[index].classList.add('active');
  if(!moving){moving=true;last=performance.now();requestAnimationFrame(advance);}
}
function visit(index) {walk({x:places[index].x,y:places[index].y+22},index);}
let last, distanceWalked=0;
function advance(now) {
  let budget=Math.min(50,now-last)*.15;
  last=now;
  while(route.length && budget>0) {
    const point=route[0],dx=point.x-player.x,dy=point.y-player.y;
    const length=Math.hypot(dx,dy),ratio=Math.min(1,budget/length);
    player.x+=dx*ratio;player.y+=dy*ratio;
    distanceWalked+=length*ratio;
    if(ratio===1) route.shift();
    budget-=length;
  }
  view.x=player.x;view.y=player.y;
  if(!route.length) distanceWalked=0;
  const step=Math.floor(distanceWalked/7)%gait.length;
  sprite(find('#hero canvas'),step,route[0]?.x<player.x);
  paint();
  if(route.length) requestAnimationFrame(advance);
  else {moving=false;target.hidden=true;if(destination>=0) speak();}
}
world.onpointerdown=event=>{
  if(!event.isPrimary || event.button!==0) return;
  drag={x:event.clientX,y:event.clientY,start:view.x,index:event.target.closest('.site')?.dataset.index};
  world.setPointerCapture(event.pointerId);
};
world.onpointermove=event=>{
  if(!drag||!event.isPrimary) return;
  if(Math.abs(event.clientX-drag.x)>7){drag.panned=true;dismiss();view.x=drag.start+(drag.x-event.clientX)/scale;paint();}
};
world.onpointercancel=()=>{drag=null;};
world.onpointerup=event=>{
  if(!drag||!event.isPrimary) return;
  const press=drag;drag=null;
  if(press.panned) return;
  if(press.index!==undefined) visit(Number(press.index));
  else if(spatial) {
    ray.setFromCamera({x:2*press.x/innerWidth-1,y:1-2*press.y/innerHeight},camera);
    const hit=ray.ray.intersectPlane(streetLevel,new THREE.Vector3());
    walk({x:hit.x,y:hit.z});
  } else walk({x:view.x+(press.x-innerWidth/2)/scale,y:view.y+(press.y-innerHeight/2)/scale});
};
function setDimension(enabled) {
  spatial=enabled;
  if(spatial&&!town) {
    town=buildTown();
    scene.add(town);
  }
  if(town) town.visible=spatial;
  texture.image=spatial?terrain:mapArt;
  texture.needsUpdate=true;
  camera.rotation.set(spatial?-tilt:-Math.PI/2,spatial?yaw:0,0,'YXZ');
  dimension.hidden=!renderer;
  const next=spatial?'2D':'3D';
  dimension.title=dimension.ariaLabel='Switch to '+next;
  dimension.innerHTML=icon(spatial?'layers':'box')+`<span>${next}</span>`;
  lucide.createIcons();
  resize();
}
dimension.onclick=()=>{
  menu(false);
  setDimension(!spatial);
  const url=new URL(location.href);
  if(spatial) url.searchParams.set('view','3d');
  else url.searchParams.delete('view');
  if(location.protocol!=='file:') history.replaceState(null,'',url);
};
window.addEventListener('resize',resize);
setDimension(!!renderer&&new URLSearchParams(location.search).get('view')==='3d');
let lastTraffic=performance.now();
function animateTraffic(now) {
  const elapsed=now-lastTraffic;
  if(elapsed>=1000/30) {
    lastTraffic=now;
    if(!recordPanel.open) {
      drive(Math.min(elapsed,100)/1000,player,honk,now);
      if(!moving) drawTraffic();
    }
  }
  requestAnimationFrame(animateTraffic);
}
requestAnimationFrame(animateTraffic);