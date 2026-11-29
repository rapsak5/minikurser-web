// Titelskærmen.

import { GAME_W, GAME_H, GROUND_Y, VERSION, PROMO } from '../config.js';
import { fisherById, isFisher, DEFAULT_FISHER } from '../data/fishers.js';
import { txt, panel, button, dim, pad, C } from '../game/ui.js';
import { LEVELS } from '../data/levels.js';
import * as Scores from '../systems/scores.js';
import * as Save from '../systems/save.js';
import { unlock, sfx } from '../systems/audio.js';

export default class TitleScene extends Phaser.Scene {
  constructor() { super('Title'); }

  create() {
    const t = 'dragoer';
    this.add.image(0, 0, `${t}_sky`).setOrigin(0);
    this.far = this.add.tileSprite(0, 0, GAME_W, GAME_H, `${t}_far`).setOrigin(0);
    this.mid = this.add.tileSprite(0, 0, GAME_W, GAME_H, `${t}_mid`).setOrigin(0);
    this.ground = this.add.tileSprite(0, GROUND_Y, GAME_W, GAME_H - GROUND_Y, `${t}_ground`).setOrigin(0);
    this.snow = this.add.tileSprite(0, 0, GAME_W, GAME_H, 'snow').setOrigin(0).setAlpha(0.8);

    const id = fisherById(Save.load().fisher).id;
    // med profilkort står fiskeren længere til venstre, så kortet ikke dækker ham
    this.add.sprite(Save.hasName() ? 74 : 150, GROUND_Y, 'atlas', `fisher/${id}/run0`).setOrigin(0.375, 1).play(`${id}_run`);
    this.add.sprite(540, GROUND_Y, 'atlas', 'enemy/cat0').setOrigin(0.5, 1).play('cat_walk');
    this.add.sprite(520, GROUND_Y - 150, 'atlas', 'enemy/gull0').play('gull_fly');

    // afsender: ai-workshops logo og navn
    const by = 22;
    const pres = txt(this, 0, by, 'PRÆSENTERER', { font: 'small_o', ox: 0 });
    const bw = 24 + 6 + 96 + 6 + pres.width;
    const bx = Math.round(GAME_W / 2 - bw / 2);
    this.add.rectangle(GAME_W / 2, by, bw + 16, 32, C.night, 0.75);
    this.add.image(bx, by, 'brand_mark24').setOrigin(0, 0.5);
    this.add.image(bx + 30, by + 1, 'brand_word96').setOrigin(0, 0.5);
    pres.setPosition(bx + 132, by + 2);
    pres.setDepth(1);
    txt(this, GAME_W / 2, 60, 'JULEFROKOST', { font: 'big_o', scale: 3 });
    txt(this, GAME_W / 2, 104, 'PÅ AMAGER', { font: 'big_o', scale: 3, tint: C.yellow });

    // topscorerlisten i miniformat: de fem bedste
    panel(this, GAME_W / 2 - 126, 130, 252, 132, { alpha: 0.92 });
    txt(this, GAME_W / 2, 146, 'TOPSCORERLISTEN', { font: 'small_o', tint: C.yellow });
    this.topRows = [];
    this.drawTop(Scores.localBoard());
    if (Scores.isShared()) Scores.fetchBoard().then((b) => { if (b && this.sys.isActive()) this.drawTop(b); });

    // Har telefonen en spiller, viser forsiden et profilkort med Fortsæt. Ellers: tryk for at spille.
    this.profile = Save.summary(LEVELS.length);
    if (this.profile) this.drawProfile(this.profile);
    else {
      this.add.rectangle(GAME_W / 2, 277, 200, 24, C.night, 0.8);
      const start = txt(this, GAME_W / 2, 276, 'TRYK FOR AT SPILLE', { font: 'ui' });
      this.tweens.add({ targets: start, alpha: 0.2, duration: 600, yoyo: true, repeat: -1 });
      const tz = txt(this, GAME_W / 2, 304, PROMO.teaser, { font: 'small_o', tint: C.yellow });
      this.add.rectangle(GAME_W / 2, 304, tz.width + 14, 16, C.night, 0.8);
      tz.setDepth(1);
    }
    txt(this, 6, GAME_H - 6, PROMO.credit.toUpperCase(), { font: 'small_o', ox: 0, oy: 1, tint: C.yellow });
    txt(this, GAME_W - 6, GAME_H - 6, `v${VERSION}`, { font: 'small_o', ox: 1, oy: 1 });

    if (this.profile) {
      this.input.keyboard?.on('keydown-ENTER', () => { if (!this.confirmBox) this.go('Map'); });
      this.input.keyboard?.on('keydown-SPACE', () => { if (!this.confirmBox) this.go('Map'); });
    } else {
      this.input.once('pointerup', () => this.go('Select'));
      this.input.keyboard?.once('keydown', () => this.go('Select'));
    }
  }

  go(target) {
    if (this.leaving) return;
    this.leaving = true;
    unlock();
    sfx('click');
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

  /** Profilkortet: fisker, navn, hvor langt man er, point, Fortsæt og Ny spiller. */
  drawProfile(p) {
    const x0 = GAME_W / 2 - 200;
    const y0 = 268;
    panel(this, x0, y0, 400, 72, { alpha: 0.95 });
    const id = fisherById(p.fisher).id;
    this.add.image(x0 + 36, y0 + 36, 'atlas', `portrait/${id}`);
    txt(this, x0 + 72, y0 + 20, String(p.name).toUpperCase(), { font: 'big_o', ox: 0 });
    const where = p.done ? 'ALLE BANER KLARET' : `BANE ${p.level} AF ${LEVELS.length}`;
    txt(this, x0 + 72, y0 + 42, where, { font: 'small_o', ox: 0, tint: C.yellow });
    txt(this, x0 + 72, y0 + 56, `${pad(p.total)} POINT`, { font: 'small_o', ox: 0, tint: C.soft });
    const bx = x0 + 400 - 84;
    this.contBtn = button(this, bx, y0 + 24, 140, 30, 'FORTSÆT', () => { if (!this.confirmBox) this.go('Map'); });
    this.newBtn = button(this, bx, y0 + 54, 140, 18, 'NY SPILLER', () => this.askNewPlayer(), { color: C.panel, font: 'small_o' });
  }

  /** Spørger, før spilleren slettes. Man skal holde knappen nede, så det ikke sker ved et uheld. */
  askNewPlayer() {
    if (this.confirmBox) return;
    const D = 50;
    const parts = [];
    const add = (o) => { parts.push(o); return o; };
    add(dim(this, 0.75).setDepth(D).setInteractive());
    add(panel(this, GAME_W / 2 - 190, 70, 380, 220, { depth: D }));
    add(txt(this, GAME_W / 2, 104, 'NY SPILLER?', { font: 'big_o', scale: 2, tint: C.yellow, depth: D + 1 }));
    add(txt(this, GAME_W / 2, 150, `${String(this.profile.name).toUpperCase()} OG ALLE BANER PÅ DENNE\nTELEFON BLIVER SLETTET. DU STARTER FORFRA.`, { font: 'small_o', center: true, depth: D + 1 }));
    add(txt(this, GAME_W / 2, 182, 'POINTENE PÅ TOPSCORERLISTEN BLIVER LIGGENDE.', { font: 'small_o', tint: C.soft, depth: D + 1 }));

    // hold-knappen: en bjælke fyldes, mens fingeren er nede
    const hx = GAME_W / 2;
    const hy = 222;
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
    zone.on('pointerdown', () => { t0 = this.time.now; sfx('click'); label.setText('HOLD...'); });
    zone.on('pointerup', stop);
    zone.on('pointerout', stop);
    const tick = this.time.addEvent({ delay: 30, loop: true, callback: () => {
      if (!t0 || done) return;
      const f = Math.min(1, (this.time.now - t0) / HOLD_MS);
      draw(f);
      if (f >= 1) {
        done = true;
        Save.newPlayer();
        sfx('flag');
        this.time.delayedCall(150, () => this.go('Select'));
      }
    } });
    const back = button(this, GAME_W / 2, 266, 140, 22, 'TILBAGE', () => close(), { color: C.panel, font: 'small_o', depth: D + 2 });
    const close = () => {
      tick.remove();
      parts.forEach((o) => o.destroy());
      back.destroy();
      this.confirmBox = null;
    };
    this.confirmBox = { close };
    this.input.keyboard?.once('keydown-ESC', () => this.confirmBox?.close());
  }

  drawTop(board) {
    this.topRows.forEach((o) => o.destroy());
    this.topRows = [];
    const keep = (o) => { this.topRows.push(o); return o; };
    const rows = board.rows.filter((r) => r.score > 0).slice(0, 5);
    if (!rows.length) {
      keep(txt(this, GAME_W / 2, 196, 'Ingen point endnu.\nBliv den første!', { font: 'ui', center: true, tint: C.soft }));
      return;
    }
    rows.forEach((r, i) => {
      const y = 168 + i * 19;
      if (r.me) keep(this.add.rectangle(GAME_W / 2, y, 236, 18, C.panel));
      keep(txt(this, GAME_W / 2 - 112, y, `${i + 1}.`, { font: 'small_o', ox: 0, tint: i === 0 ? C.yellow : C.soft }));
      keep(this.add.image(GAME_W / 2 - 86, y, 'atlas', `portrait/${isFisher(r.fisher) ? r.fisher : DEFAULT_FISHER}`).setScale(0.28));
      keep(txt(this, GAME_W / 2 - 72, y, String(r.name).toUpperCase(), { font: 'small_o', ox: 0, tint: i === 0 ? C.yellow : 0xffffff }));
      keep(txt(this, GAME_W / 2 + 112, y, pad(r.score), { font: 'small_o', ox: 1 }));
    });
    if (board.me && board.me.rank > 5 && board.me.score > 0) {
      keep(txt(this, GAME_W / 2, 255, `DU ER NR. ${board.me.rank} AF ${board.count}`, { font: 'small', tint: C.soft }));
    }
  }

  update(time) {
    const scroll = time * 0.05;
    this.far.tilePositionX = Math.floor(scroll * 0.15);
    this.mid.tilePositionX = Math.floor(scroll * 0.45);
    this.ground.tilePositionX = Math.floor(scroll);
    this.snow.tilePositionX = Math.floor(scroll * 0.7);
    this.snow.tilePositionY = -Math.floor(time * 0.03);
  }
}
