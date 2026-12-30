/*
 * 3N8s3ex7.js — « Tracer la représentation graphique »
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
    id: '3N8s3ex7',
    titre: 'Tracer la représentation graphique',
    questions: 5,
    essais: 2,
    modules: ['repere', 'tableaux', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    remarques: { vide: 'Il faut tracer la représentation graphique de f !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea, partie) {
      const n = function (b) { return alea.entier(2, b); };
      return D().neuf(partie, function () {
        const s = numero < 3 ? 1 : numero === 3 ? -1 : alea.signe(), q = { type: numero, aff: numero > 1 };
        if (numero === 1) { const x = n(9), y = n(7); return x === y ? null : D().parPoints(Object.assign(q, { x1: 0, y1: 0, x2: x, y2: y })); }
        D().parPoints(Object.assign(q, { x1: numero === 4 ? 0 : -n(7), y1: s * n(7), x2: n(9), y2: -s * n(7) }));
        return D().Q(q.b).compare(1) > 0 || D().Q(q.b).compare(-1) < 0 ? q : null;
      }, function (q) { return q.a + ';' + q.b; });
    },
    verifier: function (q, r) { return D().verifierTracer(q, r); },
    solution: function (q) { return D().solutionTracer(q); },
    explication: function (q) { return D().explicationTracer(q); },
    consigne: function (q) {
      const F = MEP.fonctions3N7, f = D().fr, x1 = f(q.x1), y1 = f(q.y1), x2 = f(q.x2), y2 = f(q.y2);
      if (q.type === 1) return F.blocs(['L’image du nombre ' + x2 + ' par une fonction linéaire $f$ est ' + y2 + '.', 'Trace la représentation graphique de cette fonction linéaire $f$.']);
      if (q.type === 4) return F.blocs(['Trace la représentation graphique de la fonction affine $f$ qui a pour ordonnée à l’origine ' + y1 + ' et dont l’image de ' + x2 + ' est ' + y2 + '.']);
      if (q.type === 5) return F.blocs(['Trace la représentation graphique de la fonction affine $f$ définie par le tableau de valeurs suivant :', MEP.tableauDonnees([['x', x1, x2], ['f(x)', y1, y2]])]);
      return F.blocs(['Trace la représentation graphique de la fonction affine $f$ définie par : $f(' + x1 + ') = ' + y1 + '$ et $f(' + x2 + ') = ' + y2 + '$.']);
    },
    saisie: function (q) { return D().saisieTracer(q); },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone) { D().aideTracer(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
