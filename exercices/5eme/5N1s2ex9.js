/*
 * 5N1s2ex9.js — « Synthèse (niveau 1) »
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
    id: '5N1s2ex9',
    titre: 'Synthèse (niveau 1)',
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
      const C = MEP.calculs, R = alea.entier, l = [];
      let a, b, c, d, e, f;
      if (R(0, 1)) { e = R(2, 9); l.push(R(10, 40) + '+' + R(2, 9) + '×' + R(2, 9) + '−' + e * R(2, 9) + '÷' + e); }
      else { b = R(2, 7); c = R(2, 7); e = R(2, 9); l.push(b * c + R(1, 10) + '−' + b + '×' + c + '+' + e * R(2, 9) + '÷' + e); }
      b = R(2, 9); d = R(1, 9); c = d + R(2, 9);
      l.push(R(0, 1) ? R(2, 10) + '+' + b + '×(' + c + '−' + d + ')' : b * (c - d) + R(1, 13) + '−' + b + '×(' + c + '−' + d + ')');
      const signe = alea.un(['+', '−']);
      e = R(1, 10);
      if (R(0, 1)) {
        do { d = R(1, 8); b = R(2, 6); c = R(2, 6); } while (b * c <= d);
        a = b * c - d + (signe === '−' ? e : 0) + R(0, 10);
        l.push(a + '−(' + b + '×' + c + '−' + d + ')' + signe + e);
      } else {
        d = signe === '+' ? R(2, 8) : R(2, 6); c = R(1, signe === '+' ? 5 : 4); f = R(1, 5);
        a = f + (signe === '−' ? e : 0) + R(0, 10);
        l.push(a + '−(' + (c * d + f) + '−' + c + '×' + d + ')' + signe + e);
      }
      if (R(0, 1)) {
        do { d = R(1, 4); c = d + R(1, 5); f = R(3, 10); } while (c * f % (c - d) || f <= d);
        l.push((f - d) * R(1, 6) + '÷(' + c * f + '÷' + c + '−' + d + ')×' + R(2, 5));
      } else {
        d = R(2, 9); f = R(2, 9); b = R(1, 10);
        l.push(b * R(1, 6) + '÷(' + (f + b) + '−' + d * f + '÷' + d + ')×' + C.ec(R(1, 5), 1));
      }
      if (R(0, 1)) {
        c = R(2, 5); b = c * R(2, 5);
        do a = R(10, 50); while (a <= b || (a - b) % c);
        l.push({ expr: '(' + a + '−' + b + ')÷' + c + '+' + a + '−' + b + '÷' + c, vue: [[a + '−' + b, String(c)], '+' + a + '−', [String(b), String(c)]] });
      } else {
        f = R(4, 9); e = f * R(3, 9); d = R(2, 5); c = R(1, 9);
        do b = R(2, 9); while (d * b + c <= 10);
        do a = b + R(5, 20); while (a <= 9);
        l.push({ expr: a + '−(' + (d * b + c) + '−' + c + ')÷' + d + '+' + e + '÷' + f, vue: [a + '−', [d * b + c + '−' + c, String(d)], '+', [String(e), String(f)]] });
      }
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
        ['A', '18−(35−6×5)×2+13', 'Dans les parenthèses, on calcule d’abord le produit 6 × 5.'],
        'Avec un trait de fraction, on calcule d’abord le numérateur et le dénominateur : le trait remplace des parenthèses. Par exemple, le quotient de 21 + 15 par 9 s’écrit en ligne (21 + 15) ÷ 9.',
        ['B', '50−(21+15)÷9']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
