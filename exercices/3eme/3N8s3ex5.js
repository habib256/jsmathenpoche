/*
 * 3N8s3ex5.js — « Associations formule/graphique »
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
    id: '3N8s3ex5',
    titre: 'Associations formule/graphique',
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
      return D().neuf(partie, function () { return Object.assign({ aff: true, graphe: cas > 5 }, D().choisir(alea, function () { return exo.propositions(cas, alea); })); }, function (q) { return q.graphe + q.p[0][2]; });
    },
    // [a, b] pour ax + b ; la bonne réponse d'abord, puis les deux erreurs proposées par l'original
    propositions: function (cas, alea) {
      const n = function (u, v) { return alea.entier(u, v); }, m = function (u) { return MEP.quotient(u, 2); }, s = alea.signe();
      if (cas === 1) { const p = n(1, 3); return p === 1 ? [[1, 0], [1, 1], [0, 0, '0x']] : [[p, 0], [1, p], [p, p]]; }
      if (cas === 2) { const p = n(1, 3), b = n(2, 6); return p === 1 ? [[1, b], [b, 0], [0, 0, '0x']] : [[p, b], [p, 0], [b, p]]; }
      if (cas === 3) { const p = n(1, 3), b = -n(2, 5); return p === 1 ? [[1, b], [b, 0], [1, -1]] : [[p, b], [p, 0], [b, p]]; }
      if (cas < 6) { // demi-entiers : b entier, ou coefficient directeur non entier
        let p, b;
        do { p = -n(1, 5); b = cas === 4 ? n(3, 6) : -n(3, 8); } while (b % 2 && p % 2 === 0);
        return p === -2 ? [[-1, m(b)], [m(b), -1], [m(b), 0]] : cas === 4 ? [[m(p), m(b)], [1, m(p)], [m(p), m(-b)]] : [[m(p), m(b)], [m(b), m(p)], [m(b), 0]];
      }
      if (cas === 6) { const a = s * n(1, 3); return [[a, 0], [-a, 0], [0, a]]; }
      if (cas === 8) { const a = -n(1, 3), b = s * n(1, 4); return [[a, b], [a, 0], [-a, b]]; }
      let a, b;
      do { a = cas === 7 ? 2 * n(1, 3) : alea.signe() * n(1, cas === 9 ? 3 : 5); b = s * (cas === 7 ? 2 * n(1, 4) : cas === 9 ? 2 * n(1, 5) : n(1, 6)); } while (b % 2 && a % 2 === 0);
      return [[m(a), m(b)], [m(b), m(a)], [m(-a), m(b)]];
    },
    verifier: function (q, r) { return D().verifierAssocier(q, r); },
    solution: function (q) { return D().bonneProposition(q); },
    explication: function (q) { return D().explicationAssocier(q); },
    consigne: function (q) { return D().consigneAssocier(q); },
    saisie: function (q) { return D().saisieAssocier(q); },
    figure: function (q, zone, champ) { return D().figureAssocier(q, zone, champ); },
    aide: function (zone) { D().aidePente(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
