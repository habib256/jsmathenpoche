/*
 * 3N6s1ex3.js — « Fractions et puissances (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const pw = function (b, n) { return MEP.quotients3N6.pw(b, n); };
  const produit = function (l) { return l.map(function (x) { return pw(x[0], x[1]); }).join('×'); };
  const valeur = function (l) { return l.reduce(function (p, x) { return p * Math.pow(x[0], x[1]); }, 1); };
  const n = function (x) { return (x < 0 ? '−' : '') + Math.abs(x); };
  const par = function (x) { return x < 0 ? '(' + n(x) + ')' : n(x); };

  // Trois sortes de questions : { depart, consigne, champs, verifier, … }
  const QUOTIENT = {
    // Nombres premiers p ; exposants e : p0^e0 × p3^e1 × p2^e2 sur p1^e3 × p2^e4 × p0^e5
    tirer: function (alea) {
      const p = alea.melange([2, 3, 5, 7]), e = alea.melange([-2, -1, 1, 2]);
      let h, b;
      do { b = e[0] - alea.entier(1, 3); h = e[2] + alea.entier(1, 3); } while (!h || !b);
      return { p: p, e: e.concat(h, b) };
    },
    facteurs: function (q) { // [numérateur, dénominateur], exposants positifs
      const p = q.p, e = q.e, haut = [[p[0], e[0] - e[5]]], bas = [[p[2], e[4] - e[2]]];
      (e[1] > 0 ? haut : bas).push([p[3], Math.abs(e[1])]);
      (e[3] > 0 ? bas : haut).push([p[1], Math.abs(e[3])]);
      return [haut, bas];
    },
    depart: function (q) { const p = q.p, e = q.e; return '(' + produit([[p[0], e[0]], [p[3], e[1]], [p[2], e[2]]]) + ')/(' + produit([[p[1], e[3]], [p[2], e[4]], [p[0], e[5]]]) + ')'; },
    attendu: function (q) { return QUOTIENT.facteurs(q).map(valeur); },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Écris sous la forme d’une fraction irréductible :'), MEP.html('p', {}, [MEP.formule(QUOTIENT.depart(q) + ' = {num}/{den}', champ)])]; },
    saisie: function () { return MEP.quotients3N6.saisie(); },
    verifier: function (q, r) { return MEP.quotients3N6.verifier(r, QUOTIENT.attendu(q)); },
    fautes: function (q, r) { return MEP.quotients3N6.fautes(r, QUOTIENT.attendu(q)); },
    solution: function (q) { return MEP.quotients3N6.solution(QUOTIENT.attendu(q)); },
    exemples: function (q) { return MEP.quotients3N6.exemples(QUOTIENT.attendu(q)); },
    explication: function (q) {
      const A = MEP.arithmetique3N1, p = q.p, e = q.e, f = QUOTIENT.facteurs(q), s = QUOTIENT.attendu(q);
      const l = ['On regroupe les puissances d’un même nombre : $(' + p[0] + '^(' + n(e[0]) + '))/(' + p[0] + '^(' + n(e[5]) + ')) = ' + p[0] + '^(' + n(e[0]) + '−' + par(e[5]) + ') = ' + pw(p[0], e[0] - e[5]) + '$ et $(' + p[2] + '^(' + n(e[2]) + '))/(' + p[2] + '^(' + n(e[4]) + ')) = ' + p[2] + '^(' + n(e[2]) + '−' + par(e[4]) + ') = ' + pw(p[2], e[2] - e[4]) + '$.',
        'Un facteur dont l’exposant est négatif change d’étage, avec l’exposant opposé.',
        '$' + QUOTIENT.depart(q) + ' = (' + produit(f[0]) + ')/(' + produit(f[1]) + ') = ' + A.n(s[0]) + '/' + A.n(s[1]) + '$'];
      return A.ps(l.concat('Aucun facteur premier n’est commun aux deux termes : la fraction est irréductible.'));
    }
  };

  const NOMS = ['num', 'b1', 'x1', 'b2', 'x2'];
  const SOMME = {
    // a/(b^e × c^f) + d/(b^g × c^h), avec e > g et f < h ; numérateur final premier avec b × c : la réponse est alors unique.
    tirer: function (alea) {
      const pgcd = MEP.arithmetique3N1.pgcd, r = function () { return alea.entier(2, 6); }, x = function () { return alea.entier(2, 5); };
      let q;
      do q = { a: r(), b: r(), c: r(), d: r(), e: x(), f: x(), g: x(), h: x() }; while (!(q.e > q.g && q.f < q.h && q.a !== q.d && pgcd(q.b, q.c) === 1 && pgcd(SOMME.haut(q), q.b * q.c) === 1));
      return q;
    },
    haut: function (q) { return q.a * Math.pow(q.c, q.h - q.f) + q.d * Math.pow(q.b, q.e - q.g); },
    depart: function (q) { return q.a + '/(' + q.b + '^(' + q.e + ')×' + q.c + '^(' + q.f + ')) + ' + q.d + '/(' + q.b + '^(' + q.g + ')×' + q.c + '^(' + q.h + '))'; },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Écris cette expression sous la forme d’une seule fraction : le numérateur est un nombre entier, le plus petit possible ; le dénominateur est le produit d’une puissance de ' + q.b + ' et d’une puissance de ' + q.c + '. '),
        MEP.html('p', {}, [MEP.formule(SOMME.depart(q) + ' = {num}/({b1}^({x1})×{b2}^({x2}))', champ)])];
    },
    saisie: function () {
      const t = MEP.arithmetique3N1.CHIFFRES, e = { num: [6, 'Numérateur'], b1: [2, 'Premier nombre du dénominateur'], x1: [2, 'Son exposant'], b2: [2, 'Second nombre du dénominateur'], x2: [2, 'Son exposant'] };
      return { type: 'champs', touches: t, champs: NOMS.reduce(function (o, k) { o[k] = { max: e[k][0], etiquette: e[k][1] }; return o; }, {}) };
    },
    solution: function (q) { return { num: String(SOMME.haut(q)), b1: String(q.b), x1: String(q.e), b2: String(q.c), x2: String(q.h) }; },
    // Le produit du dénominateur peut être écrit dans les deux ordres.
    ranger: function (q, r) { return r.b1 === String(q.c) && r.b2 === String(q.b) ? Object.assign({}, r, { b1: r.b2, x1: r.x2, b2: r.b1, x2: r.x1 }) : r; },
    verifier: function (q, r) {
      const c = MEP.quotients3N6.ecriture(r, NOMS), x = SOMME.ranger(q, r), s = SOMME.solution(q);
      if (c) return c;
      if (x.b1 !== s.b1 || x.b2 !== s.b2) return 'nombres';
      if (NOMS.every(function (k) { return x[k] === s[k]; })) return 'juste';
      const u = Number(x.x1) - q.e, v = Number(x.x2) - q.h;
      return u >= 0 && v >= 0 && u < 7 && v < 7 && Number(x.num) === SOMME.haut(q) * Math.pow(q.b, u) * Math.pow(q.c, v) ? 'plus_petit' : 'faux';
    },
    fautes: function (q, r) {
      const x = SOMME.ranger(q, r), s = SOMME.solution(q), autre = { num: 'num', b1: 'b2', x1: 'x2', b2: 'b1', x2: 'x1' };
      return NOMS.filter(function (k) { return x[k] !== s[k]; }).map(function (k) { return x === r ? k : autre[k]; });
    },
    exemples: function (q) {
      const s = SOMME.solution(q), a = function (o) { return Object.assign({}, s, o); };
      return [[a({ num: String(q.a + q.d) }), 'faux'], [a({ num: String(SOMME.haut(q) * q.b), x1: String(q.e + 1) }), 'plus_petit'], [a({ b1: '7' }), 'nombres'], [a({ x1: String(q.g) }), 'faux'], [a({ x2: '' }), 'incomplet'], [a({ num: '0' + s.num }), 'zeros']];
    },
    autresJustes: function (q) { const s = SOMME.solution(q); return [{ num: s.num, b1: s.b2, x1: s.x2, b2: s.b1, x2: s.x1 }]; },
    explication: function (q) {
      const u = q.h - q.f, v = q.e - q.g, d = q.b + '^(' + q.e + ')×' + q.c + '^(' + q.h + ')', A = MEP.arithmetique3N1;
      return A.ps(['Le plus petit dénominateur commun est $' + d + '$.',
        'On multiplie les deux termes de la première fraction par $' + pw(q.c, u) + '$ et les deux termes de la seconde par $' + pw(q.b, v) + '$.',
        '$' + SOMME.depart(q) + ' = (' + q.a + '×' + pw(q.c, u) + '+' + q.d + '×' + pw(q.b, v) + ')/(' + d + ')$',
        'Au numérateur : ' + q.a + ' × ' + Math.pow(q.c, u) + ' + ' + q.d + ' × ' + Math.pow(q.b, v) + ' = ' + SOMME.haut(q) + '.', 'Le résultat est $' + SOMME.haut(q) + '/(' + d + ')$.']);
    }
  };

  const EXPOSANTS = {
    // a^(e1) × (ab)^(e2) × (ac)^(e3) sur (a^e4) × (c^e5)^(e6) × (abc)^(e7)
    tirer: function (alea) {
      const z = function () { return alea.signe() * alea.entier(2, 7); }, p = alea.melange([2, 3, 5]);
      let q;
      do q = { p: p, e: [z(), z(), z(), alea.entier(1, 3), alea.entier(2, 3), z(), z()] }; while (q.e[0] === q.e[3] || EXPOSANTS.attendu(q).some(function (x) { return x === 0 || x === 1; }));
      return q;
    },
    attendu: function (q) { const e = q.e; return [e[0] + e[1] + e[2] - e[3] - e[6], e[1] - e[6], e[2] - e[4] * e[5] - e[6]]; },
    depart: function (q) { const a = q.p[0], b = q.p[1], c = q.p[2], e = q.e; return '(' + produit([[a, e[0]], [a * b, e[1]], [a * c, e[2]]]) + ')/(' + produit([[Math.pow(a, e[3]), 1], [Math.pow(c, e[4]), e[5]], [a * b * c, e[6]]]) + ')'; },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Complète en simplifiant les puissances :'), MEP.html('p', {}, [MEP.formule(EXPOSANTS.depart(q) + ' = ' + q.p.map(function (x, i) { return x + '^({r' + (i + 1) + '})'; }).join('×'), champ)])]; },
    saisie: function (q) { return { type: 'champs', touches: MEP.arithmetique3N1.CHIFFRES.concat('−'), champs: q.p.reduce(function (o, x, i) { o['r' + (i + 1)] = { max: 4, etiquette: 'Exposant de ' + x }; return o; }, {}) }; },
    solution: function (q) { return EXPOSANTS.attendu(q).reduce(function (o, x, i) { o['r' + (i + 1)] = n(x); return o; }, {}); },
    verifier: function (q, r) {
      const noms = ['r1', 'r2', 'r3'], c = MEP.quotients3N6.ecriture(r, noms);
      if (c === 'vide' || c === 'incomplet') return c;
      return noms.some(function (k) { return !/^−?\d+$/.test(r[k]); }) ? 'ecriture' : c || (EXPOSANTS.fautes(q, r).length ? 'faux' : 'juste');
    },
    fautes: function (q, r) { const s = EXPOSANTS.solution(q); return Object.keys(s).filter(function (k) { return r[k] !== s[k]; }); },
    exemples: function (q) { const s = EXPOSANTS.solution(q), a = function (o) { return Object.assign({}, s, o); }; return [[a({ r1: n(-EXPOSANTS.attendu(q)[0]) }), 'faux'], [a({ r2: '5−' }), 'ecriture'], [a({ r3: '' }), 'incomplet'], [a({ r1: '05' }), 'zeros']]; },
    explication: function (q) {
      const a = q.p[0], b = q.p[1], c = q.p[2], e = q.e, s = EXPOSANTS.attendu(q).map(n), P = function (x, k) { return x + '^(' + n(k) + ')'; };
      const plus = function (l) { return l.map(function (x, i) { return i ? '+' + par(x) : n(x); }).join(''); };
      return MEP.arithmetique3N1.ps(['On écrit chaque facteur avec des puissances de ' + a + ', de ' + b + ' et de ' + c + ' : $' + P(a * b, e[1]) + ' = ' + P(a, e[1]) + '×' + P(b, e[1]) + '$ ; $' + P(a * c, e[2]) + ' = ' + P(a, e[2]) + '×' + P(c, e[2]) + '$ ;',
        '$' + Math.pow(a, e[3]) + ' = ' + pw(a, e[3]) + '$ ; $' + P(Math.pow(c, e[4]), e[5]) + ' = (' + P(c, e[4]) + ')^(' + n(e[5]) + ') = ' + P(c, e[4] * e[5]) + '$ ; $' + P(a * b * c, e[6]) + ' = ' + P(a, e[6]) + '×' + P(b, e[6]) + '×' + P(c, e[6]) + '$.',
        'Exposant de ' + a + ' : $' + plus(e.slice(0, 3)) + '−(' + plus([e[3], e[6]]) + ') = ' + s[0] + '$.',
        'Exposant de ' + b + ' : $' + n(e[1]) + '−' + par(e[6]) + ' = ' + s[1] + '$.',
        'Exposant de ' + c + ' : $' + n(e[2]) + '−(' + plus([e[4] * e[5], e[6]]) + ') = ' + s[2] + '$.',
        'Résultat : $' + a + '^(' + s[0] + ')×' + b + '^(' + s[1] + ')×' + c + '^(' + s[2] + ')$.']);
    }
  };
  const SORTES = { quotient: QUOTIENT, somme: SOMME, exposants: EXPOSANTS };

  const exo = {
    id: '3N6s1ex3',
    titre: 'Fractions et puissances (niveau 2)',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique', 'exercices/communs/3N6s1fractions'],
    outils: ['calculatrice-scientifique'],
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    get remarques() { return Object.assign({ ecriture: 'Ce nombre est mal écrit !' }, MEP.quotients3N6.REMARQUES); },
    get messages() { return Object.assign({ nombres: 'Faux ! Relis la consigne : quels nombres doivent être au dénominateur ?', plus_petit: 'Faux ! Le numérateur peut être plus petit.' }, MEP.quotients3N6.messages); },
    tirer: function (numero, alea) { const s = numero < 3 ? 'quotient' : numero < 5 ? 'somme' : 'exposants'; return Object.assign({ sorte: s }, SORTES[s].tirer(alea)); },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Règles, pour des nombres a et b différents de 0 et des entiers relatifs m et n :'),
        A.ul(['$a^(m)×a^(n) = a^(m+n)$ ; $(a^(m))/(a^(n)) = a^(m−n)$', '$(a^(m))^(n) = a^(m×n)$ ; $(a×b)^(n) = a^(n)×b^(n)$', '$a^(−n) = 1/(a^(n))$']),
        A.p('Exemple 1 : $(3^(4)×11^(−2))/(3^(2)×13) = (3^(2))/(11^(2)×13) = 9/1573$. Aucun facteur premier commun : la fraction est irréductible.'),
        A.p('Exemple 2 : pour ajouter $1/(7^(3)×2)$ et $4/(7×2^(2))$, on prend pour chaque nombre le plus grand exposant. Le dénominateur commun est $7^(3)×2^(2)$. On obtient $(1×2+4×7^(2))/(7^(3)×2^(2)) = 198/(7^(3)×2^(2))$. 198 est encore divisible par 2 : on simplifie, et on obtient $99/(7^(3)×2)$.'),
        A.p('Exemple 3 : $14^(3)$ s’écrit $(2×7)^(3) = 2^(3)×7^(3)$ et $49^(3)$ s’écrit $(7^(2))^(3) = 7^(6)$.'));
    }
  };
  ['verifier', 'fautes', 'solution', 'exemples', 'autresJustes', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const f = SORTES[q.sorte][nom]; return f ? f.apply(null, arguments) : []; };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
