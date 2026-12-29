/*
 * 5N1s2ex10.js — « Synthèse (niveau 2) »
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
    id: '5N1s2ex10',
    titre: 'Synthèse (niveau 2)',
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
      const C = MEP.calculs, R = alea.entier, demi = C.demi, l = [];
      let a, b, c, d, e, f, g, x;
      // 1. un nombre × (…) − un nombre ; k et g sont comptés en moitiés
      let k;
      do { e = R(2, 9); f = R(2, 9); } while (e * f >= 40);
      if (R(0, 1)) {
        do { g = R(1, 10); d = R(1, 5); c = R(2, 5); x = R(5, 9); k = alea.un([1, 3]); } while (k * (x - d + e * f) <= g);
        l.push(demi(k) + '×(' + c * x + '÷' + c + '−' + d + '+' + e + '×' + f + ')−' + demi(g));
      } else {
        g = R(1, 10); d = R(2, 6); c = R(2, 5); b = d * c + R(2, 5) * d;
        do k = R(1, 6); while (k === 2 || k * (b - c + e * f) <= g);
        l.push(demi(k) + '×(' + b + '−' + d * c + '÷' + d + '+' + e + '×' + f + ')−' + demi(g));
      }
      // 2. un nombre − […] ± un nombre
      g = R(1, 10);
      if (R(0, 1)) {
        f = R(1, 9); e = R(2, 9); d = R(2, 9); x = R(2, 10);
        do b = R(2, 7); while (b * x < f);
        a = 2 * (b * x - f) + R(1, 10);
        l.push(demi(a) + '−[' + b + '×(' + (d * e + x) + '−' + d + '×' + e + ')−' + f + ']+' + demi(g));
      } else {
        f = R(2, 7); e = R(2, 7); const reste = R(1, 8);
        do { x = R(2, 9); c = R(2, 9); a = 2 * (c * x) + g + R(1, 10); } while (a - 2 * reste - g <= 0);
        b = c * x + reste;
        l.push(demi(a) + '−[' + b + '−' + c + '×(' + (e * f + x) + '−' + e + '×' + f + ')]−' + demi(g));
      }
      // 3. un nombre − [… ÷ (…) × … − …]
      g = R(1, 5); f = R(2, 9);
      let dedans, y;
      if (R(0, 1)) {
        e = R(1, 4); d = e + R(2, 5);
        do x = R(2, 7); while (x <= e);
        x -= e;
        dedans = '(' + d * (x + e) + '÷' + d + '−' + e + ')';
        do y = R(2, 6); while (y * f <= g);
      } else {
        e = R(2, 5); const q = R(2, 5), c3 = e * q + e * R(2, 5);
        x = c3 - q;
        dedans = '(' + c3 + '−' + e * q + '÷' + e + ')';
        do y = R(2, 7); while (y * f <= g);
      }
      l.push(demi(2 * (y * f - g) + R(1, 10)) + '−[' + x * y + '÷' + dedans + '×' + f + '−' + g + ']');
      // 4. entiers, trois niveaux de priorité
      if (R(0, 1)) {
        g = R(1, 10); d = R(2, 6);
        do { f = R(2, 9); c = R(2, 9); } while (c <= f);
        b = R(2, 5);
        l.push((c - f + g) * b + R(1, 10) + '−' + b + '×[(' + c + '×' + d + '−' + d + '×' + f + ')÷' + d + '+' + g + ']');
      } else {
        do { f = R(2, 9); e = R(2, 9); } while (e <= f + 1);
        d = (e - f) * R(2, 9); c = d + (e - f) * R(2, 5);
        do { a = R(1, 9); b = R(1, 9); } while (a <= b + 1);
        l.push('(' + a + '−' + b + ')×[' + c + '−' + d + '÷(' + e + '−' + f + ')+' + R(5, 9) + ']−' + R(1, 9));
      }
      // 5. avec un trait de fraction
      d = R(2, 9); a = R(2, 9); b = R(2, 9);
      do { e = R(2, 9); c = R(2, 9); } while (c <= e + 1);
      const haut = d + '×' + c + '−' + d + '×' + e + '+' + d;
      l.push({ expr: a + '+' + b + '×[(' + haut + ')÷' + d + '−1]', vue: [a + '+' + b + '×', '(', [haut, String(d)], '−1', ')'] });
      return C.serie(l);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne('Effectue le calcul ci-dessous. Écris les étapes au brouillon.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'On commence par les parenthèses les plus intérieures. Ensuite, les multiplications et les divisions se font avant les additions et les soustractions. Enfin, on calcule de gauche à droite.',
        ['A', '18−[35−(3+2)×4]÷3+13', 'On calcule d’abord 3 + 2, puis le produit dans les crochets.'],
        'Avec un trait de fraction, on calcule d’abord le numérateur et le dénominateur : le trait remplace des parenthèses. Par exemple, le quotient de 21 + 15 par 9 s’écrit en ligne (21 + 15) ÷ 9.',
        ['B', '50−(21+15)÷9']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
