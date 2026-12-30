/*
 * 3N8s2ex5.js — « Tracer la représentation graphique d’une fonction linéaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };

  const exo = {
    id: '3N8s2ex5',
    titre: 'Tracer la représentation graphique d’une fonction linéaire',
    questions: 5,
    essais: 2,
    modules: ['repere', 'tableaux', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    remarques: { vide: 'Il faut tracer la représentation graphique de f !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea, partie) {
      const sx = numero < 3 ? 1 : -1, sy = [1, -1, -1, 1][numero - 1] || alea.signe();
      return D().neuf(partie, function () {
        const x = alea.entier(2, sx > 0 ? 9 : 7), y = alea.entier(2, 7);
        return x === y ? null : D().parPoints({ aff: false, tableau: numero === 5, x1: 0, y1: 0, x2: sx * x, y2: sy * y });
      }, function (q) { return q.a; });
    },
    verifier: function (q, r) { return D().verifierTracer(q, r); },
    solution: function (q) { return D().solutionTracer(q); },
    explication: function (q) { return D().explicationTracer(q); },
    consigne: function (q) {
      const F = MEP.fonctions3N7, x = D().fr(q.x2), y = D().fr(q.y2);
      return F.blocs(q.tableau ? ['Trace la représentation graphique de la fonction linéaire $f$ définie par le tableau de valeurs suivant :', MEP.tableauDonnees([['x', '0', x], ['f(x)', '0', y]])]
        : ['L’image du nombre ' + x + ' par une fonction linéaire $f$ est ' + y + '.', 'Trace la représentation graphique de cette fonction linéaire $f$.']);
    },
    saisie: function (q) { return D().saisieTracer(q); },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) { D().aideTracer(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
