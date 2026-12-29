/*
 * 5N1s2ex6.js — « Calculer dans l’ordre (× et ÷) »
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
    id: '5N1s2ex6',
    titre: 'Calculer dans l’ordre (× et ÷)',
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
      const C = MEP.calculs, R = alea.entier, d = C.demi, l = [];
      const FACTEURS = ['0,1', '0,2', '0,5', '2', '5', '10'];
      let a, b = R(2, 10), c, e, f, x = R(2, 10);
      a = b * x; c = R(2, 10);
      const s = [C.ec(x), C.ec(c), C.ec(x * c)];
      l.push({ expr: a + '÷' + b + '×' + c, lignes: ['{n1}×{n2}', '{n3}'], sol: { n1: s[0], n2: s[1], n3: s[2] }, autres: x === c ? [] : [{ n1: s[1], n2: s[0], n3: s[2] }] });
      c = R(2, 10); b = R(2, 10); x = R(2, 10);
      // 40 ÷ 2 ÷ 4 : 20 ÷ 4, mais aussi 10 ÷ 2 ou 40 ÷ 8, égalités vraies elles aussi.
      const total = C.ec(x), divisions = [[c * x, c], [b * x, b], [b * c * x, b * c]].map(function (t) { return { n1: C.ec(t[0]), n2: C.ec(t[1]), n3: total }; });
      if (b === c) divisions.splice(1, 1);
      l.push({ expr: b * c * x + '÷' + b + '÷' + c, lignes: ['{n1}÷{n2}', '{n3}'], sol: divisions[0], autres: divisions.slice(1) });
      const debut = function () { // a × b ÷ c, avec un seul chiffre après la virgule
        a = R(2, 10); b = R(3, 10);
        do c = R(2, 9); while (10 * a * b % c);
        return a + '×' + b + '÷' + c + '×' + R(2, 10);
      };
      let forme = R(0, 2);
      for (let n = 3; n < 5; n++) {
        if (forme === 0) l.push(debut());
        else if (forme === 1) { c = 2 * R(1, 5); b = R(2, 10); l.push(b * c * R(2, 10) + '÷' + b + '÷' + c + '×' + d(R(1, 11))); }
        else { b = R(1, 6); l.push(d(b * R(1, 8)) + '÷' + b + '×' + R(2, 10) + '÷' + alea.un([2, 5])); }
        forme = (forme + R(1, 2)) % 3;
      }
      forme = R(0, 2);
      if (forme === 0) l.push(debut() + '÷' + alea.un(FACTEURS));
      else if (forme === 1) l.push(R(2, 7) + '×' + R(1, 6) + '÷' + alea.un(FACTEURS) + '×' + R(1, 5) + '÷' + alea.un([2, 5, 10]));
      else { b = R(1, 9); e = R(2, 10); f = alea.un([2, 5]); l.push(b * R(1, 10) + '÷' + b + '×' + e + '÷' + f + '×' + alea.un(['0,1', '0,2', '0,5'])); }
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
        'Dans un calcul sans parenthèses où il n’y a que des multiplications et des divisions, on calcule de gauche à droite.',
        ['A', '297÷33×7÷18', 'On commence par le calcul le plus à gauche : 297 ÷ 33.'],
        ['B', '14×4,8÷35÷5', 'La multiplication est à gauche : on commence par elle.'],
        'Pour diviser par 0,1, on multiplie par 10. Pour diviser par 0,5, on multiplie par 2.'
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
