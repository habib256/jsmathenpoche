/*
 * 3G1s4ex4.js — « Synthèse avec la trigonométrie (niveau 1) »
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
    id: '3G1s4ex4',
    titre: 'Synthèse avec la trigonométrie (niveau 1)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['deroulement', 'nombres', 'nombres-reels', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs', 'exercices/communs/3G1s3espace', 'exercices/communs/3G1s3synthese'],
    outils: ['calculatrice-scientifique'],
    remarques: {
      vide: function (q) { return MEP.synthese3G1s3.remarques.vide(q); }, incomplet: 'Il faut compléter toute la démonstration !', ecriture: 'Ce nombre est mal écrit !',
      ordre: 'Ce sont les bons points, mais écris-les dans le même ordre sur les deux droites !', autre: 'Cette égalité est vraie, mais écris les rapports de la propriété de Thalès : un rapport par droite, à partir du point commun !'
    },
    messages: {
      propriete: function (q, r) { return MEP.synthese3G1s3.messages.propriete(q, r); }, rectangle: function (q, r) { return MEP.synthese3G1s3.messages.rectangle(q, r); },
      points: 'Faux ! Vérifie les points alignés : il en faut trois sur chaque droite.', rapports: 'Faux ! Vérifie l’égalité des rapports.', plusieurs: 'Faux ! Vérifie les points alignés et l’égalité des rapports.', pythagore: 'Faux ! L’hypoténuse serait le plus long côté du triangle.',
      longueur: 'Faux ! Vérifie l’égalité des rapports, puis tes calculs.', angle: 'Faux ! Vérifie le rapport trigonométrique choisi.', aire: 'Faux ! Vérifie tes calculs.', carre: 'Faux ! L’aire n’est pas multipliée par le même nombre que les longueurs.'
    },
    // La même figure pour les cinq questions.
    preparer: function (alea) { return MEP.synthese3G1s3.tirer(alea, false); },
    tirer: function (numero, alea, partie) { return Object.assign({}, partie.serie, { numero: numero, choix: alea.entier(0, 1) }); },
    solution: function (q) { return MEP.synthese3G1s3.solution(q); },
    verifier: function (q, r) { return MEP.synthese3G1s3.verifier(q, r); },
    fautes: function (q, r) { return MEP.synthese3G1s3.fautes(q, r); },
    exemples: function (q) { return MEP.synthese3G1s3.exemples(q); },
    autresJustes: function (q) { return MEP.synthese3G1s3.autresJustes(q); },
    consigne: function (q, champ) { return MEP.synthese3G1s3.consigne(q, champ); },
    saisie: function (q) { return MEP.synthese3G1s3.saisie(q); },
    explication: function (q) { return MEP.synthese3G1s3.explication(q); },
    aide: function (zone) { MEP.synthese3G1s3.aide(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
