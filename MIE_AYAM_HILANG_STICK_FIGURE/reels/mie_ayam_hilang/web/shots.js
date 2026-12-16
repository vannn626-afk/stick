// MIE AYAM HILANG — original stick-figure explainer shots
// 9:16 / bright cartoon world / bold ink outlines / continuous camera drift.
const HERO = { cols: PAL.red, hat: 'bandana', hatCol: '#f1bd38' };
const SELLER = { cols: PAL.blue, hat: 'bandana', hatCol: '#2f63c9' };
const KID = { cols: PAL.green, hat: 'bandana', hatCol: '#f2b52a' };
const SCI = { cols: PAL.yellow, hat: 'bandana', hatCol: '#3fa35b' };
const OFFICIAL = { cols: PAL.navy, hat: 'bandana', hatCol: '#e0392f' };
const SHOTS = [];

function camera(ctx,t,z=1.03,dx=0,dy=0){
  const j=shake(t*.35,3,1,7);
  applyCam(ctx,{x:540+dx+j[0],y:960+dy+j[1],z:z+Math.sin(t*.7)*.008,r:Math.sin(t*.45)*.003},1);
}
function sky(ctx,t,top='#73c9ef',bottom='#fff0ce',ground='#f2d7a1'){
  drawSky(ctx,top,bottom,-500,1550);
  drawSun(ctx,880,300,76,t,.65);
  drawCloud(ctx,150+t*5%1200,310,100,2,.92);
  drawCloud(ctx,780-t*3%1200,500,72,5,.8);
  ctx.fillStyle=ground;ctx.fillRect(-100,1450,1300,700);
  ctx.fillStyle='rgba(80,60,35,.12)';ctx.fillRect(-100,1450,1300,20);
}
function txt(ctx,s,x,y,size=44,color='#221c22',align='center'){
  ctx.save();ctx.font=`800 ${size}px Poppins, Arial, sans-serif`;ctx.textAlign=align;ctx.textBaseline='middle';
  ctx.lineJoin='round';ctx.lineWidth=Math.max(4,size*.12);ctx.strokeStyle='#fff8e8';ctx.strokeText(s,x,y);ctx.fillStyle=color;ctx.fillText(s,x,y);ctx.restore();
}
function box(ctx,x,y,w,h,fill='#fff',r=24,stroke=INK,lw=8){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.stroke();
}
function noodleBowl(ctx,x,y,s=1,empty=false,alpha=1){
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.scale(s,s);
  // bowl body
  ctx.beginPath();ctx.moveTo(-150,-40);ctx.quadraticCurveTo(-130,115,0,120);ctx.quadraticCurveTo(130,115,150,-40);ctx.closePath();ctx.fillStyle='#f7f0df';ctx.fill();ctx.lineWidth=12;ctx.strokeStyle=INK;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,-40,150,38,0,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle=INK;ctx.stroke();
  if(!empty){
    for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(-105+i*32,-52+Math.sin(i*2)*8);ctx.bezierCurveTo(-80+i*25,-115,10+i*15,-5,80+i*8,-74);ctx.strokeStyle='#e8b84f';ctx.lineWidth=13;ctx.lineCap='round';ctx.stroke();}
    ctx.fillStyle='#b66a38';ctx.beginPath();ctx.roundRect(-65,-102,70,38,12);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.stroke();
    ctx.fillStyle='#55a85d';ctx.beginPath();ctx.ellipse(80,-95,22,11,-.4,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#f2d7a1';ctx.beginPath();ctx.arc(-15,-120,18,0,Math.PI*2);ctx.fill();ctx.stroke();
  }
  ctx.restore();
}
function baksoBowl(ctx,x,y,s=1,alpha=1){
  noodleBowl(ctx,x,y,s,true,alpha);ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.scale(s,s);
  for(const [bx,by,r] of [[-65,-75,35],[0,-92,39],[70,-70,32]]){ctx.beginPath();ctx.arc(bx,by,r,0,Math.PI*2);ctx.fillStyle='#b87948';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.arc(bx-10,by-12,r*.25,0,Math.PI*2);ctx.fillStyle='#f3d4a9';ctx.fill();}
  ctx.restore();
}
function person(ctx,x,y,s,kind=HERO,face={eyes:'normal',mouth:'smile'},arms=POSE.idle.arms,extra={}){
  drawStick(ctx,Object.assign({x,y,s,cols:kind.cols,hat:kind.hat,hatCol:kind.hatCol,face,arms,legs:POSE.idle.legs,headTilt:Math.sin(y*.001)*.015},extra));
}
function stall(ctx,t,closed=false){
  box(ctx,80,520,920,850,'#f8dfb0',28);
  ctx.fillStyle='#d84a37';ctx.fillRect(60,600,960,145);
  txt(ctx,'MIE AYAM',540,670,72,'#fff');
  ctx.fillStyle='#fff4d7';ctx.fillRect(125,790,830,420);ctx.strokeStyle=INK;ctx.lineWidth=12;ctx.strokeRect(125,790,830,420);
  if(closed){ctx.fillStyle='#9cabb0';ctx.fillRect(125,790,830,420);for(let yy=800;yy<1210;yy+=58){ctx.strokeStyle='#53656c';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(125,yy);ctx.lineTo(955,yy);ctx.stroke();}}
  else {ctx.fillStyle='#f3b75a';ctx.fillRect(145,810,790,380);}
  ctx.fillStyle='#4c8b62';ctx.fillRect(80,1340,920,90);
  // wheels and cart base
  ctx.beginPath();ctx.arc(230,1450,58,0,Math.PI*2);ctx.arc(850,1450,58,0,Math.PI*2);ctx.fillStyle='#4c4c4c';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle=INK;ctx.stroke();
}
function cart(ctx,x,y,s=1,vanish=1){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=vanish;
  ctx.fillStyle='#b96a37';ctx.fillRect(-210,-160,420,230);ctx.strokeStyle=INK;ctx.lineWidth=12;ctx.strokeRect(-210,-160,420,230);
  ctx.fillStyle='#e23d32';ctx.beginPath();ctx.moveTo(-240,-160);ctx.lineTo(-180,-280);ctx.lineTo(180,-280);ctx.lineTo(240,-160);ctx.closePath();ctx.fill();ctx.stroke();
  txt(ctx,'MIE AYAM',0,-220,42,'#fff');
  for(const xx of [-145,145]){ctx.beginPath();ctx.arc(xx,100,42,0,Math.PI*2);ctx.fillStyle='#3e4348';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.stroke();}
  ctx.restore();
}
function phone(ctx,x,y,s=1){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);box(ctx,-190,-330,380,660,'#242b35',44,INK,14);box(ctx,-158,-280,316,555,'#f5f5f2',22,'#111',4);
  txt(ctx,'social',0,-220,38,'#2f63c9');
  for(let i=0;i<3;i++){box(ctx,-125,-150+i*130,250,105,'#fff',12,'#d8d8d8',4);ctx.beginPath();ctx.arc(-85,-110+i*130,22,0,Math.PI*2);ctx.fillStyle=['#e0392f','#3fa35b','#2f63c9'][i];ctx.fill();txt(ctx,'mangkuk kosong',10,-110+i*130,19,'#333');}
  ctx.restore();
}
function supermarket(ctx,t){
  box(ctx,70,500,940,850,'#f9e6c4',20);ctx.fillStyle='#e34b39';ctx.fillRect(70,500,940,130);txt(ctx,'SUPERMARKET',540,565,58,'#fff');
  for(let row=0;row<3;row++){ctx.fillStyle='#a76b42';ctx.fillRect(135,740+row*170,810,26);for(let i=0;i<6;i++){box(ctx,160+i*130,650+row*170,80,78,['#f3c34c','#77b66a','#7fb9d8'][i%3],10,INK,5);}}
  for(let i=0;i<5;i++){person(ctx,130+i*205,1660,300,[HERO,SELLER,KID,OFFICIAL,SCI][i],{eyes:'wide',mouth:'o'},POSE.handsUp.arms);}
}
function confetti(ctx,t){
  const colors=['#e0392f','#f2b52a','#3fa35b','#2f63c9','#fff'];
  for(let i=0;i<34;i++){const x=(i*173+Math.sin(t*2+i)*40)%1080;const y=(i*97+t*180)%1500;ctx.save();ctx.translate(x,y);ctx.rotate(t*2+i);ctx.fillStyle=colors[i%colors.length];ctx.fillRect(-9,-18,18,36);ctx.restore();}
}
function clipboard(ctx,x,y){box(ctx,x-100,y-145,200,280,'#f5f0df',16,INK,9);box(ctx,x-45,y-165,90,35,'#b6c0c5',10,INK,6);txt(ctx,'!',x,y-30,105,'#e0392f');for(let i=0;i<3;i++){ctx.strokeStyle='#7e8c92';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x-55,y+30+i*42);ctx.lineTo(x+55,y+30+i*42);ctx.stroke();}}

// 1 — Hook: the bowl disappears from breakfast.
SHOTS.push({start:0,end:5.0,tr:'whip',draw(ctx,lt,t){
  camera(ctx,t,1.02,0,0);sky(ctx,t,'#6fc5ef','#fff1d2','#e9ce9b');
  box(ctx,470,1080,530,100,'#9a603d',18);box(ctx,530,1015,420,35,'#dba46a',10);
  person(ctx,260,1580,430,HERO,{eyes:'wide',mouth:'o'},{L:[.3,-.1],R:[1.1,-1.1]});
  const a=lt<3.35?1:Math.max(0,1-(lt-3.35)/.65);
  noodleBowl(ctx,735,1050,1.05,false,a);
  if(a<.9){for(let i=0;i<7;i++)sparkle(ctx,650+i*28,900+Math.sin(t*5+i)*35,18*(1-a),1-a);}
  if(lt>3.1){burst(ctx,735,900,120,12,'#ffd34e',9,.45);}
}});
// 2 — The regular warung is open, but everything is missing.
SHOTS.push({start:5.0,end:12.0,tr:'whip',draw(ctx,lt,t){
  camera(ctx,t,1.02,Math.sin(lt)*12,0);sky(ctx,t,'#8bd2ef','#fff0d2','#d6c18f');stall(ctx,t,true);
  person(ctx,270,1610,410,HERO,{eyes:'wide',mouth:'o'},POSE.handsUp.arms);
  person(ctx,820,1600,390,SELLER,{eyes:'normal',mouth:'frown'},POSE.hips.arms);
  noodleBowl(ctx,540,1270,.75,true,1);
  txt(ctx,'KOSONG',540,950,58,'#d83e32');
}});
// 3 — Cart and ingredients vanish without a trace.
SHOTS.push({start:12.0,end:19.0,tr:'whip',draw(ctx,lt,t){
  camera(ctx,t,1.04,0,0);sky(ctx,t,'#74c7ed','#fff0ce','#e4c995');
  box(ctx,80,500,920,870,'#fff1d3',22);txt(ctx,'STOK HARI INI',540,590,55,'#4b5c60');
  for(let i=0;i<5;i++){box(ctx,145+i*165,760,115,220,'#c7d5cf',12,INK,7);if(lt<2.7){ctx.fillStyle=['#e5b94e','#b87948','#6ba95d'][i%3];ctx.fillRect(160+i*165,820,85,135);}}
  const vanish=Math.max(0,1-lt/3.2);cart(ctx,540,1370,.9,vanish);
  person(ctx,250,1660,380,SELLER,{eyes:'wide',mouth:'frown'},POSE.handsUp.arms);
  if(lt>2.6){for(let i=0;i<9;i++)sparkle(ctx,150+i*95,820+Math.sin(t*4+i)*90,20,Math.max(0,1-(lt-2.6)/1.4));}
}});
// 4 — Social media fills with photos of empty bowls.
SHOTS.push({start:19.0,end:28.0,tr:'whip',draw(ctx,lt,t){
  camera(ctx,t,1.08,0,0);sky(ctx,t,'#80ccec','#f7e6ce','#e5d2ac');
  phone(ctx,540,1000,1.08);
  person(ctx,190,1660,360,HERO,{eyes:'wide',mouth:'o'},POSE.handsUp.arms);
  person(ctx,880,1660,360,SELLER,{eyes:'normal',mouth:'frown'},POSE.hips.arms);
  noodleBowl(ctx,185,1190,.48,true);noodleBowl(ctx,890,1190,.48,true);
  if(lt>5){txt(ctx,'VIRAL!',540,430,72,'#e0392f');}
}});
// 5 — Long supermarket queue and frantic search for substitutes.
SHOTS.push({start:28.0,end:32.95,tr:'whip',draw(ctx,lt,t){
  camera(ctx,t,1.02,0,0);sky(ctx,t,'#7cc8e8','#fff0d2','#d6c38f');supermarket(ctx,t);
  for(let i=0;i<5;i++){ctx.fillStyle='#d94b3c';ctx.fillRect(120+i*210,1420,120,24);}
  txt(ctx,'CARI PENGGANTI',540,430,52,'#3b5963');
}});
// 6 — Emergency government meeting.
SHOTS.push({start:32.95,end:37.95,tr:'cut',draw(ctx,lt,t){
  camera(ctx,t,1.03,0,0);sky(ctx,t,'#657b91','#c4d2d9','#b7a98e');
  box(ctx,70,470,940,980,'#e8e2d5',24);box(ctx,130,570,820,230,'#f6f2e9',12);txt(ctx,'RAPAT DARURAT',540,675,60,'#c83d35');
  box(ctx,190,1130,700,190,'#8d5b3d',18);
  for(let i=0;i<3;i++)person(ctx,260+i*280,1620,350,[OFFICIAL,SELLER,SCI][i],{eyes:'wide',mouth:'o'},POSE.handsUp.arms);
  ctx.fillStyle='#e0392f';ctx.beginPath();ctx.arc(880,900,38+Math.sin(t*9)*7,0,Math.PI*2);ctx.fill();
  txt(ctx,'DARURAT',540,930,48,'#e0392f');
}});
// 7 — A child finds hope: bakso still exists.
SHOTS.push({start:37.95,end:42.95,tr:'whip',draw(ctx,lt,t){
  camera(ctx,t,1.06,0,-10);sky(ctx,t,'#6fc8ef','#fff1d0','#e8d19d');
  person(ctx,280,1640,390,HERO,{eyes:'wide',mouth:'smile'},POSE.handsUp.arms);
  person(ctx,800,1630,470,KID,{eyes:'happy',mouth:'grin'},POSE.handsUp.arms,{bob:Math.sin(t*5)*.01});
  baksoBowl(ctx,800,1050,1.05,1);
  burst(ctx,800,790,120,14,'#ffd34e',4,.45);
  txt(ctx,'BAKSO MASIH ADA!',540,470,48,'#31824a');
}});
// 8 — Everyone celebrates for a moment.
SHOTS.push({start:42.95,end:44.5,tr:'cut',draw(ctx,lt,t){
  camera(ctx,t,1.05,0,0);sky(ctx,t,'#70c9ef','#fff1ce','#e8d19d');confetti(ctx,t);
  person(ctx,170,1650,330,HERO,{eyes:'happy',mouth:'grin'},POSE.handsUp.arms);
  person(ctx,420,1640,350,SELLER,{eyes:'happy',mouth:'grin'},POSE.handsUp.arms);
  person(ctx,690,1640,350,KID,{eyes:'happy',mouth:'grin'},POSE.handsUp.arms);
  person(ctx,930,1650,330,OFFICIAL,{eyes:'happy',mouth:'grin'},POSE.handsUp.arms);
  txt(ctx,'YEAY!',540,520,90,'#e0392f');
}});
// 9 — A scientist arrives with bad news.
SHOTS.push({start:44.5,end:49.5,tr:'whip',draw(ctx,lt,t){
  camera(ctx,t,1.04,0,0);sky(ctx,t,'#8bc9e3','#f5e4cf','#d9c7a1');
  person(ctx,260,1640,390,HERO,{eyes:'normal',mouth:'smile'},POSE.idle.arms);
  person(ctx,520,1640,390,KID,{eyes:'normal',mouth:'smile'},POSE.idle.arms);
  const sx=lerp(1320,820,clamp(lt/1.1));
  person(ctx,sx,1600,440,SCI,{eyes:'wide',mouth:'frown'},POSE.handsUp.arms,{lean:-.12});
  clipboard(ctx,sx-25,950);
  txt(ctx,'KABAR BURUK',540,470,62,'#c83d35');
  if(lt>1.0){for(let i=0;i<4;i++)line(ctx,sx-180-i*24,1260-i*10,sx-260-i*30,1240-i*20,8,'#e0392f');}
}});
// 10 — Bakso begins to disappear. The world panics.
SHOTS.push({start:49.5,end:54.752625,tr:'whip',draw(ctx,lt,t){
  camera(ctx,t,1.0+lt*.045,0,0);sky(ctx,t,'#d96c5e','#f3c2a1','#c9a28a');
  person(ctx,170,1650,330,HERO,{eyes:'wide',mouth:'o'},POSE.handsUp.arms);
  person(ctx,430,1650,330,SELLER,{eyes:'wide',mouth:'o'},POSE.handsUp.arms);
  person(ctx,700,1650,330,KID,{eyes:'wide',mouth:'o'},POSE.handsUp.arms);
  person(ctx,930,1650,330,SCI,{eyes:'wide',mouth:'o'},POSE.handsUp.arms);
  const a=Math.max(0,1-lt/2.2);baksoBowl(ctx,540,1080,1.05,a);
  if(lt<2.3){for(let i=0;i<8;i++)sparkle(ctx,390+i*42,930+Math.sin(t*7+i)*35,20,a);}
  if(lt>2.1){ctx.fillStyle=`rgba(35,25,32,${Math.min(.82,(lt-2.1)/2.4)})`;ctx.fillRect(-100,-100,1300,2200);}
  if(lt>4.1){txt(ctx,'DUNIA PANIK',540,930,76,'#fff');}
}});
