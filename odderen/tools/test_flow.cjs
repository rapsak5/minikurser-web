#!/usr/bin/env node
/* Tester skærmene med rigtige berøringer i en hovedløs Chrome i mobilstørrelse,
   på tværs og på højkant: startskærm, vælg odder, navn med skærmtastatur, kort,
   bane, at ét langt swipe kun flytter én bane, pause, quiz, hvirvel, prøv igen,
   resultat, næste bane, butik, slutskærm, gammelt gem og juleflaget.

   Kør:  NODE_PATH=/opt/npm-tools/node_modules node odderen/tools/test_flow.cjs
*/
const http = require('http');
const fs = require('fs');
const path = require('path');
const STEMME = require('./stemme_hook.cjs'), stemmeLog = {};
const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');

const ROOT = path.resolve(__dirname, '..', '..');
const SHOTS = path.join(__dirname, 'shots');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.xml': 'application/xml', '.css': 'text/css' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FEJL'} ${name} ${extra}`); if (!ok) failed++; };

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const srv = http.createServer((req, res) => {
    let p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (p.endsWith(path.sep) || (fs.existsSync(p) && fs.statSync(p).isDirectory())) p = path.join(p, 'index.html');
    if (!p.startsWith(ROOT) || !fs.existsSync(p)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}/odderen/`;
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const errors = [];
  const newPage = async (query, vp = { width: 844, height: 390 }, oldSave) => {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport({ ...vp, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
    if (oldSave) await page.evaluateOnNewDocument((s) => { localStorage.setItem('odderspil_v1', s); }, JSON.stringify(oldSave));
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('requestfailed', (r) => { if (!/\/lyd\//.test(r.url())) errors.push('request: ' + r.url()); });
    await STEMME.attach(page, stemmeLog);
    page.on('response', (r) => { if (r.status() >= 400 && !/favicon/.test(r.url())) errors.push('http ' + r.status() + ': ' + r.url()); });
    await page.goto(base + query, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__odder && window.__odder.scr === 'title', { timeout: 20000 });
    await sleep(300);
    return page;
  };
  /* spilkoordinater (640x360) til skærmkoordinater, også når spillet er drejet på højkant */
  const pt = (page, gx, gy) => page.evaluate((x, y) => {
    const r = document.getElementById('stage').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (innerHeight > innerWidth * 1.05) { const sc = r.height / 640; return { x: cx - (y - 180) * sc, y: cy + (x - 320) * sc }; }
    const sc = r.width / 640; return { x: cx + (x - 320) * sc, y: cy + (y - 180) * sc };
  }, gx, gy);
  const tap = async (page, gx, gy, wait = 450) => { const p = await pt(page, gx, gy); await page.touchscreen.tap(p.x, p.y); await sleep(wait); };
  /* et swipe i mange små ryk fra (gx,gy) og dy spilpixels lodret */
  const swipe = async (page, gx, gy, dy, steps = 8) => {
    const a = await pt(page, gx, gy), b = await pt(page, gx, gy + dy);
    await page.touchscreen.touchStart(a.x, a.y); await sleep(20);
    for (let i = 1; i <= steps; i++) { await page.touchscreen.touchMove(a.x + (b.x - a.x) * i / steps, a.y + (b.y - a.y) * i / steps); await sleep(12); }
    await page.touchscreen.touchEnd(); await sleep(120);
  };
  const ev = (page, fn, ...args) => page.evaluate(fn, ...args);
  const scr = (page) => ev(page, () => window.__odder.scr);
  const waitScr = (page, s) => page.waitForFunction((n) => window.__odder.scr === n && !window.__odder.fading, { timeout: 8000 }, s).then(() => true, () => false);
  const G = (page, expr) => page.evaluate(`(()=>{const g=window.__odder.g,st=window.__odder.st;return (${expr})})()`);
  const shot = (page, name) => page.screenshot({ path: path.join(SHOTS, `flow_${name}.png`) });

  // ---------- A: første gang, på tværs ----------
  let page = await newPage('?jul=0');
  check('startskærmen vises', (await scr(page)) === 'title');
  check('juleflaget er slået fra med ?jul=0', (await ev(page, () => window.__odder.xmas)) === false);
  await shot(page, 'title');
  await tap(page, 320, 200);
  check('tryk åbner vælg din odder', await waitScr(page, 'select'));
  await tap(page, 2 * (9 + 108) + 88, 260);
  check('tryk på kæmpeodderen vælger den', (await G(page, 'st.otter')) === 1);
  await tap(page, 510, 164);
  check('navnefeltet åbner skærmtastaturet', (await G(page, 'st.kb')) === true);
  for (const [row, idx] of [[1, 7], [1, 0], [1, 6]]) await tap(page, 25 + idx * 54 + 25, 214 + row * 44 + 20, 150);   // K A J
  await shot(page, 'keyboard');
  check('skærmtastaturet skriver navnet', (await G(page, 'st.name')) === 'KAJ', await G(page, 'st.name'));
  await tap(page, 25 + 8 * 54 + 38, 322, 150);   // SLET
  check('SLET fjerner et bogstav', (await G(page, 'st.name')) === 'KA');
  await tap(page, 25 + 6 * 54 + 25, 258 + 20, 150);   // J igen
  await tap(page, 576, 322);   // OK
  check('OK lukker tastaturet', (await G(page, 'st.kb')) === false && (await G(page, 'st.name')) === 'KAJ');
  await shot(page, 'select');
  await tap(page, 512, 202);
  check('SVØM NED åbner kortet', await waitScr(page, 'map'));
  await shot(page, 'map');
  await tap(page, 252 * 2, 66 * 2);
  check('en låst bane kan ikke startes', (await scr(page)) === 'map' && (await G(page, 'st.sel')) === 2);
  await tap(page, 214 * 2, 64 * 2);
  check('tryk på bane 1 starter øvebanen', (await waitScr(page, 'play')) && (await G(page, 'g.li===0&&!!g.tut')));
  await page.waitForFunction(() => window.__odder.g.tut.name === 'move', { timeout: 8000 });
  await sleep(200);
  check('odderen starter i midterbanen', (await G(page, 'g.lane')) === 1);
  await swipe(page, 320, 300, -260, 14);
  check('ét langt swipe op flytter kun én bane', (await G(page, 'g.lane')) === 0, 'bane ' + await G(page, 'g.lane'));
  await swipe(page, 320, 60, 280, 14);
  check('ét langt swipe ned flytter kun én bane', (await G(page, 'g.lane')) === 1, 'bane ' + await G(page, 'g.lane'));
  await swipe(page, 320, 120, 60, 4);
  check('kort swipe ned flytter én bane', (await G(page, 'g.lane')) === 2);
  await sleep(300);
  const oy = await G(page, 'g.y*2');
  await tap(page, 400, oy - 60, 200);
  check('tap over odderen flytter én bane op', (await G(page, 'g.lane')) === 1);
  await shot(page, 'tutorial');
  await tap(page, 640 - 20, 18);
  check('pauseknappen sætter banen på pause', (await G(page, 'g.paused')) === true);
  const t0 = await G(page, 'g.t'); await sleep(300);
  check('tiden står stille i pause', (await G(page, 'g.t')) === t0);
  await shot(page, 'pause');
  await tap(page, 230, 179);
  check('FORTSÆT genoptager banen', (await G(page, 'g.paused')) === false);
  // quiz med tryk på billedsvar
  await ev(page, () => { window.OD.openQuiz(); }); await sleep(200);
  await shot(page, 'quiz');
  await tap(page, 116 + 140 + 64, 166);
  check('tryk på et billede svarer på quizzen', await G(page, 'g.quiz&&g.quiz.done&&g.quiz.right'));
  check('rigtigt svar giver et ekstra hjerte', (await G(page, 'g.hearts')) === 4);
  await ev(page, () => { const g = window.OD.g; g.quiz = null; g.tut.setStep(8); });   // spring til slut
  await page.waitForFunction(() => !!window.__odder.g.result, { timeout: 8000 });
  await sleep(1800);
  await shot(page, 'result');
  check('øvebanen ender på resultatskærmen', (await G(page, 'g.result.stars')) >= 2, 'stjerner ' + await G(page, 'g.result.stars'));
  check('stjerner og plastik er gemt', await ev(page, () => { const s = JSON.parse(localStorage.getItem('odderspil_v1')); return s.prog[0] >= 2 && s.name === 'KAJ' && s.otter === 1; }));
  await ev(page, () => { window.__odder.st.shells = 30; });
  await tap(page, 485, 295);
  check('BUTIK på resultatskærmen åbner butikken', await waitScr(page, 'shop'));
  await tap(page, 340, 120);
  await tap(page, 109, 321);
  check('en ting kan købes for skaller', await G(page, "st.owned.includes('crown')&&st.shells===25&&st.wear.head==='crown'"));
  await shot(page, 'shop');
  await tap(page, 79, 29);
  check('KORTET i butikken fører tilbage til kortet', await waitScr(page, 'map'));
  await tap(page, 233 * 2, 55 * 2);
  check('bane 2 er låst op og starter', (await waitScr(page, 'play')) && (await G(page, 'g.li===1&&!g.tut')));
  await page.waitForFunction(() => window.__odder.g.phase === 'run', { timeout: 8000 });
  await sleep(600);
  await shot(page, 'level2_guide');
  check('HUD har mission og jagtmåler fra banedata', await G(page, "g.L.mission.type==='free'&&g.gap>0&&g.L.name==='KATTEGAT'"));
  await swipe(page, 320, 300, -260, 14);
  check('ét langt swipe flytter kun én bane i en almindelig bane', (await G(page, 'g.lane')) === 0);
  // hvirvel
  await ev(page, () => { window.OD.g.meter = 12; }); await sleep(250);
  check('fuld måler gør hvirvlen klar', (await G(page, 'g.ready')) === true);
  await tap(page, 568, 243, 150);
  check('tryk på hvirvelknappen starter hvirvlen', await G(page, 'g.whirl>0'));
  await sleep(1400);
  // ingen hård game over
  await ev(page, () => { const O = window.OD, g = O.g; g.inv = 0; g.hearts = 1; g.objs.push(O.mkHaz('jelly', g.lane, 104)); });
  await page.waitForFunction(() => !!window.__odder.g.retry, { timeout: 3000 }).catch(() => {});
  check('nul hjerter giver PRØV IGEN i stedet for game over', await G(page, '!!g.retry&&!g.result'));
  await shot(page, 'retry');
  await sleep(2100);
  check('hjerterne fyldes, og banen fortsætter fra checkpoint', await G(page, 'g.hearts===3&&!g.retry&&!g.result'));
  await ev(page, () => { window.OD.finish(); }); await sleep(600);
  await tap(page, 375, 295);
  check('NÆSTE BANE starter bane 3', (await waitScr(page, 'play')) && (await G(page, 'g.li')) === 2);
  await ev(page, () => { window.__odder.start(8); });
  await waitScr(page, 'play'); await sleep(300);
  await ev(page, () => { window.OD.finish(); }); await sleep(500);
  await tap(page, 375, 295);
  check('efter bane 9 kommer slutskærmen', await waitScr(page, 'end'));
  await sleep(300);
  await shot(page, 'end');
  await tap(page, 245, 332);
  check('slutskærmen fører tilbage til kortet', await waitScr(page, 'map'));
  await shot(page, 'map_progress');
  await page.close();

  // ---------- B: på højkant (spillet drejer sig selv) ----------
  page = await newPage('?jul=0', { width: 390, height: 844 });
  check('højkant: spillet er drejet', await ev(page, () => window.OD.rot === true));
  await shot(page, 'portrait_title');
  await tap(page, 320, 200);
  check('højkant: tryk åbner vælg din odder', await waitScr(page, 'select'));
  await tap(page, 2 * (9 + 216) + 88, 260);
  check('højkant: tryk rammer den rigtige odder', (await G(page, 'st.otter')) === 2);
  await tap(page, 512, 202);
  check('højkant: SVØM NED åbner kortet', await waitScr(page, 'map'));
  await tap(page, 278, 299);
  check('højkant: SPIL starter banen', await waitScr(page, 'play'));
  await page.waitForFunction(() => window.__odder.g.tut.name === 'move', { timeout: 8000 });
  await swipe(page, 320, 300, -260, 14);
  check('højkant: ét langt swipe op flytter kun én bane', (await G(page, 'g.lane')) === 0, 'bane ' + await G(page, 'g.lane'));
  await swipe(page, 320, 60, 280, 14);
  check('højkant: ét langt swipe ned flytter kun én bane', (await G(page, 'g.lane')) === 1);
  await shot(page, 'portrait_play');
  await page.close();

  // ---------- C: gammelt gem fra v0.4 og juleflaget ----------
  page = await newPage('?jul=1', undefined, { name: 'KASPER', otter: 2, prog: { 0: 3 }, plast: 22, mute: false, shells: 9, owned: ['crown'], wear: { head: null, face: null } });
  check('gammelt gem (odderspil_v1) læses', await G(page, "st.name==='KASPER'&&st.otter===2&&st.prog[0]===3&&st.plast===22&&st.shells===9&&st.owned[0]==='crown'"));
  check('juleflaget kan tvinges med ?jul=1', (await ev(page, () => window.__odder.xmas)) === true);
  await sleep(300);
  await shot(page, 'xmas_title');
  check('gem: startskærmen viser profilkortet', (await scr(page)) === 'title');
  await tap(page, 320, 200);
  check('gem: tryk spiller videre direkte til kortet', await waitScr(page, 'map'));
  await tap(page, 233 * 2, 55 * 2);
  check('gammelt gem: bane 2 er låst op', (await waitScr(page, 'play')) && (await G(page, 'g.li')) === 1);
  await sleep(4500);
  await shot(page, 'xmas_play');
  await page.close();

  // ---------- D: profilkort og ny odder ----------
  const hold = async (page, gx, gy, ms) => { const p = await pt(page, gx, gy); await page.touchscreen.touchStart(p.x, p.y); await sleep(ms); await page.touchscreen.touchEnd(); await sleep(300); };
  page = await newPage('?jul=0', undefined, { name: 'ALMA', otter: 1, prog: { 0: 3, 1: 2, 2: 1, 3: 3 }, plast: 140, mute: true, shells: 31, owned: ['crown'], wear: { head: 'crown' } });
  await shot(page, 'profile_title');
  await tap(page, 480, 342);
  check('profil: NY åbner spørgsmålet', await ev(page, () => window.__odder.confirm));
  await shot(page, 'profile_confirm');
  await tap(page, 320, 228);
  check('profil: et kort tryk sletter intet', (await G(page, "st.name==='ALMA'&&st.prog[3]===3")) && (await ev(page, () => window.__odder.confirm)));
  await hold(page, 320, 228, 600);
  check('profil: slip før tid sletter intet', await G(page, "st.name==='ALMA'&&st.shells===31"));
  await tap(page, 320, 282);
  check('profil: tilbage lukker spørgsmålet', !(await ev(page, () => window.__odder.confirm)) && (await scr(page)) === 'title');
  await tap(page, 480, 342);
  await hold(page, 320, 228, 1900);
  check('profil: hold nede giver ny odder', await waitScr(page, 'select'));
  check('profil: alt er nulstillet, lyden er bevaret', await G(page, "st.name===''&&Object.keys(st.prog).length===0&&st.shells===0&&st.plast===0&&st.owned.length===0&&st.mute===true"));
  const saved = await ev(page, () => JSON.parse(localStorage.getItem('odderspil_v1')));
  check('profil: det nulstillede er gemt', saved && saved.name === '' && Object.keys(saved.prog).length === 0);
  await shot(page, 'profile_new');
  await page.close();

  if (errors.length) { failed++; console.log('KONSOL:'); for (const e of errors.slice(0, 20)) console.log('  ' + e); } else console.log('ok   ingen konsolfejl');
  STEMME.report(stemmeLog);
  await browser.close(); srv.close();
  console.log(failed ? `\n${failed} FEJL` : '\nALT GRØNT');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
