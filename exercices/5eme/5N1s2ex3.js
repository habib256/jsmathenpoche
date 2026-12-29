/*
 * 5N1s2ex3.js — « Multiplication »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les quatre formes : calcul, erreur de priorité, calcul prioritaire, ligne à compléter.
  const FORMES = {
    1: ['a+b×c', '(a+b)×c', 'b×c', 'a+{n1}'],
    2: ['a×b+c', 'a×(b+c)', 'a×b', '{n1}+c'],
    3: ['a−b×c', '(a−b)×c', 'b×c', 'a−{n1}'],
    4: ['a×b−c', 'a×(b−c)', 'a×b', '{n1}−c']
  };
  const question = function (forme, v, etapes) { // v : { a, b, c, d }
    const C = MEP.calculs, mettre = function (t) { return t.replace(/[abcd]/g, function (x) { return v[x]; }); };
    const f = FORMES[forme], expr = mettre(f[0]), note = 'Le produit ' + C.montrer(mettre(f[2])) + ' est prioritaire.';
    if (!etapes) return { expr: expr, piege: C.piege(mettre(f[1])), note: note };
    return { expr: expr, lignes: [mettre(f[3]), '{n2}'], sol: { n1: C.resultat(mettre(f[2])), n2: C.resultat(expr) }, note: note };
  };

  const exo = {
    id: '5N1s2ex3',
    titre: 'Multiplication',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: {
      vide: function (q) { return MEP.calculs.vide(q); },
      incomplet: 'Réponse incomplète !',
      ecriture: 'Un nombre est mal écrit ! Exemples d’écritures correctes : 1\xa0250 ou 0,75.',
      zeros: 'Supprime les zéros inutiles !'
    },
    messages: { faux: function (q, r) { return MEP.calculs.faux(q, r); }, priorite: 'Erreur de priorité !' },
    preparer: function (alea) {
      const C = MEP.calculs, R = alea.entier, l = [];
      // Questions 1 à 3 : entiers. Questions 4 à 7, puis 8 à 10 : un nombre peut être décimal.
      const valeurs = function (forme, partie) {
        const moities = 2 * R(1, 9) + R(0, 1), v = { a: R(2, 10), b: R(2, 10), c: R(2, 10) }; // moities : 7,5 compte pour 15
        if (forme === 1 && partie === 2) v.a = C.demi(moities);
        if (forme === 1 && partie === 3) v.c = C.demi(moities);
        if (forme === 2 && partie === 2) v.b = C.demi(moities);
        if (forme === 3) v.a = partie === 1 ? v.b * v.c + R(2, 10) : partie === 2 ? C.demi(2 * v.b * v.c + moities) : C.ec(10 * (v.b * v.c + R(2, 10)) + R(1, 9), 1);
        if (forme === 4 && partie === 1) while (v.a * v.b <= v.c) { v.a = R(2, 10); v.b = R(2, 10); v.c = R(2, 10); }
        if (forme === 4 && partie > 1) {
          let c; // en dixièmes
          do { v.b = partie === 2 ? R(1, 9) : R(2, 10); c = 10 * R(1, 9) + R(1, 9); } while (10 * v.b <= c);
          v.c = C.ec(c, 1);
        }
        return v;
      };
      alea.parmi(3, [1, 2, 3, 4]).forEach(function (f) { l.push(question(f, valeurs(f, 1), true)); });
      alea.melange([1, 2, 3, 4]).forEach(function (f) { l.push(question(f, valeurs(f, 2))); });
      alea.parmi(3, [1, 2, 3, 4]).forEach(function (f) { l.push(question(f, valeurs(f, 3))); });
      return C.serie(l);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne(q.sol.n1 ? 'Complète le calcul ci-dessous.' : 'Effectue le calcul ci-dessous.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    autresJustes: function (q) { return MEP.calculs.autresJustes(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'Sans parenthèses, les multiplications et les divisions se font avant les additions et les soustractions.',
        ['A', '19−3×6,1', 'La multiplication est prioritaire : on calcule d’abord 3 × 6,1.'],
        ['B', '7×2,3+7,7', 'Ici aussi, on commence par la multiplication.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
