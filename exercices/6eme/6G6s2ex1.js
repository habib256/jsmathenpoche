/*
 * 6G6s2ex1.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6textes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
  const GRAND = { mediatrice: 'La médiatrice', equidistant: 'L’équidistant', milieu: 'Le milieu', perpendiculaire: 'La perpendiculaire', axe: 'L’axe de symétrie' };
  const PLURIEL = { mediatrice: 'médiatrices', equidistant: 'équidistants', milieu: 'milieux', perpendiculaire: 'perpendiculaires', axe: 'axes de symétrie' };
    const exo = {
      id: '6G6s2ex1',
      titre: 'Vocabulaire',
      questions: 5,
      mots: [['mediatrice', 'médiatrice'], ['equidistant', 'équidistant'], ['milieu', 'milieu'], ['perpendiculaire', 'perpendiculaire'], ['axe', 'axe de symétrie']],
      precis: ['mediatrice'],
      intrus: ['milieu', 'perpendiculaire'],
      // Un segment a deux axes de symétrie, sa médiatrice et la droite qui le porte : « axe de symétrie » ne suffit pas pour nommer la médiatrice.
      remarques: { vide: 'Place une étiquette dans chaque espace vide !', incomplet: 'Ta réponse est incomplète !', precis: 'Un segment a deux axes de symétrie : utilise le nom précis de la droite (d).' },
      phrases: {
        1: { texte: '{a} du segment [AB] est {b} de ce segment.', attendu: { a: 'mediatrice', b: 'axe' }, mots: { a: GRAND, b: { mediatrice: 'une médiatrice', milieu: 'un milieu', axe: 'un axe de symétrie' } } },
        2: { texte: '{a} du segment [AB] est {b} à la droite (AB).', attendu: { a: 'mediatrice', b: 'perpendiculaire' }, mots: { a: GRAND, b: { equidistant: 'équidistante' } } },
        3: { texte: '{a} du segment [AB] le coupe en son {b}.', attendu: { a: 'mediatrice', b: 'milieu' }, mots: { a: GRAND, b: {} } },
        4: { texte: 'Tous les points de {a} du segment [AB] sont {b} des points A et B.', attendu: { a: 'mediatrice', b: 'equidistant' },
          mots: { a: { mediatrice: 'la médiatrice', equidistant: 'l’équidistant', milieu: 'le milieu', perpendiculaire: 'la perpendiculaire', axe: 'l’axe de symétrie' }, b: PLURIEL } },
        5: { texte: 'Tous les points {a} des extrémités du segment [AB] appartiennent à {b}.', attendu: { a: 'equidistant', b: 'mediatrice' },
          mots: { a: PLURIEL, b: { mediatrice: 'sa médiatrice', equidistant: 'son équidistant', milieu: 'son milieu', perpendiculaire: 'sa perpendiculaire', axe: 'son axe de symétrie' } } }
      },
      explication: function (q) { return { 1: 'Si l’on plie le long de la médiatrice, les deux moitiés du segment se superposent.', 2: 'La médiatrice est perpendiculaire au segment.', 3: 'La médiatrice passe par le milieu du segment.', 4: '« Équidistant » veut dire : à la même distance.', 5: '« Équidistant » veut dire : à la même distance.' }[q.phrase]; },
      figure: function (q, zone) { MEP.g6.schemaMediatrice(zone, { noms: q.lettres, degres: -8 }); },
      aide: function (zone) {
        const h = MEP.html;
        MEP.g6.schemaMediatrice(zone, { noms: ['E', 'F'], classe: 'schema' });
        zone.append(h('p', {}, 'Lis le codage de la figure : la droite (d) coupe le segment [EF] à angle droit, en deux parties de même longueur.'),
          h('ul', {}, ['Un point : le milieu.', 'Une droite : la médiatrice, un axe de symétrie.', 'Deux droites qui se coupent à angle droit : perpendiculaires.', 'À la même distance de deux points : équidistant.'].map(function (t) { return h('li', {}, t); })),
          h('p', {}, 'Une même étiquette peut servir plusieurs fois.'));
      }
    };
    return Object.assign(exo, MEP.g6.exercicePhrases(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
