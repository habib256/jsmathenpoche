/*
 * 6G0s2ex2.js — « Les aides animées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const REPONSES = [['debut', 'Dès le début de la question'], ['erreur', 'Après une réponse fausse'], ['fin', 'Seulement à la fin de l’exercice']];

  const exo = {
    id: '6G0s2ex2',
    titre: 'Les aides animées',
    questions: 3,
    essais: 2,
    modules: ['exercices/communs/6G0logiciel', 'champs', 'choix'],
    remarques: { vide: function (q) { return q.lieu === 'aide' ? 'Il faut écrire un nombre ! Si tu ne le connais pas encore, écris-en un au hasard.' : 'Il faut donner une réponse !'; } },
    messages: { faux: function (q, r) { return q.lieu === 'aide' ? 'Ce n’est pas le nombre écrit dans l’aide.' : q.lieu === 'consignes' ? 'Ce n’est pas le nombre écrit dans les consignes.' : 'Faux !'; } },
    tirer: function (numero, alea) { return numero === 3 ? { lieu: 'choix', bouton: alea.un(['Aide', 'Consignes']) } : { lieu: numero === 1 ? 'aide' : 'consignes', nombre: alea.entier(100, 999) }; },
    verifier: function (q, r) { return !r || !r.length ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return q.nombre ? String(q.nombre) : q.bouton === 'Aide' ? 'erreur' : 'debut'; },
    explication: function (q) {
      return q.lieu === 'aide' ? 'Le nombre écrit dans l’aide était ' + q.nombre + '.' : q.lieu === 'consignes' ? 'Le nombre écrit dans les consignes était ' + q.nombre + '.'
        : q.bouton === 'Aide' ? 'Le bouton « Aide » apparaît après une réponse fausse.' : 'Le bouton « Consignes », quand il existe, est là dès le début de la question.';
    },
    consigne: function (q, champ) {
      return MEP.logiciel.paragraphes(q.lieu === 'aide' ? ['Un nombre est caché dans l’aide. Le bouton « Aide » n’apparaît qu’après une réponse fausse.', 'Écris donc un nombre au hasard et valide. Touche ensuite « Aide », lis le nombre caché, puis écris-le.', ['Nombre caché : ', champ('reponse')]]
        : q.lieu === 'consignes' ? ['Dans certains exercices, un bouton « Consignes » donne les règles à respecter.', 'Ouvre les consignes, lis le nombre caché, puis écris-le.', ['Nombre caché : ', champ('reponse')]]
        : ['Quand peux-tu toucher le bouton « ' + q.bouton + ' » ?', champ('reponse')]);
    },
    saisie: function (q) { return q.nombre ? { type: 'champs', touches: '1234567890'.split(''), max: 3 } : { type: 'choix', choix: REPONSES }; },
    regles: function (zone, etat) {
      const q = etat.question || {};
      MEP.logiciel.puces(zone, ['Ce bouton est présent dès le début de la question.', 'Il rappelle comment écrire ou construire la réponse.'].concat(q.lieu === 'consignes' ? ['Le nombre caché est ' + q.nombre + '.'] : []));
    },
    aide: function (zone, etat) {
      const q = etat.question || {};
      MEP.logiciel.puces(zone, ['L’aide explique une méthode, souvent avec un exemple. Elle ne donne pas la réponse de la question… sauf ici !'].concat(q.lieu === 'aide' ? ['Le nombre caché est ' + q.nombre + '.'] : q.lieu === 'consignes' ? ['Le nombre caché n’est pas ici : touche le bouton « Consignes », en haut.'] : ['Rappelle-toi à quel moment tu as vu chaque bouton dans les deux premières questions.'],
        ['Touche « Fermer » pour revenir à la question. Tu peux rouvrir l’aide autant de fois que tu veux.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
