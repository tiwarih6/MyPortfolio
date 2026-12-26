const places = ['About Me', 'Experience', 'Education', 'Projects', 'Skills', 'Contact'].map((name, index) => ({
  name, x: 110 + 210 * (index % 3), y: index < 3 ? 147 : 343
}));
const airport={runwayStart:480,runwayEnd:630,y:30,terminalX:610,terminalY:61};
const inAirportClearing=(x,y)=>x>458&&x<638&&y>8&&y<96;
const mapArt = document.createElement('canvas');
mapArt.width = 1280;
mapArt.height = 800;
let pen = mapArt.getContext('2d');
pen.translate(320, 200);
const ink = '#25283e', white = '#fff5cd', dark = '#41415a';
let seed = 709;
const treeSpots=[];
function random(limit) {
  seed = seed * 16807 % 2147483647;
  return Math.floor(seed / 2147483647 * limit);
}
function box(left, top, width, height, color) {
  pen.fillStyle = color;
  pen.fillRect(Math.round(left), Math.round(top), width, height);
}
function frame(left, top, width, height, color, edge = ink) {
  box(left, top, width, height, edge);
  box(left+2, top+2, width-4, height-4, color);
}
const pixelGlyphs={
  A:['010','101','111','101','101'],
  C:['011','100','100','100','011'],
  D:['110','101','101','101','110'],
  E:['111','100','110','100','111'],
  R:['110','101','110','101','101'],
  S:['011','100','010','001','110'],
  Z:['111','001','010','100','111']
};
function pixelText(text,left,top,size,color) {
  [...text].forEach((character,index)=>{
    const glyph=pixelGlyphs[character];
    if(!glyph) return;
    glyph.forEach((row,y)=>[...row].forEach((pixel,x)=>{
      if(pixel==='1') box(left+index*4*size+x*size,top+y*size,size,size,color);
    }));
  });
}
function oval(left, top, width, height, color) {
  for (let row=0; row<height; row+=2) {
    const radius = Math.round(width/2 * Math.sqrt(1 - ((row+1)/height*2-1)**2));
    box(left-radius, top+row, radius*2, 2, color);
  }
}
function tree(left, top) {
  oval(left+5,top-6,32,10,'#408658');
  frame(left-4,top-20,9,21,'#a45c3e');
  const shade = random(2) ? ['#227456','#58ad41','#96d748'] : ['#1b7256','#319e55','#74cc56'];
  for (const [offset, level, size] of [[0,0,32],[-9,1,16],[9,1,18],[0,-10,22]]) {
    oval(left+offset,top-37+level,size+4,size+2,'#214442');
  }
  oval(left,top-36,34,30,shade[0]);
  for (const [offset,level,size] of [[-9,1,15],[9,1,16],[0,-10,21],[0,5,18]]) {
    oval(left+offset,top-35+level,size,size,shade[1]);
    oval(left+offset-2,top-35+level,size-5,8,shade[2]);
  }
  for(let dot=0;dot<14;dot++) box(left-11+random(21),top-36+random(20),3,2,shade[random(3)]);
}
function street(vertical, position) {
  pen.save();
  if(vertical) pen.transform(0,1,1,0,0,0);
  for (const [radius,color] of [[39,'#568b60'],[38,'#c1b7a2'],[36,'#eddbb9'],[28,'#fff1ca'],[26,'#39394e'],[24,'#616579']]) {
    box(-320,position-radius,1280,radius*2,color);
  }
  for(let start=-320;start<960;start+=16) {
    for(const offset of [-37,28]) box(start,position+offset,1,9,'#b8ac9c');
    box(start,position-1,8,2,'#ffdd85');
    box(start+random(15),position+random(44)-22,3,1,'#707487');
  }
  pen.restore();
}
function car(left, top, paint) {
  pen.save(); pen.translate(left,top);
  box(-17,-5,37,17,'#45475c');
  frame(-18,-8,36,16,paint);
  box(-15,-6,29,2,white);
  frame(-11,-7,22,14,'#6096ad');
  box(-7,-6,12,12,paint); box(-7,-6,12,2,white);
  for(const side of [-4,4]) {
    box(15,side,2,3,'#fff3a4'); box(-17,side,2,3,'#e84645');
  }
  pen.restore();
}
function windowPane(left,top,width,height) {
  frame(left,top,width,height,'#397797');
  box(left+2,top+2,width-4,3,'#254865');
  box(left+2,top+6,width-4,height-8,'#80d5dc');
  box(left+width/2-1,top+2,2,height-4,ink);
  box(left-1,top+height,width+2,2,white);
}
function building({x,y}, index) {
  pen.save(); pen.translate(x,y);
  const paint = ['#ffda93','#7299ba','#c8644b','#9061b6','#efaa43','#52bdaf'][index];
  const roof = ['#e5513a','#b3d1db','#42728d','#78459f','#55718c','#218c85'][index];
  const width = buildingWidths[index];
  const left = -width/2;
  box(left+6,-53,width+3,59,'#428556');
  frame(left,-54,width,54,paint);
  box(left+2,-50,width-4,10,'#0003'); box(left+2,-6,width-4,4,dark);
  box(width/2-9,-49,7,43,'#0002');
  frame(-15,-1,30,6,'#e4d6b8','#7e7579');
  for(const side of [-1,1]) windowPane(side*31-10,-30,20,18);
  if(index===0) {
    frame(22,-77,12,23,'#c25b43'); frame(20,-80,16,6,'#ffe2aa');
    for(let row=0;row<16;row++) {
      const reach=39+row;
      box(-reach,-76+row*2,reach*2,3,ink);
      if(row) box(2-reach,-76+row*2,reach*2-4,2,row%3===0?'#ac3637':roof);
      if(row) for(let tile=5-reach;tile<reach-3;tile+=10) box(tile,-76+row*2,2,2,'#ff8860');
    }
    box(-55,-44,110,4,ink);box(-53,-44,106,2,white);
    for(let row=0;row<10;row++) box(-row*2-2,-60+row*2,row*4+4,2,ink);
    for(let row=0;row<9;row++) box(-row*2,-56+row*2,row*4+1,2,white);
    windowPane(-6,-49,12,11);
    for(const side of [-1,1]) {
      box(side*31-11,-12,22,5,'#407040');
      for(let flower=-9;flower<11;flower+=5) box(side*31+flower,-13,3,3,'#ff605c');
    }
  } else if(index===1) {
    frame(-40,-87,80,78,'#385578');
    for(let row=0;row<5;row++) for(let col=0;col<7;col++) {
      const start=-35+col*10, level=-80+row*12;
      box(start,level,8,10,(col+row)%4===0?'#9fe9ee':'#62b8de');
      box(start,level,8,3,'#3a84b8');
    }
    frame(-43,-90,86,8,roof); frame(-29,-96,16,8,roof);
    frame(-57,-38,114,9,roof);
    frame(-19,-50,38,23,'#253d63');
    pixelText('ZS',-10.5,-46,3,white);
  } else if(index===2) {
    frame(-64,-65,128,20,roof); box(-62,-62,124,3,'#79a1ad');
    frame(-66,-48,132,7,white);
    for(const start of [-54,-22,16,48]) {
      frame(start,-42,8,39,white);box(start-2,-40,12,3,'#ffefca');box(start-2,-8,12,4,'#ffefca');
    }
    frame(-25,-81,50,43,paint);
    for(let row=0;row<10;row++) box(-3-row*3,-94+row*2,6+row*6,2,ink);
    for(let row=0;row<8;row++) box(-row*3,-91+row*2,1+row*6,2,roof);
    oval(0,-73,28,28,ink);oval(0,-71,24,24,white);
    box(-1,-68,2,10,ink);box(0,-60,7,2,ink);
    frame(-28,-43,56,7,white);
  } else {
    frame(left-2,-69,width+4,24,roof);box(left,-67,width,3,'#ffffff66');
    frame(left-4,-50,width+8,9,white);
    if(index===3) {
      frame(-43,-66,86,24,'#31294a');
      pixelText('ARCADE',-34.5,-61,3,'#ff8ecd');
      for(let side of [-39,36]) for(let level=-62;level<-45;level+=6) box(side,level,3,3,'#ffe75c');
      for(let start=-45;start<45;start+=10) box(start,-39,9,5,'#fa7abb');
    } else if(index===4) {
      for(const start of [-49,23]) {
        frame(start,-74,25,18,'#c9d6cd');
        for(let vent=0;vent<4;vent++) box(start+4,-70+vent*3,17,2,dark);
      }
      frame(-22,-62,44,24,ink);pen.fillStyle='#ffd263';pen.font='bold 18px monospace';pen.fillText('</>',-16,-44);
      for(const start of [-46,16]) {frame(start,-33,30,29,dark);for(let row=0;row<5;row++) box(start+3,-29+row*5,24,3,'#93a4b4');}
    } else {
      for(let start=-50;start<50;start+=10) box(start,-45,10,10,start%20===0?white:'#f4574e');
      frame(-18,-73,36,25,white);
      for(let dot=0;dot<16;dot++) for(const side of [-1,1]) box(side*dot-1,-59-Math.floor(dot*.7),3,2,'#ca4942');
    }
  }
  frame(-11,-28,22,28,index===0?'#944933':'#315775');
  box(-8,-25,16,13,'#93d5dd'); box(-1,-26,2,24,ink);box(3,-10,3,2,'#ffd75d');
  pen.restore();
}
const buildingWidths = [100,110,122,108,112,100];
box(-320,-200,1280,800,'#86c95c');
for(let dot=0;dot<17000;dot++) box(random(1280)-320,random(800)-200,random(4)+1,2,['#73bc56','#a3d961','#78c359'][random(3)]);
for(const position of [215,425]) street(true,position);
street(false,200);
for(const center of [215,425]) {
  box(center-26,162,52,76,'#616579');
  for(let stripe=-20;stripe<=20;stripe+=7) for(const side of [-1,1]) {
    box(center+stripe,194+side*31,4,12,'#faf2d5');
    box(center-6+side*32,200+stripe,12,4,'#faf2d5');
  }
}
box(airport.runwayStart-8,airport.y-17,airport.runwayEnd-airport.runwayStart+16,34,'#c1b7a2');
box(airport.runwayStart-5,airport.y-14,airport.runwayEnd-airport.runwayStart+10,28,'#39394e');
box(airport.runwayStart,airport.y-11,airport.runwayEnd-airport.runwayStart,22,'#616579');
for(let x=airport.runwayStart+10;x<airport.runwayEnd-8;x+=18) box(x,airport.y-1,9,2,'#fff5cd');
for(const x of [airport.runwayStart+5,airport.runwayEnd-11]) for(let stripe=0;stripe<4;stripe++) box(x+stripe*2,airport.y-9,1,18,'#fff5cd');
box(airport.terminalX-18,airport.terminalY-13,36,25,'#428556');
frame(airport.terminalX-15,airport.terminalY-11,30,20,'#c8644b');
frame(airport.terminalX-17,airport.terminalY-16,34,7,'#41415a');
windowPane(airport.terminalX-11,airport.terminalY-6,8,8);
windowPane(airport.terminalX+3,airport.terminalY-6,8,8);
frame(airport.terminalX-5,airport.terminalY+2,10,7,'#315775');
for(let x=airport.runwayStart;x<=airport.runwayEnd;x+=12) {
  box(x,airport.y-19,2,2,'#ffd04f');box(x,airport.y+17,2,2,'#ffd04f');
}
const terrain = document.createElement('canvas');
terrain.width = mapArt.width;
terrain.height = mapArt.height;
terrain.getContext('2d').drawImage(mapArt,0,0);
for(let row=-140;row<650;row+=37) for(let col=-310;col<970;col+=31) {
  if((col<15 || col>630 || row<23 || row>424) && Math.abs(row-200)>53 && Math.abs(col-215)>62 && Math.abs(col-425)>62 && !inAirportClearing(col,row)) {
    const spot={x:col+random(12),y:row+random(8)};
    if(!inAirportClearing(spot.x,spot.y)) {
      treeSpots.push(spot);
      tree(spot.x,spot.y);
    }
  }
}
for(const [index,place] of places.entries()) {
  const {x,y}=place;
  const pathStart=index<3?0:-105;
  box(x-12,y+pathStart,24,18-pathStart,'#d8bf91');
  for(let level=pathStart;level<18;level+=8) box(x-11,y+level,22,7,'#efdaa8');
  for(const side of [-1,1]) {
    const edge=x+side*(index%3===1?62:72);
      if(!inAirportClearing(edge,y-66)) tree(edge,y-66);
      if(!inAirportClearing(edge+side*4,y-28)) tree(edge+side*4,y-28);
    for(let flower=0;flower<16;flower++) {
      const start=x+side*(23+random(46)), top=y+random(12)+4;
      box(start,top,2,3,'#488843');box(start-1,top,3,2,['#fff6ce','#ffd84d','#fc7471'][random(3)]);
    }
  }
  building(place,index);
}
const traffic = [
  {x:85,y:212,dx:1,dy:0,color:'#e9503a',speed:58},
  {x:535,y:188,dx:-1,dy:0,color:'#ffc038',speed:65},
  {x:203,y:93,dx:0,dy:1,color:'#56b3e4',speed:50},
  {x:437,y:314,dx:0,dy:-1,color:'#ef8051',speed:55}
];
for(const vehicle of traffic) {
  const art=document.createElement('canvas');
  art.width=40;art.height=20;
  pen=art.getContext('2d');
  car(19,9,vehicle.color);
  vehicle.art=art;
  vehicle.angle=Math.atan2(vehicle.dy,vehicle.dx);
  const model=new THREE.Group();
  function part(base,length,height,width,color,offset=0,side=0) {
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(length,height,width),new THREE.MeshLambertMaterial({color}));
    mesh.position.set(offset,base+height/2,side);
    model.add(mesh);
  }
  part(0,30,5,17,ink);part(4,36,7,16,vehicle.color);part(11,22,6,14,'#325779');part(17,16,2,14,vehicle.color);
  for(const side of [-5,5]) part(6,2,3,4,white,18,side);
  model.rotation.y=-vehicle.angle;
  vehicle.model=model;
}
pen=mapArt.getContext('2d');

function signalColor(axis,now) {
  const phase=now%16000;
  if(phase<6000) return axis==='horizontal'?'green':'red';
  if(phase<8000) return axis==='horizontal'?'amber':'red';
  if(phase<14000) return axis==='vertical'?'green':'red';
  return axis==='vertical'?'amber':'red';
}

function drive(seconds,walker,honk,now) {
  for(const vehicle of traffic) {
    const {x,y,dx,dy,speed}=vehicle;
    const ahead=(walker.x-x)*dx+(walker.y-y)*dy;
    const across=Math.abs((walker.x-x)*dy-(walker.y-y)*dx);
    const blocked=ahead>0 && ahead<=38 && across<16;
    if(blocked&&(!vehicle.blocked || now-vehicle.lastHonk>=2000)) {
      honk();vehicle.lastHonk=now;
    }
    vehicle.blocked=blocked;
    if(blocked) continue;
    const axis=dx?'horizontal':'vertical';
    const position=axis==='horizontal'?x:y,direction=axis==='horizontal'?dx:dy;
    const crossings=axis==='horizontal'?[215,425]:[200];
    const redLight=crossings.some(crossing=>{
      const distance=(crossing-position)*direction;
      return distance>=0&&distance<=62&&signalColor(axis,now)!=='green';
    });
    if(redLight) continue;
    const travel=speed*seconds;
    const yielding=traffic.some(other=>{
      if(other.dx===dx || other.dy===dy) return false;
      const distance=(other.x-x)*dx+(other.y-y)*dy;
      const crossing=(x-other.x)*other.dx+(y-other.y)*other.dy;
      return distance>=28 && distance-travel<28 && crossing>-28 && (crossing<28 || (dy!==0 && crossing<38 && !other.blocked));
    });
    if(yielding) continue;
    vehicle.x+=dx*travel;vehicle.y+=dy*travel;
    vehicle.angle=Math.atan2(dy,dx);
    vehicle.model.rotation.y=-vehicle.angle;
    if(vehicle.x>980) vehicle.x=-340;
    if(vehicle.x<-340) vehicle.x=980;
    if(vehicle.y>620) vehicle.y=-220;
    if(vehicle.y<-220) vehicle.y=620;
  }
}

function buildTown() {
  const town = new THREE.Group();
  const blocks = [];
  const cube = new THREE.BoxGeometry();
  function block(x,base,z,width,height,depth,color) {
    const matrix = new THREE.Matrix4().makeScale(width,height,depth);
    matrix.setPosition(x,base+height/2,z);
    blocks.push({matrix,color});
  }
  const grass = terrain.getContext('2d');
  grass.translate(320,200);
  function tree3D(x,z) {
    grass.fillStyle='#509950';
    grass.fillRect(x-9,z-13,28,23);
    block(x,0,z,7,19,7,'#92553b');
    block(x,13,z,26,13,25,'#247553');
    block(x,19,z,29,13,27,'#46a94e');
    block(x,32,z,20,8,19,random(2)?'#9dda48':'#73cd50');
  }
  for(const {x,y} of treeSpots) tree3D(x,y);
  for(const [index,{x,y:z}] of places.entries()) {
    const width=buildingWidths[index];
    const roof=['#ea5239','#a4c5d4','#45748f','#884bb4','#536d87','#269b91'][index];
    const wall=['#ffda93','#7299ba','#c8644b','#9061b6','#efaa43','#52bdaf'][index];
    grass.fillStyle='#509950';
    grass.fillRect(x-width/2,z-61,width+13,62);
    for(let step=index<3?0:-104;step<18;step+=8) {
      grass.fillStyle='#efdaa8';grass.fillRect(x-12,z+step,24,7);
    }
    for(const side of [-1,1]) {
      const edge=x+side*(index%3===1?62:72);
      if(!inAirportClearing(edge,z-66)) tree3D(edge,z-66);
      if(!inAirportClearing(edge+side*4,z-28)) tree3D(edge+side*4,z-28);
      for(let flower=0;flower<12;flower++) block(x+side*(22+random(43)),0,z+5+random(10),3,3,3,['#fff6ce','#ffd84d','#fc7471'][random(3)]);
    }
    function facade(span,bottom,top,depth,front,color) {
      block(x,bottom,front-depth/2,span,top-bottom,depth,color);
      const art=document.createElement('canvas');
      art.width=span;art.height=top-bottom;
      art.getContext('2d').drawImage(mapArt,320+x-span/2,200+z-top,span,art.height,0,0,span,art.height);
      const face=new THREE.CanvasTexture(art);
      face.colorSpace=THREE.SRGBColorSpace;
      face.magFilter=face.minFilter=THREE.NearestFilter;
      const panel=new THREE.Mesh(new THREE.PlaneGeometry(span,art.height),new THREE.MeshBasicMaterial({map:face}));
      panel.position.set(x,(top+bottom)/2,front+.15);
      town.add(panel);
    }
    const height=[44,38,48,69,69,69][index];
    facade(width,0,height,51,z,wall);
    block(x,0,z+3,30,3,7,'#fff2ce');
    block(x,height,z-25,width+5,3,55,ink);
    block(x,height+3,z-25,width+3,3,53,roof);
    if(index===0) {
      for(let tier=0;tier<6;tier++) block(x,50+tier*5,z-25,106-tier*5,5,51-tier*8,roof);
      block(x+28,63,z-29,12,24,12,'#b64634');
      block(x+28,87,z-29,16,4,16,white);
    } else if(index===1) {
      facade(80,38,88,34,z-10,'#385578');
      block(x,88,z-27,87,6,39,roof);
      block(x-18,94,z-32,18,7,14,'#6888a8');
    } else if(index===2) {
      facade(50,43,80,28,z+1,wall);
      for(let tier=0;tier<5;tier++) block(x,80+tier*4,z-13,58-tier*11,4,32,roof);
    } else {
      block(x,42,z+3,width+6,4,9,white);
      for(const side of [-1,1]) block(x+side*31,75,z-31,18,7,14,'#c6d5cf');
    }
  }
  block(airport.terminalX,0,airport.terminalY,28,13,20,'#c8644b');
  block(airport.terminalX,13,airport.terminalY,32,3,24,'#41415a');
  block(airport.terminalX,16,airport.terminalY-2,20,7,15,'#4d9eb7');
  block(airport.terminalX+8,23,airport.terminalY-2,7,5,10,'#f5f0d6');
  for(const vehicle of traffic) town.add(vehicle.model);
  const models=new THREE.InstancedMesh(cube,new THREE.MeshLambertMaterial(),blocks.length);
  blocks.forEach(({matrix,color},index)=>{
    models.setMatrixAt(index,matrix);models.setColorAt(index,new THREE.Color(color));
  });
  const sun=new THREE.DirectionalLight(0xfff2d5,2.1);
  sun.position.set(-4,8,4);
  town.add(models,sun,new THREE.HemisphereLight(0xfffaff,0xb2b6ed,1.5));
  return town;
}