/*
 * 6G8s3ex1.js — « Aire du carré et du rectangle »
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
    id: '6G8s3ex1',
    titre: 'Aire du carré et du rectangle',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 5 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', perimetre: 'Tu confonds avec le périmètre !' },
    tirer: function (numero, alea) { return Object.assign(MEP.aires.tirerRectangle(numero, alea), { numero: numero }); },
    pieges: function (q) { return [[MEP.aires.tour(q), 'perimetre']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, MEP.aires.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(MEP.aires.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(MEP.aires.aire(q), exo.pieges(q)); },
    explication: function (q) { return MEP.aires.calculAire(q); },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Quelle est l’aire de ce ' + (MEP.aires.estCarre(q) ? 'carré' : 'rectangle') + ' ?'), p(['Aire : ', champ('reponse'), ' cm²'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8, etiquette: 'Aire en centimètres carrés' },
    figure: function (q, zone) { MEP.aires.coter(zone, q.long, q.larg); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('L’aire est la mesure de la surface. Un rectangle de 4 cm sur 3 cm contient 3 rangées de 4 carrés de 1 cm de côté.'));
      const svg = A.feuille(zone, 330, 160, 'Rectangle de 4 cm sur 3 cm partagé en 12 carrés', 'schema');
      A.polygone(svg, [[80, 10], [240, 10], [240, 130], [80, 130]]);
      MEP.svg('path', { 'class': 'carreaux', style: 'stroke:#1c2733', d: 'M120 10v120M160 10v120M200 10v120M80 50h160M80 90h160' }, svg);
      A.ecrire(svg, 160, 147, '4 cm');
      A.ecrire(svg, 72, 70, '3 cm', 'a-droite');
      zone.append(A.liste(['Aire du rectangle = Longueur × largeur. Ici : 4 × 3 = 12, donc 12 cm².', 'Aire du carré = côté × côté. Pour un côté de 6 cm : 6 × 6 = 36, donc 36 cm².', 'Le périmètre est la longueur du tour. Il se mesure en cm, pas en cm².']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
