/*
 * 5N1s3ex4.js — « Calculer astucieusement »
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
    id: '5N1s3ex4',
    titre: 'Calculer astucieusement',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: {
      vide: function (q) { return MEP.calculs.vide(q); },
      ecriture: 'Un nombre est mal écrit ! Exemples d’écritures correctes : 1\xa0250 ou 0,75.',
      zeros: 'Supprime les zéros inutiles !'
    },
    messages: { faux: function (q, r) { return MEP.calculs.faux(q, r); } },
    preparer: function (alea) {
      const C = MEP.calculs, R = alea.entier;
      const produit = function (k, x, droite) { return droite ? x + '×' + k : k + '×' + x; };
      const question = function (lignes) { return { expr: lignes[0], detail: lignes }; };
      const developper = function (k, a, signe, b) { // k × (a ± b), a : 10 ou 100
        const droite = R(0, 1), x = signe === '+' ? a + b : a - b, p = '(' + a + signe + b + ')';
        return question([produit(k, x, droite), produit(k, p, droite), produit(k, a, droite) + signe + produit(k, b, droite), k * a + signe + k * b, C.ec(k * x)]);
      };
      const factoriser = function (k, termes, signes, total) { // k × t0 ± k × t1 …
        const n = termes.length;
        let droites = termes.map(function () { return R(0, 1); });
        if (n === 3 && droites[0] + droites[1] + droites[2] > 1) droites = [1, 1, 1];
        const joindre = function (l) { return l.reduce(function (a, t, i) { return a + (i ? signes[i - 1] : '') + t; }, ''); };
        return question([joindre(termes.map(function (t, i) { return produit(k, t, droites[i]); })), k + '×(' + joindre(termes) + ')', k + '×' + total, C.ec(k * total)]);
      };
      const k = function () { return 10 * R(2, 8) + R(1, 9); };
      const autour = function (total, e) { return R(0, 1) ? factoriser(k(), [total + e, e], ['−'], total) : factoriser(k(), [total - e, e], ['+'], total); };
      const l = alea.melange([1, 2, 3, 4, 5, 6, 7, 8]).concat(alea.melange([9, 10])).map(function (n) {
        let d, u, e, f, droite, q;
        switch (n) {
          case 1: do { d = R(2, 9); u = R(1, 9); } while (d >= u); return developper(10 * d + u, 10, '−', 1);
          case 2: d = R(2, 8); return developper(10 * d + R(1, 9 - d), 10, '+', 1);
          case 3: return developper(k(), 100, '−', 1);
          case 4: return developper(k(), 100, '+', 1);
          case 5: do { d = 10 * R(1, 4) + R(1, 9); u = R(1, 2); } while (d * u >= 100); return developper(d, 100, alea.un(['+', '−']), u);
          case 6: return autour(100, R(1, 19));
          case 7: return autour(1000, R(1, 19));
          case 8: return autour(10, R(3, 7));
          case 9: e = R(3, 19); f = R(3, 19); return R(0, 1) ? factoriser(k(), [100 + e, e + f, f], ['−', '+'], 100) : factoriser(k(), [100 - e, e + f, f], ['+', '−'], 100);
          default: // 45 × 101 − 45 : le dernier terme est 45 × 1
            d = k(); u = alea.un([1, -1]); e = u > 0 ? '−' : '+'; droite = R(0, 1); q = produit(d, 100 + u, droite) + e + d;
            return question([q, q + '×1', d + '×(' + (100 + u) + e + '1)', d + '×100', C.ec(d * 100)]);
        }
      });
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
        'On peut développer ou factoriser pour obtenir des calculs plus simples :',
        '• k × (a + b) = k × a + k × b',
        '• k × (a − b) = k × a − k × b',
        ['A', ['48×1002', '48×(1000+2)', '48×1000+48×2', '48000+96', '48096'], '1 002 est proche de 1 000 : on développe.'],
        ['B', ['79×822−79×821,9', '79×(822−821,9)', '79×0,1', '7,9'], 'Il y a un facteur commun, 79 : on factorise.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
