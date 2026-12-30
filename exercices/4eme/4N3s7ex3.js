/*
 * 4N3s7ex3.js — « Produits, quotients et puissances »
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
    id: '4N3s7ex3',
    titre: 'Produits, quotients et puissances',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut compléter les deux cases !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', virgule: 'La réponse attendue est une fraction : écris deux nombres entiers !', denominateur_nul: 'Tu ne peux pas diviser par 0 !', simplifier: 'Simplifie ta fraction !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3, X = E.ecrire, D = E.dix, z = function (a, b) { return alea.signe() * alea.entier(a, b); }, f = function (a, b) { return '(' + a + ')/(' + b + ')'; };
      const q = E.chercher(function () {
        let p, x, l, N, B, k;
        if (numero < 3) {
          p = [alea.entier(-1, 1), alea.entier(5, 9)];
          p.push(numero === 1 ? p[1] - alea.entier(1, 2) : p[0] + p[1] + alea.entier(1, 2));
          const n = numero === 1 ? [alea.entier(2, 9), alea.un([3, 6, 7, 9])] : [alea.entier(2, 19), alea.entier(2, 9)], s = p[0] + p[1] - p[2];
          if (numero === 1 && s !== 1 && s !== 2 || numero === 2 && n[0] === 10) return null;
          N = E.v(n[0], p[0]); B = String(n[1]); k = p[1] - p[2]; x = f(X(N, p[1]), X(B, p[2])); l = N + '/' + B + '×' + f(D(p[1]), D(p[2]));
        } else if (numero === 3) {
          p = [alea.entier(-2, 1), z(3, 9), z(3, 9)]; p.push(p[0] + p[1] + p[2] - alea.entier(1, 2));
          if (p[3] === 1 || p[3] === 0) return null;
          const a = String(alea.entier(2, 7)), b = E.v(alea.entier(2, 6), p[0]);
          N = P.v(a + '×' + b); B = String(alea.entier(3, 19)); k = p[1] + p[2] - p[3]; x = f(X(a, p[1]) + '×' + X(b, p[2]), X(B, p[3])); l = f(a + '×' + b, B) + '×' + f(D(p[1]) + '×' + D(p[2]), D(p[3]));
        } else if (numero === 4) {
          p = [alea.entier(-2, 1), z(2, 9), z(2, 9)]; p.push(p[1] - p[2] - p[0] + alea.entier(1, 2));
          if (p[3] === 1 || p[3] === 0) return null;
          const a = E.v(alea.entier(2, 5), p[0]), b = String(alea.entier(2, 6));
          N = String(alea.entier(2, 9)); B = P.v(a + '×' + b); k = p[1] - p[2] - p[3]; x = f(X(N, p[1]), X(a, p[2]) + '×' + X(b, p[3])); l = f(N, a + '×' + b) + '×' + f(D(p[1]), D(p[2]) + '×' + D(p[3]));
        } else {
          p = [alea.entier(-1, 1), z(2, 5), alea.un([-1, -2, 2])]; p.push(p[1] * p[2] - p[0] + alea.signe());
          if (p[3] === 1 || p[3] === 0) return null;
          const a = String(p[2] === 2 ? alea.entier(2, 7) : alea.un(p[2] === -1 ? [2, 4, 5] : [2, 5])), e = P.n(p[2]);
          N = P.v(a + '^(' + e + ')'); B = E.v(alea.entier(2, 9), p[0]); k = p[1] * p[2] - p[3]; x = f('(' + X(a, p[1]) + ')^(' + e + ')', X(B, p[3])); l = f(a + '^(' + e + ')×10^(' + P.n(p[1]) + '×' + P.par(e) + ')', X(B, p[3]));
        }
        const s = P.fraction(x);
        return s[1] === 1 || s[0] > 999 || s[1] > 999 && numero > 3 ? null : { nom: 'ABCDE'[numero - 1], x: x, f: s, detail: [l].concat(E.versFraction(N, B, k, s)) };
      }, function (t) { return t; });
      return q;
    },
    examiner: function (q, r) {
      const x = MEP.puissances4N3.controler(r, { num: String(q.f[0]), den: String(q.f[1]) });
      if (x.code !== 'juste' && x.code !== 'faux') return x;
      if (/,/.test(r.num + r.den)) return { code: 'virgule', fautes: ['num', 'den'].filter(function (k) { return /,/.test(r[k]); }) };
      const n = MEP.nb(r.num), d = MEP.nb(r.den);
      if (!d.signe()) return { code: 'denominateur_nul', fautes: ['den'] };
      if (x.code === 'juste') return x;
      return n.fois(q.f[1]).egale(d.fois(q.f[0])) ? { code: 'simplifier', fautes: [] } : { code: 'e' + x.fautes.length, fautes: x.fautes };
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) { return { num: MEP.saisi(MEP.nb(q.f[0])), den: MEP.saisi(MEP.nb(q.f[1])) }; },
    exemples: function (q) { const n = q.f[0], d = q.f[1], c = function (a, b) { return { num: String(a), den: String(b) }; }; return [[c(n + 1, d), 'e1'], [c(n, d + 1), 'e1'], [c(n + 1, d + 2), (n + 1) * d === n * (d + 2) ? 'simplifier' : 'e2'], [c(3 * n, 3 * d), 'simplifier'], [c(n, 0), 'denominateur_nul'], [c(n, ''), 'incomplet'], [c('0' + n, d), 'zeros'], [c('0,5', d), 'virgule'], [c('5,', d), 'ecriture']]; },
    consigne: function (q, champ) { return MEP.puissances4N3.corps(['Calcule et donne le résultat sous la forme d’une fraction simplifiée :']).concat(MEP.lignesFormules([[q.nom, q.x], ['', '{num}/{den}']], champ)); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', ' '), max: 6, champs: { num: { etiquette: 'Numérateur' }, den: { etiquette: 'Dénominateur' } } },
    explication: function (q) { return ['On regroupe d’un côté les puissances de 10, de l’autre les autres nombres :', MEP.lignesFormules([[q.nom, q.x]].concat(q.detail.map(function (t) { return ['', t]; })))]; },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p('On regroupe les puissances de 10 et on applique les règles :'), P.liste(['$10^(m)×10^(n) = 10^(m+n)$', '$(10^(m))/(10^(n)) = 10^(m−n)$', '$(a×10^(m))^(n) = a^(n)×10^(m×n)$']), P.p('Exemple :'),
        MEP.lignesFormules([['K', '(7×10^(6))/(2×10^(−3)×4×10^(11))'], ['', '7/(2×4)×(10^(6))/(10^(−3)×10^(11))', 'on regroupe'], ['', '7/8×10^(6−8)'], ['', '7/8×10^(−2)'], ['', '7/(8×100)'], ['', '7/800']]),
        P.p('Si le numérateur ou le dénominateur est un nombre à virgule, multiplie les deux par 10, 100… pour obtenir des nombres entiers. Vérifie enfin que la fraction est simplifiée.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
