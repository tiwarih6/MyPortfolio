const stories = [
  ["Hey, I'm Harsh Tiwari! I'm a data engineer based in Gurugram, India. I build pipelines that bring healthcare data from different sources together.", "I like tracing a record from its source to the dashboard it feeds. At ZS Associates, that means writing SQL checks, building AWS pipelines and helping teammates troubleshoot data issues."],
  ["I joined ZS Associates as a data engineering intern in January 2025. I integrated four new sources into an ETL pipeline before moving into my full-time role in July 2025.", "I built PreMDM pipelines with AWS Glue, Lambda, EMR and Apache Airflow. For OneKey, I checked how switching data sources would affect healthcare professionals and organizations.", "I led OneKey Email Mastering through testing and its December 7, 2026 release. I validated over 22,000 profiles in testing and supported email data loads covering more than 2.7 million profiles.", "On Elevate, I verified record merges and brand affiliations across Veeva and master data systems. I wrote SQL to reconcile keys and helped teammates troubleshoot pipelines."],
  ["I studied Information Technology at Delhi Technological University from 2021 to 2025. I earned my B.Tech with a minor in Cybersecurity and a CGPA of 8.69.", "My coursework covered algorithms, databases, computer networks and operating systems. I also studied machine learning, natural language processing and compiler design."],
  ["I built LibOnTheGo with Flutter and Firebase. Students could scan barcodes to borrow books, reserve them for up to two hours and track fines.", "I also built a separate Android app for library administrators. Both apps used Firebase Authentication and Firestore, and I tested them on physical devices.", "My first portfolio was a 2D vector site built with React, Tailwind CSS and Framer Motion. I deployed it on Netlify. This time, I wanted you to be able to walk around!"],
  ["I work with Python, SQL and PySpark. I use AWS Glue for data processing, Apache Airflow for scheduling and Amazon Redshift for analytics.", "I work with data models, warehouses and data lakes. My toolkit includes Spark, Hadoop, Amazon S3, EMR and Lambda.", "I check data quality with SQL reconciliation and validate how records change over time using slowly changing dimensions. I also use Git, GitHub, DBeaver, Postman and Jupyter."],
  ["Thanks for visiting! I'm based in Gurugram, Haryana. Want to talk about data engineering or a project? Email me at <a href='mailto:harsh.tiwari.2903@gmail.com'>harsh.tiwari.2903@gmail.com</a>."]
];
// What Harsh says when the site opens. Edit, add or remove lines here.
const introLines = [
  "Hi, my name is Harsh, and this is my world!",
  "I'm a data engineer from Gurugram. Every building here holds a little piece of my story.",
  "Take a walk, look around and make yourself at home."
];
const find = selector => document.querySelector(selector);
const world = find('#world'), hero = find('#hero'), target = find('#target');
const speech = find('#speech'), directory = find('#directory'), activityDialog=find('#activity-dialog');
const ground = find('#ground');
const trafficLayer=document.createElement('canvas');
trafficLayer.id='traffic-layer';
trafficLayer.style.cssText='position:absolute;inset:0;pointer-events:none';
ground.after(trafficLayer);
const road=trafficLayer.getContext('2d');
const lightingLayer=document.createElement('canvas');
lightingLayer.id='lighting-layer';
lightingLayer.setAttribute('aria-hidden','true');
lightingLayer.style.cssText='position:fixed;inset:0;pointer-events:none';
trafficLayer.after(lightingLayer);
const lighting=lightingLayer.getContext('2d');
const aircraftLayer=document.createElement('canvas');
aircraftLayer.id='aircraft-layer';
aircraftLayer.setAttribute('aria-hidden','true');
aircraftLayer.style.cssText='position:fixed;inset:0;pointer-events:none';
lightingLayer.after(aircraftLayer);
const aerial=aircraftLayer.getContext('2d');
const trafficSignals=[215,425].flatMap(center=>[
  {x:center-38,y:162,axis:'horizontal'},
  {x:center+38,y:162,axis:'vertical'},
  {x:center-38,y:238,axis:'vertical'},
  {x:center+38,y:238,axis:'horizontal'}
]);
const flightBanners=['SOURCE TO INSIGHT','DATA WITH PURPOSE','BUILT IN GURUGRAM','RECORDS IN FLIGHT'];
const flightFacts=[
  'I build pipelines that connect healthcare data from source to insight.',
  'I work with healthcare profiles across systems and data platforms.',
  'I am a data engineer based in Gurugram, India.',
  'I use SQL to trace and validate records as they move through pipelines.'
];
let flightMessageIndex=0;
const aircraft={x:airport.runwayEnd-18,y:airport.y,targetY:240,direction:-1,speed:52,slope:0,turnIn:1.5,phase:'waiting',phaseTime:0,altitude:8,banner:flightBanners[0]};
let flightSeed=19427;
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
const player = {x:320,y:380}, view = {x:320,y:200};
// amount: 1 = close-up on the character, 0 = normal town view
const intro = {active:true,started:false,amount:1,zoom:3,line:0,timer:0,typing:false};
let scale, route = [], destination = -1, page = 0, moving = false, drag, audio, facingLeft=false;
const tour={active:false,index:0,follow:false,car:0,done:new Set()};
const mouse=matchMedia('(hover: hover) and (pointer: fine)').matches;
const press=mouse?'click':'tap';
// The guided tour. "action" is what the visitor can try, "done" replaces the text once they do.
const tourSteps=[
  {title:'Walk around',action:'move',text:mouse?'Use W A S D, or click anywhere on the ground. Try it now!':'Tap anywhere on the ground to walk there. Try it now!',done:'You are on the move! You can also drag the map to look around.'},
  {title:'Visit a building',action:'visit',text:mouse?'Click a sign and I will walk over and tell you a story. Standing close and pressing Enter works too.':'Tap a sign and I will walk over and tell you a story.',done:'That is how every building works. Some also have a small activity to try.'},
  {title:'Collect treasures',action:'collect',text:`Six treasures are hidden on the roads. Walk into one or ${press} it. The slots at the top left keep track, and empty ones give hints.`,done:'Got one! Find all six to unlock a bonus on the Map.'},
  {title:'Check a car',action:'car',text:`The cars carry data. ${mouse?'Click':'Tap'} the magnifying glass above one to see what is on board.`,done:'Nice catch! Each car has a different message.'},
  {title:'Read the plane',action:'plane',text:`${mouse?'Click':'Tap'} the plane while it flies over to read its message and change its banner. If you cannot see it, give it a few seconds.`,done:'Message received! Try it again for a new banner.'},
  {title:'Use the buttons',text:'Map lists every place and has night mode. Work opens my case studies. The others switch between 2D and 3D and turn the sound on or off.'}
];
const bonusStory=['You found all six treasures and unlocked the Data Trail! It leads to the work I enjoy most: tracing records across systems, checking each transformation with SQL and shipping dependable pipelines.'];
// Collectible treasures. hint shows when an empty slot is tapped, detail when the item is found.
const fragments=[
  {x:60,y:200,art:'key',name:'Golden key',hint:'Something shiny is on the road at the far west side.',detail:'I use SQL to reconcile identifiers as records move between systems.'},
  {x:215,y:60,art:'cloud',name:'AWS cloud',hint:'Look up the road between About Me and Experience.',detail:'I use AWS Glue, Lambda and EMR to transform data, with Airflow running the schedule.'},
  {x:425,y:60,art:'cap',name:'Graduation cap',hint:'Look up the road between Experience and Education.',detail:'I studied Information Technology at Delhi Technological University, with a minor in Cybersecurity.'},
  {x:215,y:340,art:'book',name:'Library book',hint:'Look down the road between Projects and Skills.',detail:'My LibOnTheGo app let students borrow books by scanning a barcode.'},
  {x:425,y:340,art:'database',name:'Full database',hint:'Look down the road between Skills and Contact.',detail:'I work with Amazon S3, EMR and Redshift across data lakes and warehouses.'},
  {x:580,y:200,art:'ghost',name:'You caught Null!',label:'Null, the runaway record',hint:'Null is wandering the road on the far east side.',detail:'Missing values like to hide. I use SQL checks to track them down.',roam:36}
];
const itemColors={k:'#25283e',w:'#fff9df',g:'#ffda57',o:'#d9962c',t:'#52bdaf',T:'#2f8a80',n:'#4a68cc',N:'#30468f',l:'#b9dcec',r:'#e9503a',R:'#a83227',v:'#d9d2f5',V:'#a99bdc'};
const itemArt={
  key:['.....kkkkk......','....kgggggk.....','...kggkkkggk....','...kgk...kgk....','...kgk...kgk....','...kggkkkgok....','....kgggook.....','.....kkgkk......','......kgk.......','......kgkkk.....','......kggok.....','......kgkk......','......kgkkk.....','......kggok.....','......kgkk......','......kkk.......'],
  cloud:['................','.....kkkk.......','....kwwwwkkk....','...kwwwwwwwwk...','.kkwwwwwwwwwkk..','kwwwwwwwwwwwwwk.','kwwwwwwwwwwwwwlk','kwwwwwwwwwwwwwlk','kllwwwwwwwwwllk.','.kkkkkkkkkkkkk..'],
  cap:['................','.......kk.......','.....kknnkk.....','...kknnnnnnkk...','.kknnnnggnnnnkk.','knnnnnnnnggnnnnk','.kknnnnnnnnggkk.','...kknnnnnnkgk..','...kNkknnkkkgk..','...kNNNkkNNkgk..','...kNNNNNNNkgk..','...kNNNNNNNkggk.','....kNNNNNk.kgk.','.....kkkkk..kkk.'],
  book:['................','..kkkkkkkkkkkk..','.kRrrrrrrrrrrk..','.kRrrrrrrrrrrk..','.kRrwwwwwwwrrk..','.kRrwkwkkwkrrk..','.kRrwkwkkwkrrk..','.kRrwkwkkwkrrk..','.kRrwwwwwwwrrk..','.kRrrrrrrrrrrk..','.kRrrrggggrrrk..','.kRrrrrrrrrrrk..','.kRkkkkkkkkkkk..','.kRwwwwwwwwwwk..','..kkkkkkkkkkkk..'],
  database:['...kkkkkkkkkk...','..kttttttttttk..','.kttttttttttttk.','.kTttttttttttTk.','.kkTTTTTTTTTTkk.','.ktkkkkkkkkkktk.','.kttttttttttttk.','.ktttttttttgttk.','.kTttttttttttTk.','.kkTTTTTTTTTTkk.','.ktkkkkkkkkkktk.','.kttttttttttttk.','.ktttttttttgttk.','.kTttttttttttTk.','..kTTTTTTTTTTk..','...kkkkkkkkkk...'],
  ghost:['................','....kkkkkkkk....','...kvvvvvvvvk...','..kvvvvvvvvvvk..','..kvkkvvvvkkvk..','..kvkwvvvvkwvk..','..kvvvvvvvvvvk..','..kvvvvkkvvvvk..','..kvvvvkkvvvvk..','..kvvvvvvvvvvk..','..kVvvvvvvvvVk..','..kVvvvvvvvvVk..','..kVVvVvvVvVVk..','..kVkkVVVVkkVk..','..kk..kkkk..kk..']
};
const gears=[['..kkk..','kkgggkk','kgggggk','kggkggk','kgggggk','kkgggkk','..kkk..'],['.kk.kk.','kgkkkgk','kkgggkk','.kgkgk.','kkgggkk','kgkkkgk','.kk.kk.']];
function drawItem(canvas,art,frame=0) {
  canvas.width=canvas.height=18;
  const brush=canvas.getContext('2d'),pixels=[];
  const add=(rows,left,top)=>rows.forEach((row,y)=>[...row].forEach((pixel,x)=>{if(itemColors[pixel]) pixels.push([x+left,y+top,itemColors[pixel]]);}));
  add(itemArt[art],1,1);
  if(art==='cloud') add(gears[frame%2],6,8);
  brush.fillStyle='#fff9df';
  for(const [x,y] of pixels) {brush.fillRect(x-1,y,3,1);brush.fillRect(x,y-1,1,3);}
  for(const [x,y,color] of pixels) {brush.fillStyle=color;brush.fillRect(x,y,1,1);}
}
const vehicleDetails=[
  'A source record is on its way to standardization before it joins the shared data model.',
  'This batch is carrying healthcare profiles; I check record counts before downstream loads.',
  'Matching identifiers help connect records from different sources without losing their origin.',
  'A refresh is headed to analytics after validation confirms the data is ready.'
];
const activities=[
  {title:'Source check',mode:'quiz',prompt:'A new healthcare source arrives. What would you check first?',options:[
    {label:'Required identifiers are present',correct:true},{label:'The file name uses a short word',correct:false},{label:'The dashboard colors match',correct:false}
  ]},
  {title:'Trace a record',mode:'sequence',prompt:'Tap each stage in order to follow a record into master data.',options:['Landing','Source','Normalized','Standardized'],sequence:['Source','Standardized','Normalized','Landing'],success:'Trace complete: Source -> Standardized -> Normalized -> Landing. That is the path I check before records enter master data.'},
  {title:'Cybersecurity check',mode:'quiz',prompt:'Which subject did I minor in at university?',options:[
    {label:'Cybersecurity',correct:true},{label:'Game design',correct:false},{label:'Economics',correct:false}
  ]},
  {title:'Build the project stack',mode:'multiselect',prompt:'Select the three technologies used in LibOnTheGo.',expected:['Flutter','Firebase','Firestore'],options:['Flutter','Firebase','Firestore','Apache Spark']},
  {title:'Pick the right tool',mode:'quiz',prompt:'Which tool would you use to orchestrate recurring data workflows?',options:[
    {label:'Apache Airflow',correct:true},{label:'Lucide',correct:false},{label:'Three.js',correct:false}
  ]},
  {title:'Start a conversation',mode:'contact',prompt:'Pick a topic and I will prepare an email draft.',options:['Data engineering','Project collaboration','Portfolio and town']}
];
const foundFragments=new Set();
const activityState={index:-1,selection:new Set(),sequence:[]};
let discoveryTimer,waveUntil=0,clipboardUntil=0,celebrateUntil=0,lastFootstep=0,activityCelebration=false;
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
  button.onclick = () => visit(index);
  return button;
});
const trafficInspectors=traffic.map((vehicle,index)=>{
  const button=document.createElement('button');
  button.className='traffic-inspector';
  button.type='button';
  button.title='Inspect passing car';
  button.setAttribute('aria-label','Inspect passing car');
  button.innerHTML=icon('search');
  button.dataset.index=index;
  find('#sites').append(button);
  button.onclick=()=>inspectVehicle(index);
  return button;
});
const collectibles=fragments.map((fragment,index)=>{
  const button=document.createElement('button');
  button.className='collectible';
  button.type='button';
  button.classList.add(fragment.art);
  button.setAttribute('aria-label',`Collect ${fragment.label||fragment.name}`);
  const picture=document.createElement('canvas');
  drawItem(picture,fragment.art);button.append(picture);
  button.dataset.index=index;
  find('#sites').append(button);
  button.onclick=()=>collect(index);
  const slot=document.createElement('button'),mini=document.createElement('canvas');
  slot.type='button';slot.title=slot.ariaLabel=`Treasure ${index+1}: not found yet`;
  drawItem(mini,fragment.art);slot.append(mini);
  slot.onclick=()=>foundFragments.has(index)?showDiscovery(fragment.label||fragment.name,fragment.detail):showDiscovery('Not found yet.',fragment.hint);
  find('#slots').append(slot);
  return {...fragment,home:fragment.x,button,picture,slot};
});
function placeCollectibles() {
  collectibles.forEach(({button,x,y},index)=>{
    button.hidden=foundFragments.has(index);
    if(!button.hidden) placeElement(button,{x,y});
  });
}
function touchCollectibles() {
  collectibles.forEach((item,index)=>{
    if(!foundFragments.has(index)&&Math.hypot(player.x-item.x,player.y-item.y)<12) collect(index);
  });
}
let gearFrame=0;
function animateCollectibles(now) {
  if(reduced.matches) return;
  const frame=Math.floor(now/350)%2;
  for(const item of collectibles) {
    if(item.button.hidden) continue;
    if(item.roam) {
      item.x=item.home+Math.sin(now/1900)*item.roam;
      item.picture.style.scale=Math.cos(now/1900)<0?'-1 1':'1 1';
    }
    if(item.art==='cloud'&&frame!==gearFrame) drawItem(item.picture,'cloud',frame);
  }
  gearFrame=frame;
  if(!moving) {placeCollectibles();touchCollectibles();}
}
function celebrateItem(item,from) {
  const {slot}=item;
  const land=()=>{
    slot.classList.add('found');slot.title=slot.ariaLabel=item.label||item.name;
    tone(1320,.2);
  };
  if(reduced.matches) {land();return;}
  const centerX=from.left+from.width/2,centerY=from.top+from.height/2;
  for(let index=0;index<16;index++) {
    const spark=document.createElement('i'),size=index%3?6:10;
    spark.className='spark';
    spark.style.cssText=`left:${centerX-size/2}px;top:${centerY-size/2}px;width:${size}px;height:${size}px;background:${['#ffda57','#fff9df','#52bdaf','#e9503a'][index%4]}`;
    document.body.append(spark);
    const angle=index/16*Math.PI*2,reach=45+index*29%45;
    spark.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(angle)*reach}px,${Math.sin(angle)*reach+14}px) rotate(180deg) scale(.2)`,opacity:0}],{duration:520+index%4*90,easing:'cubic-bezier(.1,.7,.4,1)',fill:'forwards'}).onfinish=()=>spark.remove();
  }
  const flyer=document.createElement('canvas'),to=slot.getBoundingClientRect();
  drawItem(flyer,item.art);flyer.className='flyer';
  flyer.style.cssText=`left:${centerX-22}px;top:${centerY-22}px`;
  document.body.append(flyer);
  const moveX=to.left+to.width/2-centerX,moveY=to.top+to.height/2-centerY;
  flyer.animate([
    {transform:'scale(.8)'},
    {transform:'translateY(-26px) scale(1.7)',offset:.3,easing:'cubic-bezier(.5,0,.8,.6)'},
    {transform:`translate(${moveX}px,${moveY}px) scale(.55)`}
  ],{duration:850,easing:'ease-out'}).onfinish=()=>{flyer.remove();land();};
}
const aircraftButton=document.createElement('button');
aircraftButton.className='aircraft-hitbox';
aircraftButton.type='button';
aircraftButton.title='Read the plane banner';
aircraftButton.setAttribute('aria-label','Read the plane banner');
find('#sites').append(aircraftButton);
aircraftButton.onclick=inspectAircraft;
lucide.createIcons();
const welcome=find('#welcome'), instructions=find('#instructions');
if(matchMedia('(hover: hover) and (pointer: fine)').matches) {
  welcome.querySelector('small').textContent='Click to enter';
  instructions.querySelector('p').innerHTML='Use WASD to move and Enter near a building.<br>Find six hidden treasures, or take the guided tour.';
} else instructions.querySelector('p').innerHTML='Tap to move and tap buildings to explore.<br>Find six hidden treasures, or take the guided tour.';
welcome.onclick=()=>{
  audio=new AudioContext();
  welcome.classList.add('opening');
  setTimeout(()=>welcome.hidden=true,reduced.matches?0:1000);
  intro.started=true;
  waveUntil=performance.now()+3200;
  intro.timer=setTimeout(introSpeak,reduced.matches?0:900);
};
function introSpeak() {
  const text=introLines[intro.line],paragraph=find('#speech p');
  // Screen readers get the whole line at once; the typed copy is visual only.
  const full=document.createElement('span'),typed=document.createElement('span');
  const shown=document.createElement('span'),rest=document.createElement('span');
  full.className='sr-only';full.textContent=text;
  typed.setAttribute('aria-hidden','true');rest.className='untyped';
  typed.append(shown,rest);paragraph.replaceChildren(full,typed);
  find('.speaker strong').textContent='Harsh';
  find('#close').title=find('#close').ariaLabel='Skip introduction';
  find('#activity').hidden=find('#cases').hidden=true;
  find('footer span').textContent=`${intro.line+1} / ${introLines.length}`;
  find('#next').textContent=intro.line===introLines.length-1?"Let's explore":'Next';
  let count=reduced.matches?text.length:0;
  const type=()=>{
    shown.textContent=text.slice(0,count);rest.textContent=text.slice(count);
    intro.typing=count<text.length;
    if(!intro.typing) return;
    if(count%3===0&&text[count]!==' ') tone(300+count%4*35,.05);
    intro.timer=setTimeout(type,/[,.!?]/.test(text[count++])?190:34);
  };
  intro.finishLine=()=>{clearTimeout(intro.timer);count=text.length;type();};
  type();
  speech.hidden=false;paint();
  find('#next').focus({preventScroll:true});
}
function introNext() {
  if(intro.typing) intro.finishLine();
  else if(++intro.line<introLines.length) introSpeak();
  else endIntro();
}
function endIntro() {
  if(!intro.active||!intro.started) return;
  clearTimeout(intro.timer);
  intro.active=false;
  dismiss();
  find('#close').title='Close';find('#close').ariaLabel='Close dialogue';
  const start=performance.now(),length=reduced.matches?0:1600;
  const pullBack=now=>{
    const time=length?clamp((now-start)/length,0,1):1;
    intro.amount=1-time*time*(3-2*time);
    applyScale();
    if(time<1) {requestAnimationFrame(pullBack);return;}
    aircraft.phase='takeoff';aircraft.phaseTime=0;
    aircraft.x=airport.runwayEnd-18;aircraft.y=airport.y;aircraft.direction=-1;aircraft.speed=52;aircraft.altitude=8;
    document.body.classList.remove('intro');
    world.inert=false;find('header').inert=false;
    instructions.hidden=false;
    find('#close-instructions').focus({preventScroll:true});
  };
  pullBack(start);
}
find('#close-instructions').onclick=()=>{instructions.hidden=true;};
const gait = [0,1,2,1,0,-1,-2,-1];
function sprite(canvas,step=0,flip=false,wave=0,clipboard=false,celebrate=false) {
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
      if(wave>0&&level>=14&&col>14) return;
      brush.fillStyle=colors[pixel];
      brush.fillRect(flip?19-col-swing:col+swing,level+bob,1,1);
    }
  }));
  if(wave>0) {
    // Raised arm: the hand rocks between two positions.
    const hand=Math.sin(wave*1.4)>0?['..kkk','..kfk','..kfk']:['.kkk.','.kfk.','.kfk.'];
    [...hand,'kjjjk','jjjk.','jjk..','k....'].forEach((row,level)=>[...row].forEach((pixel,col)=>{
      if(!colors[pixel]) return;
      brush.fillStyle=colors[pixel];
      brush.fillRect(flip?4-col:15+col,10+level,1,1);
    }));
  }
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
  if(clipboard) {
    brush.fillStyle=ink;brush.fillRect(13,14,5,8);
    brush.fillStyle=white;brush.fillRect(14,16,3,5);
    brush.fillStyle='#52bdaf';brush.fillRect(15,15,1,1);brush.fillRect(15,18,2,1);
    brush.fillStyle='#ffd04f';brush.fillRect(14,13,3,1);
  }
  if(celebrate) {
    brush.fillStyle='#ffd04f';
    for(const [x,y] of [[1,8],[17,7],[3,17],[16,19]]) brush.fillRect(x,y,2,2);
    if(Math.floor(performance.now()/140)%2) brush.fillRect(8,1,3,2);
  }
}
sprite(find('.badge canvas'));sprite(find('#hero canvas'));
function tone(frequency,duration=.2) {
  if(!audio) return;
  const oscillator=audio.createOscillator(), volume=audio.createGain();
  oscillator.type='triangle'; oscillator.frequency.value=frequency;
  volume.gain.setValueAtTime(.12,audio.currentTime);
  volume.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);
  oscillator.connect(volume).connect(audio.destination); oscillator.start();oscillator.stop(audio.currentTime+duration+.01);
}
function showDiscovery(title,message) {
  const notice=find('#discovery'),heading=document.createElement('strong');
  heading.textContent=title;
  notice.replaceChildren(heading,document.createTextNode(' '+message));
  notice.hidden=false;
  clearTimeout(discoveryTimer);
  discoveryTimer=setTimeout(()=>{notice.hidden=true;},4200);
}
function inspectVehicle(index) {
  tourDid('car');
  menu(false);
  facingLeft=traffic[index].x<player.x;
  waveUntil=performance.now()+1600;
  showDiscovery('Passing car',vehicleDetails[index]);
  tone(650,.1);
}
function inspectAircraft() {
  tourDid('plane');
  flightMessageIndex=(flightMessageIndex+1)%flightBanners.length;
  aircraft.banner=flightBanners[flightMessageIndex];
  aircraftButton.setAttribute('aria-label',`Read plane banner: ${aircraft.banner}`);
  showDiscovery('A message from above',flightFacts[flightMessageIndex]);
  tone(820,.12);
}
function collect(index) {
  if(foundFragments.has(index)) return;
  foundFragments.add(index);
  tourDid('collect');
  const fragment=collectibles[index];
  const from=fragment.button.getBoundingClientRect();
  fragment.button.hidden=true;
  celebrateItem(fragment,from);
  find('#collect-count').textContent=`${foundFragments.size} / ${collectibles.length} treasures`;
  showDiscovery(fragment.name,fragment.detail);
  tone(780,.1);setTimeout(()=>tone(1040,.12),90);
  if(foundFragments.size===collectibles.length) {
    find('#bonus').hidden=false;
    celebrateUntil=waveUntil=performance.now()+2600;
    setTimeout(()=>{
      find('#slots').classList.add('complete');
      showDiscovery('Data Trail unlocked!','Open Map to visit your bonus destination.');
    },4300);
  }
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
find('#theme').onclick=event=>{
  const enabled=document.body.classList.toggle('night');
  const button=event.currentTarget;
  button.setAttribute('aria-pressed',String(enabled));
  button.innerHTML=icon(enabled?'sun':'moon')+`<span>${enabled?'Day mode':'Night mode'}</span>`;
  lucide.createIcons();
  drawTraffic();
};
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
function screenPoint(x,y,elevation=0) {
  if(spatial) {
    const point=new THREE.Vector3(x,elevation,y).project(camera);
    return {x:(1+point.x)*innerWidth/2,y:(1-point.y)*innerHeight/2};
  }
  return {x:innerWidth/2+(x-view.x)*scale,y:innerHeight/2+(y-view.y)*scale-elevation*scale};
}
function drawTrafficSignals(now) {
  lighting.globalCompositeOperation='source-over';
  const size=Math.max(.8,scale);
  for(const signal of trafficSignals) {
    const base=screenPoint(signal.x,signal.y),top=screenPoint(signal.x,signal.y,18);
    const width=8*size,height=20*size,left=top.x-width/2,upper=top.y-4*size;
    lighting.strokeStyle='#292a35';lighting.lineWidth=2*size;
    lighting.beginPath();lighting.moveTo(base.x,base.y);lighting.lineTo(top.x,upper+height);lighting.stroke();
    lighting.fillStyle='#292a35';lighting.fillRect(left,upper,width,height);
    lighting.strokeStyle='#f5e8c8';lighting.lineWidth=Math.max(1,size);
    lighting.strokeRect(left,upper,width,height);
    const state=signalColor(signal.axis,now);
    for(const [index,color] of ['red','amber','green'].entries()) {
      const active=state===color;
      lighting.fillStyle=active?{red:'#ff4d43',amber:'#ffd04f',green:'#54dc76'}[color]:{red:'#633f43',amber:'#65553a',green:'#365642'}[color];
      lighting.beginPath();lighting.arc(top.x,upper+(index+1)*5*size,1.7*size,0,Math.PI*2);lighting.fill();
    }
  }
}
function advanceAircraft(seconds) {
  if(aircraft.phase==='waiting') return;
  const previousX=aircraft.x,previousY=aircraft.y;
  if(aircraft.phase==='takeoff') {
    aircraft.phaseTime+=seconds;
    aircraft.direction=-1;aircraft.speed=42;
    aircraft.x-=aircraft.speed*seconds;aircraft.y=airport.y;
    if(aircraft.x<=airport.runwayStart+8) {
      aircraft.phase='liftoff';aircraft.phaseTime=0;
    }
  } else if(aircraft.phase==='liftoff') {
    aircraft.phaseTime+=seconds;aircraft.direction=-1;aircraft.speed=24;
    aircraft.x-=aircraft.speed*seconds;aircraft.y=airport.y;
    aircraft.altitude=8+142*clamp(aircraft.phaseTime/.9,0,1);
    if(aircraft.phaseTime>=.9) {
      aircraft.phase='cruise';aircraft.phaseTime=0;aircraft.speed=38;
      flightSeed=flightSeed*48271%2147483647;
      aircraft.targetY=195+flightSeed/2147483647*90;
      flightSeed=flightSeed*48271%2147483647;
      aircraft.turnIn=2.5+flightSeed/2147483647*3.5;
    }
  } else if(aircraft.phase==='cruise') {
    aircraft.x-=aircraft.speed*seconds;
    aircraft.altitude=150;
    aircraft.turnIn-=seconds;
    if(aircraft.turnIn<=0) {
      flightSeed=flightSeed*48271%2147483647;
      aircraft.targetY=195+flightSeed/2147483647*90;
      flightSeed=flightSeed*48271%2147483647;
      aircraft.turnIn=2.5+flightSeed/2147483647*3.5;
    }
    aircraft.y+=(aircraft.targetY-aircraft.y)*(1-Math.exp(-seconds*.7));
    if(aircraft.x< -90) {
      aircraft.phase='approach';aircraft.phaseTime=0;aircraft.direction=1;aircraft.speed=48;
    }
  } else if(aircraft.phase==='approach') {
    aircraft.x+=aircraft.speed*seconds;
    aircraft.y+=(airport.y-aircraft.y)*(1-Math.exp(-seconds*.45));
    const descent=clamp((aircraft.x-(airport.runwayStart-130))/130,0,1);
    aircraft.altitude=150-142*descent*descent*(3-2*descent);
    if(aircraft.x>=airport.runwayStart) {
      aircraft.phase='landing';aircraft.phaseTime=0;aircraft.x=airport.runwayStart;aircraft.y=airport.y;aircraft.altitude=8;
    }
  } else if(aircraft.phase==='landing') {
    aircraft.x+=aircraft.speed*seconds;aircraft.y=airport.y;aircraft.altitude=8;
    if(aircraft.x>=airport.runwayEnd-18) {
      aircraft.phase='landed';aircraft.phaseTime=0;aircraft.x=airport.runwayEnd-18;
    }
  } else if(aircraft.phase==='landed') {
    aircraft.phaseTime+=seconds;
    if(aircraft.phaseTime>=1.3) {aircraft.phase='takeoff';aircraft.phaseTime=0;}
  }
  const dx=aircraft.x-previousX;
  aircraft.slope=(aircraft.y-previousY)/(dx||1);
}
function drawAircraft(now) {
  aerial.clearRect(0,0,innerWidth,innerHeight);
  const elevation=spatial?aircraft.altitude:aircraft.altitude*70/150;
  const center=screenPoint(aircraft.x,aircraft.y,elevation);
  const hitSize=Math.max(44,scale*34);
  aircraftButton.hidden=center.x<-hitSize||center.x>innerWidth+hitSize||center.y<-hitSize||center.y>innerHeight+hitSize;
  aircraftButton.tabIndex=aircraftButton.hidden?-1:0;
  aircraftButton.style.left=`${center.x}px`;aircraftButton.style.top=`${center.y}px`;
  aircraftButton.style.width=hitSize+'px';aircraftButton.style.height=hitSize+'px';
  const nose=screenPoint(aircraft.x+aircraft.direction*8,aircraft.y+aircraft.slope*aircraft.direction*8,elevation);
  const angle=Math.atan2(nose.y-center.y,nose.x-center.x);
  const aircraftTailY=aircraft.y-aircraft.slope*aircraft.direction*19;
  const attachY=aircraft.y-aircraft.slope*aircraft.direction*30;
  const tailY=aircraft.y-aircraft.slope*aircraft.direction*127;
  const aircraftTail=screenPoint(aircraft.x-aircraft.direction*19,aircraftTailY,elevation-3);
  const attach=screenPoint(aircraft.x-aircraft.direction*30,attachY,elevation-8);
  const tail=screenPoint(aircraft.x-aircraft.direction*127,tailY,elevation-17);
  const dx=tail.x-attach.x,dy=tail.y-attach.y,length=Math.hypot(dx,dy)||1;
  const normalX=-dy/length,normalY=dx/length;
  const stuntProgress=clamp((aircraft.x-270)/80,0,1);
  const stuntActive=aircraft.phase==='cruise'&&aircraft.x>=270&&aircraft.x<=350;
  const rollPhase=stuntActive?stuntProgress*Math.PI*2:0;
  const rollCos=Math.cos(rollPhase);
  const wingScale=stuntActive?Math.max(.14,Math.abs(rollCos)):1;
  const stuntIntensity=stuntActive?Math.sin(stuntProgress*Math.PI):0;
  const sway=Math.sin(now/360)*(2+stuntIntensity*5)*scale;
  aerial.globalCompositeOperation='source-over';
  aerial.strokeStyle='#25283e';aerial.lineWidth=Math.max(1,scale*1.5);
  const towing=!['waiting','landed'].includes(aircraft.phase);
  if(towing){aerial.beginPath();aerial.moveTo(aircraftTail.x,aircraftTail.y);aerial.lineTo(attach.x,attach.y);aerial.stroke();}
  const halfStart=12*scale,halfEnd=10*scale;
  const middleX=(attach.x+tail.x)/2+normalX*sway;
  const middleY=(attach.y+tail.y)/2+normalY*sway;
  const endSway=sway*1.5;
  if(towing) aerial.beginPath();
  if(towing) {
  aerial.moveTo(attach.x+normalX*halfStart,attach.y+normalY*halfStart);
  aerial.quadraticCurveTo(middleX+normalX*halfStart,middleY+normalY*halfStart,tail.x+normalX*halfEnd,tail.y+normalY*halfEnd+endSway);
  aerial.lineTo(tail.x-normalX*halfEnd,tail.y-normalY*halfEnd+endSway);
  aerial.quadraticCurveTo(middleX-normalX*halfStart,middleY-normalY*halfStart,attach.x-normalX*halfStart,attach.y-normalY*halfStart);
  aerial.closePath();aerial.fillStyle='#ffda57';aerial.fill();
  aerial.strokeStyle='#25283e';aerial.stroke();
  const bannerAngle=Math.atan2(dy,dx);
  aerial.save();aerial.translate((attach.x+tail.x)/2,(attach.y+tail.y)/2+sway);
  aerial.rotate(bannerAngle>Math.PI/2||bannerAngle< -Math.PI/2?bannerAngle+Math.PI:bannerAngle);
  aerial.fillStyle='#25283e';aerial.font=`bold ${Math.max(10,scale*7)}px monospace`;
  aerial.textAlign='center';aerial.textBaseline='middle';aerial.fillText(aircraft.banner,0,0);
  aerial.restore();
  }
  aerial.save();aerial.translate(center.x,center.y);aerial.rotate(angle);aerial.scale(scale,scale);
  aerial.save();aerial.scale(1,wingScale);
  const wing=(x,color)=>{
    aerial.beginPath();aerial.moveTo(x+5,-24);aerial.lineTo(x-3,-24);aerial.lineTo(x-8,-11);aerial.lineTo(x-8,11);aerial.lineTo(x-3,24);aerial.lineTo(x+5,24);aerial.lineTo(x+2,11);aerial.lineTo(x+2,-11);aerial.closePath();
    aerial.fillStyle='#25283e';aerial.fill();
    aerial.beginPath();aerial.moveTo(x+4,-23);aerial.lineTo(x-2,-23);aerial.lineTo(x-6,-11);aerial.lineTo(x-6,11);aerial.lineTo(x-2,23);aerial.lineTo(x+4,23);aerial.lineTo(x+1,11);aerial.lineTo(x+1,-11);aerial.closePath();
    aerial.fillStyle=color;aerial.fill();
    aerial.fillStyle='#fff1ce';aerial.fillRect(x-1,-19,2,7);aerial.fillRect(x-1,12,2,7);
  };
  aerial.beginPath();aerial.moveTo(-12,-12);aerial.lineTo(-17,-10);aerial.lineTo(-20,-5);aerial.lineTo(-20,5);aerial.lineTo(-17,10);aerial.lineTo(-12,12);aerial.lineTo(-13,5);aerial.lineTo(-13,-5);aerial.closePath();
  aerial.fillStyle='#25283e';aerial.fill();
  aerial.fillStyle='#f5f0d6';aerial.fillRect(-17,-8,3,16);
  const inverted=rollCos<0;
  wing(3,inverted?'#f5f0d6':'#e9503a');wing(-5,inverted?'#e9503a':'#f5f0d6');
  aerial.strokeStyle='#25283e';aerial.lineWidth=1.4;
  aerial.beginPath();aerial.moveTo(-4,-17);aerial.lineTo(1,-17);aerial.moveTo(-4,17);aerial.lineTo(1,17);aerial.stroke();
  aerial.restore();
  aerial.beginPath();aerial.moveTo(17,0);aerial.lineTo(10,-2.5);aerial.lineTo(-11,-2);aerial.lineTo(-16,-5);aerial.lineTo(-19,-5);aerial.lineTo(-16,0);aerial.lineTo(-19,5);aerial.lineTo(-16,5);aerial.lineTo(-11,2);aerial.lineTo(10,2.5);aerial.closePath();
  aerial.fillStyle='#25283e';aerial.fill();
  aerial.beginPath();aerial.moveTo(15,0);aerial.lineTo(9,-1.4);aerial.lineTo(-11,-1.2);aerial.lineTo(-15,0);aerial.lineTo(-11,1.2);aerial.lineTo(9,1.4);aerial.closePath();
  aerial.fillStyle='#e9503a';aerial.fill();
  aerial.fillStyle='#f5f0d6';aerial.fillRect(-10,-.7,20,1.4);
  aerial.fillStyle='#25283e';aerial.beginPath();aerial.ellipse(2,0,5,2.8,0,0,Math.PI*2);aerial.fill();
  aerial.fillStyle='#4d9eb7';aerial.strokeStyle='#25283e';aerial.lineWidth=1;
  aerial.beginPath();aerial.ellipse(2,0,3.5,1.8,0,0,Math.PI*2);aerial.fill();aerial.stroke();
  for(const side of [-1,1]) {
    aerial.fillStyle='#25283e';aerial.beginPath();aerial.ellipse(1,side*7,2.6,1.7,0,0,Math.PI*2);aerial.fill();
    aerial.fillStyle='#f5f0d6';aerial.beginPath();aerial.arc(1,side*7,.8,0,Math.PI*2);aerial.fill();
  }
  aerial.fillStyle='#ffd04f';aerial.beginPath();aerial.ellipse(12,0,3,2,0,0,Math.PI*2);aerial.fill();
  aerial.save();aerial.translate(17,0);aerial.rotate(now/28);
  aerial.fillStyle='#25283e';aerial.fillRect(-.8,-8,1.6,16);
  aerial.fillStyle='#fff1ce';aerial.fillRect(-1.5,-7,.7,14);
  aerial.restore();
  aerial.restore();
  if(now<celebrateUntil) {
    const burst=1+Math.sin(now/90)*.15;
    const centerX=hero.offsetLeft,centerY=hero.offsetTop-hero.offsetHeight*.55;
    aerial.fillStyle='#ffd04f';
    for(const [x,y] of [[-20,-20],[18,-24],[-24,4],[23,2],[0,-34]]) {
      const size=Math.max(2,scale*2.5*burst);
      aerial.fillRect(centerX+x*scale-size/2,centerY+y*scale-size/2,size,size);
    }
  }
}
function drawLighting() {
  lighting.clearRect(0,0,innerWidth,innerHeight);
  const now=performance.now();
  drawTrafficSignals(now);
  drawAircraft(now);
  if(!document.body.classList.contains('night')) return;
  lighting.globalCompositeOperation='screen';
  for(const vehicle of traffic) {
    const origin=screenPoint(vehicle.x,vehicle.y);
    const normalX=-vehicle.dy,normalY=vehicle.dx;
    for(const side of [-1,1]) {
      const front=15,lateral=4,elevation=spatial?7.5:0;
      const lampX=vehicle.x+vehicle.dx*front+normalX*side*lateral;
      const lampY=vehicle.y+vehicle.dy*front+normalY*side*lateral;
      const source=screenPoint(lampX,lampY,elevation);
      // Low beam: nearly straight ahead, so it stays on the road. Nested cones give it a soft edge.
      const reach=66,aim=5;
      const far=screenPoint(vehicle.x+vehicle.dx*reach+normalX*side*aim,vehicle.y+vehicle.dy*reach+normalY*side*aim);
      const beam=lighting.createLinearGradient(source.x,source.y,far.x,far.y);
      beam.addColorStop(0,'rgba(255,244,190,.34)');
      beam.addColorStop(.4,'rgba(255,232,155,.15)');
      beam.addColorStop(1,'rgba(255,225,140,0)');
      lighting.fillStyle=beam;
      for(const spread of [8,6.2,4.4,2.6]) {
        // Both ends use the same left/right direction. Mixing them up makes the cone cross over itself.
        const edge=(along,across)=>screenPoint(vehicle.x+vehicle.dx*along+normalX*across,vehicle.y+vehicle.dy*along+normalY*across);
        const nearLeft=screenPoint(lampX-normalX*1.4,lampY-normalY*1.4,elevation);
        const nearRight=screenPoint(lampX+normalX*1.4,lampY+normalY*1.4,elevation);
        const farLeft=edge(reach-6,side*aim-spread),farRight=edge(reach-6,side*aim+spread),tip=edge(reach+6,side*aim);
        lighting.beginPath();
        lighting.moveTo(nearLeft.x,nearLeft.y);
        lighting.lineTo(farLeft.x,farLeft.y);
        lighting.quadraticCurveTo(tip.x,tip.y,farRight.x,farRight.y);
        lighting.lineTo(nearRight.x,nearRight.y);
        lighting.closePath();lighting.fill();
      }
      const bulb=screenPoint(lampX,lampY,elevation);
      const radius=Math.max(3,scale*3);
      const headlight=lighting.createRadialGradient(bulb.x,bulb.y,0,bulb.x,bulb.y,radius);
      headlight.addColorStop(0,'rgba(255,255,218,.95)');
      headlight.addColorStop(1,'rgba(255,227,150,0)');
      lighting.fillStyle=headlight;lighting.fillRect(bulb.x-radius,bulb.y-radius,radius*2,radius*2);
      lighting.fillStyle='#fffde2';lighting.beginPath();lighting.arc(bulb.x,bulb.y,Math.max(2.5,scale*2.5),0,Math.PI*2);lighting.fill();
    }
    lighting.globalCompositeOperation='screen';
    lighting.fillStyle='rgba(255,233,157,.12)';
    lighting.beginPath();lighting.arc(origin.x,origin.y,Math.max(8,scale*8),0,Math.PI*2);lighting.fill();
  }
  lighting.globalCompositeOperation='source-over';
}
function drawTraffic() {
  if(spatial) {
    for(const vehicle of traffic) vehicle.model.position.set(vehicle.x,0,vehicle.y);
    placeTrafficInspectors();
    renderer.render(scene,camera);
    drawLighting();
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
  placeTrafficInspectors();
  drawLighting();
}
function paint() {
  const width=innerWidth/scale, height=innerHeight/scale;
  const margin=Math.min(320,width/(spatial?2.4:2));
  const minX=width>=640?Math.max(0,640-width/2-40):margin;
  const maxX=width>=640?Math.min(640,width/2+40):640-margin;
  const minY=height>=400?Math.max(0,400-height/2-40):Math.min(200,height/2);
  const maxY=height>=400?Math.min(400,height/2+40):Math.max(200,400-height/2);
  if(!intro.amount) {
    view.x=clamp(view.x,minX,maxX);
    const lift=tourLift();
    view.y=clamp(view.y,minY,lift?Math.max(maxY,Math.min(maxY+lift,600-height/2)):maxY);
  }
  if(renderer){
    if(spatial) {
      const center=intro.amount?view.y:172+tourLift()*.8-(view.x-320)*Math.tan(yaw);
      camera.position.set(0,0,500).applyQuaternion(camera.quaternion).add(new THREE.Vector3(view.x,0,center));
    } else camera.position.set(view.x,400,view.y);
    if(!spatial) renderer.render(scene,camera);
  } else {
    flat.imageSmoothingEnabled=false;
    flat.drawImage(mapArt,view.x+320-width/2,view.y+200-height/2,width,height,0,0,innerWidth,innerHeight);
  }
  drawTraffic();
  placeElement(hero,player);
  placeCollectibles();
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
    const below=!intro.active && above<85 && hero.offsetTop+speech.offsetHeight+20<innerHeight;
    speech.classList.toggle('below',below);
    speech.style.left=left+'px';speech.style.top=(below?hero.offsetTop+14:Math.max(6,above))+'px';
    speech.style.setProperty('--tail',`${hero.offsetLeft-left-10}px`);
  }
}
function placeTrafficInspectors() {
  trafficInspectors.forEach((button,index)=>{
    const vehicle=traffic[index];
    button.hidden=false;
    placeElement(button,{x:vehicle.x,y:vehicle.y-12});
    const bounds=button.getBoundingClientRect();
    const visible=bounds.right>0&&bounds.left<innerWidth&&bounds.bottom>0&&bounds.top<innerHeight;
    button.hidden=!visible;
    button.tabIndex=visible?0:-1;
  });
}
function resize() {
  trafficLayer.hidden=spatial;
  trafficLayer.width=innerWidth;trafficLayer.height=innerHeight;
  lightingLayer.width=innerWidth;lightingLayer.height=innerHeight;
  aircraftLayer.width=innerWidth;aircraftLayer.height=innerHeight;
  road.imageSmoothingEnabled=false;
  scale=Math.max(innerWidth/1280,innerHeight/800,Math.min(innerWidth/640,innerHeight/400),Math.min(innerHeight/460,innerWidth/205));
  if(spatial) scale=Math.max(innerWidth/1080,innerHeight/525,Math.min(innerWidth/700,innerHeight/460));
  baseScale=scale;
  if(renderer) renderer.setSize(innerWidth,innerHeight,false);
  else {ground.width=innerWidth;ground.height=innerHeight;}
  applyScale();
}
let baseScale;
function applyScale() {
  scale=baseScale;
  if(intro.amount) {
    // Close-up: the character stands about a quarter of the screen tall, below the speech bubble.
    intro.zoom=clamp(innerHeight*.26/(28.6*baseScale),1.5,5);
    const zoom=intro.zoom**intro.amount;
    const pull=(1/zoom-1)/(1/intro.zoom-1);
    const lift=innerHeight*.2/(baseScale*intro.zoom)/(spatial?Math.sin(tilt):1);
    const home={x:320,y:spatial?172:200};
    scale=baseScale*zoom;
    view.x=home.x+(player.x-home.x)*pull;
    view.y=home.y+(player.y-lift-home.y)*pull;
  }
  world.style.setProperty('--unit',scale+'px');
  camera.right=innerWidth/(2*scale);camera.left=-camera.right;
  camera.top=innerHeight/(2*scale);camera.bottom=-camera.top;camera.updateProjectionMatrix();
  sites.forEach(site=>{site.style.width=122*scale+'px';site.style.height=(spatial?117:105)*scale+'px';});
  if(!speech.hidden&&!intro.amount) view.x=player.x;
  paint();
}
function dismiss() {
  speech.hidden=true;sites.forEach(site=>site.classList.remove('active'));
}
function setupActivity(index) {
  const activity=activities[index],options=find('#activity-options');
  activityState.index=index;activityState.selection.clear();activityState.sequence=[];
  activityCelebration=false;
  find('#activity-title').textContent=activity.title;
  find('#activity-prompt').textContent=activity.prompt;
  find('#activity-feedback').replaceChildren();
  options.setAttribute('aria-label',activity.prompt);
  options.replaceChildren();
  activity.options.forEach(option=>{
    const label=typeof option==='string'?option:option.label;
    const button=document.createElement('button');
    button.type='button';button.className='activity-choice';button.textContent=label;
    button.dataset.value=label;button.setAttribute('aria-pressed','false');
    button.onclick=()=>selectActivityOption(button);
    options.append(button);
  });
  find('#activity-check').hidden=!['quiz','multiselect'].includes(activity.mode);
  find('#activity-reset').hidden=true;
}
function openActivity() {
  if(destination<0||destination>=activities.length) return;
  setupActivity(destination);
  activityDialog.showModal();
  find('#activity-options button')?.focus({preventScroll:true});
}
function selectActivityOption(button) {
  const activity=activities[activityState.index],value=button.dataset.value;
  if(activity.mode==='sequence') {
    const expected=activity.sequence[activityState.sequence.length];
    if(value!==expected) {
      activityState.sequence=[];
      find('#activity-options').querySelectorAll('button').forEach(option=>{option.disabled=false;option.setAttribute('aria-pressed','false');});
      find('#activity-feedback').textContent=`That stage comes later. Start with ${activity.sequence[0]}.`;
    } else {
      activityState.sequence.push(value);button.disabled=true;button.setAttribute('aria-pressed','true');
      find('#activity-feedback').textContent=activityState.sequence.length===activity.sequence.length?activity.success:`${activityState.sequence.length} of ${activity.sequence.length} stages traced.`;
      if(activityState.sequence.length===activity.sequence.length) activityCelebration=true;
    }
    find('#activity-reset').hidden=false;
    return;
  }
  if(activity.mode==='multiselect') {
    if(activityState.selection.has(value)) activityState.selection.delete(value);
    else activityState.selection.add(value);
    button.setAttribute('aria-pressed',String(activityState.selection.has(value)));
    return;
  }
  if(activity.mode==='contact') {
    const feedback=find('#activity-feedback'),link=document.createElement('a');
    link.href=`mailto:harsh.tiwari.2903@gmail.com?subject=${encodeURIComponent(value)}`;
    link.textContent='Draft an email';
    feedback.replaceChildren(document.createTextNode(`Great topic: ${value}. `),link);
    return;
  }
  activityState.selection.clear();activityState.selection.add(value);
  find('#activity-options').querySelectorAll('button').forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
}
find('#activity').onclick=openActivity;
find('#activity-check').onclick=()=>{
  const activity=activities[activityState.index];
  const correct=activity.mode==='quiz'
    ?activity.options.some(option=>option.label===[...activityState.selection][0]&&option.correct)
    :activity.expected.length===activityState.selection.size&&activity.expected.every(value=>activityState.selection.has(value));
  find('#activity-feedback').textContent=correct?'Exactly right. That is the kind of check I use in my work.':'Not quite. Review the choices and try again.';
  activityCelebration=correct;
  find('#activity-reset').hidden=false;
};
find('#activity-reset').onclick=()=>setupActivity(activityState.index);
find('#activity-close').onclick=()=>activityDialog.close();
activityDialog.addEventListener('close',()=>{
  if(activityCelebration){
    celebrateUntil=performance.now()+2200;
    waveUntil=celebrateUntil;
    tone(1040,.18);
  }
  activityCelebration=false;
});
function speak() {
  tourDid('visit');
  const lines=destination===6?bonusStory:stories[destination];
  find('#cases').hidden=destination!==1;
  find('#activity').hidden=destination<0||destination>=activities.length;
  sites[destination]?.classList.add('active');
  find('.speaker strong').textContent='Harsh: '+(destination===6?'Data Trail':places[destination].name);
  find('#speech p').innerHTML=lines[page];
  clipboardUntil=destination>=0&&destination<6?performance.now()+3000:0;
  find('footer span').textContent=`${page+1} / ${lines.length}`;
  find('#next').textContent=page===lines.length-1?'Done':'Next';
  speech.hidden=false;find('#speech p').scrollTop=0;
  paint();tone(720);waveUntil=performance.now()+1400;find('#next').focus({preventScroll:true});
}
find('#next').onclick=()=>{
  if(intro.active) {introNext();return;}
  if(++page<(destination===6?bonusStory:stories[destination]).length) speak();
  else dismiss();
};
find('#close').onclick=()=>intro.active?endIntro():dismiss();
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
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&intro.active) {endIntro();return;}
  if(event.key==='Escape'&&!recordPanel.open&&!activityDialog.open){
    menu(false);
    if(!speech.hidden) dismiss();
    else if(tour.active) endTour();
  }
});
const keys=new Set();
const directions={KeyW:[0,-1],KeyA:[-1,0],KeyS:[0,1],KeyD:[1,0]};
document.addEventListener('keydown',event=>{
  if(world.inert||recordPanel.open||activityDialog.open||!speech.hidden||event.altKey||event.ctrlKey||event.metaKey) return;
  if(event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  if(directions[event.code]) {
    event.preventDefault();
    if(!keys.size) {
      tour.follow=false;tourDid('move');
      route=[];destination=-1;target.hidden=true;menu(false);dismiss();
      if(document.activeElement instanceof HTMLElement) document.activeElement.blur();
    }
    keys.add(event.code);
    if(!moving){moving=true;last=performance.now();requestAnimationFrame(advance);}
  } else if(event.key==='Enter' && !event.repeat && !event.target.closest('button, a')) {
    const nearest=places.reduce((best,place,index)=>{
      const distance=Math.hypot(player.x-place.x,player.y-(place.y+22));
      return distance<best.distance?{index,distance}:best;
    },{index:-1,distance:55});
    if(nearest.index>=0){event.preventDefault();visit(nearest.index);}
  }
});
document.addEventListener('keyup',event=>keys.delete(event.code));
window.addEventListener('blur',()=>keys.clear());
function walkable(x,y) {
  return x>=8&&x<=632&&y>=36&&y<=392 &&
    !places.some(place=>Math.abs(place.x-x)<64 && y>place.y-78 && y<place.y+18);
}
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
      if(seen.has(key)||!walkable(x,y)) continue;
      seen.add(key);
      queue.push({x,y,parent:point});
    }
  }
  const result=[];
  while(best.parent){result.push(best);best=best.parent;}
  return result.reverse();
}
function walk(goal,index=-1) {
  keys.clear();tour.follow=false;tourDid('move');
  menu(false);dismiss();destination=index;page=0;tone(410);
  route=pathTo(goal);target.hidden=!route.length;
  if(index>=0) sites[index]?.classList.add('active');
  if(!moving){moving=true;last=performance.now();requestAnimationFrame(advance);}
}
function visit(index) {
  if(index===6) walk({x:320,y:245},6);
  else walk({x:places[index].x,y:places[index].y+22},index);
}
function nearest(points) {
  return points.reduce((best,point)=>Math.hypot(point.x-player.x,point.y-player.y)<Math.hypot(best.x-player.x,best.y-player.y)?point:best);
}
// What the current step points at: an element to ring and a spot on the map to show.
function tourTarget() {
  const action=tourSteps[tour.index].action;
  if(action==='move') return {element:hero,spot:player};
  if(action==='visit') return {element:sites[0].firstElementChild,spot:places[0]};
  if(action==='collect') {
    const left=collectibles.filter((item,index)=>!foundFragments.has(index));
    if(!left.length) return {element:find('#slots')};
    const item=left.includes(tour.item)?tour.item:tour.item=nearest(left);
    return {element:item.button,spot:item};
  }
  if(action==='car') return {element:trafficInspectors[tour.car],spot:traffic[tour.car],moves:true};
  if(action==='plane') return {element:aircraftButton,spot:{x:aircraft.x,y:aircraft.y-aircraft.altitude*70/150},moves:true};
  return {element:find('nav')};
}
// On narrow screens the tour card covers the bottom of the map, so the view shifts up by its height.
function tourLift() {
  return tour.active&&innerWidth<=700?find('#tour-panel').offsetHeight/scale/(spatial?Math.sin(tilt):1):0;
}
function updateTour() {
  const ring=find('#tour-ring');
  if(!tour.active) {ring.hidden=true;return;}
  // Keep the card out of the way of an open speech bubble.
  find('#tour-panel').classList.toggle('left',!speech.hidden&&speech.getBoundingClientRect().right>innerWidth-380);
  const {element}=tourTarget(),box=element.getBoundingClientRect(),nav=find('nav').getBoundingClientRect();
  const x=box.left+box.width/2,y=box.top+box.height/2;
  const covered=element===aircraftButton&&x>nav.left-20&&y<nav.bottom+10;
  ring.hidden=!box.width||covered||!speech.hidden||tour.done.has(tour.index);
  if(ring.hidden) return;
  const gap=7;
  ring.style.left=box.left-gap+'px';ring.style.top=box.top-gap+'px';
  ring.style.width=box.width+gap*2+'px';ring.style.height=box.height+gap*2+'px';
}
function followTour() {
  if(!tour.active||!tour.follow||moving||drag||!speech.hidden) return;
  const {spot,moves}=tourTarget();
  if(!spot) {tour.follow=false;return;}
  const ease=reduced.matches?1:.12,before={...view};
  view.x+=(spot.x-view.x)*ease;view.y+=(spot.y+tourLift()/2-view.y)*ease;
  paint();
  if(!moves&&Math.hypot(view.x-before.x,view.y-before.y)<.05) tour.follow=false;
}
function showTourStep(index) {
  const step=tourSteps[index],done=tour.done.has(index);
  tour.index=index;
  find('#tour-title').textContent=step.title;
  find('#tour-text').textContent=done?step.done:step.text;
  find('#tour-count').textContent=`${index+1} / ${tourSteps.length}`;
  find('#tour-back').hidden=index===0;
  find('#tour-next').textContent=index===tourSteps.length-1?'Finish':done||!step.action?'Next':'Skip';
  find('#tour-panel').classList.toggle('done',done);
}
function goTourStep(index) {
  dismiss();menu(false);
  tour.item=null;
  // Pick a car on the main road, since those stay clear of the tour card on phones.
  const mainRoad=traffic.filter(vehicle=>!vehicle.dy);
  tour.car=traffic.indexOf(nearest(mainRoad.length?mainRoad:traffic));
  find('#discovery').hidden=true;
  tour.follow=true;
  showTourStep(index);updateTour();
}
function tourDid(action) {
  if(!tour.active||tourSteps[tour.index].action!==action||tour.done.has(tour.index)) return;
  tour.done.add(tour.index);tour.follow=false;
  showTourStep(tour.index);
}
function beginTour() {
  exploreTown();
  tour.active=true;tour.done.clear();
  instructions.hidden=true;find('#tour-panel').hidden=false;
  document.body.classList.add('touring');
  goTourStep(0);
  find('#tour-next').focus({preventScroll:true});
}
function endTour() {
  tour.active=false;tour.follow=false;find('#tour-panel').hidden=true;
  document.body.classList.remove('touring');
  updateTour();
  if(!moving) paint();
}
find('#start-tour').onclick=beginTour;
find('#guided-tour').onclick=beginTour;
find('#tour-end').onclick=endTour;
find('#tour-back').onclick=()=>goTourStep(tour.index-1);
find('#tour-next').onclick=()=>{
  if(tour.index<tourSteps.length-1) {goTourStep(tour.index+1);return;}
  endTour();
  showDiscovery('You are all set!','Enjoy exploring my world.');
};
find('#bonus').onclick=()=>visit(6);
function exploreTown() {
  endTour();route=[];keys.clear();destination=-1;moving=false;target.hidden=true;dismiss();
  menu(false);
}
find('#directory-explore').onclick=exploreTown;
let last, distanceWalked=0;
function advance(now) {
  let budget=Math.min(50,now-last)*.15;
  last=now;
  let horizontal=0,vertical=0;
  for(const key of keys){horizontal+=directions[key][0];vertical+=directions[key][1];}
  const magnitude=Math.hypot(horizontal,vertical);
  if(magnitude) {
    const dx=horizontal/magnitude*budget,dy=vertical/magnitude*budget;
    if(walkable(player.x+dx,player.y)) player.x+=dx;
    if(walkable(player.x,player.y+dy)) player.y+=dy;
    distanceWalked+=budget;
  }
  if((magnitude||route.length)&&now-lastFootstep>330) {
    tone(145,.06);lastFootstep=now;
  }
  while(route.length && budget>0) {
    const point=route[0],dx=point.x-player.x,dy=point.y-player.y;
    const length=Math.hypot(dx,dy),ratio=Math.min(1,budget/length);
    player.x+=dx*ratio;player.y+=dy*ratio;
    distanceWalked+=length*ratio;
    if(ratio===1) route.shift();
    budget-=length;
  }
  view.x=player.x;view.y=player.y+tourLift()/2;
  touchCollectibles();
  if(!route.length&&!magnitude) distanceWalked=0;
  const step=Math.floor(distanceWalked/7)%gait.length;
  facingLeft=horizontal<0||(!horizontal&&route[0]?.x<player.x);
  sprite(find('#hero canvas'),step,facingLeft);
  const walking=!!(magnitude||route.length);
  hero.classList.toggle('walking',walking);hero.classList.toggle('idle',!walking);
  paint();
  if(route.length||keys.size) requestAnimationFrame(advance);
  else {moving=false;target.hidden=true;if(destination>=0) speak();}
}
world.onpointerdown=event=>{
  if(!event.isPrimary || event.button!==0) return;
  if(event.target.closest('.site,.collectible,.traffic-inspector,.aircraft-hitbox')) return;
  drag={x:event.clientX,y:event.clientY,startX:view.x,startY:view.y,index:event.target.closest('.site')?.dataset.index,collectible:event.target.closest('.collectible')?.dataset.index,vehicle:event.target.closest('.traffic-inspector')?.dataset.index,aircraft:!!event.target.closest('.aircraft-hitbox')};
  world.setPointerCapture(event.pointerId);
};
world.onpointermove=event=>{
  if(!drag||!event.isPrimary) return;
  const deltaX=drag.x-event.clientX,deltaY=drag.y-event.clientY;
  if(!drag.panned&&Math.hypot(deltaX,deltaY)>7) {
    drag.panned=true;tour.follow=false;route=[];keys.clear();destination=-1;moving=false;target.hidden=true;
    document.body.classList.add('dragging');menu(false);dismiss();
  }
  if(drag.panned) {
    view.x=drag.startX+deltaX/scale;
    view.y=drag.startY+deltaY/scale;
    paint();
  }
};
world.onpointercancel=()=>{drag=null;document.body.classList.remove('dragging');};
world.onpointerup=event=>{
  if(!drag||!event.isPrimary) return;
  const press=drag;drag=null;
  document.body.classList.remove('dragging');
  if(press.panned) return;
  if(press.aircraft) inspectAircraft();
  else if(press.vehicle!==undefined) inspectVehicle(Number(press.vehicle));
  else if(press.index!==undefined) visit(Number(press.index));
  else if(press.collectible!==undefined) collect(Number(press.collectible));
  else if(spatial) {
    ray.setFromCamera({x:2*press.x/innerWidth-1,y:1-2*press.y/innerHeight},camera);
    const hit=ray.ray.intersectPlane(streetLevel,new THREE.Vector3());
    walk({x:hit.x,y:hit.z});
  } else {
    walk({x:view.x+(press.x-innerWidth/2)/scale,y:view.y+(press.y-innerHeight/2)/scale});
  }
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
let lastTraffic=performance.now(), posing=false;
function animateTraffic(now) {
  const elapsed=now-lastTraffic;
  if(elapsed>=1000/30) {
    lastTraffic=now;
    if(!recordPanel.open&&!activityDialog.open&&(!world.inert||intro.started)) {
      advanceAircraft(Math.min(elapsed,100)/1000);
      const waving=now<waveUntil,clipboard=now<clipboardUntil,celebrating=now<celebrateUntil;
      if(waving||clipboard||celebrating) sprite(find('#hero canvas'),0,facingLeft,waving?now/100:0,clipboard,celebrating);
      else if(posing&&!moving) sprite(find('#hero canvas'),0,facingLeft);
      posing=waving||clipboard||celebrating;
      drive(Math.min(elapsed,100)/1000,player,honk,now);
      if(!world.inert) animateCollectibles(now);
      followTour();
      if(!moving) drawTraffic();
      updateTour();
    }
  }
  requestAnimationFrame(animateTraffic);
}
requestAnimationFrame(animateTraffic);