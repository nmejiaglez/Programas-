/* ===== Personajes: dibujo SVG propio, tierno y personalizable ===== */
const SKINS=["#FBE3D0","#F6D3B5","#E2B08A","#C4875A","#8C5A3A","#6B4430"];
const HAIRC=["#2B1B12","#5A3A1E","#B5762E","#E8C267","#D2452F","#FF7EB6","#7B4BD1","#1F7FD1","#5FD3B8","#E9EEF4"];
const HAIRS=["corto","largo","coletas","chongos","rizado","melena","mono","punta","calvo"];
const EYES=["#14212E","#5A3A1E","#2E7BEF","#19A858","#7B4BD1"];
const CLOTH=["#FF4FA3","#FF9EC7","#2E7BEF","#7EC4EE","#19A858","#7FD8B5","#F5C518","#F28C28","#E2465C","#7B4BD1","#C9A7FF","#FFFFFF","#1E2329","#8A5A2B"];
const OUTFITS=["camisa","vestido","overol","sudadera","tutu","traje","pijama","bata"];
const HATS=["ninguno","moño","gorra","corona","flor","orejas","casco","chef"];
const KINDS={nina:{h:150,head:1},nino:{h:150,head:1},adulto:{h:200,head:0.95},abuelo:{h:190,head:0.95},bebe:{h:95,head:1.15},gato:{h:70},perro:{h:80}};
function charDefaults(kind){const r=a=>a[Math.floor(Math.random()*a.length)];
 return {kind,name:"",skin:Math.floor(Math.random()*SKINS.length),hair:Math.floor(Math.random()*HAIRC.length),hs:kind==="bebe"?"calvo":kind==="nino"?r(["corto","punta","rizado"]):kind==="abuelo"?"calvo":r(HAIRS.slice(0,7)),
  eyes:Math.floor(Math.random()*EYES.length),top:r(CLOTH),bottom:r(CLOTH),outfit:kind==="nina"?r(["vestido","tutu","camisa","overol"]):kind==="bebe"?"pijama":r(["camisa","sudadera","overol","traje"]),hat:"ninguno",cheeks:true,glasses:kind==="abuelo",fur:r(["#F28C28","#2B2B2B","#FFFFFF","#C68A4A","#9AA6B4"])};}
function hairPaths(hs,c){
 switch(hs){
  case "largo":return `<path d="M-46 -150 Q-60 -60 -44 -40 L44 -40 Q60 -60 46 -150 Z" fill="${c}"/>`;
  case "coletas":return `<circle cx="-56" cy="-128" r="18" fill="${c}"/><circle cx="56" cy="-128" r="18" fill="${c}"/><path d="M-64 -122 q-18 30 -6 54 q10 -20 14 -48z M64 -122 q18 30 6 54 q-10 -20 -14 -48z" fill="${c}"/><circle cx="-48" cy="-140" r="6" fill="#FF4FA3"/><circle cx="48" cy="-140" r="6" fill="#FF4FA3"/>`;
  case "chongos":return `<circle cx="-34" cy="-196" r="18" fill="${c}"/><circle cx="34" cy="-196" r="18" fill="${c}"/>`;
  case "rizado":return Array.from({length:14},(_,i)=>{const a=Math.PI*(1+i/13);return `<circle cx="${Math.cos(a)*48}" cy="${-140+Math.sin(a)*48}" r="15" fill="${c}"/>`}).join("");
  case "melena":return `<path d="M-50 -160 Q-66 -90 -50 -86 Q-30 -100 -40 -150Z M50 -160 Q66 -90 50 -86 Q30 -100 40 -150Z" fill="${c}"/>`;
  case "mono":return `<circle cx="0" cy="-200" r="20" fill="${c}"/><path d="M-12 -186 q12 -8 24 0" stroke="#FF4FA3" stroke-width="6" fill="none"/>`;
  case "punta":return `<path d="M-40 -170 l10 -30 l10 22 l10 -30 l10 28 l12 -26 l8 30 z" fill="${c}"/>`;
  default:return "";}}
function hatSVG(h){
 switch(h){
  case "moño":return `<g transform="translate(26,-182) rotate(20)"><ellipse cx="-12" cy="0" rx="14" ry="10" fill="#FF4FA3"/><ellipse cx="12" cy="0" rx="14" ry="10" fill="#FF4FA3"/><circle r="6" fill="#E0368B"/></g>`;
  case "gorra":return `<path d="M-46 -160 Q0 -210 46 -160 Z" fill="#2E7BEF"/><rect x="-6" y="-166" width="62" height="10" rx="5" fill="#2E7BEF"/>`;
  case "corona":return `<path d="M-30 -178 L-30 -200 L-15 -188 L0 -206 L15 -188 L30 -200 L30 -178 Z" fill="#F5C518" stroke="#C99A00" stroke-width="3"/><circle cx="0" cy="-186" r="4" fill="#E2465C"/>`;
  case "flor":return `<g transform="translate(-36,-168)">${[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*8}" cy="${Math.sin(a*Math.PI/180)*8}" r="7" fill="#FF6F91"/>`).join("")}<circle r="5" fill="#F5C518"/></g>`;
  case "orejas":return `<path d="M-40 -170 l8 -34 l18 24z M40 -170 l-8 -34 l-18 24z" fill="#2B2B2B"/><path d="M-36 -174 l5 -20 l10 14z M36 -174 l-5 -20 l-10 14z" fill="#FF9EAA"/>`;
  case "casco":return `<path d="M-50 -150 Q0 -220 50 -150 Z" fill="#F5C518"/><rect x="-54" y="-154" width="108" height="10" rx="5" fill="#E2A511"/>`;
  case "chef":return `<rect x="-26" y="-200" width="52" height="34" fill="#FFF"/><circle cx="-18" cy="-204" r="16" fill="#FFF"/><circle cx="0" cy="-212" r="18" fill="#FFF"/><circle cx="18" cy="-204" r="16" fill="#FFF"/>`;
  default:return "";}}
/* pose: stand | sit | lie ; mood: happy | eat | sleep | wow */
function charSVG(c,pose,mood){
 if(c.kind==="gato"||c.kind==="perro")return petSVG(c,mood);
 const k=KINDS[c.kind]||KINDS.nina,skin=SKINS[c.skin]||SKINS[0],hair=HAIRC[c.hair]||HAIRC[0],eye=EYES[c.eyes]||EYES[0];
 const leg=c.kind==="bebe"?22:c.kind==="adulto"||c.kind==="abuelo"?58:40,bodyH=c.kind==="bebe"?34:c.kind==="adulto"||c.kind==="abuelo"?62:48;
 const sit=pose==="sit";const top=c.top,bot=c.bottom;
 const legs=sit?`<g><rect x="-26" y="${-leg*0.35-6}" width="22" height="16" rx="8" fill="${bot}" /><rect x="4" y="${-leg*0.35-6}" width="22" height="16" rx="8" fill="${bot}"/><rect x="18" y="${-leg*0.35}" width="14" height="${leg*0.45}" rx="7" fill="${bot}"/><rect x="-30" y="${-leg*0.35}" width="14" height="${leg*0.45}" rx="7" fill="${bot}"/><ellipse cx="-22" cy="${leg*0.1+4}" rx="12" ry="7" fill="#F4F6FA"/><ellipse cx="26" cy="${leg*0.1+4}" rx="12" ry="7" fill="#F4F6FA"/></g>`
  :`<g class="legs"><rect class="lg l" x="-22" y="${-leg}" width="17" height="${leg}" rx="8" fill="${c.outfit==="vestido"||c.outfit==="tutu"?skin:bot}"/><rect class="lg r" x="5" y="${-leg}" width="17" height="${leg}" rx="8" fill="${c.outfit==="vestido"||c.outfit==="tutu"?skin:bot}"/><ellipse cx="-14" cy="-3" rx="14" ry="8" fill="#F4F6FA"/><ellipse cx="14" cy="-3" rx="14" ry="8" fill="#F4F6FA"/></g>`;
 const by=sit?-leg*0.35:-leg;
 let body=`<rect x="-30" y="${by-bodyH}" width="60" height="${bodyH+6}" rx="22" fill="${top}"/>`;
 if(c.outfit==="vestido")body+=`<path d="M-30 ${by-bodyH*0.45} L-44 ${by+10} L44 ${by+10} L30 ${by-bodyH*0.45}Z" fill="${top}"/><path d="M-44 ${by+6} L44 ${by+6}" stroke="#FFF" stroke-width="5"/>`;
 if(c.outfit==="tutu")body+=`<ellipse cx="0" cy="${by-4}" rx="48" ry="14" fill="${bot}"/><ellipse cx="0" cy="${by-8}" rx="40" ry="10" fill="#FFF" opacity=".7"/>`;
 if(c.outfit==="overol")body+=`<rect x="-24" y="${by-bodyH*0.55}" width="48" height="${bodyH*0.55+6}" rx="8" fill="${bot}"/><rect x="-20" y="${by-bodyH}" width="7" height="${bodyH*0.5}" fill="${bot}"/><rect x="13" y="${by-bodyH}" width="7" height="${bodyH*0.5}" fill="${bot}"/>`;
 if(c.outfit==="sudadera")body+=`<rect x="-14" y="${by-bodyH*0.45}" width="28" height="14" rx="6" fill="rgba(0,0,0,.12)"/><path d="M-24 ${by-bodyH} q24 -14 48 0" stroke="rgba(0,0,0,.15)" stroke-width="8" fill="none"/>`;
 if(c.outfit==="traje")body+=`<path d="M0 ${by-bodyH} l-12 ${bodyH*0.5} l12 ${bodyH*0.3} l12 ${-bodyH*0.3}z" fill="#FFF"/><path d="M0 ${by-bodyH+4} l-5 14 l5 22 l5 -22z" fill="#E2465C"/>`;
 if(c.outfit==="pijama")body+=Array.from({length:5},(_,i)=>`<circle cx="${-18+i*9}" cy="${by-bodyH*0.5+(i%2)*10}" r="3.5" fill="#FFF" opacity=".8"/>`).join("");
 if(c.outfit==="bata")body+=`<rect x="-32" y="${by-bodyH}" width="64" height="${bodyH+14}" rx="14" fill="#FFFFFF" stroke="#D5E2EA" stroke-width="2"/><rect x="-6" y="${by-bodyH*0.6}" width="12" height="12" fill="#E2465C"/><rect x="-2" y="${by-bodyH*0.6-4}" width="4" height="20" fill="#E2465C"/>`;
 const ay=by-bodyH+8;
 const arms=pose==="lie"?"":`<g class="arm l"><rect x="-44" y="${ay}" width="15" height="${bodyH*0.8}" rx="7.5" fill="${c.outfit==="bata"?"#FFF":top}"/><circle cx="-36.5" cy="${ay+bodyH*0.8}" r="9" fill="${skin}"/></g><g class="arm r"><rect x="29" y="${ay}" width="15" height="${bodyH*0.8}" rx="7.5" fill="${c.outfit==="bata"?"#FFF":top}"/><circle cx="36.5" cy="${ay+bodyH*0.8}" r="9" fill="${skin}"/></g>`;
 const hy=by-bodyH-2;
 const sleeping=mood==="sleep";
 const eyes=sleeping?`<path d="M-26 -118 q8 6 16 0 M10 -118 q8 6 16 0" stroke="#14212E" stroke-width="4" fill="none" stroke-linecap="round"/>`
  :`<g class="eyes"><ellipse cx="-18" cy="-120" rx="9" ry="12" fill="${eye}"/><ellipse cx="18" cy="-120" rx="9" ry="12" fill="${eye}"/><circle cx="-15" cy="-125" r="4" fill="#FFF"/><circle cx="21" cy="-125" r="4" fill="#FFF"/><circle cx="-20" cy="-114" r="2" fill="#FFF"/><circle cx="16" cy="-114" r="2" fill="#FFF"/></g>`;
 const mouth=mood==="eat"?`<ellipse cx="0" cy="-94" rx="10" ry="9" fill="#8A2F3B"/>`:mood==="wow"?`<ellipse cx="0" cy="-94" rx="7" ry="9" fill="#8A2F3B"/>`:sleeping?`<path d="M-6 -96 q6 3 12 0" stroke="#8A2F3B" stroke-width="3" fill="none"/>`:`<path d="M-11 -98 q11 12 22 0" stroke="#8A2F3B" stroke-width="4" fill="#C2185B" stroke-linecap="round"/>`;
 const cheeks=c.cheeks?`<ellipse cx="-32" cy="-104" rx="9" ry="6" fill="#FF9EAA" opacity=".8"/><ellipse cx="32" cy="-104" rx="9" ry="6" fill="#FF9EAA" opacity=".8"/>`:"";
 const glasses=c.glasses?`<circle cx="-18" cy="-120" r="15" fill="none" stroke="#5A3A1E" stroke-width="4"/><circle cx="18" cy="-120" r="15" fill="none" stroke="#5A3A1E" stroke-width="4"/><path d="M-3 -122 h6" stroke="#5A3A1E" stroke-width="4"/>`:"";
 const hcap=c.hs==="calvo"?(c.kind==="bebe"?`<path d="M-6 -176 q6 -12 12 0" stroke="${hair}" stroke-width="5" fill="none"/>`:`<path d="M-50 -130 q-4 -20 4 -26 M50 -130 q4 -20 -4 -26" stroke="${hair}" stroke-width="8" fill="none"/>`)
  :`<path d="M-52 -128 Q-56 -186 0 -188 Q56 -186 52 -128 Q40 -160 0 -158 Q-40 -160 -52 -128Z" fill="${hair}"/>`;
 const head=`<g class="head" transform="translate(0,${hy-40*k.head}) scale(${k.head})"><g transform="translate(0,120)">${c.hs==="largo"||c.hs==="melena"?hairPaths(c.hs,hair):""}<circle cx="0" cy="-120" r="52" fill="${skin}"/><ellipse cx="-52" cy="-118" rx="8" ry="11" fill="${skin}"/><ellipse cx="52" cy="-118" rx="8" ry="11" fill="${skin}"/>${hcap}${c.hs!=="largo"&&c.hs!=="melena"?hairPaths(c.hs,hair):""}${eyes}${cheeks}${mouth}${glasses}${hatSVG(c.hat)}${c.kind==="abuelo"?`<path d="M-18 -86 q18 14 36 0" stroke="#E9EEF4" stroke-width="8" fill="none"/>`:""}</g></g>`;
 const z=sleeping?`<text x="44" y="${hy-110}" font-size="30" class="zz">💤</text>`:"";
 return `<g class="body">${legs}${body}${arms}${head}${z}</g>`;}
function petSVG(c,mood){const f=c.fur||"#F28C28";const cat=c.kind==="gato";
 return `<g class="body"><ellipse cx="0" cy="-26" rx="42" ry="24" fill="${f}"/><path class="tail" d="M38 -34 q34 -16 26 -46" stroke="${f}" stroke-width="12" fill="none" stroke-linecap="round"/>
 ${[-28,-12,12,28].map(x=>`<rect x="${x-6}" y="-14" width="12" height="16" rx="6" fill="${f}"/>`).join("")}
 <g class="head"><circle cx="-34" cy="-56" r="26" fill="${f}"/>${cat?`<path d="M-56 -70 l-2 -26 l18 14z M-12 -70 l2 -26 l-18 14z" fill="${f}"/>`:`<ellipse cx="-58" cy="-58" rx="9" ry="18" fill="#8A5A2B"/><ellipse cx="-10" cy="-58" rx="9" ry="18" fill="#8A5A2B"/>`}
 ${mood==="sleep"?`<path d="M-46 -58 q4 4 8 0 M-30 -58 q4 4 8 0" stroke="#14212E" stroke-width="3" fill="none"/>`:`<circle cx="-44" cy="-58" r="5" fill="#14212E"/><circle cx="-24" cy="-58" r="5" fill="#14212E"/><circle cx="-42" cy="-60" r="1.6" fill="#FFF"/><circle cx="-22" cy="-60" r="1.6" fill="#FFF"/>`}
 <ellipse cx="-34" cy="-48" rx="5" ry="3.5" fill="#E2465C"/></g></g>`;}
