/*
 * 4G3s1ex3.js — « Bissectrices d’un triangle »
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
      id: '4G3s1ex3',
      titre: 'Bissectrices d’un triangle',
      questions: 5,
      codes: ['une', 'deux', 'trois'],
      tirer: function (numero, alea) { return { genre: 'trois', P: Q.triangleInscrit(alea, 'quelconque'), n: Q.nommer('ABC', Q.noms(alea, 3)) }; },
      genres: {
        trois: {
          consigne: function (q) { return 'Trace les trois bissectrices des angles du triangle ' + Q.dire(q, 'ABC') + '. Seules les trois dernières droites tracées comptent.'; },
          vide: 'Il faut tracer les trois bissectrices !',
          plan: function (q) { return { objets: Q.triangle(q) }; },
          cible: function (q) { const i = Q.inscrit(q.P).c; return { droites: ['A', 'B', 'C'].map(function (s) { return [q.P[s], i]; }), n: 3 }; },
          etapes: function (q) {
            const P = q.P, d = function (t) { return Q.dire(q, t); }, i = Q.inscrit(P).c;
            return Q.etapesBissectrice(P.A, P.B, P.C, 'Bissectrice de l’angle de sommet ' + d('A')).concat(Q.etapesBissectrice(P.B, P.A, P.C, 'Bissectrice de l’angle de sommet ' + d('B')),
              { texte: 'Les trois bissectrices d’un triangle sont concourantes : la troisième passe par ' + d('C') + ' et par le croisement des deux premières.', objets: [G.droite(P.C, i)] });
          },
          explication: function () { return 'Les trois bissectrices des angles d’un triangle sont concourantes : elles se coupent en un même point.'; }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.bissectrice(), 'Les bissectrices d’un triangle sont les bissectrices de ses trois angles.',
          ['Choisis un sommet S du triangle. Pointe sur S : un arc coupe les deux côtés en I et en J.', 'Pointe en I, puis en J, avec le même écartement : les deux arcs se croisent.', 'Trace la droite qui passe par S et par ce croisement.', 'Recommence avec les autres sommets. Les trois bissectrices se coupent en un même point.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
