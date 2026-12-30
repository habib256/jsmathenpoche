/*
 * 3N3s3ex4.js — « Carrés de quotients »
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
    id: '3N3s3ex4',
    titre: 'Carrés de quotients',
    essais: 2,
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', oubli: 'Faux ! Élève aussi au carré le nombre écrit devant le radical !' },
    // (n√x / d√y)² ; x et y valent 1 quand il n'y a pas de radical.
    tirer: function (numero, alea) {
      const R = MEP.racines3N3, e = function () { return alea.entier(2, 9); }, neg = [2, 4, 6, 8, 10].indexOf(numero) >= 0;
      const q = R.jusqua(function () {
        return numero === 1 || numero === 4 ? { n: 1, x: e(), d: e(), y: 1 } : numero < 4 ? { n: e(), x: 1, d: 1, y: e() } : numero < 7 ? { n: e(), x: e(), d: e(), y: 1 } : numero < 9 ? { n: e(), x: 1, d: e(), y: e() } : { n: e(), x: e(), d: e(), y: e() };
      }, function (t) {
        const haut = t.n * t.n * t.x, bas = t.d * t.d * t.y;
        if (t.x > 1 && R.racine(t.x) || t.y > 1 && R.racine(t.y)) return false;
        return numero > 8 ? t.n !== t.d && t.x !== t.y && haut % bas !== 0 : R.pgcd(haut, bas) === 1;
      });
      return Object.assign(q, { rang: numero, neg: neg });
    },
    decrire: function (q) {
      const R = MEP.racines3N3, s = String, m = q.neg ? '−' : '', haut = q.n * q.n * q.x, bas = q.d * q.d * q.y, P = function (n, x) { return x === 1 ? s(n) : (n === 1 ? '' : n) + '√' + x; };
      const C = function (n, x) { return x === 1 ? n + '²' : n === 1 ? '(√' + x + ')²' : n + '²×(√' + x + ')²'; }, D = function (n, x) { return x === 1 ? s(n * n) : n === 1 ? s(x) : n * n + '×' + x; };
      const e = '((' + m + P(q.n, q.x) + ')/(' + P(q.d, q.y) + '))²', f = haut + '/' + bas, simple = R.fraction(haut, bas);
      const F = { v: simple, t: 'f', signe: true, max: 9, e: 'Résultat' }, N = function (v, t, signe) { return { v: v, max: 3, signe: signe, e: t }; };
      const d = { enonce: ['Complète :'], cor: ['Le carré d’un quotient est le quotient des carrés' + (m ? ', et le carré d’un nombre négatif est positif' : '') + ' :', '$' + e + ' = (' + C(q.n, q.x) + ')/(' + C(q.d, q.y) + ')' + (q.rang > 4 ? ' = (' + D(q.n, q.x) + ')/(' + D(q.d, q.y) + ')' : '') + ' = ' + f + (simple === f ? '' : ' = ' + simple) + '$.'] };
      if (q.rang > 4) {
        d.enonce.push('$' + e + ' = {r}$', 'Écris une fraction avec la touche $a/b$.');
        d.att = { r: F };
        const sans = (q.n * q.x) + '/' + (q.d * q.y); // le nombre devant le radical n'a pas été élevé au carré
        d.special = function (r) { return MEP.comparerFractions(r.r, sans, { forme: 'libre' }) === 'juste' ? 'oubli' : ''; };
        if (q.n * q.x * bas !== haut * q.d * q.y) d.exemples = [[{ r: sans }, 'oubli']];
      } else if (q.y === 1) { // (√a / b)²
        d.enonce.push('$' + e + ' = (' + (m ? '(−√{h})²' : '(√{h})²') + ')/(({b})²) = {r}$');
        d.att = { h: N(q.x, 'Nombre sous le radical'), b: N(q.d, 'Dénominateur élevé au carré', true), r: F };
        d.accepte = function (r) { return r.h === s(q.x) && r.b.replace('−', '') === s(q.d) && R.codeDe(r.r, F) === 'juste'; };
        d.autres = [{ b: '−' + q.d }];
      } else { // (a / √b)²
        d.enonce.push('$' + e + ' = (({h})²)/((√{b})²) = {r}$');
        d.att = { h: N(m + q.n, 'Numérateur élevé au carré', true), b: N(q.y, 'Nombre sous le radical'), r: F };
        d.accepte = function (r) { return r.h.replace('−', '') === s(q.n) && r.b === s(q.y) && R.codeDe(r.r, F) === 'juste'; };
        d.autres = [{ h: (m ? '' : '−') + q.n }];
      }
      return d;
    },
    temps: function (q) {
      const R = MEP.racines3N3, a = (q.neg ? '−' : '') + q.n;
      return [R.temps(exo.decrire(q)), { si: function (x, reponses) { return (q.rang === 2 || q.rang === 3) && !!reponses[0] && reponses[0].h !== a; }, observer: true,
        consigne: function () { return R.ps(['J’attendais plutôt $' + a + '$ au numérateur, mais c’est correct : $(−' + q.n + ')² = ' + q.n + '²$.']); } }];
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Le carré d’un quotient est le quotient des carrés : $(a/b)² = a²/b²$. Et si $a$ est un nombre positif, $(√a)² = a$.', 'Exemples : $((√(11))/(12))² = (√(11))²/12² = 11/144$.', '$((−10√3)/(11))² = ((−10)²×(√3)²)/(11²) = (100×3)/121 = 300/121$.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
