/*
 * 5G4s3ex2.js — « Hauteurs dans un quadrillage »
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
    id: '5G4s3ex2',
    titre: 'Hauteurs dans un quadrillage',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { base: 'C’est la longueur de la base ! On cherche la hauteur.' },
    tirer: function (numero, alea) { return Object.assign(MEP.aires5.tirerTriangle(numero, alea), { issue: numero % 2 === 1 }); },
    verifier: function (q, r) { return MEP.aires.verifier(r, q.h, [[q.base, 'base']]); },
    solution: function (q) { return String(q.h); },
    exemples: function (q) { return MEP.aires.exemples(q.h, [[q.base, 'base']]); },
    explication: function (q) {
      const l = q.lettres;
      return 'La hauteur issue de ' + l[2] + ' est perpendiculaire au côté [' + l[0] + l[1] + ']' + (q.pied < 0 || q.pied > q.base ? ', que l’on prolonge' : '') + '. Elle suit une ligne du quadrillage sur ' + q.h + ' carreaux de 1 cm : sa longueur est ' + MEP.aires.cm(q.h) + '.';
    },
    consigne: function (q, champ) {
      const A = MEP.aires, l = q.lettres;
      return [A.p('Dans le triangle ' + l.join('') + ', quelle est la longueur de la hauteur ' + (q.issue ? 'issue du sommet ' + l[2] : 'relative au côté [' + l[0] + l[1] + ']') + ' ?'), A.p(['Hauteur : ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 5, etiquette: 'Hauteur en centimètres' },
    figure: function (q, zone) { return MEP.aires5.dessinerTriangle(zone, q); },
    aide: function (zone) { MEP.aires5.aideHauteurs(zone); zone.append(MEP.aires.p('Le côté d’un carreau du quadrillage mesure 1 cm.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
