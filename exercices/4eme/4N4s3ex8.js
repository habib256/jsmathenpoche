/*
 * 4N4s3ex8.js — « Développements numériques astucieux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Pour chaque question : quel facteur est décomposé, et le signe de sa décomposition (1 : +, -1 : −).
  // Questions 1 à 5 : un seul facteur ; questions 6 à 10 : les deux.
  const PLAN = { 1: ['a', -1], 2: ['b', -1], 3: ['a', 1], 4: ['b', 1], 5: ['a', 1], 6: ['ab', 1, -1], 7: ['ab', -1, 1], 8: ['ab', -1, -1], 9: ['ab', 1, -1], 10: ['ab', -1, 1] };
  const S = function (s) { return s < 0 ? ' − ' : ' + '; };

  const exo = {
    id: '4N4s3ex8',
    titre: 'Développements numériques astucieux',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/4N4litteral'],
    // a × b est affiché dans cet ordre.
    tirer: function (numero, alea) {
      const L = MEP.litteral, r = function (k, bas, haut, u) { return k * alea.entier(bas, haut) + u; };
      const deux = function () { return r(10, 1, 8, alea.entier(2, 8)); };
      const grand = function () { return L.jusqua(deux, function (n) { return n % 10 * 10 > n; }); }; // 9 × n : une soustraction sans piège
      const t = {
        1: function () { return [9, grand()]; }, 2: function () { return [grand(), 9]; }, 3: function () { return [11, deux()]; }, 4: function () { return [deux(), 11]; },
        5: function () { return [r(10, 1, 5, 1), deux()]; }, 6: function () { return [r(10, 2, 6, 1), r(10, 2, 9, -1)]; }, 7: function () { return [r(10, 2, 9, -1), r(10, 2, 6, 1)]; },
        8: function () { return [r(10, 2, 9, -1), r(10, 2, 9, -1)]; }, 9: function () { return [r(100, 2, 9, 1), r(100, 2, 9, -1)]; }, 10: function () { return [r(100, 2, 9, -1), r(100, 2, 9, 1)]; }
      }[numero]();
      return { numero: numero, nom: L.nom(alea), a: t[0], b: t[1] };
    },
    remarques: { vide: 'Il faut compléter les cases !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Un nombre est mal écrit ! Écris un nombre entier, avec le signe − devant s’il est négatif.' },
    messages: {
      decomposition: 'Faux ! Dans la première ligne, le produit n’est pas égal au produit de départ !',
      developpement: 'Faux ! La deuxième ligne n’est pas égale au produit de départ !',
      resultat: 'Faux ! Le dernier résultat n’est pas le bon !'
    },
    // Toute décomposition juste convient : on compare la valeur de chaque ligne au produit.
    examiner: function (q, r) {
      const noms = q.numero < 6 ? ['d1', 'd2', 'd3', 'e1', 'e2', 'e3', 'e4', 'res'] : ['d1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'e4', 'res'], n = {};
      const lus = noms.map(function (c) { const l = MEP.litteral.entier(r[c]); n[c] = l.valeur; return l.code; });
      const mal = function (code) { return noms.filter(function (c, i) { return lus[i] === code; }); };
      if (mal('vide').length) return { code: mal('vide').length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      if (mal('ecriture').length) return { code: 'ecriture', fautes: mal('ecriture') };
      const p = PLAN[q.numero], produit = MEP.nb(q.a).fois(q.b), somme = function (x, s, y) { return x.plus(y.fois(s)); };
      const ligne1 = p[0] === 'a' ? somme(n.d1, p[1], n.d2).fois(n.d3) : p[0] === 'b' ? n.d1.fois(somme(n.d2, p[1], n.d3)) : somme(n.d1, p[1], n.d2).fois(somme(n.d3, p[2], n.d4));
      const ligne2 = q.numero < 6 ? somme(n.e1.fois(n.e2), p[1], n.e3.fois(n.e4)) : n.e1.plus(n.e2).plus(n.e3).plus(n.e4);
      const faux = [[ligne1, 'decomposition', /^d/], [ligne2, 'developpement', /^e/], [n.res, 'resultat', /^res/]].filter(function (l) { return !l[0].egale(produit); });
      return { code: faux.length ? faux[0][1] : 'juste', fautes: faux.reduce(function (l, f) { return l.concat(noms.filter(function (c) { return f[2].test(c); })); }, []) };
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    // Nombres de la correction : chaque facteur décomposé avec 1.
    nombres: function (q) {
      const p = PLAN[q.numero], a = q.a, b = q.b;
      if (p[0] === 'a') { const k = a - p[1]; return { d1: k, d2: 1, d3: b, e1: k, e2: b, e3: 1, e4: b, res: a * b }; }
      if (p[0] === 'b') { const k = b - p[1]; return { d1: a, d2: k, d3: 1, e1: a, e2: k, e3: a, e4: 1, res: a * b }; }
      const k = a - p[1], m = b - p[2];
      return { d1: k, d2: 1, d3: m, d4: 1, e1: k * m, e2: p[2] * k, e3: p[1] * m, e4: p[1] * p[2], res: a * b };
    },
    solution: function (q) { const n = exo.nombres(q), r = {}; Object.keys(n).forEach(function (c) { r[c] = MEP.litteral.saisir(n[c]); }); return r; },
    explication: function (q) {
      const L = MEP.litteral, T = function (v) { return MEP.nb(v).texte(); }, P = function (v) { return v < 0 ? '(' + T(v) + ')' : T(v); }, n = exo.nombres(q), p = PLAN[q.numero];
      let l;
      if (p[0] === 'a') l = ['(' + n.d1 + S(p[1]) + '1) × ' + q.b, n.d1 + ' × ' + q.b + S(p[1]) + '1 × ' + q.b];
      else if (p[0] === 'b') l = [q.a + ' × (' + n.d2 + S(p[1]) + '1)', q.a + ' × ' + n.d2 + S(p[1]) + q.a + ' × 1'];
      else l = ['(' + n.d1 + S(p[1]) + '1) × (' + n.d3 + S(p[2]) + '1)', n.d1 + ' × ' + n.d3 + ' + ' + n.d1 + ' × ' + P(p[2]) + ' + ' + P(p[1]) + ' × ' + n.d3 + ' + ' + P(p[1]) + ' × ' + P(p[2])];
      l.push(q.numero < 6 ? T(n.e1 * n.e2) + S(p[1]) + T(n.e3 * n.e4) : [n.e1, n.e2, n.e3, n.e4].map(P).join(' + '), T(n.res));
      return ['Une décomposition possible :'].concat(L.lignes(l.map(function (t) { return q.nom + ' = ' + t; })));
    },
    consigne: function (q, champ) {
      const L = MEP.litteral, p = PLAN[q.numero], n = q.nom + ' = ', c = champ;
      const ligne = function (contenu) { return MEP.html('p', { style: 'margin:10px 0;line-height:1.3' }, contenu); };
      const premiere = p[0] === 'a' ? [n + '( ', c('d1'), S(p[1]), c('d2'), ' ) × ', c('d3')] : p[0] === 'b' ? [n, c('d1'), ' × ( ', c('d2'), S(p[1]), c('d3'), ' )']
        : [n + '( ', c('d1'), S(p[1]), c('d2'), ' ) × ( ', c('d3'), S(p[2]), c('d4'), ' )'];
      const seconde = q.numero < 6 ? [n, c('e1'), ' × ', c('e2'), S(p[1]), c('e3'), ' × ', c('e4')] : [n, c('e1'), ' + ', c('e2'), ' + ', c('e3'), ' + ', c('e4')];
      return [L.p(['Calcule astucieusement ', L.E(n + q.a + ' × ' + q.b), ' en complétant :']), ligne(premiere), ligne(seconde), ligne([n, c('res')])];
    },
    saisie: function (q) {
      const champs = {}, noms = { d1: '1re ligne, 1er nombre', d2: '1re ligne, 2e nombre', d3: '1re ligne, 3e nombre', d4: '1re ligne, 4e nombre', e1: '2e ligne, 1er nombre', e2: '2e ligne, 2e nombre', e3: '2e ligne, 3e nombre', e4: '2e ligne, 4e nombre', res: 'Résultat' };
      Object.keys(noms).forEach(function (n) { if (q.numero > 5 || n !== 'd4') champs[n] = { etiquette: noms[n] }; });
      return { type: 'champs', touches: '1234567890−() '.split(''), max: 9, champs: champs };
    },
    exemples: function (q) {
      const s = exo.solution(q), n = exo.nombres(q), avec = function (o) { return Object.assign({}, s, o); }, T = MEP.litteral.saisir;
      const autres = { 1: { d1: '12', d2: '3' }, 2: { d2: '12', d3: '3' }, 3: { d1: '8', d2: '3' }, 4: { d2: '8', d3: '3' } }[q.numero];
      return [[avec({ d1: T(n.d1 + 1) }), 'decomposition'], [avec({ e1: T(n.e1 + 1) }), 'developpement'], [avec({ res: T(n.res + 10) }), 'resultat'], [avec({ e4: '' }), 'incomplet'], [avec({ e4: '3−' }), 'ecriture'], [avec({ e4: '(' + s.e4 + ')' }), 'juste']]
        .concat(autres ? [[avec(autres), 'juste']] : []);
    },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('On écrit un facteur comme la somme ou la différence de deux nombres faciles à multiplier, puis on développe.'),
        L.p('Exemple 1, avec un seul facteur décomposé :'), L.p(L.lignes(['A = 38 × 101', 'A = 38 × (100 + 1)', 'A = 38 × 100 + 38 × 1', 'A = 3 800 + 38 = 3 838'])),
        L.p('Exemple 2, avec les deux facteurs décomposés :'), L.p(L.lignes(['B = 102 × 28', 'B = (100 + 2) × (30 - 2)', 'B = 100 × 30 + 100 × (-2) + 2 × 30 + 2 × (-2)', 'B = 3 000 + (-200) + 60 + (-4)', 'B = 2 856'])),
        L.p(['Dans la deuxième ligne, un nombre négatif s’écrit avec son signe : ', E('-200'), ' ou ', E('(-200)'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
