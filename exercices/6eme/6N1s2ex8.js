/*
 * 6N1s2ex8.js — « Conversion de masses et capacités »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Rang de chaque unité ; il n'y a pas d'unité entre le quintal et le kilogramme.
  const MASSES = { 10: 't', 9: 'q', 7: 'kg', 6: 'hg', 5: 'dag', 4: 'g', 3: 'dg', 2: 'cg', 1: 'mg' };
  const CAPACITES = { 7: 'kL', 6: 'hL', 5: 'daL', 4: 'L', 3: 'dL', 2: 'cL', 1: 'mL' };
  // Par question : chiffres (n non nul, c quelconque, z 0 une fois sur deux), puissances de dix possibles,
  // écarts possibles entre les deux unités, limite de départ, plus petite et plus grande puissance du résultat.
  const TIRAGES = [
    ['n', -1, 1, [1], 9, -1, 9], ['nn', -1, 1, [1], 5, -1, 9], ['nn', -2, 2, [1, 2], 7, -1, 2], ['nn', -3, 1, [2], 5, -3, 2], ['ncn', -2, 1, [1, 2], 7, -3, 2],
    ['ncn', -3, 2, [2], 4, -3, 3], ['ncn', -4, 2, [2, 3], 7, -5, 3], ['nzzn', -5, 2, [3], 4, -5, 2], ['ncn', -5, 3, [3, 4], 7, -5, 3], ['ncn', -5, 3, [4], 4, -5, 3]
  ];

  const exo = {
    id: '6N1s2ex8',
    titre: 'Conversion de masses et capacités',
    outils: ['conversion-masses'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], unites = numero % 2 ? MASSES : CAPACITES, rangs = Object.keys(unites).map(Number);
      const p = alea.entier(t[1], t[2]);
      let i, j;
      do {
        i = alea.un(rangs);
        j = i + alea.signe() * alea.un(t[3]);
      } while (!unites[j] || i + p > t[4] || p + i - j < t[5] || p + i - j > t[6]);
      return { nombre: MEP.decimaux.decaler(Number(MEP.decimaux.tirer(t[0], alea)), p).texte(0, false), de: [unites[i], i], vers: [unites[j], j] };
    },
    verifier: function (q, reponse) { return MEP.decimaux.conversion.verifier(q, reponse); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    explication: function (q) { return MEP.decimaux.conversion.explication(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) { return MEP.decimaux.malEcrits(MEP.decimaux.conversion.resultat(q)).concat([[MEP.saisi(q.nombre), 'faux']]); },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Dans le tableau, chaque colonne vaut dix fois celle qui est à sa droite. Exemple : convertir 16,04 g en cg.'),
        MEP.decimaux.tableau([['t', 'q', '', 'kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], ['', '', '', 'kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL']], ['', '', '', '', '', '1', '6', '0', '4', ''], 6), h('ol', {}, [
          'Place le chiffre des unités, 6, dans la colonne de l’unité de départ : g.',
          'Écris les autres chiffres, un par colonne.',
          'Déplace la virgule jusqu’à la colonne de l’unité demandée : cg. Écris des zéros dans les colonnes vides, s’il en faut.'
        ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['On lit ', h('strong', {}, '16,04 g = 1' + String.fromCharCode(160) + '604 cg'), '.']),
        h('p', {}, 'Une tonne (t) vaut 1\u00a0000 kg. Un quintal (q) vaut 100 kg.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
