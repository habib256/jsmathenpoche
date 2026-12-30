/*
 * 3N3s7ex3.js — « Calculs autour de carrés »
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
    id: '3N3s7ex3',
    titre: 'Calculs autour de carrés',
    questions: 10,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'valeur_exacte']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7, s = { noms: [] };
      for (let i = 0; i < 4; i++) s.noms.push(R.noms(4, alea));
      s.a = R.jusqua(function () { return 2 * alea.entier(1, 9) + 1; }, R.libre);
      s.b = alea.un([2, 8]);
      s.c = R.jusqua(function () { return alea.entier(3, 21); }, R.libre);
      s.d = alea.entier(2, 10);
      s.e = R.jusqua(function () { return 2 * alea.entier(5, 23); }, R.libre);
      return s;
    },
    // Trois carrés, avec pour chacun l'aire, le périmètre et la diagonale, puis une diagonale à simplifier.
    tirer: function (numero, alea, partie) {
      const s = partie.serie, rang = Math.floor((numero - 1) / 3), cote = [[1, s.a], [s.b, 2], [s.c, 2], [s.d, s.e]][rang];
      return { numero: numero, noms: s.noms[rang], k: cote[0], n: cote[1], quoi: numero === 10 ? 'diagonale' : ['aire', 'perimetre', 'diagonale'][(numero - 1) % 3] };
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, N = q.noms, L = N.join(''), AC = N[0] + N[2], k = q.k, n = q.n, c = R.rac(k, n), debut = L + ' est un carré de côté $' + c + '$, calcule ';
      const parentheses = '(' + c + ')²', d = R.simple(2 * k * k * n);
      const o = {
        aire: { lignes: [debut + 'son aire.', 'Aire de ' + L + ' = {x}'], x: { x: { reel: String(k * k * n) } }, faux: [[{ x: R.rac(4 * k, n) }, 'faux']],
          explication: [L + ' est un carré, donc son aire est égale à $' + parentheses + ' = ' + (k === 1 ? '' : k + '²×(√' + n + ')² = ' + k * k + '×' + n + ' = ') + k * k * n + '$.'] },
        perimetre: { lignes: [debut + 'son périmètre.', 'Périmètre de ' + L + ' = {x}'], x: { x: { reel: R.rac(4 * k, n) } }, faux: [[{ x: String(k * k * n) }, 'faux']],
          explication: [L + ' est un carré, donc son périmètre est égal à $4×' + c + ' = ' + R.rac(4 * k, n) + '$.'] },
        diagonale: { lignes: [debut + 'la longueur de sa diagonale [' + AC + '].', 'Longueur de la diagonale : $' + AC + ' = {x}$'], x: { x: { reel: R.rac(d.a, d.b) } }, faux: [[{ x: MEP.saisi(MEP.arrondiReel(R.rac(d.a, d.b), 2)) }, d.b === 1 ? 'juste' : 'valeur_exacte'], [{ x: R.rac(2 * k, n) }, 'faux']],
          explication: ['Le triangle ' + N[0] + N[1] + N[2] + ' est rectangle en ' + N[1] + ', donc d’après le théorème de Pythagore :', '$' + AC + '² = ' + N[0] + N[1] + '²+' + N[1] + N[2] + '² = 2×' + parentheses + ' = ' + 2 * k * k * n + '$', 'donc $' + AC + ' = √(' + 2 * k * k * n + ')' + (d.a === 1 ? '' : ' = ' + (d.b === 1 ? d.a : '√(' + d.a * d.a + '×' + d.b + ') = ' + R.rac(d.a, d.b))) + '$.'] }
      }[q.quoi];
      o.figure = R.carre(N, { cote: c, trait: q.quoi === 'diagonale', fond: q.quoi === 'aire' });
      return [R.champs(o)];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7;
      R.aide(zone, ['Pour un carré de côté $c$, l’aire est $c²$, le périmètre est $4c$ et la diagonale $d$ vérifie $d² = c²+c²$ (théorème de Pythagore).',
        'Exemple avec un rectangle de côtés $3√5$ et $√5$ : son aire est $3√5×√5 = 3×5 = 15$ ; son périmètre est $2×(3√5+√5) = 8√5$ ; sa diagonale $d$ vérifie $d² = (3√5)²+(√5)² = 45+5 = 50$, donc $d = √(50) = √(25×2) = 5√2$.',
        'Le nombre sous la racine doit être le plus petit possible. Utilise la touche √ pour écrire une racine carrée.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
