/*
 * 5G4s4ex4.js — « Mesurer puis calculer l’aire (quadrillage) »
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
    id: '5G4s4ex4',
    titre: 'Mesurer puis calculer l’aire (quadrillage)',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { moitie: 'Tu as oublié de diviser par 2 !', trop: 'Pour un parallélogramme, on ne divise pas par 2 !' },
    // Losange : x et y sont ses diagonales, horizontale et verticale.
    tirer: function (numero, alea) {
      const g = MEP.aires5.genre(numero, alea);
      if (g % 3) return MEP.aires5.tirerQuadrilatere(g, alea);
      let x, y;
      do { x = 2 * alea.entier(1, g === 3 ? 3 : 6); y = 2 * alea.entier(1, 3); } while (g === 3 ? x >= y : x <= y);
      return { forme: 'losange', x: x, y: y };
    },
    aire: function (q) { return MEP.decimal(MEP.aires5.double(q) * 5, 1); },
    pieges: function (q) { return q.forme === 'parallelogramme' ? [[exo.aire(q).fois('0,5'), 'trop']] : [[exo.aire(q).fois(2), 'moitie']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.aire(q), exo.pieges(q)); },
    explication: function (q) { return MEP.aires5.calcul(q) + ' = ' + MEP.aires.texte(exo.aire(q)) + '. L’aire est ' + MEP.aires.cm2(exo.aire(q)) + '.'; },
    consigne: function (q, champ) { const p = MEP.aires.p; return [p('Quelle est l’aire de ce ' + MEP.aires5.NOMS[q.forme] + ' ?'), p(['Aire : ', champ('reponse'), ' cm²'])]; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Aire en centimètres carrés' },
    outils: ['calculatrice'],
    figure: function (q, zone) { return MEP.aires5.dessinerQuadrilatere(zone, q); },
    aide: function (zone) { MEP.aires5.aideQuadrilateres(zone); zone.append(MEP.aires.p('Le côté d’un carreau du quadrillage mesure 1 cm.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
