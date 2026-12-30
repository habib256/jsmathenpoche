/*
 * 2N8s2ex9.js — « Résoudre graphiquement une équation » : reprend 3N7s4ex2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const exo = MEP.reprendre({
    id: '2N8s2ex9',
    titre: 'Résoudre graphiquement une équation',
    copie_de: '3N7s4ex2',
    // Un écart de 0,1 exactement est accepté, comme dans l'original
    verifier: function (q, r) {
      const s = q.s.map(function (n) { return MEP.decimal(n, 3); });
      return MEP.etatSelon(F().selon(5), r) || (r.nb !== 'n' + s.length ? 'nombre' : F().comparerSolutions(r, 5, s, '0,1') || 'juste');
    },
    autresJustes: function (q) { return F().voisines(exo, q); }, // pour les tests
    explication: function (q) {
      const l = q.s.map(function (n) { return F().dixieme(n).texte(); }), n = l.length, quoi = q.g ? 'Les deux courbes' : 'La courbe et la droite horizontale qui passe par ' + F().ecrit(2 * q.m, 1) + ' sur l’axe des ordonnées';
      if (!n) return F().blocs([quoi + ' ne se coupent pas : l’équation n’a pas de solution sur l’intervalle [−5 ; 5].']);
      return F().blocs([quoi + ' se coupent en ' + ['un point', 'deux points', 'trois points', 'quatre points', 'cinq points'][n - 1] + '. ' + (n > 1 ? 'Les solutions sont les abscisses de ces points' : 'La solution est l’abscisse de ce point') + ', à 0,1 près : ' + l.join(' ; ') + '.']);
    },
    consigne: function (q, champ) {
      const f = '$' + q.f + '$';
      return F().blocs([q.g ? 'On a tracé les courbes représentatives des fonctions ' + f + ' et $' + q.g + '$.' : 'On a tracé la courbe représentative de la fonction ' + f + '.', 'Résous par lecture graphique, sur l’intervalle [−5 ; 5], l’équation $' + q.f + '(x) = ' + (q.g ? q.g + '(x)' : F().ecrit(2 * q.m, 1)) + '$.', 'Nombre de solutions : {nb}', '{zone:selon}', 'Donne des valeurs approchées à 0,1 près.'], champ);
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
