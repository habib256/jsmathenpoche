/*
 * 6N2s1ex2.js — « Additions de tête avec chronomètre »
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
    id: '6N2s1ex2',
    titre: 'Additions de tête avec chronomètre',
    essais: 1,
    duree: 6, // secondes
    presentation: function (zone) {
      const h = MEP.html;
      zone.append(h('h2', {}, 'Dix additions contre la montre'), h('p', {}, 'Tu as 6 secondes par addition. À la fin du temps, ta réponse est validée automatiquement.'),
        h('p', {}, 'Exemple : 7 + 6 = 13'));
    },
    // Les dix premiers termes sont les entiers de 1 à 10, dans le désordre ; le second va de 2 à 10.
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
    tirer: function (numero, alea, partie) { return { termes: [partie.serie[numero - 1], alea.entier(2, 10)] }; },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    somme: function (q) { return q.termes.reduce(function (s, t) { return s + t; }, 0); },
    verifier: function (q, reponse) {
      if (!reponse) return 'vide';
      if (/^0\d/.test(reponse)) return 'zeros';
      return Number(reponse) === exo.somme(q) ? 'juste' : 'faux';
    },
    solution: function (q) { return String(exo.somme(q)); },
    explication: function (q) { return q.termes.join(' + ') + ' = ' + exo.somme(q) + '.'; },
    consigne: function (q) { return q.termes.join(' + ') + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 4 },
    exemples: function (q) { return [['0' + exo.somme(q), 'zeros'], [String(exo.somme(q) + 1), 'faux']]; },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Si tu ne connais pas le résultat par cœur, passe par 10.'),
        h('p', {}, ['Exemple : pour ', h('strong', {}, '8 + 5'), ', il manque 2 à 8 pour faire 10. On prend 2 dans 5 : il reste 3.']),
        h('p', {}, '8 + 5 = 8 + 2 + 3 = 10 + 3 = 13'),
        h('p', {}, 'Tu peux aussi changer l’ordre : 3 + 9, c’est 9 + 3.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
