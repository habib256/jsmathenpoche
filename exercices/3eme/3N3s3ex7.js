/*
 * 3N3s3ex7.js — « Radicaux et quotients »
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
    id: '3N3s3ex7',
    titre: 'Radicaux et quotients',
    essais: 2,
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) {
      const R = MEP.racines3N3, e = alea.entier;
      return {
        fractions: R.differents(5, function () { return R.jusqua(function () { return [e(2, 14), e(2, 14)]; }, function (x) { return x[0] % x[1] !== 0; }); }, function (x) { return R.fraction(x[0], x[1]); }),
        entiers: R.differents(5, function () { return R.jusqua(function () { return [e(2, 10), e(2, 15)]; }, function (x) { return !R.racine(x[1]) && x[0] * x[0] * x[1] < 250; }); }, function (x) { return x[0]; })
      };
    },
    tirer: function (numero, alea, partie) { const s = partie.serie, x = numero < 6 ? s.fractions[numero - 1] : s.entiers[numero - 6]; return { fraction: numero < 6, a: x[0], b: x[1] }; },
    decrire: function (q) {
      const a = q.a, b = q.b, f = a + '/' + b;
      if (q.fraction) {
        const s = MEP.racines3N3.fraction(a, b), e = '√(' + a * a + '/' + b * b + ')';
        return { enonce: ['Calcule mentalement la valeur exacte :', '$' + e + ' = {x}$', 'Écris une fraction avec la touche $a/b$.'], att: { x: { v: s, t: 'f', max: 9, e: 'Résultat' } }, autres: s === f ? [] : [{ x: f }],
          exemples: [[{ x: b + '/' + a }, 'faux']], cor: ['$' + e + ' = (√(' + a * a + '))/(√(' + b * b + ')) = ' + f + (s === f ? '' : ' = ' + s) + '$.'] };
      }
      const n = a * a * b, e = '(√(' + n + '))/(√(' + b + '))';
      return { enonce: ['Calcule mentalement la valeur exacte :', '$' + e + ' = {x}$'], att: { x: { v: a, t: 'f', max: 7, e: 'Résultat' } }, cor: ['$' + e + ' = √(' + n + '/' + b + ') = √(' + a * a + ') = ' + a + '$.'] };
    },
    // Une fraction juste mais non simplifiée est acceptée, avec une phrase.
    temps: function (q) {
      const R = MEP.racines3N3, s = q.fraction ? 'la fraction simplifiée $' + R.fraction(q.a, q.b) : 'le nombre entier $' + q.a;
      return [R.temps(exo.decrire(q)), { si: function (x, reponses) {
        const r = reponses[0] && /^(\d+)\/(\d+)$/.exec(reponses[0].x);
        return !!r && R.pgcd(Number(r[1]), Number(r[2])) > 1;
      }, observer: true, consigne: function () { return R.ps(['J’attendais plutôt ' + s + '$, mais ta réponse est correcte !']); } }];
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Si $a$ et $b$ sont positifs, avec $b ≠ 0$ : $√(a/b) = (√a)/(√b)$. On peut utiliser cette égalité dans les deux sens.', 'Exemple : $√(225/256) = (√(225))/(√(256)) = 15/16$.', 'Si les racines carrées ne sont pas entières, écris le quotient sous un seul radical et simplifie : $(√(363))/(√3) = √(363/3) = √(121) = 11$.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
