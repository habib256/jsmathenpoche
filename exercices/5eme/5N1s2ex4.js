/*
 * 5N1s2ex4.js — « Division »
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
    1: ['a+d÷c', '(a+d)÷c', 'd÷c', 'a+{n1}'],
    2: ['d÷b+c', 'd÷(b+c)', 'd÷b', '{n1}+c'],
    3: ['a−d÷c', '(a−d)÷c', 'd÷c', 'a−{n1}'],
    4: ['d÷b−c', 'd÷(b−c)', 'd÷b', '{n1}−c']
  };
  const question = function (forme, v, etapes) { // v : { a, b, c, d }
    const C = MEP.calculs, mettre = function (t) { return t.replace(/[abcd]/g, function (x) { return v[x]; }); };
    const f = FORMES[forme], expr = mettre(f[0]), note = 'Le quotient ' + C.montrer(mettre(f[2])) + ' est prioritaire.';
    if (!etapes) return { expr: expr, piege: C.piege(mettre(f[1])), note: note };
    return { expr: expr, lignes: [mettre(f[3]), '{n2}'], sol: { n1: C.resultat(mettre(f[2])), n2: C.resultat(expr) }, note: note };
  };

  const exo = {
    id: '5N1s2ex4',
    titre: 'Division',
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
      // Le dividende d est le produit du diviseur et du quotient q, compté en moitiés (15 pour 7,5).
      const valeurs = function (forme, numero) {
        const b = R(2, 10), demi = R(0, 1), trois = numero === 3;
        let a, c = R(2, 10), q;
        if (forme === 1) {
          if (numero > 7) c = R(1, 9);
          a = numero < 4 ? R(2, 10) : c * (numero > 7 ? R(2, 7) : R(1, 6));
          return { a: a, c: c, d: C.demi((2 * R(2, 10) + (trois ? demi : 0)) * c) };
        }
        if (forme === 2) {
          q = trois ? 2 * R(1, 9) + demi : 2 * R(2, 10) + (numero > 7 ? demi : 0);
          return { b: b, c: c, d: C.demi(q * b) };
        }
        if (forme === 3) {
          if (numero > 3) { do { q = R(1, 6); a = c * R(2, 9); } while (a <= q * c); return { a: a, c: c, d: q * c }; }
          q = trois ? 2 * R(1, 9) + demi : 2 * R(2, 10);
          return { a: C.demi(q * c + 2 * R(2, 10)), c: c, d: C.demi(q * c) };
        }
        return { b: b, c: c, d: C.demi((2 * (c + R(2, 10)) + (trois ? demi : 0)) * b) };
      };
      alea.parmi(3, [1, 2, 3, 4]).concat(alea.melange([1, 2, 3, 4]), alea.parmi(3, [1, 2, 3, 4])).forEach(function (f, i) {
        l.push(question(f, valeurs(f, i + 1), i < 3));
      });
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
        ['A', '16+84÷35', 'La division est prioritaire : on calcule d’abord 84 ÷ 35.'],
        ['B', '133÷7−3', 'Ici aussi, on commence par la division.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
