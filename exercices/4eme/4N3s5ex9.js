/*
 * 4N3s5ex9.js — « Calculs astucieux »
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
    id: '4N3s5ex9',
    titre: 'Calculs astucieux',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const R = MEP.reglesPuissances, e = function (a, b) { return alea.entier(a, b); }, pu = R.pu, nom = 'ABCDE'[numero - 1];
      // v × 10^k est le dernier nombre du calcul ; r : exposant des puissances.
      const kr = function (k1, k2, r1, r2, refuser) { return R.tant(function () { return [e(k1, k2), e(r1, r2)]; }, function (x) { return refuser(x[0], x[1]); }); };
      const fin = function (calcul, lignes, v, k) { return { genre: 'cases', corps: ['Calcule astucieusement et donne l’écriture décimale du résultat :', '$' + nom + ' = ' + calcul + '$', '$' + nom + ' = {reponse}$'], t: { reponse: R.ecrire(v, k) }, decimales: ['reponse'], plus: ', ', max: 14, expl: lignes.map(function (t) { return '=' + nom + ' = ' + t; }) }; };
      let v = e(11, 99);
      if (numero < 3) {
        const x = numero === 1 ? kr(-3, 0, 2, 6, function (k, r) { return k + r >= 3; }) : kr(-1, 2, -6, -2, function (k, r) { return k + r <= -4; }), a = alea.melange([2, 5]), N = R.ecrire(v, x[0]), r = x[1];
        return fin(pu(a[0], r) + '×' + pu(a[1], r) + '×' + N, ['(' + a.join('×') + ')^(' + R.n(r) + ')×' + N, pu(10, r) + '×' + N, R.ecrire('1', r) + '×' + N, R.ecrire(v, x[0] + r)], v, x[0] + r);
      }
      if (numero === 3) {
        const g = e(0, 2), x = [kr(-3, 0, 3, 7, function (k, r) { return k + r >= 3; }), kr(0, 3, 3, 6, function () { return false; }), kr(-1, 2, -6, -2, function (k, r) { return k + r <= -4; })][g], c = e(2, 9), h = g === 1 ? c : 10 * c, b = g === 1 ? 10 * c : c, r = x[1], N = R.ecrire(v, x[0]), t = g === 1 ? -r : r;
        return fin('(' + N + '×' + pu(h, r) + ')/(' + pu(b, r) + ')', ['(' + h + '/' + b + ')^(' + R.n(r) + ')×' + N, pu(g === 1 ? '0,1' : '10', r) + '×' + N, R.ecrire('1', t) + '×' + N, R.ecrire(v, x[0] + t)], v, x[0] + t);
      }
      // Les deux exposants diffèrent de 1 : on met un facteur 2 ou 5 de côté.
      const x = numero === 4 ? kr(-2, 1, 3, 5, function (k, r) { return k + r >= 5; }) : kr(-1, 3, -6, -1, function (k, r) { return k + r <= -5; }), a = alea.melange([2, 5]), r = x[1], r2 = r + alea.signe(), m = Math.min(r, r2), seul = r2 > r ? a[1] : a[0];
      // Question 4 : nombre non multiple de 5 s'il reste un facteur 2 ; question 5 : s'il reste un facteur 5.
      if (seul === (numero === 4 ? 2 : 5)) v = R.tant(function () { return e(3, 49); }, function (y) { return y % 5 === 0; });
      else v = 5 * alea.un([3, 5, 7, 9]);
      const N = R.ecrire(v, x[0]);
      return fin(pu(a[0], r) + '×' + pu(a[1], r2) + '×' + N, [pu(a[0], m) + '×' + pu(a[1], m) + '×' + seul + '×' + N, '(' + a.join('×') + ')^(' + R.n(m) + ')×' + seul + '×' + N, R.ecrire('1', m) + '×' + R.ecrire(seul * v, x[0]), R.ecrire(seul * v, x[0] + m)], seul * v, x[0] + m);
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      zone.append.apply(zone, R.corps(['On regroupe les puissances qui ont le même exposant : $a^(n)×b^(n) = (a×b)^(n)$ et $(a^(n))/(b^(n)) = (a/b)^(n)$.', 'Exemples :', '=4^(3)×25^(3)×7 = (4×25)^(3)×7 = 100^(3)×7 = 7 000 000', '=(9×60^(2))/(6^(2)) = 9×(60/6)^(2) = 9×10^(2) = 900', 'Si les exposants sont différents, on met un facteur de côté :', '=4^(3)×25^(4) = 4^(3)×25^(3)×25 = (4×25)^(3)×25 = 100^(3)×25 = 25 000 000', 'Avec un exposant négatif : $10^(−2) = 0,01$ et $0,1^(2) = 0,01$.']));
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
