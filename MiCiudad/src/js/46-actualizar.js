/* ================= AVISO DE VERSIÓN NUEVA (versión de navegador) ================= */
const UPD={t:50,shown:false};
async function checkUpdate(){if(UPD.shown||!/^https?:/.test(location.protocol)||!window.MC_BUILD)return;
 try{const r=await fetch("version.json?x="+Date.now(),{cache:"no-store"});if(!r.ok)return;const j=await r.json();
  if(j.build&&j.build!==window.MC_BUILD&&+j.build>+window.MC_BUILD){UPD.shown=true;const b=document.createElement("button");b.className="updbar";b.innerHTML="✨ ¡Hay una versión nueva de Mi Ciudad! <b>Toca aquí para actualizar</b>";
   b.onclick=()=>{try{save();}catch(e){}if(typeof pushCloud==="function"&&NET.ok)pushCloud(true).catch(()=>{}).finally(()=>location.reload());else location.reload();};document.body.appendChild(b);sfx("reto");}}catch(e){}}
mode({id:"actualizar",afterStart(){setTimeout(checkUpdate,8000);},update(dt){UPD.t+=dt;if(UPD.t>180){UPD.t=0;checkUpdate();}}});
addEventListener("visibilitychange",()=>{if(!document.hidden)checkUpdate();});
