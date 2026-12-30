/*
 * 4N3s7ex1.js — « Valeur d’une expression »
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
    id: '4N3s7ex1',
    titre: 'Valeur d’une expression',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    essais: 2,
    get remarques() { return Object.assign({}, MEP.puissances4N3.REMARQUES_VALEUR, { vide: 'Donne la valeur de E !' }); },
    get messages() { return MEP.puissances4N3.MESSAGES_VALEUR; },
    // Une expression pour les questions 1 à 5 (x³ + mx² + n), une autre pour les questions 6 à 10 (−x⁵ + mx + n).
    preparer: function (alea) {
      let m, n;
      do { m = alea.entier(3, 9); n = alea.signe() * alea.entier(3, 9); } while (m === n);
      return { a: [-alea.entier(5, 15), alea.entier(5, 15)], b: [m, n] };
    },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, d = numero < 6, c = partie.serie[d ? 'a' : 'b'], n = c[1], N = (n < 0 ? '−' : '+') + Math.abs(n), M = Math.abs(c[0]);
      const h = numero === 4 || numero === 5 ? alea.un([[1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [4, 3], [5, 3]]) : [1, 10], s = numero === 5 || numero === 10 ? '−' : '', fraction = numero === 4 || numero === 5 || numero > 8;
      const x = fraction ? s + h[0] + '/' + h[1] : numero === 1 ? '0' : numero === 2 ? String(alea.entier(1, 5)) : numero === 3 ? '−' + alea.entier(1, 5) : ['10', '−1', '−10'][numero - 6];
      const p = P.par(x), b = fraction ? '(' + x + ')' : p, calcul = d ? b + '^(3)−' + M + '×' + b + '²' + N : '−' + b + '^(5)+' + M + '×' + p + N, l = [calcul], v = P.v;
      if (d && !fraction) l.push(v(p + '^(3)') + '−' + M + '×' + v(p + '²') + N, v(p + '^(3)') + '−' + v(M + '×' + p + '²') + N);
      else if (d) {
        const u = Number(s + '1' === '−1' ? -h[0] : h[0]), w = h[1], cube = P.n(u * u * u), q = w * w * w;
        l.push(s + h[0] * h[0] * h[0] + '/' + q + '−' + M + '×' + h[0] * h[0] + '/' + w * w + N, '(' + cube + '−' + M + '×' + h[0] * h[0] + '×' + w + N + '×' + q + ')/' + q, P.n(u * u * u - M * u * u * w + n * q) + '/' + q);
      } else {
        const y = P.par(v(p + '^(5)')), z = v(M + '×' + p), t = v('−(' + v(p + '^(5)') + ')'), zs = /^−/.test(z) ? z : '+' + z;
        if (fraction) l.push('−' + y + '+' + M + '×' + P.par(v(x)) + N);
        l.push('−' + y + zs + N, t + zs + N);
      }
      const f = P.fraction(calcul), r = MEP.divisions4N2.simple(f), fin = P.v(calcul) || r;
      return { f: f, formes: fraction, x: x, E: d ? 'x^(3)−' + M + 'x²' + N : '−x^(5)+' + M + 'x' + N, lignes: l.concat(fin).filter(function (t, i, a) { return !i || t !== a[i - 1]; }) };
    },
    consigne: function (q, champ) { return MEP.puissances4N3.corps(['Soit l’expression $E = ' + q.E + '$.', 'Donne la valeur de E pour $x = ' + q.x + '$' + (q.formes ? ' : un nombre décimal ou une fraction simplifiée.' : '.')]).concat(MEP.html('p', {}, ['E = ', champ('reponse')])); },
    verifier: function (q, r) { return MEP.puissances4N3.verifierValeur(r, q.f); },
    // Dans une forme au choix, le nombre décimal s'écrit sans espace.
    solution: function (q) { return q.formes ? (MEP.puissances4N3.v(q.f[0] + '/' + q.f[1]) || MEP.divisions4N2.simple(q.f)).replace(/ /g, '') : MEP.saisi(MEP.nb(q.f[0])); },
    autresJustes: function (q) { const s = exo.solution(q); return q.formes ? [MEP.divisions4N2.simple(q.f)].concat(MEP.puissances4N3.autresValeurs(q.f)).filter(function (t) { return t !== s; }) : []; },
    exemples: function (q) { return MEP.puissances4N3.exemplesValeur(q.f, !q.formes); },
    saisie: function (q) { return q.formes ? { type: 'deroulement:forme', formes: MEP.puissances4N3.FORMES } : { type: 'champs', touches: '1234567890'.split('').concat(',', '−', ' '), max: 9 }; },
    explication: function (q) { return ['On remplace x par ' , MEP.formule(q.x), ', puis on calcule les puissances, les multiplications et enfin les additions et les soustractions :', MEP.lignesFormules(q.lignes.map(function (t, i) { return [i ? '' : 'E', t]; }))]; },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p('On remplace x par sa valeur, entre parenthèses si elle est négative ou si c’est une fraction. Ensuite : les puissances, puis les multiplications, enfin les additions et les soustractions.'), P.p('Exemple : $K = −x^(3)+5x²+6$ pour $x = −3$.'),
        MEP.lignesFormules([['K', '−(−3)^(3)+5×(−3)²+6'], ['', '−(−27)+5×9+6'], ['', '27+45+6'], ['', '78']]),
        P.liste(['Pour tout entier naturel n non nul, $0^(n) = 0$.', '$(−1)^(n)$ est égal à 1 si n est pair et à −1 si n est impair.', '$(2/7)² = 2/7×2/7 = 4/49$ : l’exposant porte sur le numérateur et sur le dénominateur.', 'Dans $−x^(3)$, l’exposant ne porte que sur x : on calcule le cube, puis on prend son opposé.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
