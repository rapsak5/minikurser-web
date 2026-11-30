/* Stemme: afspiller færdige lydfiler (Isabella, ElevenLabs) i stedet for telefonens stemme.
 * Brug: const v = Stemme({ base: 'lyd/', klip: [['od001.mp3', 'Tekst ...'], ...] });
 *       v.say(tekst)  afspiller og giver true, når mindst én del af teksten har en lydfil.
 *                     Giver false, når intet passer, så spillet selv kan bruge telefonens stemme.
 *       v.stop()      stopper lyden.
 * Teksten deles i sætninger, og de længste stykker, der har en fil, afspilles efter hinanden.
 * Sætninger uden fil (fx et navn, barnet selv har skrevet) springes over og gemmes i v.mangler.
 * Én fælles <audio>, der låses op ved første tryk, så det virker på iPhone.
 */
(function () {
  'use strict';
  var norm = function (s) {
    s = String(s || '');
    if (s.normalize) s = s.normalize('NFC');
    return s.toLowerCase().replace(/\s+/g, ' ').trim().replace(/[.\s]+$/, '');
  };
  var split = function (t) {
    return String(t || '').replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').map(norm).filter(Boolean);
  };
  var SILENT = 'data:audio/mpeg;base64,//NAxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEWwAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';

  window.Stemme = function (opt) {
    var base = opt.base || '';
    var idx = {};          // første sætning -> [{s: [sætninger], fil}], længste først
    var antal = 0;
    (opt.klip || []).forEach(function (k) {
      var s = split(k[1]); if (!s.length) return;
      (idx[s[0]] = idx[s[0]] || []).push({ s: s, fil: k[0] }); antal++;
    });
    Object.keys(idx).forEach(function (k) { idx[k].sort(function (a, b) { return b.s.length - a.s.length; }); });

    var el = null, queue = [], unlocked = false;
    var getEl = function () {
      if (el) return el;
      try { el = new Audio(); el.preload = 'auto'; el.addEventListener('ended', next); el.addEventListener('error', next); } catch (e) { el = null; }
      return el;
    };
    function next() {
      var a = getEl(); if (!a) return;
      var f = queue.shift();
      if (!f) { V.speaking = false; return; }
      V.speaking = true; V.last = f;
      try { a.src = base + f; var p = a.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') { V.speaking = false; V.blocked = true; } }); } catch (e) { V.speaking = false; }
    }
    var unlock = function () {
      if (unlocked) return; unlocked = true;
      var a = getEl(); if (!a) return;
      if (V.speaking || queue.length) return;
      try { a.src = SILENT; var p = a.play(); if (p && p.catch) p.catch(function () { unlocked = false; }); } catch (e) { unlocked = false; }
    };
    ['pointerdown', 'touchend', 'mousedown', 'keydown'].forEach(function (ev) {
      try { window.addEventListener(ev, unlock, { capture: true, passive: true }); } catch (e) { /* gammel browser */ }
    });

    var plan = function (t) {
      var s = split(t), files = [], miss = [], i = 0;
      while (i < s.length) {
        var c = idx[s[i]], hit = null;
        if (c) for (var j = 0; j < c.length && !hit; j++) {
          var m = c[j];
          if (i + m.s.length <= s.length && m.s.every(function (x, n) { return s[i + n] === x; })) hit = m;
        }
        if (hit) { files.push(hit.fil); i += hit.s.length; } else { miss.push(s[i]); i++; }
      }
      return { files: files, miss: miss };
    };

    var V = {
      antal: antal, mangler: [], speaking: false, last: '', blocked: false,
      plan: plan,
      has: function (t) { return plan(t).files.length > 0; },
      say: function (t) {
        var p = plan(t);
        if (p.miss.length) { V.mangler.push(p.miss.join(' | ')); if (V.mangler.length > 80) V.mangler.shift(); }
        if (!p.files.length) return false;
        V.stop(); V.blocked = false;
        queue = p.files.slice(); V.queued = p.files.slice(); next();
        return true;
      },
      stop: function () { queue = []; V.speaking = false; if (el) { try { el.pause(); } catch (e) { /* ingen lyd */ } } }
    };
    return V;
  };
})();
