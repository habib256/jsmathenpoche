/*
 * 6G1s1ex2.js — « Retrouver le point »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const L = 720, H = 300, CX = 360, CY = 150;

  // Quatre figures, d'après les mesures du fichier d'origine (origine au centre de la feuille).
  // droites : un point et une direction ; paires : intersections demandées.
  const FIGURES = [
    { paires: ['12', '13'] },
    { droites: [[0, 54, 0], [42, 0, 75], [-71, -9, -40]], paires: ['12', '23', '13'] },
    { droites: [[0, -79.5, 0], [-162, -79.5, -50], [123.5, -79.4, 70], [-75.5, 21.6, 10], [-75.5, 21.6, -15]], paires: ['12', '13', '15', '24', '25', '34', '35', '45'] },
    { droites: [[-187.95, 47.5, 30], [-234.95, 20.5, -70], [31, -31.5, -80], [-42, 28.5, -50], [161, -79.5, 60], [210, 5.5, 90], [-103.95, 17.5, 10], [-103.95, 17.5, -20]],
      paires: ['12', '14', '17', '18', '27', '28', '34', '37', '38', '47', '48', '56', '57', '58', '67', '68', '78'] }
  ];
  const CADRE = [6, 6, L - 6, H - 6];
  const croisements = function (q) { // toutes les intersections visibles : { p, i, j }
    const l = [];
    q.droites.forEach(function (a, i) {
      q.droites.forEach(function (b, j) {
        const p = i < j ? MEP.g1.croisement(a, b) : null;
        if (p && p[0] > CADRE[0] && p[0] < CADRE[2] && p[1] > CADRE[1] && p[1] < CADRE[3]) l.push({ p: p, i: i + 1, j: j + 1 });
      });
    });
    return l;
  };

  const exo = {
    id: '6G1s1ex2',
    titre: 'Retrouver le point',
    modules: ['figures', 'exercices/communs/6G1'],
    remarques: { vide: 'Touche la figure pour placer le repère !', imprecis: 'Il faut être plus précis !' },
    messages: {
      autre: function (q, r) { const c = exo.proche(q, r); return 'Non ! Tu as touché l’intersection de (d' + c.i + ') et (d' + c.j + ').'; },
      ailleurs: 'Ce n’est pas un point d’intersection !'
    },
    preparer: function (alea) {
      return alea.parmi(2, FIGURES[0].paires).concat(alea.parmi(2, FIGURES[1].paires), alea.parmi(3, FIGURES[2].paires), alea.parmi(3, FIGURES[3].paires));
    },
    tirer: function (numero, alea, partie) {
      const f = numero < 3 ? 0 : numero < 5 ? 1 : numero < 8 ? 2 : 3, paire = partie.serie[numero - 1].split('').map(Number);
      const droites = f ? FIGURES[f].droites : [[0, 0, 10], [-160, -29, 90 + alea.entier(0, 22)], [135, 23, 90 + alea.entier(0, 18)]];
      return { figure: f, paire: f > 1 && alea.entier(0, 1) ? paire.reverse() : paire,
        droites: droites.map(function (d) { const p = [CX + d[0], CY + d[1]]; return [p, MEP.polaire(p[0], p[1], 100, d[2])]; }) };
    },
    cible: function (q) { return MEP.g1.croisement(q.droites[q.paire[0] - 1], q.droites[q.paire[1] - 1]); },
    proche: function (q, r) { // intersection la plus proche de la réponse
      return croisements(q).map(function (c) { return Object.assign({ d: MEP.g1.dist(c.p, [r.x, r.y]) }, c); }).sort(function (a, b) { return a.d - b.d; })[0];
    },
    verifier: function (q, r) {
      if (!r || typeof r.x !== 'number') return 'vide';
      const c = exo.proche(q, r), bon = MEP.g1.dist(c.p, exo.cible(q)) < 0.5;
      if (bon) return c.d <= 5 ? 'juste' : c.d <= 16 ? 'imprecis' : 'ailleurs';
      return c.d <= 16 ? 'autre' : 'ailleurs';
    },
    solution: function () { return {}; },
    reponseJuste: function (q) { const p = exo.cible(q); return { x: p[0], y: p[1] }; },
    exemples: function (q) {
      const bon = exo.cible(q), l = [[{ x: bon[0], y: bon[1] + 9 }, 'imprecis']], c = croisements(q).filter(function (k) { return MEP.g1.dist(k.p, bon) > 1; });
      l.push([{ x: 40, y: 285 }, 'ailleurs']);
      c.forEach(function (k) { l.push([{ x: k.p[0], y: k.p[1] }, 'autre']); });
      return l;
    },
    explication: function (q) { return MEP.g1.riche('Suis (d' + q.paire[0] + ') et (d' + q.paire[1] + ') du doigt : elles se coupent au centre du rond vert.'); },
    consigne: function (q) { return MEP.g1.riche('Touche précisément le point d’intersection des droites (d' + q.paire[0] + ') et (d' + q.paire[1] + '). Ajuste ta réponse, puis valide.'); },
    saisie: [],
    figure: function (q, zone) {
      const g1 = MEP.g1, svg = g1.feuille(zone, L, H, 'Plusieurs droites nommées qui se coupent', 'mobile'), scene = MEP.svg('g', {}, svg);
      const traits = q.droites.map(function (d) { const c = g1.couper(d[0], d[1], [0, 0, L, H]); return { a: c[0], b: c[1] }; });
      const obstacles = traits.concat(croisements(q));
      traits.forEach(function (t) { MEP.trait(t.a, t.b, scene); });
      traits.forEach(function (t, i) {
        const p = g1.placer(g1.leLong(t.a, t.b, 22), obstacles, [0, 0, L, H], 21);
        obstacles.push({ p: p }, { a: [p[0] - 16, p[1]], b: [p[0] + 16, p[1]] });
        g1.ecrire(scene, p[0], p[1], '(d' + (i + 1) + ')', { style: 'font-size:20px' });
      });
      const repere = g1.pointeur(zone, svg, { L: L, H: H, scene: scene });
      return { lire: repere.lire, bloquer: repere.bloquer, corriger: function () {
        const d = q.paire.map(function (n) { return traits[n - 1]; });
        d.forEach(function (t) { MEP.svg('line', { x1: t.a[0], y1: t.a[1], x2: t.b[0], y2: t.b[1], stroke: g1.VERT, 'stroke-width': 3.5 }, scene); });
        g1.entourer(scene, exo.cible(q));
      } };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 460, 130, 'Trois droites ; le point commun à (d5) et (d6) est entouré', 'schema');
      const d = [[[10, 100], [450, 60]], [[60, 10], [200, 125]], [[420, 10], [300, 125]]], c = g1.croisement(d[0], d[1]);
      d.forEach(function (t) { MEP.trait(t[0], t[1], svg); });
      g1.ecrire(svg, 40, 76, '(d5)'); g1.ecrire(svg, 102, 14, '(d6)'); g1.ecrire(svg, 382, 14, '(d7)');
      g1.entourer(svg, c, 11);
      zone.append(h('p', {}, g1.riche('Repère d’abord le nom écrit à côté de chaque droite, puis suis les deux droites du doigt. Leur point d’intersection est le point qui est à la fois sur l’une et sur l’autre.')),
        h('p', {}, g1.riche('Ici, le rond vert montre le point d’intersection de (d5) et (d6).')),
        h('p', {}, 'Touche la figure, fais glisser le repère en regardant la loupe, puis ajuste avec les flèches.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
