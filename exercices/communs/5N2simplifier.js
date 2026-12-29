/*
 * 5N2simplifier.js — 
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const C = MEP.fractions5, F = MEP.fractions, h = function (b, a, c) { return MEP.html(b, a, c); };

  /* Ce que partagent les produits de fractions à simplifier et les calculs de trois fractions (5N2, séries 4 à 6).
     À charger après 5N2fractions. Une fraction est une paire [numérateur, dénominateur]. */
  const S = MEP.simplif5 = {
    reduire: function (f) { const g = F.pgcd(f[0], f[1]); return [f[0] / g, f[1] / g]; },
    fr: function (f) { return C.terme(f[0], f[1]); },
    // « 6×4 » -> [6, 4] ; null si ce n'est pas un produit de deux nombres.
    couper: function (t) { const m = /^(\d+)×(\d+)$/.exec(t || ''); return m ? [Number(m[1]), Number(m[2])] : null; },

    /* ---------- Résultat attendu sous forme simplifiée : champs num et den ---------- */

    REMARQUES: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    MESSAGES: { zero: 'Faux ! Il est interdit de diviser par 0 !', faux: 'Faux !' },
    // Deux remarques gratuites, puis une erreur.
    LIMITE: {
      gratuites: { non_simplifie: 2 },
      remarque: function (reste) { return 'C’est égal, mais tu n’as pas simplifié au maximum !' + (reste ? '' : ' Dernière chance : il faut simplifier le plus possible !'); },
      message: 'La fraction n’est pas simplifiée au maximum !'
    },
    verifier: function (r, f) {
      const c = C.fraction.verifier(r, f[0], f[1]);
      return c === 'juste' && Number(r.num) !== S.reduire(f)[0] ? 'non_simplifie' : c;
    },
    // Cases fausses du résultat : comparé à la fraction simplifiée, puis à la fraction non simplifiée.
    fautes: function (r, f) {
      const n = Number(r.num), d = Number(r.den), s = S.reduire(f);
      if (C.egales(n, d, f[0], f[1])) return [];
      return d === s[1] || d === f[1] ? ['num'] : n === s[0] || n === f[0] ? ['den'] : ['num', 'den'];
    },
    champs: { num: { max: 4, etiquette: 'Numérateur du résultat' }, den: { max: 4, etiquette: 'Dénominateur du résultat' } },
    saisie: function () { return { type: 'champs', touches: '1234567890'.split(''), champs: S.champs }; },
    solution: function (f) { const s = S.reduire(f); return { num: String(s[0]), den: String(s[1]) }; },
    exemples: function (f) {
      const s = S.reduire(f), e = function (a, b) { return { num: String(a), den: String(b) }; };
      return [[e(s[0] + 1, s[1]), 'faux'], [e(s[0], 0), 'zero'], [e(2 * s[0], 2 * s[1]), 'non_simplifie'], [e(s[0], ''), 'sansDen'], [e('', s[1]), 'sansNum'], [e('0' + s[0], s[1]), 'zeros']];
    },

    /* ---------- Produit de fractions où l'on barre ---------- */

    produit: function (l) { return l.map(function (f) { return f[0] + '/' + f[1]; }).join('×'); },
    total: function (l) { return l.reduce(function (a, f) { return [a[0] * f[0], a[1] * f[1]]; }, [1, 1]); },
    // Numérateurs et dénominateurs qui se simplifient : { n, d, p } (rangs des fractions, plus grand diviseur commun).
    paires: function (l) {
      const pris = {}, r = [];
      l.forEach(function (a, i) {
        for (let j = 0; j < l.length; j++) {
          const p = F.pgcd(a[0], l[j][1]);
          if (p > 1 && !pris[j]) { pris[j] = true; r.push({ n: i, d: j, p: p }); return; }
        }
      });
      return r;
    },
    montrer: function (l) {
      const restes = {}, k = S.paires(l);
      k.forEach(function (x) { restes['n' + x.n] = String(l[x.n][0] / x.p); restes['d' + x.d] = String(l[x.d][1] / x.p); });
      return MEP.produitBarre(S.produit(l), k.map(function (x) { return ['n' + x.n, 'd' + x.d]; }), { restes: restes });
    },
    expliquer: function (lettre, l) {
      const t = S.paires(l).map(function (x) { return l[x.n][0] + ' et ' + l[x.d][1] + ' se divisent par ' + x.p; });
      return [F.p(t.join(' ; ') + '. On simplifie avant de multiplier :'), h('p', {}, S.montrer(l)), C.ligne(lettre, [S.fr(S.reduire(S.total(l)))])];
    },
    // Produit déjà décomposé : hauts et bas, listes de facteurs par fraction ; les facteurs égaux en haut et en bas sont barrés.
    egaux: function (hauts, bas) {
      const grouper = function (l) { return l.length > 1 ? '(' + l.join('×') + ')' : String(l[0]); };
      const plat = function (l) { return [].concat.apply([], l); }, h = plat(hauts), b = plat(bas), pris = {}, paires = [];
      h.forEach(function (x, i) { for (let j = 0; j < b.length; j++) if (x > 1 && x === b[j] && !pris[j]) { pris[j] = true; paires.push(['n' + i, 'd' + j]); return; } });
      return MEP.produitBarre(hauts.map(function (l, i) { return grouper(l) + '/' + grouper(bas[i]); }).join('×'), paires);
    },
    // Exercices « Effectue le produit… » ; q.l : les fractions, q.lettre.
    effectuer: {
      verifier: function (q, r) { return S.verifier(r, S.total(q.l)); },
      fautes: function (q, r) { const f = S.total(q.l); return S.fautes(r, [f[0], f[1]]); },
      solution: function (q) { return S.solution(S.total(q.l)); },
      explication: function (q) { return S.expliquer(q.lettre, q.l); },
      consigne: function (q, champ) {
        return [F.p('Effectue le produit ' + q.lettre + ' en donnant le résultat sous la forme d’une fraction simplifiée le plus possible.'),
          h('p', { 'class': 'calcul5' }, [q.lettre + ' = ', champ('aide')]),
          C.ligne(q.lettre, [MEP.fraction(champ('num'), champ('den'))]),
          F.p('Pour t’aider, tu peux barrer des nombres et écrire à côté ce qui reste. Seul le résultat est noté.')];
      },
      saisie: function (q) { return [{ type: 'zones:barrer', nom: 'aide', produit: S.produit(q.l), restes: true, note: false }, S.saisie()]; },
      exemples: function (q) { return S.exemples(S.total(q.l)); }
    },

    /* ---------- Calculs de trois fractions : a s1 b s2 c ---------- */

    // q : { lettre, l: [a, b, c], s: [s1, s2] }. rang : celui de l'opération à faire d'abord ; p : son résultat ; x et y : les termes au même dénominateur ; brut : le résultat, non simplifié.
    detail: function (q) {
      const a = q.l[0], b = q.l[1], c = q.l[2], rang = q.s[1] === '×' ? 1 : 0, de = function (f, D) { return [f[0] * D / f[1], D]; };
      const ope = function (x, s, y) { return s === '×' ? [x[0] * y[0], x[1] * y[1]] : [s === '+' ? x[0] + y[0] : x[0] - y[0], x[1]]; };
      let p, D, x, y;
      if (q.s.indexOf('×') < 0) { D = a[1]; p = ope(a, q.s[0], de(b, D)); x = p; y = de(c, D); }
      else if (rang) { p = ope(b, '×', c); D = p[1]; x = de(a, D); y = p; }
      else { p = ope(a, '×', b); D = p[1]; x = p; y = de(c, D); }
      const s = q.s[1 - rang];
      return { rang: rang, p: p, x: x, y: y, signe: s, brut: ope(x, s, y), un: rang ? [a, p] : [p, c] };
    },
    signe: function (s) { return ' ' + s + ' '; },
    ecrireCalcul: function (q) { return [S.fr(q.l[0]), S.signe(q.s[0]), S.fr(q.l[1]), S.signe(q.s[1]), S.fr(q.l[2])]; },
    // Lignes du calcul, de l'expression au résultat simplifié.
    redaction: function (q) {
      const d = S.detail(q), somme = function (x, y) { return [S.fr(x), S.signe(d.signe), S.fr(y)]; }, l = [S.ecrireCalcul(q)];
      const meme = function (f, g) { return f[0] === g[0] && f[1] === g[1]; };
      l.push(somme(d.un[0], d.un[1]));
      if (!meme(d.un[0], d.x) || !meme(d.un[1], d.y)) l.push([F.fr(d.x[0], d.x[1]), S.signe(d.signe), F.fr(d.y[0], d.y[1])]);
      l.push([F.fr(d.brut[0], d.brut[1])]);
      const r = S.reduire(d.brut);
      if (!meme(r, d.brut)) l.push([S.fr(r)]);
      return C.calculs(q.lettre, l);
    },
    // Les deux temps : toucher l'opération prioritaire, puis calculer. brut : une ligne de plus avant la fraction simplifiée.
    temps: function (q, brut) {
      const noms = ['a', 'b', 'c', 'd', 'e', 'f'].concat(brut ? ['g', 'i'] : []);
      const dits = ['Ligne 1, numérateur', 'Ligne 1, dénominateur', 'Ligne 2, premier numérateur', 'Ligne 2, premier dénominateur', 'Ligne 2, second numérateur', 'Ligne 2, second dénominateur', 'Ligne 3, numérateur', 'Ligne 3, dénominateur'];
      const d = S.detail(q), sans = q.s.indexOf('×') < 0;
      const valeurs = [d.p[0], d.p[1], d.x[0], d.x[1], d.y[0], d.y[1], d.brut[0], d.brut[1]];
      return [
        { titre: 'Opération prioritaire', essais: 1,
          consigne: function (q, champ) { return [F.p('Touche le signe de l’opération prioritaire, pour pouvoir ensuite calculer ' + q.lettre + '.'), h('p', {}, [champ('zones')])]; },
          saisie: { type: 'zones:expression', avant: q.lettre + '=', texte: S.fraction(q.l[0]) + q.s[0] + S.fraction(q.l[1]) + q.s[1] + S.fraction(q.l[2]), toucher: 'signes' },
          remarques: { vide: 'Il faut toucher un signe opératoire !' },
          messages: { faux: sans ? 'Faux ! Il faut calculer de gauche à droite !' : 'Faux ! La multiplication est prioritaire !' },
          verifier: function (q, r) { return MEP.comparerZones(r, String(d.rang)); },
          solution: function () { return { zones: String(d.rang) }; },
          explication: sans ? 'Il n’y a que des additions et des soustractions : on calcule de gauche à droite.' : 'La multiplication passe avant l’addition et la soustraction.' },
        { titre: 'Calcul', gratuites: S.LIMITE.gratuites,
          remarques: Object.assign({}, S.REMARQUES, { vide: 'Il faut écrire le résultat, sur la dernière ligne !', non_simplifie: function (q, r, reponses, reste) { return S.LIMITE.remarque(reste); } }),
          messages: Object.assign({}, S.MESSAGES, { non_simplifie: S.LIMITE.message }),
          consigne: function (q, champ) {
            const f = function (x, y) { return MEP.fraction(champ(x), champ(y)); };
            const l = [d.rang ? [S.fr(q.l[0]), S.signe(d.signe), f('a', 'b')] : [f('a', 'b'), S.signe(d.signe), S.fr(q.l[2])], [f('c', 'd'), S.signe(d.signe), f('e', 'f')]];
            if (brut) l.push([f('g', 'i')]);
            return [F.p('Termine le calcul de ' + q.lettre + '. Les lignes intermédiaires sont facultatives : seul le résultat, simplifié le plus possible, est noté.'), C.calculs(q.lettre, l), F.p('Fraction simplifiée :'), C.ligne(q.lettre, [f('num', 'den')])];
          },
          saisie: function () {
            const c = {};
            noms.forEach(function (n, i) { c[n] = { max: 4, etiquette: dits[i] + ', facultatif', facultatif: true }; });
            return { type: 'champs', touches: '1234567890'.split(''), champs: Object.assign(c, S.champs) };
          },
          verifier: function (q, r) { return S.verifier(r, d.brut); },
          fautes: function (q, r) { return S.fautes(r, [d.brut[0], d.brut[1]]); },
          solution: function () { const r = {}; noms.forEach(function (n, i) { r[n] = String(valeurs[i]); }); return Object.assign(r, S.solution(d.brut)); },
          explication: function () { return ['Calcul détaillé :', S.redaction(q)]; },
          autresJustes: function () { const r = {}; noms.forEach(function (n) { r[n] = ''; }); return [Object.assign(r, S.solution(d.brut))]; },
          exemples: function () { const r = {}; noms.forEach(function (n) { r[n] = ''; }); return S.exemples(d.brut).map(function (e) { return [Object.assign({}, r, e[0]), e[1]]; }); } }
      ];
    },
    fraction: function (f) { return f[1] === 1 ? String(f[0]) : f[0] + '/' + f[1]; },
    // Un résultat strictement positif et non entier.
    convient: function (q) { const b = S.detail(q).brut; return b[0] > 0 && b[0] % b[1] !== 0; }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
