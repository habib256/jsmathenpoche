/*
 * 5G4s5ex4.js — « Connaissant l’aire ou le périmètre »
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
    id: '5G4s5ex4',
    titre: 'Connaissant l’aire ou le périmètre',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { rayon: 'C’est le rayon : il reste un calcul à faire !' },
    tirer: function (numero, alea) { return { r: alea.entier(1, 10), aire: numero % 2 === 1 }; }, // aire : l'aire est donnée, on cherche le périmètre
    attendu: function (q) { return q.aire ? 2 * q.r : q.r * q.r; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.attendu(q), [[q.r, 'rayon']]); },
    solution: function (q) { return String(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), [[q.r, 'rayon']]); },
    explication: function (q) {
      const r = q.r, c = r * r, d = 2 * r;
      return q.aire ? 'Aire = π × r × r. Comme ' + r + ' × ' + r + ' = ' + c + ', le rayon est ' + r + ' cm. Périmètre = 2 × π × r = 2 × ' + r + ' × π = ' + d + ' × π. Le périmètre est ' + d + ' × π cm.'
        : 'Périmètre = 2 × π × r. Comme 2 × ' + r + ' = ' + d + ', le rayon est ' + r + ' cm. Aire = π × r × r = ' + r + ' × ' + r + ' × π = ' + c + ' × π. L’aire est ' + c + ' × π cm².';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return q.aire ? [p('L’aire d’un disque est ' + q.r * q.r + ' × π cm².'), p('Quel est le périmètre de ce disque ?'), p(['Périmètre : ', champ('reponse'), ' × π cm'])]
        : [p('Le périmètre d’un disque est ' + 2 * q.r + ' × π cm.'), p('Quelle est l’aire de ce disque ?'), p(['Aire : ', champ('reponse'), ' × π cm²'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Nombre placé devant π' },
    outils: ['calculatrice'],
    figure: function (q, zone) { MEP.aires5.disque(zone, 'r'); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Trouve d’abord le rayon r du disque, puis calcule ce qui est demandé.'), A.liste(['Périmètre du disque = 2 × π × r.', 'Aire du disque = π × r × r.',
        'Exemple : l’aire est 144 × π cm². Comme 12 × 12 = 144, le rayon est 12 cm. Le périmètre est 2 × 12 × π = 24 × π, donc 24 × π cm.', 'Exemple : le périmètre est 22 × π cm. Comme 2 × 11 = 22, le rayon est 11 cm. L’aire est 11 × 11 × π = 121 × π, donc 121 × π cm².']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
