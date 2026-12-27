/*
 * 6N1s1ex4.js — « Écrire un entier en chiffres »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : des formes de nombres. Chaque entier de la forme est [plus petit, plus grand] pour une classe
  // (milliards, millions, mille, unités) ; 0 : classe absente, qu'il faut écrire « 000 ».
  const FORMES = [
    [[0, 0, 0, [1, 9]]], [[0, 0, 0, [17, 99]]], [[0, 0, 0, [101, 999]]],
    [[0, 0, [1, 9], [101, 999]], [0, 0, [1, 9], [1, 99]]],
    [[0, 0, [11, 99], [100, 999]], [0, 0, [11, 99], [1, 99]]],
    [[0, 0, [100, 999], [100, 999]], [0, 0, [100, 999], [1, 99]]],
    [[0, [1, 9], [100, 999], [100, 999]], [0, [1, 9], [1, 999], [1, 99]]],
    [[0, [1, 9], 0, [100, 999]], [0, [100, 999], 0, [100, 999]], [0, [1, 999], [100, 999], 0], [[1, 9], [100, 999], 0, [100, 999]], [[1, 9], 0, [100, 999], [100, 999]]],
    [[0, [10, 99], [1, 9], [100, 999]], [0, [100, 999], [100, 999], [1, 99]], [0, [100, 999], 0, [100, 999]], [0, [1, 99], [10, 999], [1, 9]]],
    [[0, [100, 999], 0, 0], [[10, 99], 0, [100, 999], 0], [[10, 99], 0, 0, [100, 999]], [[10, 999], [1, 9], [100, 999], [1, 9]], [[10, 99], [100, 999], [10, 99], [1, 9]]]
  ];

  const exo = {
    id: '6N1s1ex4',
    titre: 'Écrire un entier en chiffres',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration'],
    outils: ['tableau'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { zeroManquant: 'Il manque des zéros : une classe a toujours trois chiffres, sauf la première !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const forme = alea.un(FORMES[numero - 1]);
      return { nombre: forme.reduce(function (n, c) { return n * 1000 + (c ? alea.entier(c[0], c[1]) : 0); }, 0) }; // entier inférieur à 2^53 : exact
    },
    verifier: function (q, reponse) {
      const code = MEP.numeration.verifier(reponse, q.nombre), sansZero = function (t) { return t.replace(/[ 0]/g, ''); };
      return code === 'faux' && sansZero(reponse) === sansZero(String(q.nombre)) && reponse.replace(/ /g, '').length < String(q.nombre).length ? 'zeroManquant' : code;
    },
    solution: function (q) { return MEP.saisi(q.nombre); },
    explication: function (q) { return '« ' + MEP.enLettres(q.nombre) + ' » s’écrit ' + MEP.nb(q.nombre).texte() + '.'; },
    consigne: function (q) { return 'Le nombre « ' + MEP.enLettres(q.nombre) + ' » s’écrit en chiffres : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), max: 16 },
    exemples: function (q) {
      const n = String(q.nombre), e = [[MEP.saisi(q.nombre + 1), 'faux']];
      if (n.length > 3) e.push([n, 'ecriture']);
      if (n.length % 3) e.push(['0' + MEP.saisi(n), 'zeros']);
      if (/0/.test(n)) e.push([MEP.saisi(n.replace('0', '')), 'zeroManquant']);
      return e;
    },
    regles: function (zone) { MEP.numeration.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Repère d’abord les mots « milliards », « millions » et « mille » : ils séparent les classes.'),
        h('p', {}, 'Écris ensuite chaque classe avec trois chiffres, sauf la première à gauche. Une classe dont on n’entend pas parler s’écrit 000.'),
        h('p', {}, ['Exemple : « deux millions quarante mille six » s’écrit ', h('strong', {}, MEP.nb(2040006).texte()), ' : 2 millions, 040 mille, 006 unités.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
