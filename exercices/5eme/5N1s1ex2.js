/*
 * 5N1s1ex2.js — « Calculs et parenthèses (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '5N1s1ex2',
    titre: 'Calculs et parenthèses (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: {
      vide: function (q) { return MEP.calculs.vide(q); },
      incomplet: 'Réponse incomplète !',
      ecriture: 'Un nombre est mal écrit ! Exemples d’écritures correctes : 1\xa0250 ou 0,75.',
      zeros: 'Supprime les zéros inutiles !'
    },
    messages: { faux: function (q, r) { return MEP.calculs.faux(q, r); } },
    preparer: function (alea) {
      const C = MEP.calculs, R = alea.entier, l = [];
      let a = R(1, 9), b = R(1, 9), d = R(1, 9), c = d + R(1, 9), e;
      const s = C.ec(a + b), t = C.ec(c - d), p = C.ec((a + b) * (c - d));
      l.push({ expr: '(' + a + '+' + b + ')×(' + c + '−' + d + ')', lignes: ['{n1}×{n2}', '{n3}'], sol: { n1: s, n2: t, n3: p }, autres: s === t ? [] : [{ n1: t, n2: s, n3: p }] });
      a = R(1, 9); b = R(2, 9); d = R(2, 9); c = R(2, 10);
      l.push({ expr: a + '+[' + b + '×(' + c * d + '÷' + d + ')]', lignes: [a + '+[' + b + '×{n1}]', a + '+{n2}', '{n3}'], sol: { n1: C.ec(c), n2: C.ec(b * c), n3: C.ec(a + b * c) } });
      do { b = R(2, 10); a = b + R(1, 10); c = R(2, 9); d = R(1, 10); e = R(1, 10); } while (d + e >= (a - b) * c);
      l.push('[(' + a + '−' + b + ')×' + c + ']−(' + d + '+' + e + ')');
      do { a = R(2, 10); b = R(1, 10); c = R(2, 9); d = R(1, 10); e = R(1, 10); } while (d >= a * (b + c));
      l.push('[(' + a + '×(' + b + '+' + c + '))−' + d + ']×' + e);
      b = R(2, 7); a = b + R(1, 8); c = R(2, 7); d = R(2, 7); e = R(2, 9);
      l.push('[(' + a + '−' + b + ')×' + c + ']×[' + d + '×(' + e * R(2, 9) + '÷' + e + ')]');
      return C.serie(l);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne(q.sol.n1 ? 'Complète le calcul ci-dessous.' : 'Effectue le calcul ci-dessous. Écris les calculs intermédiaires au brouillon.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    autresJustes: function (q) { return MEP.calculs.autresJustes(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'On commence par les calculs entre parenthèses. S’il y a plusieurs paires de parenthèses, on commence par les plus intérieures. Les crochets jouent le même rôle que les parenthèses : ils aident à les distinguer.',
        ['A', '29−(5×(3+2))', 'On calcule d’abord 3 + 2, puis le produit, puis la différence.'],
        ['B', '[17−(4+1)]×(3+22)', '4 + 1 et 3 + 22 sont dans des parenthèses séparées : on peut les calculer en même temps.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
