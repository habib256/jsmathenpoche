/*
 * 3N8s2ex3.js — « Associer formule/graphique »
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
    id: '3N8s2ex3',
    titre: 'Associer formule/graphique',
    questions: 10,
    essais: 1,
    toujoursExpliquer: true, // comme l'original
    modules: ['choix', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Non !' },
    // Questions 1 à 5 : choisir l'expression ; 6 à 10 : choisir le graphique
    preparer: function (alea) { return alea.melange([1, 2, 3]).concat(alea.melange([4, 5]), alea.melange([6, 7, 8]), alea.melange([9, 10])); },
    tirer: function (numero, alea, partie) {
      const cas = partie.serie[numero - 1];
      return D().neuf(partie, function () { return Object.assign({ aff: false, graphe: cas > 5 }, D().choisir(alea, function () { return exo.propositions(cas, alea); })); }, function (q) { return q.graphe + q.p[0][2]; });
    },
    // [a, b] pour ax + b ; la bonne réponse d'abord, puis les deux erreurs proposées par l'original
    propositions: function (cas, alea) {
      const n = function (u, v) { return alea.entier(u, v); }, inv = function (a) { return MEP.quotient(1, a); };
      if (cas === 1) { const p = n(1, 3); return p === 1 ? [[1, 0], [1, 1], [0, 0, '0x']] : [[p, 0], [-p, 0], [p, p]]; }
      if (cas === 2) { const p = n(4, 5); return [[p, 0], [-p, 0], [inv(p), 0]]; }
      if (cas === 3) { const p = alea.un([1, 3]), a = MEP.quotient(p, 2); return [[a, 0], [MEP.quotient(2, p), 0], [a.fois(-1), 0]]; }
      if (cas < 6) { const p = MEP.quotient(n(1, 5), 2); return [[p.fois(-1), 0], [1, p.fois(-1)], [p, 0]]; }
      if (cas === 8) { const a = -n(1, 3); return [[a, 0], [a, a], [-a, 0]]; }
      if (cas === 10) { const a = MEP.quotient(alea.signe() * n(1, 5), 2); return [[a, 0], [a, a], [a.fois(-1), 0]]; }
      const p = cas === 6 ? 2 * n(2, 3) : cas === 7 ? 2 * n(2, 4) : alea.un([1, 3]), s = cas === 7 ? 1 : alea.signe(), a = MEP.quotient(s * p, 2);
      return cas === 6 ? [[a, 0], [a.fois(-1), 0], [MEP.quotient(2 * s, p), 0]] : [[a, 0], [MEP.quotient(2 * s, p), 0], [a.fois(-1), 0]];
    },
    verifier: function (q, r) { return D().verifierAssocier(q, r); },
    solution: function (q) { return D().bonneProposition(q); },
    explication: function (q) { return D().explicationAssocier(q); },
    consigne: function (q) { return D().consigneAssocier(q); },
    saisie: function (q) { return D().saisieAssocier(q); },
    figure: function (q, zone, champ) { return D().figureAssocier(q, zone, champ); },
    aide: function (zone) { D().aidePente(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
