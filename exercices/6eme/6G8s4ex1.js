/*
 * 6G8s4ex1.js — « Périmètre du carré et du rectangle »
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
    id: '6G8s4ex1',
    titre: 'Périmètre du carré et du rectangle',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 5 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', aire: 'Tu confonds avec l’aire !', demi: 'As-tu bien fait tout le tour du rectangle ?' },
    tirer: function (numero, alea) { return Object.assign(MEP.aires.tirerRectangle(numero, alea), { numero: numero }); },
    pieges: function (q) { const A = MEP.aires; return [[A.aire(q), 'aire']].concat(A.estCarre(q) ? [] : [[MEP.nb(q.long).plus(q.larg), 'demi']]); },
    verifier: function (q, r) { return MEP.aires.verifier(r, MEP.aires.tour(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(MEP.aires.tour(q)); },
    exemples: function (q) { return MEP.aires.exemples(MEP.aires.tour(q), exo.pieges(q)); },
    explication: function (q) { return MEP.aires.calculTour(q); },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Quel est le périmètre de ce ' + (MEP.aires.estCarre(q) ? 'carré' : 'rectangle') + ' ?'), p(['Périmètre : ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8, etiquette: 'Périmètre en centimètres' },
    figure: function (q, zone) { MEP.aires.coter(zone, q.long, q.larg); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Le périmètre est la longueur du tour de la figure. On ajoute les longueurs des quatre côtés.'));
      A.coter(zone, 12, 5, false, 'schema');
      zone.append(A.liste(['Rectangle : 12 + 5 + 12 + 5 = 34. On peut aussi calculer 2 × (12 + 5) = 2 × 17 = 34. Le périmètre est 34 cm.', 'Carré : les quatre côtés ont la même longueur. Pour un côté de 13 cm : 4 × 13 = 52, donc 52 cm.', 'Longueur × largeur donne l’aire, qui se mesure en cm².']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
