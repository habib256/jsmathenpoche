/*
 * 5N1s1ex3.js — « Successions d’additions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Trois ou quatre nombres : on regroupe le 1er et le 3e, puis le 2e et le 4e. L'ordre d'écriture est changé au hasard dans chaque paire.
  const question = function (l, op, alea) {
    const C = MEP.calculs, r = l.slice();
    for (let i = 0; i < l.length - 2; i++) if (alea.entier(0, 1)) { r[i] = l[i + 2]; r[i + 2] = l[i]; }
    const x = '(' + r[0] + op + r[2] + ')', y = r.length < 4 ? r[1] : '(' + r[1] + op + r[3] + ')';
    const a = C.operer(r[0], op, r[2]), b = r.length < 4 ? r[1] : C.operer(r[1], op, r[3]);
    return { expr: r.join(op), detail: [r.join(op), x + op + y, a + op + b, C.operer(a, op, b)] };
  };

  const exo = {
    id: '5N1s1ex3',
    titre: 'Successions d’additions',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: {
      vide: function (q) { return MEP.calculs.vide(q); },
      ecriture: 'Un nombre est mal écrit ! Exemples d’écritures correctes : 1\xa0250 ou 0,75.',
      zeros: 'Supprime les zéros inutiles !'
    },
    messages: { faux: function (q, r) { return MEP.calculs.faux(q, r); } },
    preparer: function (alea) {
      const C = MEP.calculs, R = alea.entier, e = C.ec, l = [];
      const plus = function (t) { l.push(question(t, '+', alea)); };
      let a = R(10, 89), b = R(10, 99), c;
      plus([e(a), e(b), e(100 * R(1, 5) - a)]);
      a = R(2, 9);
      plus([e(a), e(R(100, 999)), e(1000 * R(1, 5) - a)]);
      a = R(2, 9); b = R(10, 99);
      plus([e(a), e(b), e(10 * R(1, 9) - a), e(100 * R(1, 9) - b)]);
      do { a = 10 * R(2, 20) + R(1, 9); c = 100 * R(1, 9) - a; } while (c <= 0); // en dixièmes
      plus([e(a, 1), e(R(10, 99), 1), e(c, 1)]);
      a = 100 * R(1, 10) + R(1, 9); b = 100 * R(1, 10) + 10 * R(1, 9); // en centièmes
      plus([e(a, 2), e(b, 2), e(1000 * R(2, 4) - a, 2), e(1000 * R(2, 7) - b, 2)]);
      return C.serie(l);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne('Calcule astucieusement.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'Quand il n’y a que des additions, on peut changer l’ordre des termes et les regrouper : le résultat ne change pas. On cherche les termes dont la somme est facile.',
        ['A', ['47+65+353+15', '(47+353)+(65+15)', '400+80', '480'], '7 + 3 et 5 + 5 font 10 : on regarde les derniers chiffres.'],
        ['B', ['3,07+42,4+6,93', '(3,07+6,93)+42,4', '10+42,4', '52,4']]
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
