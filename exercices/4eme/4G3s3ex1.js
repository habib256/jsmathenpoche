/*
 * 4G3s3ex1.js — « Cercle circonscrit »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas'];

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s3ex1',
      titre: 'Cercle circonscrit',
      questions: 5,
      codes: ['centre', 'rayon'],
      tirer: function (numero, alea) { return { genre: 'cercle', nature: ['quelconque', 'obtus', 'rectangle', 'isocele', 'equilateral'][numero - 1], n: Q.nommer('ABC', Q.noms(alea, 3)), P: Q.triangleCirconscrit(alea, ['quelconque', 'obtus', 'rectangle', 'isocele', 'equilateral'][numero - 1]) }; },
      genres: {
        cercle: {
          consigne: function (q) {
            const t = Q.dire(q, 'ABC'), n = { quelconque: '', obtus: '', rectangle: ', rectangle en ' + q.n.A, isocele: ', isocèle en ' + q.n.A, equilateral: ', équilatéral' }[q.nature];
            return 'Trace le cercle circonscrit au triangle ' + t + n + '. ' + Q.DERNIER;
          },
          plan: function (q) { return { objets: Q.triangle(q) }; },
          cible: function (q) { return { cercles: [Q.circonscrit(q.P)] }; },
          etapes: Q.etapesCirconscrit,
          explication: function (q) {
            const d = function (t) { return Q.dire(q, t); };
            return q.nature === 'rectangle' ? 'Le triangle est rectangle en ' + d('A') + ' : le centre du cercle circonscrit est le milieu de l’hypoténuse [' + d('BC') + '].' :
              q.nature === 'obtus' ? 'Un angle du triangle est obtus : le centre du cercle circonscrit est à l’extérieur du triangle.' : 'Le centre du cercle circonscrit est le point commun aux médiatrices des côtés.';
          }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.circonscrit(), 'Le cercle circonscrit à un triangle passe par ses trois sommets. Son centre est à égale distance des sommets : il est sur les médiatrices des trois côtés.',
          ['Trace la médiatrice d’un côté : deux arcs de même écartement depuis chaque extrémité, puis la droite qui passe par les croisements.', 'Recommence avec un deuxième côté. Les deux médiatrices se coupent en O.', 'Pointe en O, écarte le compas jusqu’à un sommet et fais un tour complet.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
