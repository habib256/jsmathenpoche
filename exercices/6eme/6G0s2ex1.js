/*
 * 6G0s2ex1.js — « Comment valider une réponse ? »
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
    id: '6G0s2ex1',
    titre: 'Comment valider une réponse ?',
    questions: 2,
    essais: 2,
    modules: ['exercices/communs/6G0logiciel'],
    remarques: { vide: function (q) { return 'Il faut écrire le nombre ' + q.nombre + ' dans la zone de saisie !'; }, inchange: 'Ce nombre était déjà écrit : efface-le d’abord.' },
    messages: { faux: function (q) { return 'Tu n’as pas écrit ' + q.nombre + ' !'; } },
    tirer: function (numero, alea) {
      const n = alea.entier(1, 100);
      let autre = '';
      if (numero === 2) do autre = String(alea.entier(10, 99)); while (autre === String(n));
      return { nombre: n, ecrit: autre };
    },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.nombre ? 'juste' : r === q.ecrit ? 'inchange' : 'faux'; },
    solution: function (q) { return String(q.nombre); },
    explication: function (q) { return 'Il fallait écrire ' + q.nombre + ', puis toucher « Valider ».'; },
    exemples: function (q) { return q.ecrit ? [[q.ecrit, 'inchange']] : []; },
    consigne: function (q, champ) {
      return MEP.logiciel.paragraphes(q.ecrit ? ['Un nombre est déjà écrit dans la zone de saisie. Efface-le, puis écris le nombre ' + q.nombre + '.', champ('reponse'), 'Valide ta réponse : touche « Valider » ou, si tu as un clavier, appuie sur la touche Entrée.']
        : ['Écris le nombre ' + q.nombre + ' dans la zone de saisie, avec les touches ci-dessous.', champ('reponse'), 'Puis touche le bouton « Valider ».']);
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3, champs: function (q) { return { reponse: { initial: q.ecrit } }; } },
    aide: function (zone) {
      MEP.logiciel.puces(zone, ['La zone de saisie est le cadre où s’affiche ta réponse. Le trait vertical montre où s’écrit le prochain chiffre.', 'Touche les chiffres l’un après l’autre. Avec un clavier, tu peux aussi les taper.',
        '« Effacer » enlève le dernier chiffre. « Tout effacer » vide la zone de saisie.', 'Tant que tu n’as pas validé, tu peux changer ta réponse.', 'Après « Valider », lis le message, puis touche « Suite » quand ce bouton apparaît.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
