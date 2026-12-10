// Teste visual de regressão do Terras de Ferrugem.
// Uso:  THREE_PATH=/caminho/three.min.js node tests/visual-check.js          (compara com tests/baseline)
//       THREE_PATH=... node tests/visual-check.js --update                   (grava novas imagens-base)
// Requer: playwright (chromium). THREE_PATH aponta para o three.min.js r128 (o jogo o baixa de uma CDN).
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = path.join(__dirname, 'baseline'), OUT = path.join(__dirname, 'out');
const THREE = process.env.THREE_PATH, UPDATE = process.argv.includes('--update'), TOL = 0.03;
if (!THREE){ console.log('Defina THREE_PATH'); process.exit(2); }
// cenas: [nome, x, z, distância, giro, inclinação, preparo opcional]
const VIEWS = [
  ['vila_praca', 0, 0, 26, .4, .8],
  ['pedralva_alto', 182, 118, 110, .5, .95],
  ['pedralva_mina', 190, 119, 26, -1.3, .5],
  ['pedralva_portao', 211, 118, 9, -1.2, .55],
  ['pedralva_praca', 182, 126, 16, .2, .8],
  ['ruina_estacao', 160, 70, 22, .5, .7],
  ['tempestade', 0, 0, 22, .4, .6, 'storm'],
  ['feira', 0, 0, 26, .4, .8, 'fair']
];
(async () => {
  fs.mkdirSync(BASE, {recursive:true}); fs.mkdirSync(OUT, {recursive:true});
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace('spawnGuards();\ntitle();', 'window.__g={G,cam,Q,renderer,scene,camera,placeCamera,start,streamWorld,setSpeed,tick,evStart,evEnd};\nspawnGuards();\ntitle();');
  const tmp = path.join(OUT, 'game.html'); fs.writeFileSync(tmp, html);
  const b = await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
  const p = await b.newPage({viewport:{width:900, height:480}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route('**/*three*.js', r => r.fulfill({path:THREE, contentType:'application/javascript'})); await p.route('**fonts.g**', r => r.fulfill({body:''}));
  await p.addInitScript(() => { try { sessionStorage.setItem('ferrugem-boot', JSON.stringify({seed:0,keep:true})); } catch(e){} }); // mapa clássico (semente 0) para as imagens baterem
  await p.goto('file://'+tmp); await p.waitForTimeout(2500);
  await p.evaluate(() => { __g.start(null,1); __g.setSpeed(0); __g.G.live.evT = 1e9; document.querySelectorAll('#hud,#top,#log,#squad,#bottom').forEach(e => e.style.display = 'none'); });
  await p.waitForTimeout(1000);
  const cmp = await b.newPage(); let fail = 0;
  for (const [n,x,z,d,yaw,pitch,pre] of VIEWS){
    await p.evaluate(([x,z,d,yaw,pitch,pre]) => { const g = __g; if (g.G.live.ev) g.evEnd(); if (pre){ g.evStart(pre); for (let k=0;k<120;k++) g.tick(.25); }
      g.cam.follow = false; Object.assign(g.cam,{x,z,tx:x,tz:z,d,td:d,yaw,tyaw:yaw,pitch,tpitch:pitch}); g.placeCamera(); g.streamWorld(true); g.Q.dirty = true; }, [x,z,d,yaw,pitch,pre]);
    await p.waitForTimeout(pre === 'storm' ? 4600 : 1800);
    const cur = await p.screenshot(), file = path.join(BASE, n+'.png');
    fs.writeFileSync(path.join(OUT, n+'.png'), cur);
    if (UPDATE || !fs.existsSync(file)){ fs.writeFileSync(file, cur); console.log('base gravada', n); continue; }
    const diff = await cmp.evaluate(async ([a,c]) => {
      const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,'+s; });
      const [ia, ic] = await Promise.all([load(a), load(c)]), W = ia.width, H = ia.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const ctx = cv.getContext('2d'); ctx.drawImage(ia,0,0); const da = ctx.getImageData(0,0,W,H).data; ctx.drawImage(ic,0,0); const dc = ctx.getImageData(0,0,W,H).data;
      let s = 0; for (let i = 0; i < da.length; i += 4) s += (Math.abs(da[i]-dc[i]) + Math.abs(da[i+1]-dc[i+1]) + Math.abs(da[i+2]-dc[i+2])) / 765; return s / (W*H);
    }, [fs.readFileSync(file).toString('base64'), cur.toString('base64')]);
    const ok = diff <= TOL; if (!ok) fail++; console.log((ok ? 'ok     ' : 'DIFERE ') + n + ' ' + (diff*100).toFixed(2) + '%');
  }
  if (errs.length) { console.log('erros de página', errs.slice(0,3)); fail++; }
  await b.close(); process.exit(fail ? 1 : 0);
})();
