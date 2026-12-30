/*
 * 2G5s3ex7.js — « Utilisation de la conservation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5;
    const angle = function (t, i) { const s = t[i], a = R.cap(s, t[(i + 3) % 4]), b = R.cap(s, t[(i + 1) % 4]), d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };
    const exo = {
      id: '2G5s3ex7',
      titre: 'Utilisation de la conservation',
      questions: 10,
      essais: 1,
      modules: ['nombres', 'zones', 'transformations', 'exercices/communs/2G5s3rotations'],
      remarques: { vide: function (q) { return 'Il faut sélectionner un ' + q.genre + ' !'; } },
      messages: { faux: 'Faux !' },
      // Q1-5 : un côté ; Q6-10 : un angle. Q4, 5, 9 et 10 : le centre est dans le quadrilatère.
      tirer: function (numero, alea) {
        const e = function (n) { return alea.entier(0, n - 1); }, dedans = numero % 5 === 0 || numero % 5 === 4;
        for (;;) {
          const T = dedans ? [[0, 0], [-60 - e(45), 105 + e(40)], [130 + e(35), 105 + e(40)], [110 + e(35), e(10)]] : [[0, 0], [-30 - e(35), 70 + e(40)], [70 + e(35), 65 + e(40)], [60 + e(30), e(10)]];
          const q = { genre: numero < 6 ? 'segment' : 'angle', O: [330 + e(60), 180 + e(60)], angle: alea.un([60 + e(25), 95 + e(40)]), sens: R.sens(alea), nomO: alea.lettres(1)[0], rang: e(4), depart: e(4) };
          const tour = e(360), G = R.pol(q.O, dedans ? e(70) : 90 + e(110), e(360)), g = [0, 1].map(function (i) { return T.reduce(function (s, p) { return s + p[i] / 4; }, 0); });
          const net = function (p) { return [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]; };
          q.pts = T.map(function (p) { const u = [p[0] - g[0], p[1] - g[1]]; return net(R.pol(G, Math.hypot(u[0], u[1]), tour + R.cap([0, 0], u))); });
          q.images = q.pts.map(function (p) { return net(R.image(q, p)); });
          const cotes = q.pts.map(function (p, i) { return R.auSegment(q.O, p, q.pts[(i + 1) % 4]); });
          if (R.dedans(q.O, q.pts) !== dedans || Math.min.apply(null, cotes) < 28 || q.pts.some(function (a) { return q.images.some(function (b) { return R.dist(a, b) < 24; }); }) || !q.pts.concat(q.images).every(function (p) { return p[0] > 95 && p[0] < 625 && p[1] > 32 && p[1] < 388 && R.dist(p, [58, 60]) > 75; })) continue;
          if ([0, 1, 2, 3].some(function (i) { return Math.abs(angle(q.pts, i) - 90) <= 5; })) continue;
          return q;
        }
      },
      verifier: function (q, r) { return MEP.comparerZones(r, exo.solution(q).zones); },
      solution: function (q) { return { zones: 'z' + ((q.rang - q.depart + 4) % 4 + 1) }; },
      explication: function (q) {
        return ['La rotation conserve les ' + (q.genre === 'segment' ? 'longueurs : le segment image a la même longueur que le segment rouge.' : 'mesures d’angles : l’angle image a la même mesure que l’angle rouge.'),
          'On tourne de ' + q.angle + '° autour de ' + q.nomO + ', dans le sens ' + q.sens + ' : l’image est ' + (q.genre === 'segment' ? 'le côté' : 'l’angle') + ' n° ' + exo.solution(q).zones.slice(1) + '. Les traits en pointillés joignent ' + q.nomO + ' à ' + (q.genre === 'segment' ? 'une extrémité du segment et à son image.' : 'un sommet et à son image.')].map(function (t) { return MEP.html('p', {}, t); });
      },
      consigne: function (q) {
        return [MEP.html('p', {}, 'Le quadrilatère gris (en pointillés) est l’image du quadrilatère bleu par la rotation de centre ' + q.nomO + ', d’angle ' + q.angle + '°, dans le sens ' + q.sens + ' (indiqué par la flèche).'),
          MEP.html('p', {}, 'Sélectionne ' + (q.genre === 'segment' ? 'le segment image du segment rouge (en trait épais)' : 'l’angle image de l’angle rouge (colorié)') + ' par cette rotation.')];
      },
      saisie: function (q) {
        const n = function (i) { return (i + q.depart) % 4; }, I = q.images, milieu = I.reduce(function (s, p) { return [s[0] + p[0] / 4, s[1] + p[1] / 4]; }, [0, 0]);
        const zones = [0, 1, 2, 3].map(function (k) {
          const i = n(k), a = I[i], b = I[(i + 1) % 4], c = I[(i + 3) % 4];
          return q.genre === 'segment' ? { id: 'z' + (k + 1), forme: ['segment', a, b], etiquette: 'côté n° ' + (k + 1) } : { id: 'z' + (k + 1), forme: ['angle', c, a, b], rayon: 30, etiquette: 'angle n° ' + (k + 1) };
        });
        return { type: 'zones', nombre: 1, zones: zones, dessin: q.genre === 'angle',
          fond: function (svg) {
            const poly = function (t, coul, tirets) { MEP.svg('path', { d: 'M' + t.map(function (p) { return p.join(' '); }).join('L') + 'Z', fill: 'none', stroke: coul, 'stroke-width': 3, 'stroke-dasharray': tirets ? '8 5' : 'none' }, svg); };
            poly(q.pts, '#0b4f9e'); poly(I, '#5b6673', true);
            const a = q.pts[q.rang], b = q.pts[(q.rang + 1) % 4], c = q.pts[(q.rang + 3) % 4];
            if (q.genre === 'segment') MEP.svg('path', { d: 'M' + a.join(' ') + 'L' + b.join(' '), stroke: '#a81414', 'stroke-width': 8 }, svg);
            else { const u = R.pol(a, 30, R.cap(a, c)), v = R.pol(a, 30, R.cap(a, b)), d = ((R.cap(a, b) - R.cap(a, c)) % 360 + 360) % 360; MEP.svg('path', { d: 'M' + a.join(' ') + 'L' + u.join(' ') + 'A30 30 0 0 ' + (d < 180 ? 1 : 0) + ' ' + v.join(' ') + 'Z', fill: '#a81414', stroke: '#a81414' }, svg); }
            MEP.tracerFormes(svg, [['point', q.O, q.nomO, [16, -14]]]);
            R.fleche(svg, [58, 60], q.sens);
          },
          dessus: function (g) {
            zones.forEach(function (z, k) {
              const i = n(k), a = I[i], b = I[(i + 1) % 4], m = q.genre === 'segment' ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] : a, p = R.pol(m, 21, q.genre === 'segment' ? R.cap(a, b) - 90 : R.cap(milieu, a));
              const ext = q.genre === 'segment' && R.dist(p, milieu) < R.dist(m, milieu) ? [2 * m[0] - p[0], 2 * m[1] - p[1]] : p;
              const t = MEP.svg('text', { x: ext[0], y: ext[1], dy: '.35em', 'text-anchor': 'middle', 'font-size': 20, 'class': 'halo-blanc', fill: '#1c2733', 'pointer-events': 'none' }, g); t.textContent = String(k + 1);
            });
          } };
      },
      figure: function (q, zone, champ) {
        const c = champ('zones');
        zone.append(c);
        return { corriger: function () {
          const svg = zone.querySelector('svg'), g = MEP.svg('g', { 'pointer-events': 'none' }, svg);
          [q.pts[q.rang], q.images[q.rang]].forEach(function (p) { MEP.svg('path', { d: 'M' + q.O.join(' ') + 'L' + p.join(' '), fill: 'none', stroke: '#1d6b32', 'stroke-width': 2, 'stroke-dasharray': '3 5' }, g); });
          MEP.dessinerRotation(g, q.O, q.pts[q.rang], q.angle, q.sens, { rayon: 26, texte: false });
        } };
      },
      aide: function (zone) {
        R.puces(zone, ['Une rotation conserve les longueurs et les mesures d’angles : compare d’abord les longueurs ou les angles.', 'Repère la position de l’élément rouge dans le quadrilatère bleu (entre quels côtés ?), puis imagine que tu fais tourner la figure dans le sens de la flèche.']);
        R.aideSens(zone);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
