// Startskærmen: campus en vintereftermiddag med hovedbygningen, Kasper, START og en lille afdelingskamp.

import { GAME_W, GAME_H, VERSION, PROMO, COUNTRIES, CUP_TOP } from '../config.js';
import { txt, panel, button, dim, pad, C } from '../game/ui.js';
import { LEVELS } from '../data/levels.js';
import { runnerId } from '../config.js';
import * as Scores from '../systems/scores.js';
import * as Save from '../systems/save.js';
import { unlock } from '../systems/audio.js';

export default class TitleScene extends Phaser.Scene {
  constructor() { super('Title'); }

  create() {
    this.add.image(0, 0, 'title').setOrigin(0);
    this.snow = this.add.tileSprite(0, 0, GAME_W, GAME_H, 'snow').setOrigin(0).setAlpha(0.7);

    // afsenderen: Kasper som lille avatar nede i hjørnet
    this.add.image(GAME_W - 34, GAME_H - 18, 'avatar').setOrigin(0.5, 1).setDisplaySize(48, 56);

    // Har telefonen en spiller, viser startskærmen et profilkort med FORTSÆT. Ellers START.
    this.profile = Save.summary(LEVELS.length);
    this.cupDY = this.profile ? 26 : 0;
    if (this.profile) {
      this.drawProfile(this.profile);
      this.input.keyboard?.on('keydown-ENTER', () => { if (!this.confirmBox) this.go('Map'); });
    } else {
      const start = button(this, 96, 172, 144, 36, 'START', () => this.go('Select'), { color: C.green, tint: 0xffffff });
      this.tweens.add({ targets: start.label, alpha: 0.45, duration: 600, yoyo: true, repeat: -1 });
      button(this, 246, 172, 140, 36, 'TOPSCORERE', () => this.scene.start('Scores'), { color: C.panel, font: 'small_o' });
      this.input.keyboard?.once('keydown-ENTER', () => this.go('Select'));
    }

    // afdelingskampen i miniformat
    panel(this, 24, 196 + this.cupDY, 292, 92, { alpha: 0.94 });
    txt(this, 36, 210 + this.cupDY, 'AFDELINGSKAMPEN', { font: 'small_o', ox: 0, tint: C.yellow });
    this.cupRows = [];
    this.drawCup(Scores.localBoard());
    if (Scores.isShared()) Scores.fetchBoard().then((b) => { if (b && this.sys.isActive()) this.drawCup(b); });

    this.add.rectangle(GAME_W / 2, GAME_H - 9, GAME_W, 18, C.night, 0.8);
    txt(this, 8, GAME_H - 8, PROMO.credit, { font: 'small_o', ox: 0, tint: C.yellow });
    txt(this, GAME_W - 46, GAME_H - 8, PROMO.disclaimer, { font: 'small_o', ox: 1, tint: C.soft });
    txt(this, GAME_W - 6, GAME_H - 8, `v${VERSION}`, { font: 'small_o', ox: 1 });
  }

  go(target) {
    if (this.leaving) return;
    this.leaving = true;
    unlock();
    // På Android kan spillet gå i fuldskærm og låse til bredformat. iPhone understøtter det ikke i Safari.
    const dev = this.sys.game.device;
    if (!dev.os.desktop && this.scale.fullscreen.available && !this.scale.isFullscreen) {
      try {
        this.scale.startFullscreen();
        window.screen.orientation?.lock?.('landscape').catch(() => {});
      } catch (e) { /* ikke muligt her */ }
    }
    this.scene.start(target);
  }

  /** Profilkortet: løber, navn, hold, bane, point, FORTSÆT og NY SPILLER. */
  drawProfile(p) {
    const x0 = 24;
    const y0 = 146;
    panel(this, x0, y0, 292, 72, { alpha: 0.96 });
    this.add.image(x0 + 34, y0 + 36, 'atlas', `portrait/${runnerId(p.runner)}/office`);
    const name = txt(this, x0 + 68, y0 + 16, String(p.name).toUpperCase(), { font: 'ui_o', ox: 0 });
    if (p.country) this.add.image(x0 + 68 + name.width + 16, y0 + 16, 'atlas', `flag/${p.country}`);
    const where = p.done ? 'ALLE BANER KLARET' : `BANE ${p.level} AF ${LEVELS.length}`;
    txt(this, x0 + 68, y0 + 38, where, { font: 'small_o', ox: 0, tint: C.yellow });
    txt(this, x0 + 68, y0 + 54, `${pad(p.total, 7)} POINT`, { font: 'small_o', ox: 0, tint: C.soft });
    const bx = x0 + 292 - 62;
    const cont = button(this, bx, y0 + 24, 108, 30, 'FORTSÆT', () => { if (!this.confirmBox) this.go('Map'); }, { color: C.green, tint: 0xffffff });
    this.tweens.add({ targets: cont.label, alpha: 0.5, duration: 600, yoyo: true, repeat: -1 });
    button(this, bx, y0 + 54, 108, 18, 'NY SPILLER', () => this.askNewPlayer(), { color: C.panel, font: 'small_o' });
  }

  /** Spørger, før spilleren slettes. Man skal holde knappen nede, så det ikke sker ved et uheld. */
  askNewPlayer() {
    if (this.confirmBox) return;
    const D = 50;
    const parts = [];
    const add = (o) => { parts.push(o); return o; };
    add(dim(this, 0.75).setDepth(D).setInteractive());
    add(panel(this, GAME_W / 2 - 190, 70, 380, 220, { depth: D }));
    add(txt(this, GAME_W / 2, 100, 'NY SPILLER?', { font: 'ui_o', scale: 2, tint: C.yellow, depth: D + 1 }));
    add(txt(this, GAME_W / 2, 146, `${String(this.profile.name).toUpperCase()} OG ALLE BANER PÅ DENNE TELEFON\nBLIVER SLETTET. DU STARTER FORFRA.`, { font: 'small_o', center: true, depth: D + 1 }));
    add(txt(this, GAME_W / 2, 178, 'POINTENE PÅ TOPSCORERLISTEN BLIVER LIGGENDE.', { font: 'small_o', tint: C.soft, depth: D + 1 }));
    const hx = GAME_W / 2;
    const hy = 220;
    const hw = 240;
    const hh = 32;
    const g = add(this.add.graphics().setDepth(D + 1));
    const label = add(txt(this, hx, hy - 1, 'HOLD FOR NY SPILLER', { font: 'ui_o', depth: D + 3 }));
    const HOLD_MS = 1500;
    let t0 = 0;
    let done = false;
    const draw = (f) => {
      g.clear();
      g.fillStyle(C.brown, 1).fillRect(hx - hw / 2, hy - hh / 2, hw, hh);
      g.fillStyle(C.night, 1).fillRect(hx - hw / 2 + 2, hy - hh / 2 + 2, hw - 4, hh - 4);
      g.fillStyle(C.red, 1).fillRect(hx - hw / 2 + 2, hy - hh / 2 + 2, Math.round((hw - 4) * f), hh - 4);
    };
    draw(0);
    const zone = add(this.add.zone(hx, hy, hw, hh).setInteractive({ useHandCursor: true }).setDepth(D + 4));
    const stop = () => { if (!done) { t0 = 0; draw(0); label.setText('HOLD FOR NY SPILLER'); } };
    zone.on('pointerdown', () => { t0 = this.time.now; label.setText('HOLD...'); });
    zone.on('pointerup', stop);
    zone.on('pointerout', stop);
    const tick = this.time.addEvent({ delay: 30, loop: true, callback: () => {
      if (!t0 || done) return;
      const f = Math.min(1, (this.time.now - t0) / HOLD_MS);
      draw(f);
      if (f >= 1) {
        done = true;
        Save.newPlayer();
        this.time.delayedCall(150, () => this.go('Select'));
      }
    } });
    const back = button(this, GAME_W / 2, 264, 140, 22, 'TILBAGE', () => close(), { color: C.panel, font: 'small_o', depth: D + 2 });
    const close = () => {
      tick.remove();
      parts.forEach((o) => o.destroy());
      back.destroy();
      this.confirmBox = null;
    };
    this.confirmBox = { close };
    this.input.keyboard?.once('keydown-ESC', () => this.confirmBox?.close());
  }

  /** Afdelingskampen i miniformat: alle otte hold står der fra start, også med nul point. */
  drawCup(board) {
    this.cupRows.forEach((o) => o.destroy());
    this.cupRows = [];
    const keep = (o) => { this.cupRows.push(o); return o; };
    const byId = Object.fromEntries((board?.countries || []).map((c) => [c.country, c]));
    const list = COUNTRIES.map((c, i) => ({ i, ...(byId[c.id] || { country: c.id, avg: 0, players: 0, best: '' }) }))
      .sort((a, b) => b.avg - a.avg || a.i - b.i);
    const anyone = list.some((c) => c.avg > 0);
    list.forEach((c, i) => {
      const x = 46 + i * 35;
      const lead = anyone && i === 0;
      const short = COUNTRIES.find((q) => q.id === c.country)?.short || c.country;
      if (lead) keep(this.add.rectangle(x, 246 + this.cupDY, 34, 66, C.panel));
      keep(txt(this, x, 222 + this.cupDY, anyone ? `${i + 1}` : '', { font: 'small_o', tint: lead ? C.yellow : C.soft }));
      keep(this.add.image(x, 240 + this.cupDY, 'atlas', `flag/${c.country}`));
      keep(txt(this, x, 258 + this.cupDY, short, { font: 'small_o' }));
      keep(txt(this, x, 272 + this.cupDY, c.avg > 999 ? `${Math.round(c.avg / 1000)}K` : String(c.avg), { font: 'small_o', tint: lead ? C.yellow : C.soft }));
    });
    keep(txt(this, 304, 210 + this.cupDY, anyone ? `SNIT AF TOP ${CUP_TOP}` : 'ENDNU INGEN POINT', { font: 'small', ox: 1, tint: C.soft }));
  }

  update(time) {
    this.snow.tilePositionX = Math.floor(time * 0.02);
    this.snow.tilePositionY = -Math.floor(time * 0.03);
  }
}
