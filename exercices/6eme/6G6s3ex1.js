/*
 * 6G6s3ex1.js — « Vocabulaire »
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
  const PETIT = { mediatrice: 'la médiatrice', mesure: 'la mesure', isocele: 'l’isocèle', bissectrice: 'la bissectrice', axe: 'l’axe de symétrie', diagonale: 'la diagonale', centre: 'le centre' };
  const GRAND = Object.keys(PETIT).reduce(function (o, k) { o[k] = PETIT[k][0].toUpperCase() + PETIT[k].slice(1); return o; }, {});
  const UN = { mediatrice: 'une médiatrice', mesure: 'une mesure', isocele: 'un isocèle', bissectrice: 'une bissectrice', axe: 'un axe de symétrie', diagonale: 'une diagonale', centre: 'un centre' };
    const exo = {
      id: '6G6s3ex1',
      titre: 'Vocabulaire',
      questions: 5,
      mots: [['mediatrice', 'médiatrice'], ['mesure', 'mesure'], ['isocele', 'isocèle'], ['bissectrice', 'bissectrice'], ['axe', 'axe de symétrie'], ['diagonale', 'diagonale'], ['centre', 'centre']],
      precis: ['mediatrice', 'bissectrice', 'diagonale'],
      messages: { erreur1: 'Une erreur !', erreur2: 'Deux erreurs !', erreur3: 'Trois erreurs !' },
      intrus: ['centre', 'mesure'],
      remarques: { vide: 'Place une étiquette dans chaque espace vide !', incomplet: 'Ta réponse est incomplète !', precis: 'Il existe un nom plus précis que « axe de symétrie » : cherche-le.', inverse: 'On ne parle pas de la diagonale d’un angle : une diagonale joint deux sommets.' },
      phrases: {
        1: { texte: '{a} d’un angle est {b} de cet angle.', attendu: { a: 'bissectrice', b: 'axe' }, justes: [{ a: 'axe', b: 'bissectrice' }], mots: { a: GRAND, b: PETIT } },
        2: { texte: '{a} d’un angle coupe cet angle en deux angles de même {b}.', attendu: { a: 'bissectrice', b: 'mesure' }, mots: { a: GRAND, b: {} } },
        3: { texte: 'On dit : {a} d’un segment et {b} d’un angle.', attendu: { a: 'mediatrice', b: 'bissectrice' }, mots: { a: PETIT, b: PETIT } },
        4: { texte: 'Dans un triangle {a}, {b} issue du sommet principal est aussi {c} de la base.', attendu: { a: 'isocele', b: 'bissectrice', c: 'mediatrice' }, mots: { a: {}, b: PETIT, c: PETIT } },
        5: { texte: 'Dans un losange, {a} est aussi {b} de deux angles.', attendu: { a: 'diagonale', b: 'bissectrice' }, inverse: { a: 'bissectrice', b: 'diagonale' }, mots: { a: UN, b: UN } }
      },
      explication: function (q) {
        return { 1: 'Si l’on plie le long de la bissectrice, les deux côtés de l’angle se superposent.', 2: 'La bissectrice partage l’angle en deux angles égaux.', 3: 'La médiatrice concerne un segment, la bissectrice concerne un angle.',
          4: 'Cette droite est l’axe de symétrie du triangle isocèle.', 5: 'Les diagonales d’un losange sont ses axes de symétrie.' }[q.phrase];
      },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6, svg = MEP.svg('svg', { viewBox: '0 0 420 150', 'class': 'schema', role: 'img', 'aria-label': 'Un angle partagé en deux angles égaux par une droite, et un segment coupé en son milieu, à angle droit, par une droite' }, zone);
        const S = [40, 110], sur = function (d, r) { return MEP.polaire(S[0], S[1], r, d); };
        MEP.secteur(S[0], S[1], 45, -50, 25, svg); MEP.secteur(S[0], S[1], 45, -25, 25, svg);
        [-50, 0].forEach(function (d) { MEP.trait(S, sur(d, 130), svg); });
        MEP.svg('path', { 'class': 'axe', d: 'M' + sur(155, 25).join(' ') + 'L' + sur(-25, 150).join(' ') }, svg);
        MEP.trait([250, 90], [400, 90], svg);
        MEP.svg('path', { 'class': 'axe', d: 'M325 15L325 145' }, svg);
        g6.marque(svg, [250, 90], [325, 90], 2); g6.marque(svg, [325, 90], [400, 90], 2); g6.angleDroit(svg, [325, 90], [400, 90], [325, 15]);
        zone.append(h('p', {}, 'À gauche, la droite en pointillés partage un angle en deux angles égaux : c’est sa bissectrice. À droite, elle coupe un segment en son milieu, à angle droit : c’est sa médiatrice.'),
          h('p', {}, 'Une diagonale joint deux sommets non consécutifs d’un quadrilatère. Un triangle isocèle a deux côtés de même longueur.'),
          h('p', {}, 'Pour vérifier une propriété, dessine la figure au brouillon et plie-la en pensée le long de la droite.'));
      }
    };
    return Object.assign(exo, MEP.g6.exercicePhrases(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
