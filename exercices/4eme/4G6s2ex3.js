/*
 * 4G6s2ex3.js — « Reconnaître (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Sur chaque figure, la droite (1 6) — ou (5 6), (1 7) — est une droite remarquable de plusieurs triangles :
  // [nature, triangle, sommet d'où elle est issue ou opposé au côté].
  const FIGURES = {
    1: { d: '16', q: [['hauteur', '123', '1'], ['mediatrice', '345', '4']] },
    2: { d: '16', q: [['hauteur', '145', '1'], ['mediane', '123', '1']] },
    3: { d: '16', q: [['hauteur', '145', '1'], ['bissectrice', '123', '1']] },
    4: { d: '16', q: [['mediane', '123', '1'], ['mediatrice', '234', '3']] },
    5: { d: '16', q: [['bissectrice', '123', '1'], ['mediane', '124', '1', [1, 3]], ['mediane', '154', '1', [2]]] },
    6: { d: '56', q: [['mediatrice', '231', '1'], ['bissectrice', '146', '6']] },
    7: { d: '16', q: [['hauteur', '158', '1'], ['mediane', '123', '1'], ['mediatrice', '457', '4']] },
    8: { d: '17', q: [['mediane', '123', '1'], ['mediatrice', '458', '4'], ['bissectrice', '126', '1']] },
    9: { d: '17', q: [['mediane', '123', '1'], ['hauteur', '158', '1', null, true], ['bissectrice', '126', '1']] },
    10: { d: '16', q: [['hauteur', '123', '1', [1, 3], true], ['hauteur', '125', '1', [2], true], ['mediatrice', '435', '4']] },
    11: { d: '16', q: [['hauteur', '145', '1', null, true], ['mediane', '123', '1']] }
  };
  const GENRES = [['hauteur', 'issue'], ['hauteur', 'relative'], ['hauteur', 'issue', true], ['hauteur', 'relative', true], ['mediane', 'issue'], ['mediane', 'relative'], ['mediatrice', ''], ['mediatrice', ''], ['bissectrice', ''], ['bissectrice', '']];

  // Points de la figure n, variante v ; la droite étudiée est l'axe vertical, le pied est à l'origine.
  const construire = function (n, v, alea) {
    const F = MEP.fig4G6, e = function (a, b) { return alea.entier(a, b); }, h = -e(150, 210), P = { 1: [0, h] }, f = { points: P, marques: {}, droits: [], angles: {}, tirets: [], segments: [], polygones: [], textes: [] };
    const oblique = function (r, g) { const a = (e(20, 45) + (g ? 180 : 0)) * Math.PI / 180; return [-r * Math.cos(a), r * Math.sin(a)]; };
    const oppose = function (p) { return [-p[0], -p[1]]; };
    const rayon = function (angle, bas) { // point du rayon issu de 1 faisant cet angle avec l'axe, à la profondeur bas
      return [Math.tan(angle * Math.PI / 180) * bas, h + bas];
    };
    const miroir = function (p) { return [-p[0], p[1]]; };
    const base = function (a, b) { f.droits.push('16' + b); f.polygones.push('1' + a + b); };
    if (n === 1) {
      const b = e(110, 150); P[6] = [0, 0]; P[5] = [-b, 0]; P[3] = [b, 0]; P[2] = [-e(45, b - 55), 0]; P[4] = [alea.signe() * e(35, 65), e(80, 120)];
      f.polygones = ['123', '345']; f.droits = ['163']; f.legende = ['6 est le milieu de [53].'];
    } else if (n === 2 || n === 3) {
      P[6] = [0, 0]; P[4] = [-e(80, 150), 0]; P[5] = [e(80, 150), 0]; base('4', '5');
      if (n === 2) { P[2] = oblique(e(90, 130)); P[3] = oppose(P[2]); f.polygones.push('123'); f.marques = { 26: 1, 63: 1 }; }
      else { const a = e(18, 30), b1 = -h * e(118, 135) / 100, b2 = -h * e(62, 80) / 100; P[2] = rayon(-a, b1); P[3] = rayon(a, b2); P[6] = MEP.g3.croisement(P[2], P[3], [0, 0], [0, 1]); f.polygones.push('123'); f.angles = { 216: { traits: 1, rayon: 34 }, 613: { traits: 1, rayon: 40 } }; P.p = [0, 0]; f.droits = ['1p5']; }
    } else if (n === 4) {
      const m = e(90, 150), k = e(60, 100); P[6] = [0, 0]; P[2] = [-m, k]; P[4] = [m, k]; P[5] = [0, k]; P[3] = [m, -k];
      f.polygones = ['123', '234']; f.marques = { 26: 1, 63: 1, 25: 2, 54: 2 }; f.droits = ['243'];
    } else if (n === 5) {
      const a = e(20, 30), b1 = e(95, 120) * 2, b2 = b1 * e(55, 68) / 100, g = alea.signe(); P[2] = rayon(-a * g, b1); P[3] = rayon(a * g, b2); P[6] = MEP.g3.croisement(P[2], P[3], [0, 0], [0, 1]);
      f.polygones = ['123']; f.angles = { 216: { traits: 1, rayon: 34 }, 613: { traits: 1, rayon: 40 } };
      if (v !== 2) { P[4] = F.sur(P[2], P[6], 2); f.legende = ['6 est le milieu de [24].']; f.segments = ['34', '14']; f.polygones.push('124'); }
      else { const u = oblique(e(80, 120), g < 0); P[5] = [P[6][0] + u[0], P[6][1] - u[1]]; P[4] = F.sur(P[5], P[6], 2); f.marques = { 56: 1, 64: 1 }; f.polygones.push('154'); }
    } else if (n === 6) {
      const a = e(100, 140); P[6] = [0, 0]; P[2] = [-a, 0]; P[3] = [a, 0]; P[1] = [-e(35, 70), -e(150, 200)];
      P[5] = MEP.g3.croisement(P[1], P[3], [0, 0], [0, 1]); P[4] = MEP.g3.croisement(P[1], P[3], [0, 0], [-P[1][0], P[1][1]]);
      f.polygones = ['231']; f.segments = ['16', '46']; f.marques = { 26: 1, 63: 1 }; f.droits = ['265']; f.angles = { 165: { traits: 1, rayon: 40 }, 564: { traits: 1, rayon: 46 } };
    } else if (n === 7) {
      const a = e(60, 90); P[6] = [0, 0]; P[5] = [-a, 0]; P[7] = [a, 0]; P[8] = [a + e(55, 90), 0]; P[4] = [-e(30, 55), e(85, 125)]; P[2] = oblique(e(95, 140)); P[3] = oppose(P[2]);
      f.polygones = ['158', '123', '457']; f.droits = ['167']; f.marques = { 56: 1, 67: 1 }; f.legende = ['6 est le milieu de [23].'];
    } else if (n === 8 || n === 9) {
      const a = e(90, 130); P[7] = [0, 0]; P[2] = oblique(e(120, 170)); P[3] = oppose(P[2]); P[6] = MEP.g3.croisement(P[2], P[3], P[1], miroir(P[2]));
      f.polygones = ['123']; f.segments = ['16']; f.angles = { 217: { traits: 1, rayon: 34 }, 716: { traits: 1, rayon: 40 } }; f.legende = ['7 est le milieu de [23].'];
      if (n === 8) { P[5] = [-a, 0]; P[8] = [a, 0]; P[4] = [alea.signe() * e(35, 65), e(110, 150)]; f.polygones.push('458'); f.droits = ['175']; f.legende.push('7 est aussi le milieu de [58].'); }
      else { P[5] = [-e(75, 100), 0]; P[8] = [P[5][0] - e(70, 110), 0]; f.polygones.push('158'); f.tirets = ['57']; f.droits = ['175']; }
    } else if (n === 10) {
      const a = e(75, 110); P[6] = [0, 0]; P[3] = [a, 0]; P[5] = [-a, 0]; P[4] = F.sur(P[3], P[1], e(135, 155) / 100); P[2] = [(a + e(70, 110)) * (v === 2 ? -1 : 1), 0];
      f.polygones = [v === 2 ? '125' : '123', '435']; f.droits = ['165']; f.legende = ['6 est le milieu de [53].'];
    } else {
      const g = alea.signe(), a = e(80, 105) * g; P[6] = [0, 0]; P[4] = [a, 0]; P[5] = [a + e(75, 115) * g, 0]; P[2] = oblique(e(95, 135)); P[3] = oppose(P[2]);
      f.polygones = ['145', '123']; f.tirets = ['46']; f.droits = ['164']; f.legende = ['6 est le milieu de [23].'];
    }
    return f;
  };
  const nommer = function (texte, l) { return texte.replace(/[1-8]/g, function (c) { return l[c - 1]; }); };
  const traduire = function (o, l) { const r = {}; Object.keys(o).forEach(function (k) { r[nommer(k, l)] = o[k]; }); return r; };

  const exo = {
    id: '4G6s2ex3',
    titre: 'Reconnaître (bis)',
    modules: ['choix', 'champs', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures'],
    // Dix genres de questions ; jamais deux fois la même figure dans la même variante.
    preparer: function (alea) {
      const vus = {};
      return alea.melange(GENRES).map(function (g) {
        const l = [];
        Object.keys(FIGURES).forEach(function (n) { FIGURES[n].q.forEach(function (q) {
          if (q[0] !== g[0] || !!q[4] !== !!g[2]) return;
          [1, 2, 3].forEach(function (v) { if ((!q[3] || q[3].indexOf(v) >= 0) && !vus[n + '-' + v]) l.push({ n: Number(n), v: v, t: q[1], s: q[2], nature: q[0], forme: g[1] }); });
        }); });
        const c = alea.un(l);
        vus[c.n + '-' + c.v] = true;
        return c;
      });
    },
    tirer: function (numero, alea, partie) {
      const F = MEP.fig4G6, c = partie.serie[numero - 1], k = alea.entier(0, 7), l = 'ABCDEFGHIJKLMNO'.slice(k, k + 8).split(''), d = FIGURES[c.n].d;
      const q = { n: c.n, v: c.v, nature: c.nature, forme: c.forme, t: nommer(c.t, l), s: nommer(c.s, l), droite: '(' + nommer(d, l) + ')' };
      q.nom = alea.melange(q.t.split('')).join('');
      for (;;) {
        const f = construire(c.n, c.v, alea), P = F.tourner(f.points, alea.entier(0, 23) * 15 + 5, alea.entier(0, 1) === 1);
        // la droite est exactement ce que l'on demande dans chaque triangle, et rien d'autre, même à l'œil
        if (!FIGURES[c.n].q.every(function (u) { return (u[3] && u[3].indexOf(c.v) < 0) || F.claire(P, u[1], d[0], d[1], u[0], u[2], 6); })) continue;
        if (!F.lisible(P, 640, 400, 46, 44)) continue;
        const rayons = Object.keys(P).filter(function (x) { return x !== '1' && x !== 'p'; }).map(function (x) { return MEP.direction(P[1], P[x]); }); // deux traits issus de 1 se distinguent
        if (rayons.some(function (a, i) { return rayons.some(function (b, j) { const e = Math.abs(a - b) % 360, m = Math.min(e, 360 - e); return j > i && m > 1e-6 && m < 6; }); })) continue;
        q.f = { points: traduire(P, l), marques: traduire(f.marques, l), angles: traduire(f.angles, l), droits: f.droits.map(function (x) { return nommer(x, l); }), forte: nommer(d, l),
          polygones: f.polygones.map(function (x) { return nommer(x, l); }), segments: f.segments.map(function (x) { return nommer(x, l); }), tirets: f.tirets.map(function (x) { return nommer(x, l); }), legende: (f.legende || []).map(function (x) { return nommer(x, l); }) };
        q.l = l.filter(function (x) { return q.f.points[x]; });
        return q;
      }
    },
    temps: function (q) { return MEP.fig4G6.temps(q, q.l); },
    figure: function (q, zone) { MEP.fig4G6.figure(zone, Object.assign({ L: 640, H: 400, marge: 46, titre: 'Figure codée ; la droite ' + q.droite + ' est en trait épais' }, q.f)); },
    aide: function (zone) {
      const F = MEP.fig4G6;
      zone.append(F.p('Repère d’abord les trois sommets du triangle cité, et oublie les autres traits. Puis cherche si la droite passe par un sommet de ce triangle, par le milieu d’un de ses côtés, si elle est perpendiculaire à un côté, ou si elle partage un angle en deux.'));
      F.aideDroites(zone, true);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
