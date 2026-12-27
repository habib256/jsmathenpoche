/*
 * 6N4s1ex1.js — « Énoncer une fraction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Dix groupes de cinq fractions, un groupe par question.
  const FRACTIONS = [
    [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]], [[1, 5], [1, 6], [1, 7], [1, 8], [1, 9]], [[1, 10], [1, 100], [1, 1000], [1, 10000], [1, 1000000]],
    [[5, 11], [7, 12], [8, 13], [6, 14], [4, 15]], [[16, 5], [17, 6], [18, 7], [19, 8], [20, 9]], [[7, 10], [13, 10], [8, 100], [12, 100], [9, 1000]],
    [[11, 2], [13, 3], [9, 4], [5, 2], [7, 3]], [[15, 29], [31, 13], [17, 19], [7, 22], [27, 14]], [[11, 16], [10, 17], [9, 18], [8, 19], [7, 20]],
    [[6, 11], [25, 13], [11, 8], [13, 7], [32, 40]]
  ];

  const exo = {
    id: '6N4s1ex1',
    titre: 'Énoncer une fraction',
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const f = alea.un(FRACTIONS[numero - 1]);
      return { num: f[0], den: f[1], ordre: alea.melange(['juste', 'inverse', 'produit']) };
    },
    noms: function (q) { // les trois propositions, en toutes lettres
      const L = MEP.enLettres, nommer = MEP.fractions.nommer, dire = function (n, d) { return L(n) + ' ' + nommer(d, n > 1); };
      if (q.num > 1) return { juste: dire(q.num, q.den), inverse: dire(q.den, q.num), produit: L(q.num * q.den) };
      return { juste: dire(1, q.den), inverse: q.den === 1000000 ? 'un million d’unièmes' : dire(q.den, 1), produit: L(q.den) };
    },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === 'juste' ? 'juste' : 'faux'; },
    solution: function () { return 'juste'; },
    explication: function (q) {
      return ['Le numérateur, ' + MEP.nb(q.num).texte() + ', dit combien il y a de parts. Le dénominateur, ' + MEP.nb(q.den).texte() + ', donne leur nom : ' + MEP.fractions.nommer(q.den, q.num > 1) + '. ', MEP.fractions.fr(q.num, q.den), ' s’écrit « ' + exo.noms(q).juste + ' ».'];
    },
    consigne: function (q) { return ['La fraction ', MEP.fractions.fr(q.num, q.den), ' s’écrit :']; },
    saisie: { type: 'choix', choix: function (q) { const n = exo.noms(q); return q.ordre.map(function (o) { return [o, n[o]]; }); } },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p(['On lit d’abord le numérateur, puis le dénominateur avec la terminaison « ième » : ', F.fr(4, 25), ' se lit « quatre vingt-cinquièmes ».']),
        F.p('Trois dénominateurs ont un nom particulier :'),
        F.liste([[F.fr(5, 2), ' : cinq demis'], [F.fr(5, 3), ' : cinq tiers'], [F.fr(5, 4), ' : cinq quarts']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
