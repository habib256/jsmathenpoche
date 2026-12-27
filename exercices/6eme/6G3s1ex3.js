/*
 * 6G3s1ex3.js — « Retrouver les points et les segments »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Pour chaque question : ce qu'on cherche. Un sommet (« A ») fait chercher le côté opposé ; un côté (« AB »), le sommet opposé.
  const DONNES = ['A', 'AB', 'AC', 'CB', 'A', 'B', 'C', 'AC', 'AB', 'B'];

  const exo = {
    id: '6G3s1ex3',
    titre: 'Retrouver les points et les segments',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/6G3figures'],
    get remarques() { return MEP.g3.remarquesNom; },
    messages: { genre: 'On te demande un sommet : c’est un point, pas un segment !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const l = MEP.g3.lettres(alea, 3, 3), d = DONNES[numero - 1].split('').map(function (n) { return l['ABC'.indexOf(n)]; }).join('');
      let p;
      do { p = [[alea.entier(60, 310), alea.entier(60, 150)], [alea.entier(110, 610), alea.entier(230, 290)], [alea.entier(410, 660), alea.entier(60, 150)]]; }
      while (!MEP.g3.lisible(p, 0.87, -0.8));
      return { lettres: l, points: p, donne: d, cherche: l.filter(function (n) { return d.indexOf(n) < 0; }).join('') };
    },
    verifier: function (q, r) { return MEP.g3.jugerNom([q.cherche], r); },
    solution: function (q) { return MEP.g3.ecrireNom(q.cherche); },
    autresJustes: function (q) { return MEP.g3.autresNoms([q.cherche]); },
    explication: function (q) {
      const sommet = q.donne.length === 1 ? q.donne : q.cherche, cote = q.donne.length === 1 ? q.cherche : q.donne;
      return 'Le sommet ' + sommet + ' n’est pas sur le côté [' + cote + '] : ils sont opposés.';
    },
    consigne: function (q) {
      return 'Dans le triangle ' + q.lettres.join('') + ', ' + (q.donne.length === 1 ? 'le côté opposé au sommet ' + q.donne : 'le sommet opposé au côté [' + q.donne + ']') + ' est : {reponse}';
    },
    saisie: { type: 'champs', touches: function (q) { return MEP.g3.touchesNom(q.lettres); }, max: 4, majuscules: true },
    exemples: function (q) {
      const l = q.donne;
      return l.length === 1 ? [['[' + l + q.cherche[0] + ']', 'faux'], [q.cherche, 'ecriture'], ['(' + q.cherche + ')', 'ecriture'], ['[' + l + l + ']', 'double']]
        : [[l[0], 'faux'], ['[' + l + ']', 'genre'], ['[' + q.cherche, 'ecriture']];
    },
    figure: function (q, zone) {
      const points = {};
      q.lettres.forEach(function (n, i) { points[n] = q.points[i]; });
      MEP.g3.dessiner(MEP.g3.feuille(zone, [20, 20, 680, 310], 'Triangle ' + q.lettres.join('')), { points: points, polygones: [q.lettres.join('')] });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 340, 150], 'Triangle OPQ dont le côté [PQ] est en gras', 'schema');
      MEP.g3.dessiner(svg, { points: { O: [60, 120], P: [130, 30], Q: [290, 115] }, polygones: ['OPQ'] });
      MEP.svg('line', { 'class': 'marque', x1: 130, y1: 30, x2: 290, y2: 115 }, svg);
      zone.append(h('p', {}, 'Le sommet O appartient aux côtés [OP] et [OQ], mais pas au côté [PQ] : le côté opposé au sommet O est [PQ], et le sommet opposé au côté [PQ] est O.'),
        h('p', {}, 'Un sommet est un point : on écrit une lettre. Un côté est un segment : on écrit ses deux extrémités entre crochets, par exemple [PQ] ou [QP].'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
