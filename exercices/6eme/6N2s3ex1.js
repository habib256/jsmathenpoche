/*
 * 6N2s3ex1.js — « Additions à trous (de tête) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : nombre de termes, plus petit et plus grand terme, place du terme caché (0 pour le premier).
  const TIRAGES = [[2, 1, 10, 0], [2, 1, 10, 1], [2, 5, 20, 0], [2, 5, 20, 1], [2, 10, 50, 0], [2, 10, 50, 1],
  [3, 1, 10, 0], [3, 1, 10, 1], [3, 1, 10, 2], [3, 1, 20, 1]];

  const exo = {
    id: '6N2s3ex1',
    titre: 'Additions à trous (de tête)',
    essais: 2,
    modules: ['nombres', 'exercices/communs/6N2calcul'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], termes = [];
      while (termes.length < t[0]) termes.push(alea.entier(t[1], t[2]));
      return { termes: termes, place: t[3] };
    },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    somme: function (l) { return l.reduce(function (s, t) { return s + t; }, 0); },
    verifier: function (q, reponse) { return MEP.calcul.verifier(reponse, q.termes[q.place]); },
    solution: function (q) { return String(q.termes[q.place]); },
    explication: function (q) {
      const autres = q.termes.filter(function (t, i) { return i !== q.place; }), connu = exo.somme(autres), total = exo.somme(q.termes);
      return (autres.length > 1 ? autres.join(' + ') + ' = ' + connu + '. ' : '') + 'On cherche le nombre à ajouter à ' + connu + ' pour obtenir ' + total + ' : ' +
        total + ' − ' + connu + ' = ' + q.termes[q.place] + '.';
    },
    consigne: function (q, champ) { return MEP.calcul.trous('Calcule le terme manquant dans la somme.', q.termes, q.place, '+', exo.somme(q.termes), champ); },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 4 },
    exemples: function (q) { return MEP.calcul.exemples(q.termes[q.place]); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Pour trouver un terme manquant dans une somme, on fait une soustraction.'),
        h('p', {}, ['Exemple 1 : ', h('strong', {}, '64 + ? = 71')]),
        h('p', {}, 'Le nombre à ajouter à 64 pour obtenir 71 est 71 − 64 = 7. On vérifie : 64 + 7 = 71.'),
        h('p', {}, ['Exemple 2 : ', h('strong', {}, '31 + ? + 7 = 56')]),
        h('p', {}, 'On regroupe les termes connus : 31 + 7 = 38. Puis 56 − 38 = 18. On vérifie : 31 + 18 + 7 = 56.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
