/*
 * 5G6s5ex2.js — « Pavés en perspective »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MESSAGES = {};
  ['style', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9'].forEach(function (c) { MESSAGES[c] = function () { return MEP.perspectives5.messages[c]; }; });

  const exo = {
    id: '5G6s5ex2',
    titre: 'Pavés en perspective',
    questions: 10,
    essais: 2,
    modules: ['solides', 'nombres', 'exercices/communs/5G6perspectives'],
    remarques: { vide: 'Il faut tracer des traits !', incomplet: 'Ta figure est incomplète !', trop: 'Il y a trop de traits : efface ceux qui ne servent pas !' },
    messages: MESSAGES,
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) { return { pave: partie.serie[numero - 1] }; },
    f: function (q) { return MEP.perspectives5.PAVES[q.pave]; },
    p: function (q) { return MEP.perspectives5.pave(exo.f(q)); },
    verifier: function (q, r) { return MEP.perspectives5.verifier(r.traits, exo.p(q).bon); },
    solution: function (q) { return { traits: exo.p(q).bon }; },
    exemples: function (q) { return MEP.perspectives5.exemples(exo.p(q).bon, 'traits'); },
    explication: function () { return 'Un pavé droit a 12 arêtes : trois groupes de quatre arêtes parallèles et de même longueur. Les trois arêtes cachées partent du même sommet : elles sont en pointillé.'; },
    consigne: function (q) {
      const h = MEP.html, n = MEP.lireTraits(exo.p(q).bon).length;
      return [h('p', {}, 'Complète le dessin de façon à obtenir la perspective cavalière d’un pavé droit : tu dois tracer ' + n + ' traits.'), h('p', { 'class': 'mode' }, 'Touche les deux extrémités d’un trait. Choisis d’abord « plein » ou « pointillé ». Les arêtes déjà tracées sont visibles.')];
    },
    saisie: function (q) { const p = exo.p(q); return MEP.perspectives5.saisie('traits', p.donnes, p.bon, exo.f(q).taille); },
    figure: function (q, zone, champ) { zone.append(champ('traits')); },
    aide: function (zone) {
      MEP.perspectives5.aide(zone, ['pave', { longueur: 5, largeur: 4, hauteur: 3 }], ['En perspective cavalière, deux arêtes parallèles sont dessinées par des segments parallèles.', 'Deux arêtes parallèles et de même longueur sont dessinées par des segments de même longueur : compte les carreaux.', 'Toutes les faces d’un pavé droit sont dessinées par des parallélogrammes.', 'Les arêtes cachées sont en pointillé. Sur un pavé droit, il y en a trois, et elles partent du même sommet.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
