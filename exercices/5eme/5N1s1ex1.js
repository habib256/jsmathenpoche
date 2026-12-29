/*
 * 5N1s1ex1.js — « Calculs et parenthèses »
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
    id: '5N1s1ex1',
    titre: 'Calculs et parenthèses',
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
      const deux = function (x, y) { if (R(0, 1)) l.push(x, y); else l.push(y, x); };
      let a = R(1, 9), b = R(1, 10 - a), c = R(1, 9);
      deux({ expr: '(' + a + '+' + b + ')×' + c, lignes: ['{n1}×' + c, '{n2}'], sol: { n1: C.ec(a + b), n2: C.ec((a + b) * c) } },
        { expr: a + '+(' + b + '×' + c + ')', lignes: [a + '+{n1}', '{n2}'], sol: { n1: C.ec(b * c), n2: C.ec(a + b * c) } });
      do { a = R(2, 10); b = R(1, 10); c = R(1, 10); } while (b <= c);
      deux(a + '×(' + b + '−' + c + ')', '(' + a + '×' + b + ')−' + c);
      do { c = R(1, 7); b = c + R(1, 3); a = (b - c) * b * R(1, 4); } while (a / b <= c);
      deux(a + '÷(' + b + '−' + c + ')', '(' + a + '÷' + b + ')−' + c);
      b = R(2, 9); c = R(1, 9); a = b + c + R(1, 10);
      deux(a + '−(' + b + '+' + c + ')', '(' + a + '−' + b + ')+' + c);
      do { b = R(2, 7); c = R(1, 6); a = b * c * R(2, 4); } while (a >= 100 || a / b >= 11);
      deux(a + '÷(' + b + '×' + c + ')', '(' + a + '÷' + b + ')×' + c);
      return C.serie(l);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne(q.sol.n1 ? 'Complète le calcul ci-dessous.' : 'Effectue mentalement le calcul ci-dessous.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    autresJustes: function (q) { return MEP.calculs.autresJustes(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'Dans un calcul, on commence par les calculs entre parenthèses : ils sont prioritaires.',
        ['A', '12+(3×20)', 'On calcule d’abord 3 × 20, puis on termine.'],
        ['B', '(12+3)×20', 'Ici, on calcule d’abord 12 + 3.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
