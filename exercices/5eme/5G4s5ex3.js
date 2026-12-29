/*
 * 5G4s5ex3.js — « Déduire le rayon de l’aire »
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
    id: '5G4s5ex3',
    titre: 'Déduire le rayon de l’aire',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { rayon: 'C’est le rayon ! On cherche le diamètre.', diametre: 'C’est le diamètre ! On cherche le rayon.', moitie: 'Cherche le nombre qui, multiplié par lui-même, donne le nombre placé devant π.' },
    // Rayon en millimètres : 1 à 10 cm, puis 0,1 à 1 cm. La dernière question demande le diamètre.
    tirer: function (numero, alea) { return { r: alea.entier(1, 10) * (numero < 3 ? 10 : 1), diametre: numero === 5 }; },
    rayon: function (q) { return MEP.decimal(q.r, 1); },
    attendu: function (q) { return MEP.decimal(q.diametre ? 2 * q.r : q.r, 1); },
    aire: function (q) { return MEP.decimal(q.r * q.r, 2); },
    pieges: function (q) { return [[MEP.decimal(q.diametre ? q.r : 2 * q.r, 1), q.diametre ? 'rayon' : 'diametre'], [exo.aire(q).fois('0,5'), 'moitie']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const A = MEP.aires, r = A.texte(exo.rayon(q));
      return 'Aire du disque = π × r × r. On cherche r tel que r × r = ' + A.texte(exo.aire(q)) + '. Or ' + r + ' × ' + r + ' = ' + A.texte(exo.aire(q)) + ', donc le rayon est ' + A.cm(exo.rayon(q)) + '.' +
        (q.diametre ? ' Le diamètre vaut deux rayons : 2 × ' + r + ' = ' + A.texte(exo.attendu(q)) + ', donc ' + A.cm(exo.attendu(q)) + '.' : '');
    },
    consigne: function (q, champ) {
      const A = MEP.aires, n = q.diametre ? 'diamètre' : 'rayon';
      return [A.p('L’aire d’un disque est ' + A.texte(exo.aire(q)) + ' × π cm².'), A.p('Quel est le ' + n + ' de ce disque ?'), A.p([n[0].toUpperCase() + n.slice(1) + ' : ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Longueur en centimètres' },
    outils: ['calculatrice'],
    figure: function (q, zone) { MEP.aires5.disque(zone, '?', q.diametre); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('L’aire d’un disque de rayon r est π × r × r. Le diamètre vaut 2 × r.'), A.p('Si tu connais l’aire, cherche le nombre r qui, multiplié par lui-même, donne le nombre placé devant π.'),
        A.liste(['Exemple : l’aire d’un disque est 144 × π cm². Comme 12 × 12 = 144, son rayon est 12 cm et son diamètre est 24 cm.', 'Avec des nombres décimaux : 1,2 × 1,2 = 1,44. Un disque d’aire 1,44 × π cm² a un rayon de 1,2 cm.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
