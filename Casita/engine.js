/* ===== Casita Mágica: motor ===== */
(function(){"use strict";
const $=id=>document.getElementById(id);
const H=700,FLOOR=600,SAVE="casita.v1";
const SC={adulto:0.95,abuelo:0.92,nina:0.8,nino:0.8,bebe:0.62,gato:1.0,perro:1.05};
let st=null,place=null,scale=1,camX=0,uid=1,drag=null,selected=null,audio=null;
const world=$("world"),view=$("view");
/* ---------- sonido ---------- */
function snd(k){try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume();const t=audio.currentTime;
 const tone=(f,f2,d,type,v,dl)=>{const o=audio.createOscillator(),g=audio.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t+(dl||0));if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+(dl||0)+d);g.gain.setValueAtTime(v||0.12,t+(dl||0));g.gain.exponentialRampToValueAtTime(0.001,t+(dl||0)+d);o.connect(g);g.connect(audio.destination);o.start(t+(dl||0));o.stop(t+(dl||0)+d+0.02);};
 const noise=(d,v,f)=>{const n=audio.createBufferSource(),b=audio.createBuffer(1,audio.sampleRate*d,audio.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);n.buffer=b;const fl=audio.createBiquadFilter();fl.type="lowpass";fl.frequency.value=f||1200;const g=audio.createGain();g.gain.value=v||0.15;n.connect(fl);fl.connect(g);g.connect(audio.destination);n.start();};

 const M={pop:()=>tone(500,900,0.08,"sine",0.1),pick:()=>tone(700,1000,0.06,"sine",0.06),drop:()=>tone(300,180,0.1,"triangle",0.08),boing:()=>tone(200,800,0.3,"sine",0.12),
  ding:()=>{tone(1047,0,0.4,"triangle",0.1);tone(1319,0,0.5,"triangle",0.08,0.12);},cash:()=>{tone(1319,0,0.08,"square",0.05);tone(1760,0,0.25,"square",0.05,0.08);},
  eat:()=>{[0,0.12,0.24].forEach(d=>tone(300,200,0.08,"square",0.06,d));},water:()=>noise(1.2,0.12,2400),flush:()=>noise(1.6,0.2,800),sizzle:()=>noise(1.4,0.08,5000),
  magic:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,0,0.2,"triangle",0.07,i*0.07)),plane:()=>tone(120,400,2.5,"sawtooth",0.04),bell:()=>[0,0.25,0.5].forEach(d=>tone(1568,0,0.3,"triangle",0.08,d)),
  meow:()=>tone(700,500,0.35,"triangle",0.1),woof:()=>{tone(220,160,0.12,"square",0.08);tone(220,160,0.12,"square",0.08,0.18);},zz:()=>tone(220,200,0.6,"sine",0.04)};
 if(typeof k==="number")tone(k,0,0.35,"triangle",0.1);else if(M[k])M[k]();}catch(e){}}
/* ---------- estado ---------- */
function blank(){return {cur:"casa",pocket:[],places:{},seen:false};}
function load(){try{st=JSON.parse(localStorage.getItem(SAVE)||"null");}catch(e){st=null;}if(!st)st=blank();uid=1;
 for(const id in st.places)for(const o of st.places[id].objs)uid=Math.max(uid,o.id+1);for(const o of st.pocket)uid=Math.max(uid,o.id+1);}
let saveT=null;function save(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(SAVE,JSON.stringify(st));}catch(e){}},300);}
function initPlace(P){const objs=[];
 for(const c of P.chars||[]){const d=Object.assign(charDefaults(c.kind),c);delete d.x;delete d.y;objs.push({id:uid++,type:"char",x:c.x,y:c.y,look:d,pose:"stand"});}
 for(const i of P.items||[])objs.push({id:uid++,type:"item",e:i.e,x:i.x,y:i.y,s:i.s});
 for(const p of P.props)if(p.item)objs.push({id:uid++,type:"item",e:p.e,x:p.x,y:p.y,s:p.s});
 return {objs,dark:{},camX:0,state:{}};}
function PS(){if(!st.places[place.id])st.places[place.id]=initPlace(place);return st.places[place.id];}
/* ---------- dibujo del lugar ---------- */
function roomBG(r,i){const d=document.createElement("div");d.className="room";d.style.left=i*1000+"px";
 const wall=r.sky?`linear-gradient(${r.wall2},${r.wall} 70%)`:`repeating-linear-gradient(90deg,${r.wall} 0 60px,${r.wall2} 60px 120px)`;
 const floor=r.tiles?`repeating-conic-gradient(${r.floor} 0 25%,${r.floor2} 0 50%) 0 0/80px 80px`:r.sea?`linear-gradient(${r.floor},${r.floor2})`:`repeating-linear-gradient(90deg,${r.floor} 0 140px,${r.floor2} 140px 146px)`;
 d.innerHTML=`<div class="wall" style="background:${wall}"></div><div class="floor" style="background:${floor}"></div>${r.sky?"":`<div class="trim"></div>`}`+
  (r.win?`<div class="win" style="left:${380+i%2*120}px"><div class="cur l"></div><div class="cur r"></div></div>`:"")+
  (r.bigwin?`<div class="bigwin"><div class="planeFly">✈️</div></div>`:"")+(r.sun?`<div class="sun">☀️</div><div class="cloud" style="left:200px">☁️</div><div class="cloud" style="left:700px;top:120px">☁️</div>`:"")+
  (r.sea?`<div class="sea"></div><div class="wave">🌊</div>`:"")+(r.stars?`<div class="wstars">⭐ ✨ 🌙 ✨ ⭐</div>`:"")+
  `<div class="night" ${PS().dark[i]?"":"hidden"}></div>`;
 return d;}
function propEl(p,idx){const d=document.createElement("div");d.className="prop"+(p.act||p.seat||p.bed?" act":"")+(p.act?" tap":"");d.dataset.idx=idx;
 if(p.t==="rect"){Object.assign(d.style,{left:p.x+"px",top:p.y+"px",width:p.w+"px",height:p.h+"px",background:p.c,borderRadius:(p.r||4)+"px"});d.classList.add("rect");
  if(p.rot){d.style.transform="rotate("+p.rot+"deg)";d.style.transformOrigin="0 0";}
  if(p.label)d.innerHTML=`<span class="plabel">${p.label}</span>`;
  if(p.act==="tv")d.innerHTML=`<div class="screen off"></div>`;if(p.act==="board")d.innerHTML=`<div class="chalk">¡Hola! 📚</div>`;
  if(p.act==="xray")d.innerHTML=`<div class="xscreen">Acuesta a alguien<br>en la camilla 🩻</div>`;if(p.act==="departures")d.innerHTML=`<div class="dep">✈️ SALIDAS<br><b>PLAYA</b> 🏖️ · A tiempo</div>`;
  if(p.act==="easel")d.innerHTML=`<div class="canvasArt"></div>`;if(p.act==="mirror")d.innerHTML=`<div class="mshine"></div>`;
  if(p.act==="fridge"||p.act==="wardrobe")d.innerHTML+=`<div class="door"></div>`;
  if(p.water)d.classList.add("waterR");if(p.act==="oven")d.innerHTML+=`<div class="ovenwin"></div>`;}
 else{d.classList.add("emo");d.textContent=p.e;Object.assign(d.style,{left:p.x+"px",top:p.y+"px",fontSize:p.s+"px"});if(p.flip)d.classList.add("flip");}
 if(p.act==="plane")d.classList.add("planeP");
 return d;}
function objEl(o){const d=document.createElement("div");d.className=o.type==="char"?"char":"item";d.dataset.id=o.id;o.el=d;renderObj(o,true);return d;}
function renderObj(o,full){const d=o.el;if(!d)return;
 if(o.type==="char"){const sc=SC[o.look.kind]||0.6;if(full||o._pose!==o.pose||o._mood!==o.mood||o._v!==o.v){o._pose=o.pose;o._mood=o.mood;o._v=o.v;
   d.innerHTML=`<svg viewBox="-90 -260 180 270" width="${180*sc}" height="${270*sc}">${charSVG(o.look,o.pose,o.mood)}</svg>`+(o.look.name?`<div class="nm">${esc(o.look.name)}</div>`:"");}
  d.classList.toggle("lie",o.pose==="lie");d.classList.toggle("sel",selected===o);d.classList.toggle("swim",!!o.swim);d.classList.toggle("swinging",!!o.swing);}
 else{if(full||d.textContent!==o.e){d.textContent=o.e;d.style.fontSize=(o.s||56)+"px";}}
 d.style.left=o.x+"px";d.style.top=o.y+"px";d.style.zIndex=drag&&drag.o===o?99999:Math.round(o.y)+(o.type==="item"?2:0)+(o.holder?5:0)+(o.pose==="lie"?-40:0);}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function buildPlace(id){const P=PLACES.find(p=>p.id===id)||PLACES[0];place=P;st.cur=P.id;const S=PS();
 world.innerHTML="";world.style.width=P.rooms.length*1000+"px";
 P.rooms.forEach((r,i)=>world.appendChild(roomBG(r,i)));
 P.props.forEach((p,i)=>{if(!p.item)world.appendChild(propEl(p,i));});
 for(const o of S.objs)world.appendChild(objEl(o));
 camX=S.camX||0;$("pname").textContent=P.icon+" "+P.name;document.body.style.setProperty("--theme",P.color);
 resize();renderPocket();save();snd("pop");}
/* ---------- cámara ---------- */
function resize(){const vh=view.clientHeight,vw=view.clientWidth;scale=vh/H;world.style.height=H+"px";clampCam();}
function clampCam(){const vw=view.clientWidth/scale;const maxX=Math.max(0,place.rooms.length*1000-vw);camX=Math.max(0,Math.min(maxX,camX));world.style.transform=`translate(${-camX*scale}px,0) scale(${scale})`;if(st.places[place.id])st.places[place.id].camX=camX;
 const rid=Math.min(place.rooms.length-1,Math.floor((camX+vw/2)/1000));$("rname").textContent=place.rooms[rid].name;$("prevR").disabled=camX<=0;$("nextR").disabled=camX>=maxX-1;}
function toWorld(cx,cy){const r=view.getBoundingClientRect();return {x:(cx-r.left)/scale+camX,y:(cy-r.top)/scale};}
function goRoom(dir){const vw=view.clientWidth/scale;const target=Math.round((camX+dir*1000)/1000)*1000+(dir>0?0:0);const start=camX,end=Math.max(0,Math.min(place.rooms.length*1000-vw,target));const t0=performance.now();
 const step=n=>{const k=Math.min(1,(n-t0)/350);camX=start+(end-start)*(1-Math.pow(1-k,3));clampCam();if(k<1)requestAnimationFrame(step);else save();};requestAnimationFrame(step);snd("pop");}
/* ---------- física sencilla ---------- */
function rooms(){return place.rooms;}
function supportAt(x,y,o){let best=FLOOR;const ri=Math.max(0,Math.min(place.rooms.length-1,Math.floor(x/1000)));
 place.props.forEach(p=>{if(p.t!=="rect"||!(p.surface))return;if(x>=p.x-4&&x<=p.x+p.w+4&&p.y>=y-12&&p.y<best)best=p.y;});
 return best;}
function inWater(x,y){return place.props.find(p=>p.water&&x>=p.x&&x<=p.x+p.w&&y>=p.y-30);}
const falling=new Set();
function settle(o){o.vy=0;falling.add(o);}
function physics(dt){for(const o of falling){if(o.holder||(drag&&drag.o===o)){falling.delete(o);continue;}
  const sup=supportAt(o.x,o.y,o);const w=o.type==="char"&&inWater(o.x,o.y);
  if(w){o.swim=true;o.vy=0;o.y+=(w.y+40-o.y)*Math.min(1,dt*6);if(Math.abs(w.y+40-o.y)<1){falling.delete(o);}renderObj(o);continue;}
  o.vy+=2600*dt;o.y+=o.vy*dt;if(o.y>=sup){o.y=sup;if(o.vy>500&&o.type==="char"){snd("boing");pop(o.x,o.y-20,"💫");}else if(o.vy>300)snd("drop");o.vy=0;falling.delete(o);save();}
  renderObj(o);}}
/* ---------- interacciones ---------- */
function propAt(x,y,filter){let best=null;place.props.forEach((p,i)=>{if(p.item||(filter&&!filter(p)))return;let hit=false;
  if(p.t==="rect")hit=x>=p.x&&x<=p.x+p.w&&y>=p.y-10&&y<=p.y+p.h;else{const s=p.s;hit=Math.abs(x-p.x)<s*0.55&&y<=p.y+10&&y>=p.y-s*1.0;}
  if(hit)best={p,i};});return best;}
function seatFor(o,x,y){let best=null,bd=110;
 place.props.forEach((p,i)=>{if(!(p.seat||p.bed||p.act==="plane"))return;const n=p.bed?(p.beds||1):p.act==="plane"?(p.seats||4):(p.seats||1);
  for(let k=0;k<n;k++){let sx,sy;
   if(p.t==="emoji"){const w=p.s*(p.act==="plane"?0.5:0.6);sx=p.x+(n>1?(-w/2+w*(k+0.5)/n):0);sy=p.bed?p.y-p.s*0.38:p.act==="plane"?p.y-p.s*0.22:p.swing?p.y:p.y-p.s*0.32;}
   else{sx=p.x+p.w/2;sy=p.y;}
   const taken=PS().objs.some(q=>q!==o&&q.type==="char"&&q.seat&&q.seat.i===i&&q.seat.k===k);if(taken)continue;
   const d=Math.hypot(sx-x,sy-y);if(d<bd){bd=d;best={i,k,sx,sy,bed:!!p.bed,plane:p.act==="plane",p};}}});
 return best;}
function charNear(x,y,except,r){let best=null,bd=r||80;for(const o of PS().objs){if(o.type!=="char"||o===except)continue;const sc=SC[o.look.kind]||0.6;const hy=o.pose==="lie"?o.y-30:o.y-(o.pose==="sit"?150:190)*sc;
  const d=Math.min(Math.hypot(o.x-x,hy-y),Math.hypot(o.x-x,(o.y-120*sc)-y));if(d<bd){bd=d;best=o;}}return best;}
function headOf(o){const sc=SC[o.look.kind]||0.6;return {x:o.x,y:o.pose==="lie"?o.y-40:o.y-(o.pose==="sit"?150:190)*sc};}
const EATS=new Set(FOOD.concat(["🍳","🥘","🥪","🍿","🍟","🍕","🥖","🍦","🍧","🍨","🍹","🧃","🍬","🥗","🍝","🥨","🍼","🍫","🍬","🥥"]));
function dropChar(o,x,y){o.seat=null;o.swim=false;o.swing=false;o.pose="stand";o.mood=null;
 const s=seatFor(o,x,y);
 if(s){o.x=s.sx;o.y=s.sy;o.seat={i:s.i,k:s.k};o.pose=s.bed?"lie":"sit";snd("pop");
  if(s.bed){const ri=Math.floor(o.x/1000);if(PS().dark[ri]){o.mood="sleep";snd("zz");}}
  if(s.p.salon)setTimeout(()=>openEditor(o,"pelo"),250);
  if(s.p.swing)o.swing=true;
  if(s.p.xspot)xrayShow(o);
  renderObj(o);save();return;}
 const pr=propAt(x,y,p=>p.xspot);if(pr){o.x=x;o.y=pr.p.y;o.pose="lie";xrayShow(o);renderObj(o);save();return;}
 const sl=propAt(x,y,p=>p.slide);if(sl){slideDown(o);return;}
 o.x=x;o.y=y;renderObj(o);settle(o);}
function dropItem(o,x,y){o.holder=null;
 const c=charNear(x,y,null,90);
 if(c){const h=headOf(c);if(EATS.has(o.e)&&Math.hypot(h.x-x,h.y-y)<75){eat(c,o);return;}
  o.holder=c.id;o.x=c.x;o.y=c.y;snd("pick");posHeld();save();return;}
 const pr=propAt(x,y,p=>!!p.cook);if(pr&&pr.p.cook[o.e]){o.x=x;o.y=pr.p.t==="rect"?pr.p.y:y;renderObj(o);cook(o,pr.p.cook[o.e],pr.i);return;}
 const pl=propAt(x,y,p=>p.act==="plane");
 o.x=x;o.y=y;renderObj(o);settle(o);}
function eat(c,o){removeObj(o);c.mood="eat";renderObj(c);snd("eat");pop(c.x,headOf(c).y-30,"😋");setTimeout(()=>{pop(c.x,headOf(c).y-40,"💖");c.mood=null;renderObj(c);},900);save();}
function cook(o,out,i){snd("sizzle");const sm=pop(o.x,o.y-40,"💨",true);o.el.classList.add("cooking");setTimeout(()=>{o.e=out;o.el.classList.remove("cooking");renderObj(o,true);pop(o.x,o.y-50,"✨");snd("ding");save();},1600);}
function posHeld(){for(const o of PS().objs){if(!o.holder)continue;const c=PS().objs.find(q=>q.id===o.holder);if(!c){o.holder=null;settle(o);continue;}
 const sc=SC[c.look.kind]||0.6;if(c.pose==="lie"){o.x=c.x-40;o.y=c.y-30;}else{o.x=c.x+40*sc;o.y=c.y-(c.pose==="sit"?60:100)*sc;}renderObj(o);}}
function removeObj(o){const S=PS();S.objs=S.objs.filter(q=>q!==o);if(o.el)o.el.remove();falling.delete(o);}
function pop(x,y,e,big){const d=document.createElement("div");d.className="pop"+(big?" big":"");d.textContent=e;d.style.left=x+"px";d.style.top=y+"px";world.appendChild(d);setTimeout(()=>d.remove(),1200);return d;}
function spawnFrom(p,list){const e=list[Math.floor(Math.random()*list.length)];const x=(p.t==="rect"?p.x+p.w/2:p.x)+(Math.random()*80-40);const y=p.t==="rect"?p.y+20:p.y-p.s*0.6;
 if(PS().objs.filter(o=>o.type==="item").length>70){const old=PS().objs.find(o=>o.type==="item"&&!o.holder);if(old)removeObj(old);}
 const o={id:uid++,type:"item",e,x,y,s:52};PS().objs.push(o);world.appendChild(objEl(o));o.vy=-500;falling.add(o);snd("pop");save();}
function particles(x,y,w,h,e,n,dur){for(let k=0;k<n;k++)setTimeout(()=>{const d=document.createElement("div");d.className="drop";d.textContent=e;d.style.left=(x+Math.random()*w)+"px";d.style.top=y+"px";d.style.setProperty("--h",h+"px");world.appendChild(d);setTimeout(()=>d.remove(),900);},Math.random()*dur);}
function xrayShow(o){const i=place.props.findIndex(p=>p.act==="xray");if(i<0)return;const el=world.querySelector('.prop[data-idx="'+i+'"] .xscreen');if(!el)return;
 el.innerHTML=o.look.kind==="gato"||o.look.kind==="perro"?"🦴🦴🦴<br>¡Un hueso de "+(o.look.kind==="gato"?"gatito":"perrito")+"!":"💀<br>🦴 🦴<br>¡Huesos sanos! ✅";el.classList.add("on");snd("magic");setTimeout(()=>{el.classList.remove("on");el.innerHTML="Acuesta a alguien<br>en la camilla 🩻";},4500);}
function slideDown(o){const sp=place.props.find(p=>p.slidepath);o.pose="sit";renderObj(o);const x0=sp.x,y0=sp.y,len=sp.w,ang=sp.rot*Math.PI/180;const t0=performance.now();snd("boing");
 const step=n=>{const k=Math.min(1,(n-t0)/900);o.x=x0+Math.cos(ang)*len*k;o.y=y0+Math.sin(ang)*len*k;renderObj(o);if(k<1)requestAnimationFrame(step);else{o.pose="stand";pop(o.x,o.y-80,"🎉");renderObj(o);settle(o);}};requestAnimationFrame(step);}
let tvCh=0;const TV=["🦄","⚽","🐶","🌈","🚀","🎵","🦖","👑"];
const BOARD=["¡Hola! 📚","1 + 1 = 2","A B C 🍎","🌈🌈🌈","2 × 3 = 6","¡Recreo! 🎉","Mi Ciudad 💖","🐱 = gato"];
const PHRASES=["¡Hola! 👋","¡Qué divertido! 🎉","Tengo hambre 🍕","¡Vamos a jugar! ⚽","Te quiero 💖","¡Wiii! 🎈","¿Jugamos? 🧸","¡Qué lindo! ✨","Tengo sueño 😴","¡Hoy es mi cumple! 🎂"];
function tapProp(p,i,x,y){const el=world.querySelector('.prop[data-idx="'+i+'"]');if(el){el.classList.remove("wig");void el.offsetWidth;el.classList.add("wig");}
 const room=Math.floor((p.x||0)/1000);
 switch(p.act){
  case "tv":{const s=el.querySelector(".screen");if(s.classList.contains("off")){s.classList.remove("off");}tvCh=(tvCh+1)%TV.length;s.textContent=TV[tvCh];s.style.background=`hsl(${tvCh*45},80%,70%)`;snd(523+tvCh*60);break;}
  case "lamp":{const S=PS();S.dark[room]=!S.dark[room];world.querySelectorAll(".room")[room].querySelector(".night").hidden=!S.dark[room];snd("pop");
   for(const o of S.objs)if(o.type==="char"&&o.pose==="lie"&&Math.floor(o.x/1000)===room){o.mood=S.dark[room]?"sleep":null;renderObj(o);}if(S.dark[room])snd("zz");save();break;}
  case "fridge":case "cupboard":case "toybox":case "shelf":case "icecream":{el.classList.add("open");setTimeout(()=>el.classList.remove("open"),700);spawnFrom(p,p.spawn);break;}
  case "stove":case "oven":{snd("sizzle");particles(p.x,p.y-10,p.w||80,60,"🔥",8,600);break;}
  case "sink":particles(p.x+p.w/2-10,p.y-40,20,60,"💧",14,900);snd("water");break;
  case "shower":particles(p.x-60,p.y+20,120,260,"💧",40,2200);snd("water");for(const o of PS().objs)if(o.type==="char"&&Math.abs(o.x-p.x)<140){setTimeout(()=>pop(o.x,headOf(o).y,"🫧"),400);}break;
  case "bath":particles(p.x-p.s*0.4,p.y-p.s*0.4,p.s*0.8,-80,"🫧",18,1600);snd("water");break;
  case "flush":snd("flush");pop(p.x,p.y-p.s*0.7,"🌀");break;
  case "clock":snd("bell");break;
  case "board":{const c=el.querySelector(".chalk");c.textContent=BOARD[(BOARD.indexOf(c.textContent)+1)%BOARD.length];snd("pop");break;}
  case "easel":{const c=el.querySelector(".canvasArt");const b=document.createElement("i");b.style.left=Math.random()*85+"%";b.style.top=Math.random()*80+"%";b.style.background=`hsl(${Math.random()*360},85%,60%)`;c.appendChild(b);if(c.children.length>40)c.firstChild.remove();snd("pop");break;}
  case "piano":{const f=[523,587,659,698,784,880,988,1047][Math.floor(Math.random()*8)];snd(f);pop(p.x+Math.random()*60-30,p.y-p.s,"🎵");break;}
  case "drum":snd("drop");snd(110);pop(p.x,p.y-p.s,"🥁");break;
  case "guitar":snd([330,392,440,494][Math.floor(Math.random()*4)]);pop(p.x,p.y-p.s,"🎶");break;
  case "bell":snd("bell");pop(p.x,p.y-20,"¡Recreo! 🎉");break;
  case "spin":el.classList.add("spinning");setTimeout(()=>el.classList.remove("spinning"),1200);snd("magic");break;
  case "belt":spawnFrom({t:"rect",x:p.x,y:p.y,w:p.w},["🧳","🎒","👜","📦"]);break;
  case "departures":snd("ding");break;
  case "plane":flyPlane(p,i,el);break;
  case "sand":pop(p.x,p.y-p.s,"✨");snd("magic");spawnFrom(p,["🐚","⭐","🪸","🦀"]);break;
  case "crab":el.classList.add("walkside");setTimeout(()=>el.classList.remove("walkside"),2000);snd("pop");break;
  case "jump":el.classList.add("jumping");setTimeout(()=>el.classList.remove("jumping"),1200);particles(p.x-40,p.y-40,80,-60,"💦",10,600);snd("water");break;
  case "xray":{const on=PS().objs.find(o=>o.type==="char"&&o.pose==="lie"&&o.x>p.x&&o.x<p.x+p.w);if(on)xrayShow(on);else snd("pop");break;}
  case "cash":snd("cash");pop(p.x,p.y-60,"💰");break;
  case "nails":particles(p.x-30,p.y-60,60,-40,"💅",6,500);snd("magic");break;
  case "fountain":particles(p.x-p.s*0.3,p.y-p.s*0.9,p.s*0.6,-120,"💧",30,1500);snd("water");break;
  case "fly":case "bird":el.classList.add("flying");setTimeout(()=>el.classList.remove("flying"),3000);snd(1200);break;
  case "outfit":{const c=selected&&selected.type==="char"?selected:PS().objs.find(o=>o.type==="char"&&o.look.kind!=="gato"&&o.look.kind!=="perro");if(c){c.look.outfit=p.outfit;c.look.top=CLOTH[Math.floor(Math.random()*CLOTH.length)];c.look.bottom=CLOTH[Math.floor(Math.random()*CLOTH.length)];c.v=(c.v||0)+1;renderObj(c);pop(c.x,headOf(c).y-40,"✨");snd("magic");save();}else toast("Primero toca a un personaje");break;}
  case "wardrobe":case "mirror":{const c=selected&&selected.type==="char"?selected:nearestChar(p.t==="rect"?p.x+p.w/2:p.x);if(c)openEditor(c,"ropa");else toast("Pon un personaje cerca");break;}
  default:snd("pop");}}
function nearestChar(x){let b=null,bd=500;for(const o of PS().objs)if(o.type==="char"&&Math.abs(o.x-x)<bd){bd=Math.abs(o.x-x);b=o;}return b;}
function flyPlane(p,i,el){const pax=PS().objs.filter(o=>o.type==="char"&&o.seat&&o.seat.i===i);
 if(!pax.length){toast("✈️ Arrastra pasajeros al avión y luego tócalo para volar");snd("pop");return;}
 snd("plane");el.classList.add("takeoff");pax.forEach(o=>o.el.classList.add("takeoff"));
 setTimeout(()=>{const dest="playa";const moved=pax.map(o=>{removeObj(o);o.seat=null;o.pose="stand";delete o.el;return o;});
  el.classList.remove("takeoff");if(!st.places[dest])st.places[dest]=initPlace(PLACES.find(q=>q.id===dest));
  moved.forEach((o,k)=>{o.x=250+k*110;o.y=FLOOR-200;st.places[dest].objs.push(o);});st.places[dest].camX=0;save();
  fade(()=>{buildPlace(dest);for(const o of PS().objs)if(moved.includes(o))settle(o);toast("🏖️ ¡Llegaron a la playa!");});},2300);}
function fade(fn){const f=$("fade");f.hidden=false;f.style.opacity=1;setTimeout(()=>{fn();setTimeout(()=>{f.style.opacity=0;setTimeout(()=>f.hidden=true,300);},150);},300);}
/* ---------- arrastrar ---------- */
let down=null;
view.addEventListener("pointerdown",e=>{if(e.target.closest(".pocket,.ui"))return;audioWake();
 const objEl=e.target.closest(".char,.item");const pt=toWorld(e.clientX,e.clientY);
 if(objEl){const o=PS().objs.find(q=>q.id===+objEl.dataset.id);if(!o)return;
  down={kind:"obj",o,sx:e.clientX,sy:e.clientY,moved:false,dx:o.x-pt.x,dy:o.y-pt.y,t:performance.now()};view.setPointerCapture(e.pointerId);e.preventDefault();return;}
 const pe=e.target.closest(".prop.act,.prop.tap");down={kind:pe?"prop":"pan",idx:pe?+pe.dataset.idx:-1,sx:e.clientX,sy:e.clientY,cam:camX,moved:false};view.setPointerCapture(e.pointerId);});
view.addEventListener("pointermove",e=>{if(!down)return;const d=Math.hypot(e.clientX-down.sx,e.clientY-down.sy);if(d>8)down.moved=true;
 if(down.kind==="obj"&&down.moved){const o=down.o;if(!drag){drag={o};o.holder=null;falling.delete(o);if(o.type==="char"){o.seat=null;o.swim=false;o.swing=false;if(o.pose!=="stand"){o.pose="stand";o.mood=null;}o.el.classList.add("held");}snd("pick");}
  const pt=toWorld(e.clientX,e.clientY);o.x=pt.x+down.dx;o.y=Math.min(H-20,pt.y+down.dy);renderObj(o);if(o.type==="char")posHeld();
  // mover la cámara al llegar al borde
  const r=view.getBoundingClientRect();if(e.clientX<r.left+50)camX-=12;else if(e.clientX>r.right-50)camX+=12;clampCam();
  $("pocket").classList.toggle("hot",e.clientY>window.innerHeight-90);}
 else if(down.kind==="pan"&&down.moved){camX=down.cam-(e.clientX-down.sx)/scale;clampCam();}});
function endDrag(e){if(!down)return;const dn=down;down=null;$("pocket").classList.remove("hot");
 if(dn.kind==="obj"){const o=dn.o;
  if(!dn.moved){drag=null;tapObj(o);return;}
  const toPocket=e.clientY>window.innerHeight-90;drag=null;if(o.el)o.el.classList.remove("held");
  if(toPocket){pocketAdd(o);return;}
  if(o.type==="char")dropChar(o,o.x,o.y);else dropItem(o,o.x,o.y);posHeld();save();}
 else if(dn.kind==="prop"&&!dn.moved){const p=place.props[dn.idx];const pt=toWorld(e.clientX,e.clientY);tapProp(p,dn.idx,pt.x,pt.y);}
 else if(dn.kind==="pan"){save();if(!dn.moved){selected=null;PS().objs.forEach(o=>o.type==="char"&&renderObj(o));$("editBtn").hidden=true;}}}
view.addEventListener("pointerup",endDrag);view.addEventListener("pointercancel",endDrag);
function tapObj(o){if(o.type==="char"){selected=o;PS().objs.forEach(q=>q.type==="char"&&renderObj(q));$("editBtn").hidden=false;
  const k=o.look.kind;if(k==="gato"){snd("meow");pop(o.x,o.y-70,"Miau 💕");}else if(k==="perro"){snd("woof");pop(o.x,o.y-80,"¡Guau! 🐾");}
  else{const t=PHRASES[Math.floor(Math.random()*PHRASES.length)];say(o,t);}
  o.el.classList.remove("jumpy");void o.el.offsetWidth;o.el.classList.add("jumpy");}
 else{o.el.classList.remove("jumpy");void o.el.offsetWidth;o.el.classList.add("jumpy");snd("pop");if(o.e==="🎈")pop(o.x,o.y-80,"🎈");}}
function say(o,t){const b=document.createElement("div");b.className="bubble";b.textContent=t;const h=headOf(o);b.style.left=o.x+"px";b.style.top=(h.y-70)+"px";world.appendChild(b);snd("pop");setTimeout(()=>b.remove(),1800);}
/* ---------- bolsillo ---------- */
function pocketAdd(o){removeObj(o);const c=Object.assign({},o);delete c.el;c.seat=null;c.holder=null;c.pose="stand";st.pocket.push(c);if(st.pocket.length>12){toast("El bolsillo está lleno (12)");const back=st.pocket.pop();PS().objs.push(back);world.appendChild(objEl(back));back.x=camX+200;settle(back);}renderPocket();snd("pop");save();}
function renderPocket(){const p=$("pocketItems");p.innerHTML="";if(!st.pocket.length){p.innerHTML='<span class="hint">👜 Arrastra aquí personajes o cosas para llevarlos a otro lugar</span>';return;}
 st.pocket.forEach((o,k)=>{const b=document.createElement("button");b.className="pk";b.innerHTML=o.type==="char"?`<svg viewBox="-90 -260 180 270" width="44" height="66">${charSVG(o.look,"stand")}</svg>`:`<span>${o.e}</span>`;
  b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();st.pocket.splice(k,1);const vw=view.clientWidth/scale;const pt=toWorld(e.clientX,e.clientY);o.x=Math.max(camX+60,Math.min(camX+vw-60,pt.x));o.y=H-120;PS().objs.push(o);world.appendChild(objEl(o));
   renderPocket();down={kind:"obj",o,sx:e.clientX,sy:e.clientY,moved:true,dx:0,dy:40,t:0};drag={o};view.setPointerCapture&&view.setPointerCapture(e.pointerId);snd("pick");};p.appendChild(b);});}
document.addEventListener("pointermove",e=>{if(down&&down.kind==="obj"&&drag&&!view.hasPointerCapture(e.pointerId)){const ev=new PointerEvent("pointermove",e);view.dispatchEvent(ev);}});
document.addEventListener("pointerup",e=>{if(down&&down.kind==="obj"&&drag&&!view.hasPointerCapture(e.pointerId))endDrag(e);});
/* ---------- mapa ---------- */
function openMap(){const m=$("map");m.hidden=false;const g=$("mapGrid");g.innerHTML="";
 PLACES.forEach(P=>{const b=document.createElement("button");b.className="mcard"+(P.id===place.id?" here":"");b.style.setProperty("--c",P.color);b.innerHTML=`<span class="mi">${P.icon}</span><b>${P.name}</b><small>${P.rooms.length} lugares</small>`;
  b.onclick=()=>{m.hidden=true;fade(()=>buildPlace(P.id));};g.appendChild(b);});snd("pop");}
/* ---------- editor de personajes ---------- */
let edObj=null;
function openEditor(o,tab){edObj=o;selected=o;const ed=$("editor");ed.hidden=false;drawEditor(tab||"cara");snd("magic");}
function drawEditor(tab){const o=edObj;if(!o)return;const L=o.look;const pet=L.kind==="gato"||L.kind==="perro";
 $("edPrev").innerHTML=`<svg viewBox="-90 -260 180 270" width="150" height="225">${charSVG(L,"stand")}</svg>`;
 const tabs=pet?[["color","🎨 Color"]]:[["cara","😊 Cara"],["pelo","💇 Pelo"],["ropa","👕 Ropa"],["extra","👑 Extras"]];
 $("edTabs").innerHTML=tabs.map(t=>`<button data-t="${t[0]}" class="${t[0]===tab?"on":""}">${t[1]}</button>`).join("");
 $("edTabs").querySelectorAll("button").forEach(b=>b.onclick=()=>drawEditor(b.dataset.t));
 const body=$("edBody");body.innerHTML="";
 const sw=(title,arr,key,isColor)=>{const h=document.createElement("h4");h.textContent=title;body.appendChild(h);const r=document.createElement("div");r.className="sw";
  arr.forEach((v,i)=>{const b=document.createElement("button");const val=typeof v==="string"&&!isColor?v:(isColor==="idx"?i:v);
   if(isColor)b.style.background=v;else b.textContent=v;b.className=(L[key]===val?"on":"");b.onclick=()=>{L[key]=val;o.v=(o.v||0)+1;renderObj(o,true);drawEditor(tab);save();snd("pop");};r.appendChild(b);});body.appendChild(r);};
 if(pet)sw("Color",["#F28C28","#2B2B2B","#FFFFFF","#C68A4A","#9AA6B4","#FFD1E4"],"fur",true);
 if(tab==="cara"){sw("Piel",SKINS,"skin","idx");sw("Ojos",EYES,"eyes","idx");
  const r=document.createElement("div");r.className="sw";[["😊","cheeks",true],["😶","cheeks",false],["👓","glasses",true],["🙂","glasses",false]].forEach(([e,k,v])=>{const b=document.createElement("button");b.textContent=e;b.className=L[k]===v?"on":"";b.onclick=()=>{L[k]=v;o.v=(o.v||0)+1;renderObj(o,true);drawEditor(tab);save();};r.appendChild(b);});
  const h=document.createElement("h4");h.textContent="Mejillas y lentes";body.appendChild(h);body.appendChild(r);}
 if(tab==="pelo"){sw("Peinado",HAIRS,"hs");sw("Color del pelo",HAIRC,"hair","idx");}
 if(tab==="ropa"){sw("Ropa",OUTFITS,"outfit");sw("Color de arriba",CLOTH,"top",true);sw("Color de abajo",CLOTH,"bottom",true);}
 if(tab==="extra"){sw("Sombrero y accesorios",HATS,"hat");const h=document.createElement("h4");h.textContent="Nombre";body.appendChild(h);
  const i=document.createElement("input");i.maxLength=12;i.value=L.name||"";i.placeholder="Escribe un nombre";i.oninput=()=>{L.name=i.value.replace(/[<>]/g,"");renderObj(o,true);save();};body.appendChild(i);
  const del=document.createElement("button");del.className="danger";del.textContent="🗑️ Quitar este personaje";del.onclick=()=>{if(confirm("¿Quitar a este personaje?")){removeObj(o);$("editor").hidden=true;save();}};body.appendChild(del);}}
function newChar(){const m=$("newc");m.hidden=false;const g=$("newcGrid");g.innerHTML="";
 [["nina","👧","Niña"],["nino","👦","Niño"],["adulto","🧑","Adulto"],["abuelo","🧓","Abuelito"],["bebe","👶","Bebé"],["gato","🐱","Gatito"],["perro","🐶","Perrito"]].forEach(([k,e,n])=>{const b=document.createElement("button");b.className="mcard";b.innerHTML=`<span class="mi">${e}</span><b>${n}</b>`;
  b.onclick=()=>{m.hidden=true;const vw=view.clientWidth/scale;const o={id:uid++,type:"char",x:camX+vw/2,y:300,look:charDefaults(k),pose:"stand"};PS().objs.push(o);world.appendChild(objEl(o));settle(o);snd("magic");pop(o.x,250,"✨");setTimeout(()=>openEditor(o,k==="gato"||k==="perro"?"color":"cara"),500);save();};g.appendChild(b);});}
function toast(t){const d=$("toast");d.textContent=t;d.hidden=false;clearTimeout(d._t);d._t=setTimeout(()=>d.hidden=true,2600);}
function audioWake(){if(!audio)snd("none");}
/* ---------- bucle ---------- */
let last=performance.now();
function loop(n){const dt=Math.min(0.05,(n-last)/1000);last=n;physics(dt);
 for(const o of PS().objs){if(o.type==="char"&&o.swim&&o.el){o.el.style.transform=`translate(-50%,-100%) translateY(${Math.sin(n/400+o.id)*6}px)`;}}
 requestAnimationFrame(loop);}
/* ---------- inicio ---------- */
window.addEventListener("resize",()=>{resize();});
$("mapBtn").onclick=openMap;$("mapClose").onclick=()=>{$("map").hidden=true;};$("prevR").onclick=()=>goRoom(-1);$("nextR").onclick=()=>goRoom(1);
$("addBtn").onclick=newChar;$("newcClose").onclick=()=>$("newc").hidden=true;$("edClose").onclick=()=>{$("editor").hidden=true;};
$("editBtn").onclick=()=>{if(selected)openEditor(selected,"cara");};
$("resetBtn").onclick=()=>{if(confirm("¿Volver a acomodar este lugar como al principio?")){delete st.places[place.id];buildPlace(place.id);}};
load();
$("start").onclick=()=>{audioWake();snd("magic");$("intro").hidden=true;st.seen=true;save();};
if(st.seen)$("intro").hidden=true;
buildPlace(st.cur||"casa");requestAnimationFrame(loop);
window.__c={get st(){return st;},get place(){return place;},buildPlace,PS,tapProp,dropChar,dropItem,toWorld,get scale(){return scale;},get camX(){return camX;},goRoom,openEditor,newChar};
})();
