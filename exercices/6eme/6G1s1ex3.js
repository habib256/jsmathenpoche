/*
 * 6G1s1ex3.js — « Retrouver le point bis »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const L = 760, H = 330, CADRE = [0, 0, L, H];

  // Trois figures, d'après les mesures du fichier d'origine : points nommés, puis droites
  // (deux points de chacune) et point commun à chaque couple de droites demandé.
  const FIGURES = [
    { points: { A: [-81, -57], B: [-224, -10], C: [121, 27] },
      droites: ['AB', 'AC', 'BC'], paires: { 12: 'A', 13: 'B', 23: 'C' } },
    { points: { A: [-193, -86], B: [-88, -68], C: [-188, 42], D: [-118, -35], E: [175, -24], F: [304, -3], G: [285, 76] },
      droites: [[[-398.9, -120.5], [401, 13.4]], [[-365.9, -23], [44, 125.8]], [[-253.9, -128], [115, 125.8]], [[-33, -128], [-264.9, 125.8]], [[61, -128], [354, 138.9]], [[341, -149], [265, 152.9]]],
      paires: { 13: 'A', 14: 'B', 15: 'E', 16: 'F', 24: 'C', 34: 'D', 56: 'G' } },
    { droites: [[[-367, -11], [194, -127]], [[45, -127], [326, 126.8]], [[-275.9, -134], [303, 154.9]], [[-367, -75], [102, 126.8]], [[-367, 61], [367, -49]], [[-384.9, 58], [367, 111]], [[330, -127], [-57, 126.8]], [[-65, -127], [-300.9, 126.8]], [[242, -127], [347, 126.8]]],
      paires: { 14: 'K', 13: 'R', 18: 'R', 12: 'L', 25: 'T', 26: 'Z', 27: 'T', 38: 'R', 35: 'H', 37: 'P', 36: 'X', 47: 'J', 46: 'J', 45: 'V', 48: 'S', 59: 'Q', 57: 'T', 56: 'N', 67: 'J', 69: 'E', 79: 'W', 68: 'O' } }
  ];
  const centrer = function (p) { return [L / 2 + p[0], H / 2 + p[1] * 1.15]; };
  const droites = function (f) {
    return FIGURES[f].droites.map(function (d) { return (typeof d === 'string' ? d.split('').map(function (n) { return FIGURES[f].points[n]; }) : d).map(centrer); });
  };
  const commun = function (f, paire) { const d = droites(f); return MEP.g1.croisement(d[paire[0] - 1], d[paire[1] - 1]); };
  const points = function (f) { // { lettre: position }, calculées sur les droites elles-mêmes
    const r = {}, p = FIGURES[f].paires;
    Object.keys(p).forEach(function (k) { if (!r[p[k]]) r[p[k]] = commun(f, k.split('').map(Number)); });
    return r;
  };

  const exo = {
    id: '6G1s1ex3',
    titre: 'Retrouver le point bis',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G1'],
    remarques: { vide: 'Il faut écrire une réponse !' },
    messages: { faux: 'Faux !' },
    noms: points,
    commun: commun,
    preparer: function (alea) {
      return [2, 4, 4].reduce(function (l, n, f) { return l.concat(alea.parmi(n, Object.keys(FIGURES[f].paires)).map(function (p) { return { figure: f, paire: p.split('').map(Number) }; })); }, []);
    },
    tirer: function (numero, alea, partie) {
      const q = Object.assign({}, partie.serie[numero - 1]);
      if (alea.entier(0, 1)) q.paire = q.paire.slice().reverse();
      return q;
    },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return FIGURES[q.figure].paires[q.paire.slice().sort().join('')]; },
    exemples: function (q) { return Object.keys(points(q.figure)).filter(function (l) { return l !== exo.solution(q); }).map(function (l) { return [l, 'faux']; }); },
    explication: function (q) { return MEP.g1.riche('Le point ' + exo.solution(q) + ' est à la fois sur (d' + q.paire[0] + ') et sur (d' + q.paire[1] + ').'); },
    consigne: function (q, champ) { return MEP.g1.riche('Nomme le point d’intersection des droites (d' + q.paire[0] + ') et (d' + q.paire[1] + ') : ').concat(champ('reponse')); },
    saisie: { type: 'champs', max: 1, majuscules: true, touches: function (q) { return Object.keys(points(q.figure)).sort(); } },
    figure: function (q, zone) {
      const g1 = MEP.g1, svg = g1.feuille(zone, L, H, 'Plusieurs droites et leurs points d’intersection'), p = points(q.figure);
      const traits = droites(q.figure).map(function (d) { const c = g1.couper(d[0], d[1], CADRE); return { a: c[0], b: c[1] }; });
      traits.forEach(function (t) { MEP.trait(t.a, t.b, svg); });
      const noms = [];
      Object.keys(p).forEach(function (n) {
        const l = g1.placer(g1.autour(p[n], 21).concat(g1.autour(p[n], 25)), traits.concat(noms), CADRE, 17);
        noms.push({ p: l });
        g1.ecrire(svg, l[0], l[1], n, { style: 'font-size:20px' });
      });
      traits.forEach(function (t, i) {
        const l = g1.placer(g1.leLong(t.a, t.b, 20).concat(g1.leLong(t.a, t.b, 24)), traits.concat(noms), CADRE, 20);
        noms.push({ a: [l[0] - 14, l[1]], b: [l[0] + 14, l[1]] });
        g1.ecrire(svg, l[0], l[1], '(d' + (i + 1) + ')', { style: 'font-size:18px;font-weight:normal;fill:#0b4f9e' });
      });
      return { corriger: function () {
        q.paire.forEach(function (n) { const t = traits[n - 1]; MEP.svg('line', { x1: t.a[0], y1: t.a[1], x2: t.b[0], y2: t.b[1], stroke: g1.VERT, 'stroke-width': 3.5 }, svg); });
        g1.entourer(svg, p[exo.solution(q)]);
      } };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 460, 130, 'La droite (d1) et la droite (d2) se coupent en M ; la droite (d3) coupe (d1) en N', 'schema');
      const d = [[[10, 100], [450, 60]], [[60, 10], [200, 125]], [[420, 10], [300, 125]]], c = g1.croisement(d[0], d[1]), e = g1.croisement(d[0], d[2]);
      d.forEach(function (t) { MEP.trait(t[0], t[1], svg); });
      g1.ecrire(svg, 40, 76, '(d1)'); g1.ecrire(svg, 102, 14, '(d2)'); g1.ecrire(svg, 382, 14, '(d3)');
      g1.ecrire(svg, c[0] + 6, c[1] - 24, 'M'); g1.ecrire(svg, e[0] - 10, e[1] - 24, 'N');
      g1.entourer(svg, c, 11);
      zone.append(h('p', {}, g1.riche('Repère les deux droites demandées et suis-les du doigt. Leur point d’intersection est le point qui est à la fois sur l’une et sur l’autre.')),
        h('p', {}, g1.riche('Ici, (d1) et (d2) se coupent au point M. Le point N, lui, est sur (d1) et sur (d3).')),
        h('p', {}, 'Le nom d’un point s’écrit avec une lettre majuscule.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
