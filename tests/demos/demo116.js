/*
 * tests/demos/demo116.js — régions à griser, découpées par des droites et un cercle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: 'demo116',
    titre: 'Régions du plan',
    questions: 6,
    essais: 2,
    remarques: { vide: 'Il faut toucher une région !' },
    messages: { manque: 'C’est bon, mais il manque des régions !', trop: 'Il y a des régions en trop !' },
    tirer: function (numero, alea) {
      for (;;) {
        const O = [alea.entier(290, 340), alea.entier(190, 230)], R = alea.entier(95, 120), x = O[0] + alea.entier(5, 45), p = alea.entier(-35, 35), e = alea.entier(60, 90);
        const q = { O: O, R: R, d: [[x + p, 0], [x - p, 420]], e: e, cas: numero };
        const u = [-(q.d[1][1] - q.d[0][1]), q.d[1][0] - q.d[0][0]], n = Math.hypot(u[0], u[1]), t = function (k) { return q.d.map(function (m) { return [m[0] + u[0] / n * k, m[1] + u[1] / n * k]; }); };
        q.f = t(e); q.g = t(-e - 65);
        q.A = [(q.d[0][0] + q.d[1][0]) / 2 + u[0] / n * 150, 210 + u[1] / n * 150]; q.B = [2 * (q.d[0][0] + q.d[1][0]) / 2 - q.A[0], 420 - q.A[1]];
        if (MEP.regions(exo.plan(q)).every(function (r) { return r.rayon >= 16; })) return q;
      }
    },
    plan: function (q) { return { droites: [q.d.concat('plein'), q.f.concat('tirets'), q.g.concat('tirets')], cercles: [[q.O, q.R]] }; },
    demandes: function (q) {
      const d = function (p, m) { return Math.hypot(p[0] - m[0], p[1] - m[1]); };
      return [['plus près de A que de B', function (p) { return d(p, q.A) < d(p, q.B); }], ['à l’intérieur du cercle', function (p) { return d(p, q.O) < q.R; }],
        ['à l’intérieur du cercle et plus près de B que de A', function (p) { return d(p, q.O) < q.R && d(p, q.B) < d(p, q.A); }], ['à l’extérieur du cercle et plus près de B que de A', function (p) { return d(p, q.O) > q.R && d(p, q.B) < d(p, q.A); }]][(q.cas - 1) % 4];
    },
    consigne: function (q) { return ['La droite tracée en trait plein est la médiatrice de [AB].', MEP.html('p', {}, 'Grise toutes les régions dont les points sont ' + exo.demandes(q)[0] + '.')]; },
    saisie: function (q) { return Object.assign({ type: 'zones:regions', dessus: function (g) { [['A', q.A], ['B', q.B], ['O', q.O]].forEach(function (c) { MEP.croix(c[1][0], c[1][1], g); MEP.lettre(c[1][0] - 16, c[1][1] - 14, c[0], g); }); } }, exo.plan(q)); },
    modules: ['zones'],
    figure: function (q, zone, champ) { zone.append(champ('regions')); },
    verifier: function (q, r) { return MEP.comparerZones(r, exo.solution(q).regions); },
    solution: function (q) { return { regions: MEP.regionsOu(exo.plan(q), exo.demandes(q)[1]) }; },
    explication: function (q) { return 'Les régions à garder sont hachurées en vert : leurs points sont ' + exo.demandes(q)[0] + '.'; },
    exemples: function (q) { const s = exo.solution(q).regions.split(' '); return s.length > 1 ? [[{ regions: s[0] }, 'manque']] : []; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'La médiatrice de [AB] sépare les points plus proches de A des points plus proches de B.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
