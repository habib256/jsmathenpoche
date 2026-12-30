/*
 * 6G8s3ex2.js — « Aire du triangle rectangle »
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
    id: '6G8s3ex2',
    titre: 'Aire du triangle rectangle',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 5 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', rectangle: 'C’est l’aire du rectangle, pas celle du triangle !' },
    tirer: function (numero, alea) { return Object.assign(MEP.aires.deux(numero < 6 ? function () { return MEP.nb(alea.entier(1, 10)); } : function () { return MEP.decimal(alea.entier(15, 114), 1); }), { numero: numero }); },
    aire: function (q) { return MEP.aires.aire(q).divise(2); },
    pieges: function (q) { return [[MEP.aires.aire(q), 'rectangle']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.aire(q), exo.pieges(q)); },
    explication: function (q) {
      const A = MEP.aires;
      return 'Le triangle rectangle est la moitié d’un rectangle. ' + A.texte(q.long) + ' × ' + A.texte(q.larg) + ' = ' + A.texte(A.aire(q)) + ', puis ' + A.texte(A.aire(q)) + ' ÷ 2 = ' + A.texte(exo.aire(q)) + '. L’aire est ' + A.cm2(exo.aire(q)) + '.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Quelle est l’aire de ce triangle rectangle ?'), p(['Aire : ', champ('reponse'), ' cm²'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8, etiquette: 'Aire en centimètres carrés' },
    figure: function (q, zone) { MEP.aires.coter(zone, q.long, q.larg, true); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Un triangle rectangle est la moitié d’un rectangle. Exemple avec des côtés de l’angle droit de 12 cm et 5 cm :'));
      const svg = A.feuille(zone, 360, 170, 'Triangle rectangle complété en rectangle', 'schema'), a = [90, 15], b = [330, 15], c = [330, 115], d = [90, 115];
      A.polygone(svg, [a, c, d]);
      A.trait(svg, a, b, true);
      A.trait(svg, b, c, true);
      A.droit(svg, d, a, c);
      A.ecrire(svg, 210, 137, '12 cm');
      A.ecrire(svg, 80, 65, '5 cm', 'a-droite');
      zone.append(A.liste(['Calcule l’aire du rectangle : 12 × 5 = 60, donc 60 cm².', 'Prends la moitié : 60 ÷ 2 = 30. L’aire du triangle est 30 cm².', 'Les deux longueurs à multiplier sont les côtés de l’angle droit.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
