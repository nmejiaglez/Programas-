// El salto: altura, respuesta al tocar, salto cerca del borde y botón táctil
const { open, baseSave } = require("./helpers");
(async () => {
  const { b, p, errs } = await open({ save: baseSave }); const bad = [];
  await p.evaluate(() => { __t.P.x = 40; __t.P.z = 40; __t.P.y = 0.3; __t.P.vy = 0; }); await p.waitForTimeout(600);
  // altura máxima
  const h = await p.evaluate(() => new Promise(r => { const y0 = __t.P.y; let mx = y0; __t.doJump(); const t = setInterval(() => { mx = Math.max(mx, __t.P.y); if (__t.P.ground && __t.P.vy === 0 && mx > y0 + 0.1) { clearInterval(t); r(+(mx - y0).toFixed(2)); } }, 16); setTimeout(() => { clearInterval(t); r(+(mx - y0).toFixed(2)); }, 3000); }));
  console.log("altura del salto:", h, "m"); if (h < 1.8) bad.push("salta muy poco: " + h);
  await p.waitForTimeout(400);
  // botón táctil (pointerdown) salta de inmediato
  const box = await (await p.$("#jump")).boundingBox();
  await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.mouse.down(); await p.waitForTimeout(120);
  const vy = await p.evaluate(() => __t.P.vy); await p.mouse.up(); console.log("velocidad tras tocar:", vy.toFixed(1)); if (!(vy > 3)) bad.push("el botón no saltó al tocar");
  await p.waitForTimeout(1500);
  // tocar justo antes de caer al suelo también salta (memoria del toque)
  await p.evaluate(() => { __t.P.y = 1.2; __t.P.vy = -4; }); await p.waitForTimeout(30); await p.evaluate(() => __t.doJump()); await p.waitForTimeout(260);
  const vy2 = await p.evaluate(() => __t.P.vy); console.log("salto recordado al caer:", vy2.toFixed(1)); if (!(vy2 > 3)) bad.push("no recordó el toque antes de caer");
  console.log("ERRORES", errs.concat(bad)); await b.close();
})();
