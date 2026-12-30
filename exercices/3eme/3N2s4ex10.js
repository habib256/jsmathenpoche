/*
 * 3N2s4ex10.js — « Factorisations (niveau 3) »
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
    id: '3N2s4ex10',
    titre: 'Factorisations (niveau 3)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    get remarques() { return MEP.factoriser3N2.remarques(['un', 'zero', 'reduire', 'crochets']); },
    get messages() { return MEP.factoriser3N2.messages(['ligne1', 'autre1', 'ligne2', 'autre2', 'ligne3', 'autre3', 'final', 'autre_final', 'faux', 'autre', 'partiel', 'moins', 'oubli_un', 'carres']); },

    tirer: function (numero, alea) {
      const F = MEP.factoriser3N2, p = F.p, s = F.s, e = function (a, b) { return alea.entier(a, b); }, etapes = 'Complète les étapes de la factorisation de l’expression $' + 'ABCDE'[numero - 1] + '$.';
      if (numero === 1) {
        const t = F.paire(alea, 2, 9, 2, 9), c = s(t[0], t[1]), C = '(' + c + ')', depart = C + '²−' + C, fin = C + p(t[0], t[1] - 1), pieges = [['oubli_un', C + C], ['oubli_un', C + '×(' + c + '−0)']];
        return F.question('A', depart, [
          { n: ['f', 'g'], genre: 'deux', facteurs: 'libres', t: '({f})[{g}]', sol: [c, C + '−1'], attendue: fin, pieges: pieges, dire: 'Écris $A$ sous la forme d’un produit.', nom: 'Première ligne', faux: 'ligne1', autre: 'autre1' },
          { n: 'r', genre: 'fact', sol: fin, attendue: fin, pieges: pieges, lineaire: true, dire: 'Réduis le deuxième facteur pour obtenir la factorisation attendue.', nom: 'Forme factorisée', faux: 'final', autre: 'autre_final' }
        ], { phrase: 'On veut factoriser l’expression $A=' + depart + '$.', note: '$' + C + '$ peut aussi s’écrire $' + C + '×1$ pour faire apparaître un produit. $A$ s’écrit alors $' + C + C + '−' + C + '×1$.', textes: { oubli_un: 'Attention : tu as oublié le facteur 1 dans le crochet !' },
          dire: '$A=' + C + C + '−' + C + '×1$ : le facteur commun est $' + C + '$ :', justes: [{ f: C + '−1', g: c }, { g: s(t[0], t[1] - 1) }, { r: p(t[0], t[1] - 1) + C }], essais: [[{ r: C + '(' + c + '−1)' }, 'reduire'], [{ g: C }, 'oubli_un']] });
      }
      if (numero === 2) {
        const t = F.paire(alea, 2, 5, 2, 7), k = F.autre(alea, 2, 5, [t[0]]), n = F.autre(alea, 2, 9, [t[1]]), c = s(t[0], t[1]), C = '(' + c + ')', depart = C + '²−' + k + C + p(1, -n), net = p(t[0] - k, t[1] + k * n), fin = C + net, sans = c + '−' + k + 'x+' + k * n;
        const pieges = [['moins', C + p(t[0] - k, t[1] - k * n)]];
        return F.question('B', depart, [
          { n: ['f', 'g'], genre: 'deux', facteurs: 'libres', t: '({f})[{g}]', sol: [c, C + '−' + k + p(1, -n)], attendue: fin, pieges: pieges, dire: '$' + C + '$ est le facteur commun, donc…', nom: 'Première ligne', faux: 'ligne1', autre: 'autre1' },
          { n: 'l2', genre: 'fact', facteurs: 'developpes', sol: C + '[' + sans + ']', attendue: fin, pieges: pieges, dire: 'Supprime les parenthèses dans le deuxième facteur.', nom: 'Deuxième ligne', faux: 'ligne2', autre: 'autre2' },
          { n: 'l3', genre: 'fact', sol: fin, attendue: fin, pieges: pieges, lineaire: true, dire: 'Réduis le deuxième facteur pour obtenir la factorisation attendue.', nom: 'Troisième ligne', faux: 'ligne3', autre: 'autre3' }
        ], { phrase: etapes, dire: '$' + C + '$ est un facteur commun. Attention au développement de $−' + k + p(1, -n) + '=−' + k + 'x+' + k * n + '$ :', justes: [{ f: C + '−' + k + p(1, -n), g: c }, { g: sans }, { l3: net + C }], essais: [[{ l2: C + '[' + C + '−' + k + p(1, -n) + ']' }, 'crochets'], [{ l3: C + '[' + sans + ']' }, 'reduire'], [{ g: c + '−' + k + 'x−' + k * n }, 'moins']] });
      }
      if (numero === 3) {
        const t = MEP.identites3N2.jusqua(function () { return [e(2, 3), e(2, 7), e(2, 9)]; }, function (x) { return MEP.identites3N2.pgcd(x[0], x[2]) === 1 && x[0] * x[1] !== x[2]; }), k = t[0], a = t[1], b = t[2], X = p(1, a), depart = k * k + X + '²−' + b * b, u = p(k, k * a - b), v = p(k, k * a + b), fin = u + v;
        const brut = [k + X + '−' + b, k + X + '+' + b], sans = '(' + k + 'x+' + k * a + '−' + b + ')(' + k + 'x+' + k * a + '+' + b + ')', g = k * k + X;
        const pieges = [['carres', '(' + g + '−' + b * b + ')(' + g + '+' + b * b + ')'], ['carres', '(' + g + '−' + b + ')(' + g + '+' + b + ')']];
        return F.question('C', depart, [
          { n: ['f', 'g'], genre: 'deux', facteurs: 'libres', t: '[{f}][{g}]', sol: brut, attendue: fin, pieges: pieges, dire: '$C$ est la différence de deux carrés, donc $C$ peut s’écrire sous la forme d’un produit.', nom: 'Première ligne', faux: 'ligne1', autre: 'autre1' },
          { n: 'l2', genre: 'fact', facteurs: 'developpes', sol: sans, attendue: fin, pieges: pieges, dire: 'Supprime les parenthèses dans chaque facteur.', nom: 'Deuxième ligne', faux: 'ligne2', autre: 'autre2' },
          { n: 'l3', genre: 'fact', sol: fin, attendue: fin, pieges: pieges, lineaire: true, dire: 'Réduis chaque facteur pour obtenir la factorisation attendue.', nom: 'Troisième ligne', faux: 'ligne3', autre: 'autre3' }
        ], { phrase: etapes, textes: { carres: 'Attention : ' + k * k + '(x+' + a + ')² = [' + k + '(x+' + a + ')]² et ' + b * b + ' = ' + b + '² !' }, dire: '$C=[' + k + X + ']²−' + b + '²$. On utilise $a²−b²=(a−b)(a+b)$ avec $a=' + k + X + '$ et $b=' + b + '$ :',
          justes: [{ f: brut[1], g: brut[0] }, { l3: v + u }], essais: [[{ l2: '[' + brut[0] + '][' + brut[1] + ']' }, 'crochets'], [{ l3: sans }, 'reduire']] });
      }
      if (numero === 4) {
        const c = F.paire(alea, 2, 5, 2, 7), t = MEP.identites3N2.jusqua(function () { return [F.autre(alea, 2, 9, [c[0]]), e(2, 7), e(1, 4)]; }, function (x) { return MEP.identites3N2.pgcd(x[0], x[1]) === 1 && x[1] > x[2]; }), k = t[0], m = t[1], n = t[2];
        const C = p(c[0], -c[1]), U = p(k, -m), V = p(k, n), fin = '−' + (m + n) + C, sans = '[' + s(k, -m) + '−' + k + 'x−' + n + ']';
        return F.direct('D', C + U + '−' + C + V, fin, [C + '[' + U + '−' + V + ']', C + sans, C + '×(−' + (m + n) + ')', fin], { dire: '$' + C + '$ est un facteur commun aux deux termes de $D$ :', ligne: { pieges: [['moins', C + '×(' + (n - m) + ')']], lineaire: false, partiel: 'autre' }, justes: [{ r: m + n + p(-c[0], c[1]) }, { r: C + '×(−' + (m + n) + ')' }], essais: [[{ r: C + '[' + U + '−' + V + ']' }, 'reduire'], [{ r: C + sans }, 'reduire']] });
      }
      const t = F.paire(alea, 2, 9, 2, 9), a = t[0], b = t[1], U = p(a, b), V = p(1, -b), net = p(a - 1, 2 * b), fin = (a + 1) + 'x' + net;
      return F.direct('E', U + '²−' + V + '²', fin, ['[' + U + '+' + V + '][' + U + '−' + V + ']', '[' + s(a, b) + '+x−' + b + '][' + s(a, b) + '−x+' + b + ']', fin], { dire: 'C’est une différence de deux carrés : $a²−b²=(a+b)(a−b)$ avec $a=' + s(a, b) + '$ et $b=' + s(1, -b) + '$ :', textes: { reduire: 'C’est juste, mais tu peux encore réduire ou factoriser !' },
        ligne: { pieges: [['moins', (a + 1) + 'x×' + (a - 1) + 'x']] }, justes: [{ r: net + '×' + (a + 1) + 'x' }, { r: net + (a + 1) + 'x' }].concat(a % 2 ? [{ r: 2 * (a + 1) + 'x' + p((a - 1) / 2, b) }] : []), essais: [[{ r: '[' + U + '+' + V + '][' + U + '−' + V + ']' }, 'reduire'], [{ r: 'x' + p(a * a - 1, 2 * b * (a + 1)) }, 'reduire']] });
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Pour factoriser, on cherche un facteur commun ou une identité remarquable.', 'Un terme égal au facteur commun s’écrit avec le facteur $1$ :', [['G', '(4y−9)²−(4y−9)×1'], ['', '(4y−9)[(4y−9)−1]', '(4y−9) est le facteur commun'], ['', '(4y−9)(4y−10)', 'on réduit']],
        'Un carré peut cacher un produit :', [['H', '16(y+3)²−25'], ['', '[4(y+3)]²−5²', 'car 16 = 4²'], ['', '[4(y+3)−5][4(y+3)+5]', 'a²−b² = (a−b)(a+b)'], ['', '(4y+7)(4y+17)', 'on développe et on réduit chaque facteur']]]);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
