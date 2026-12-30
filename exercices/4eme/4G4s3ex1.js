/*
 * 4G4s3ex1.js — « Calculer le cosinus d’un angle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  const exo = {
    id: '4G4s3ex1',
    titre: 'Calculer le cosinus d’un angle',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, rang = [2, 1, 3][numero % 3];
      return K.nouveau(partie, function () {
        let a;
        do a = K.angle(alea, 1, 89); while (a === 61 || !K.net('cos(' + a + ')', rang));
        return { cle: a, m: a, rang: rang, n: {}, att: { x: K.resultat('cos(' + a + ')', rang, 'Cosinus') } };
      });
    },
    verifier: function (q, r) { return MEP.cos4G4.verifier(q, r); },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { return MEP.cos4G4.exemples(q); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    consigne: function (q, champ) {
      const K = MEP.cos4G4;
      return [K.p('Avec la touche cos de la calculatrice, réglée en degrés, donne la valeur arrondie du cosinus de cet angle.'), K.p(K.f('cos(' + q.m + '"°") ≈ {x}', champ), K.arrondi(q.rang))];
    },
    explication: function (q) {
      const K = MEP.cos4G4;
      return [K.f('cos(' + q.m + '"°") ≈ ' + MEP.saisi(MEP.reel('cos(' + q.m + ')').tronque(7)) + '…'), ' ; valeur arrondie ' + K.RANGS[q.rang] + ' : ' + K.solution(q).x + '.'];
    },
    aide: function (zone) {
      const K = MEP.cos4G4;
      zone.append(K.p('Le cosinus d’un angle aigu est un nombre compris entre 0 et 1. On le calcule avec une calculatrice, en degrés.'), K.p('Pour cos 61°, tape cos puis 61. La calculatrice affiche 0,484 809 620… On arrondit :'));
      K.liste(zone, ['au dixième : 0,5 ;', 'au centième : 0,48 ;', 'au millième : 0,485.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
