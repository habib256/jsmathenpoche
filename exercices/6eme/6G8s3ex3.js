/*
 * 6G8s3ex3.js — « Calculs d’aires »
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
    id: '6G8s3ex3',
    titre: 'Calculs d’aires',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    styles: ['instruments'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', perimetre: 'Tu confonds avec le périmètre !', rectangle: 'C’est l’aire du rectangle, pas celle du triangle !', mesure: 'Presque ! Mesure plus précisément, au millimètre près.' },
    // Carrés, rectangles, puis triangles rectangles, tournés de 0 à 44 degrés.
    tirer: function (numero, alea) { return MEP.aires.tirerMesure(alea, numero < 4 ? 'carre' : numero < 7 ? 'rectangle' : 'triangle'); },
    mesures: function (q) { return q.forme === 'carre' ? [q.long] : [q.long, q.larg]; },
    calcul: function (q) { return function (m) { const a = MEP.nb(m[0]).fois(m[m.length - 1]); return q.forme === 'triangle' ? a.divise(2) : a; }; },
    pieges: function (q) { return q.forme === 'triangle' ? [[MEP.aires.aire(q), 'rectangle']] : [[MEP.aires.tour(q), 'perimetre']]; },
    verifier: function (q, r) { return MEP.aires.verifierMesure(r, exo.mesures(q), exo.calcul(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.calcul(q)(exo.mesures(q))); },
    textes: function (q) {
      const A = MEP.aires, bon = exo.calcul(q)(exo.mesures(q)), autre = exo.calcul(q)([MEP.nb(q.long).plus('0,1')].concat(q.forme === 'carre' ? [] : q.larg));
      const piege = exo.pieges(q)[0][0].egale(autre);
      return A.exemples(bon, exo.pieges(q)).concat(piege ? [] : [[MEP.saisi(autre), 'mesure']], [['', 'vide']]);
    },
    etapes: function (q) { return MEP.aires.etapesCotes(q); },
    explication: function (q) {
      const A = MEP.aires;
      if (q.forme !== 'triangle') return A.calculAire(q).replace('L’aire est ', 'L’aire est ≈ ');
      return 'Aire du triangle rectangle = moitié de l’aire du rectangle. ' + A.texte(q.long) + ' × ' + A.texte(q.larg) + ' ÷ 2 = ' + A.texte(A.aire(q)) + ' ÷ 2 = ' + exo.calcul(q)(exo.mesures(q)).texte() + '. L’aire est ≈ ' + A.cm2(exo.calcul(q)(exo.mesures(q))) + '.';
    },
    consigne: function (q, champ) {
      const A = MEP.aires;
      return [A.p('Mesure au millimètre près avec la règle, puis calcule l’aire de ce ' + { carre: 'carré', rectangle: 'rectangle', triangle: 'triangle rectangle' }[q.forme] + '.'), A.p(['Aire ≈ ', champ('reponse'), ' cm²'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8, etiquette: 'Aire en centimètres carrés' },
    figure: function (q, zone) { return MEP.aires.planMesure(zone, exo.etapes(q), function (g) { MEP.aires.dessinerMesure(g, q); }); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.liste(['Place le zéro de la règle sur une extrémité du côté, et le bord gradué le long de ce côté.', 'Lis la longueur au millimètre près : 1 mm = 0,1 cm.', 'Carré : aire = côté × côté. Il suffit de mesurer un côté. Côté de 5,2 cm : 5,2 × 5,2 = 27,04, donc 27,04 cm².', 'Rectangle : aire = Longueur × largeur.', 'Triangle rectangle : c’est la moitié d’un rectangle. Multiplie les deux côtés de l’angle droit, puis divise par 2.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
