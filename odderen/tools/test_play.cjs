#!/usr/bin/env node
/* Automatisk gennemspilning af alle ni baner i en hovedløs Chrome.

   En robot spiller banerne hurtigere end realtid via testkrogene i window.__odder.
   Den ser kun det, der er på skærmen (plus advarsler), skifter én bane ad gangen
   og har en reaktionstid mellem hvert skift. Gemmer skærmbilleder i tools/shots/.

   Kræver puppeteer-core og en Chrome:
     NODE_PATH=/opt/npm-tools/node_modules node odderen/tools/test_play.cjs
     ONLY=2,5 ...       spiller kun de baner (1 til 9)
     JUL=1 ...          tvinger juleudgaven
     BOT=none ...       robotten styrer ikke (tester at man ikke kan sidde fast). Øvebanen kræver styring og køres normalt
     VERBOSE=1 ...      viser hvor hjerter blev mistet
     CHROME=/sti/til/chrome, PUPPETEER=/sti/til/puppeteer-core
*/
const http = require('http');
const fs = require('fs');
const path = require('path');
const STEMME = require('./stemme_hook.cjs'), stemmeLog = {};
const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');

const ROOT = path.resolve(__dirname, '..', '..');
const SHOTS = path.join(__dirname, 'shots');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.xml': 'application/xml', '.css': 'text/css' };

function serve() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
      if (p.endsWith(path.sep) || (fs.existsSync(p) && fs.statSync(p).isDirectory())) p = path.join(p, 'index.html');
      if (!p.startsWith(ROOT) || !fs.existsSync(p)) { res.writeHead(404); res.end('404'); return; }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
      fs.createReadStream(p).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

/* Køres inde på siden. Stepper spillet med fast tidsskridt, til 'until' er nået:
   'early' (9 sek. inde), 'mid' (halvvejs), 'boss' (bossen er startet) eller 'result'. */
function simulate(level, until, maxSec, mode) {
  const o = window.__odder, DT = 1 / 60;
  const REACT = 0.32;          // sekunder mellem to baneskift (reaktion og finger)
  const SLOT = 0.1, HORIZON = 30;
  let bot = window.__bot;
  if (!bot || bot.level !== level) {
    bot = window.__bot = { level, cd: 0, wait: 0, frames: 0, moves: 0, events: [], hearts: 3, tries: 0, retries: 0, sweeps: 0, friends: 0, sw: null, fr: null, ms: 0 };
    o.manual(true);
    o.start(level);
    for (let i = 0; i < 90 && (o.scr !== 'play' || o.fading); i++) o.step(DT);
  }
  const VAL = { trap: 6, key: 5, food: 4, plast: 3, quiz: 4, shell: 1 };
  // planlægning: bedste første træk (-1, 0, 1) ud fra det, der kan ses
  function plan(list, lane) {
    const haz = list.filter((e) => e.k === 'haz'), good = list.filter((e) => e.k !== 'haz');
    const danger = (l, t0, t1) => { for (const h of haz) if (h.lanes.includes(l) && h.tin - 0.14 < t1 && h.tout + 0.1 > t0) return true; return false; };
    const gain = (l, t0, t1) => { let v = 0; for (const e of good) { const m = Math.max(0, (e.tin + e.tout) / 2); if (e.lanes[0] === l && m >= t0 && m < t1) v += VAL[e.k] || 0; } return v; };
    const memo = new Map();
    const f = (s, l, cd) => {
      if (s >= HORIZON) return 0;
      const key = s * 100 + l * 10 + cd; if (memo.has(key)) return memo.get(key);
      const t0 = s * SLOT, t1 = t0 + SLOT;
      const here = (danger(l, t0, t1) ? -1000 : 0) + gain(l, t0, t1) + (l === 1 ? 0.01 : 0);
      let best = here + f(s + 1, l, Math.max(0, cd - 1));
      if (cd === 0) for (const d of [-1, 1]) { const m = l + d; if (m < 0 || m > 2) continue;
        const v = here + (danger(m, t0, t0 + 0.3) ? -1000 : 0) - 0.3 + f(s + 1, m, Math.round(REACT / SLOT)); if (v > best) best = v; }
      memo.set(key, best); return best;
    };
    let bestD = 0, bestV = -1e9;
    for (const d of [0, -1, 1]) { const m = lane + d; if (m < 0 || m > 2) continue;
      const v = d === 0 ? (danger(lane, 0, SLOT) ? -1000 : 0) + gain(lane, 0, SLOT) + f(1, lane, 0)
        : (danger(m, 0, 0.3) ? -1000 : 0) + (danger(lane, 0, SLOT) ? -1000 : 0) - 0.3 + f(1, m, Math.round(REACT / SLOT));
      if (v > bestV + 1e-6) { bestV = v; bestD = d; } }
    return bestD;
  }
  const done = (g) => {
    if (g.result) return true;
    if (until === 'early') return g.t > 9;
    if (until === 'mid') return g.tut ? g.step >= 5 : g.dist > g.endX * 0.55;
    if (until === 'boss') return !!g.boss && g.boss.t > 3;
    return false;
  };
  const max = Math.round(maxSec / DT);
  for (let i = 0; i < max; i++) {
    o.step(DT); bot.frames++;
    const g = o.g; if (!g || o.scr !== 'play') continue;
    if (g.hearts < bot.hearts) bot.events.push(`mistede hjerte ved t=${g.t.toFixed(1)} bane ${g.lane}`);
    bot.hearts = g.hearts;
    if (g.retry && !bot.inRetry) { bot.retries++; bot.events.push(`PRØV IGEN ved t=${g.t.toFixed(1)}`); }
    bot.inRetry = !!g.retry;
    if (g.sweep && g.sweep !== bot.sw) bot.sweeps++; bot.sw = g.sweep;
    if (g.friend && g.friend !== bot.fr) bot.friends++; bot.fr = g.friend;
    if (done(g)) break;
    bot.cd -= DT;
    if (g.quiz) { bot.wait += DT; if (!g.quiz.done && bot.wait > 0.8) { o.answer(g.L.quiz.ok); bot.wait = 0; } else if (g.quiz.done && bot.wait > 0.6) { o.closeQuiz(); bot.wait = 0; } continue; }
    if (g.retry) continue;
    if (g.ready) { bot.wait += DT; if (bot.wait > 0.5) { o.whirl(); bot.wait = 0; } } else bot.wait = 0;
    if (bot.cd > 0 || bot.frames % 2) continue;
    let d = 0;
    if (g.tut && g.tut.name === 'move') d = !g.visited.has(0) ? -1 : !g.visited.has(2) ? 1 : 0;
    else if (mode !== 'none' || g.tut) d = plan(o.ahead(), g.lane);
    if (d) { const before = g.lane; o.lane(d); if (g.lane !== before) { bot.cd = REACT; bot.moves++; } }
  }
  if (o.g && o.g.result) for (let i = 0; i < 120; i++) o.step(DT);   // lad stjernerne lande
  { const t0 = performance.now(); for (let i = 0; i < 30; i++) o.render(); bot.ms = (performance.now() - t0) / 30; }
  const g = o.g, m = g ? o.mission() : null;
  return g ? { done: !!g.result, stars: g.result ? g.result.stars : 0, crit: g.result ? g.result.crit : null, t: g.t, lost: g.lost, plast: g.plast, plastTot: g.tot.plast, freed: g.freed, freedTot: g.tot.trap,
    eaten: g.eaten, foodTot: g.tot.food, leak: g.leak, tries: bot.retries, sweeps: bot.sweeps, friends: bot.friends, ms: bot.ms, score: g.score, shells: g.shells, boss: g.boss ? g.boss.hp + '/' + g.boss.goal : '', mission: m ? m.count + '/' + m.goal + (m.maxLeak ? ' læk ' + m.leak + '/' + m.maxLeak : '') : '',
    phase: g.tut ? g.tut.name : g.phase, events: bot.events, moves: bot.moves, est: g.built ? g.built.seconds : 0 } : { done: false, events: ['ingen bane'] };
}

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const srv = await serve();
  const jul = process.env.JUL ? `?jul=${process.env.JUL}` : '?jul=0';
  const url = `http://127.0.0.1:${srv.address().port}/odderen/${jul}`;
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const errors = [];
  const page = await browser.newPage();
  await page.setViewport({ width: 844, height: 390, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  await STEMME.attach(page, stemmeLog);
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__odder && window.__odder.scr === 'title', { timeout: 20000 });
  const names = await page.evaluate(() => window.__odder.levels.map((l) => l.name));
  const ids = await page.evaluate(() => window.__odder.levels.map((l) => l.id));
  const only = process.env.ONLY ? process.env.ONLY.split(',').map((n) => +n - 1) : names.map((_, i) => i);
  const MODE = process.env.BOT || 'smart';   // BOT=none: robotten styrer ikke. Banerne skal stadig kunne gennemføres (ingen game over)
  if (MODE === 'none') console.log('robotten styrer ikke: tester at ingen bane kan gå i stå');
  let failed = 0;
  const rows = [];
  for (const li of only) {
    const tag = `${li + 1}_${ids[li]}`;
    let r;
    for (const until of ['early', 'mid', 'boss', 'result']) {
      r = await page.evaluate(simulate, li, until, until === 'result' ? 900 : 500, MODE);
      if (until === 'boss' && !r.boss) continue;
      await page.screenshot({ path: path.join(SHOTS, `play_${tag}_${until}.png`) });
      if (r.done) { if (until !== 'result') await page.screenshot({ path: path.join(SHOTS, `play_${tag}_result.png`) }); break; }
    }
    const ok = r.done;
    if (!ok) failed++;
    rows.push({ li, r });
    console.log(`${ok ? 'ok  ' : 'FEJL'} bane ${li + 1} ${names[li].padEnd(16)} tid ${String(Math.round(r.t)).padStart(3)}s  hjerter mistet ${r.lost}  prøv igen ${r.tries}  plastik ${r.plast}/${r.plastTot}  dyr ${r.freed}/${r.freedTot}` +
      `${r.foodTot ? '  mad ' + r.eaten + '/' + r.foodTot : ''}${r.mission ? '  mission ' + r.mission : ''}${r.boss ? '  boss ' + r.boss : ''}${r.sweeps ? '  trawlfej ' + r.sweeps : ''}${r.friends ? '  ven ' + r.friends : ''}  stjerner ${r.stars}  tegning ${r.ms.toFixed(1)}ms${r.done ? '' : '  (stoppede i ' + r.phase + ')'}`);
    if (process.env.VERBOSE) for (const e of r.events) console.log('       ' + e);
  }
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('odderspil_v1') || '{}'));
  console.log(`gemt: prog ${JSON.stringify(save.prog)} plastik ${save.plast} dyr ${save.freed} skaller ${save.shells}`);
  if (errors.length) { failed++; console.log('KONSOL:'); for (const e of errors.slice(0, 20)) console.log('  ' + e); } else console.log('ok   ingen konsolfejl');
  STEMME.report(stemmeLog);
  await browser.close(); srv.close();
  console.log(failed ? `\n${failed} FEJL` : '\nALT GRØNT');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
