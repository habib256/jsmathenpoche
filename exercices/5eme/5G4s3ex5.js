/*
 * 5G4s3ex5.js — « Calcul d’aire (quadrillage) »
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
    id: '5G4s3ex5',
    titre: 'Calcul d’aire (quadrillage)',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { moitie: 'Tu as oublié de diviser par 2 !' },
    tirer: function (numero, alea) { return Object.assign(MEP.aires5.tirerTriangle(numero, alea), { codee: numero < 4 || numero === 6 }); },
    aire: function (q) { return MEP.decimal(q.base * q.h * 5, 1); },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.aire(q), [[q.base * q.h, 'moitie']]); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.aire(q), [[q.base * q.h, 'moitie']]); },
    explication: function (q) {
      const l = q.lettres;
      return 'La base [' + l[0] + l[1] + '] mesure ' + q.base + ' cm et la hauteur issue de ' + l[2] + ' mesure ' + q.h + ' cm. Aire = b × h ÷ 2 = ' + q.base + ' × ' + q.h + ' ÷ 2 = ' + q.base * q.h + ' ÷ 2 = ' + MEP.aires.texte(exo.aire(q)) + '. L’aire est ' + MEP.aires.cm2(exo.aire(q)) + '.';
    },
    consigne: function (q, champ) { const p = MEP.aires.p; return [p('Quelle est l’aire du triangle ' + q.lettres.join('') + ' ?'), p(['Aire : ', champ('reponse'), ' cm²'])]; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Aire en centimètres carrés' },
    figure: function (q, zone) { return MEP.aires5.dessinerTriangle(zone, q, q.codee); },
    aide: function (zone) { MEP.aires5.aideTriangle(zone); zone.append(MEP.aires.p('Le côté d’un carreau du quadrillage mesure 1 cm. Choisis comme base un côté qui suit une ligne du quadrillage.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
