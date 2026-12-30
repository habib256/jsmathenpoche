/*
 * 5N2s4ex5.js — « Pourquoi simplifier avant de calculer »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const chiffres = '1234567890'.split(''), A = ['a', 'b', 'c', 'd', 'n2', 'd2'], U = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6'];
  const objet = function (noms, valeurs) { const o = {}; noms.forEach(function (n, i) { o[n] = String(valeurs[i]); }); return o; };
  const zeros = function (r, noms) { return noms.some(function (n) { return /^0\d/.test(r[n]); }); };
  // Les deux divisions qui simplifient le résultat : par petit, puis par grand.
  const deux = function (q) { return { petit: Math.min(q.p, q.k), grand: Math.max(q.p, q.k) }; };
  const suite = function (q) {
    const t = MEP.simplif5.total(q.l), d = deux(q), m = [t[0] / d.petit, t[1] / d.petit], r = MEP.simplif5.reduire(t);
    return MEP.fractions5.calculs(q.lettre, [[MEP.fractions.fr(t[0], t[1])], [MEP.fractions.produits(m[0], d.petit, m[1], d.petit), ' = ', MEP.fractions.fr(m[0], m[1])], [MEP.fractions.produits(r[0], d.grand, r[1], d.grand), ' = ', MEP.simplif5.fr(r)]]);
  };
  const facteurs = function (q) { return [q.l[0][0] / q.p, q.l[0][1] / q.k, q.l[1][0] / q.k, q.l[1][1] / q.p]; };
  const astuce = function (q) {
    const v = facteurs(q);
    return MEP.fractions5.calculs(q.lettre, [[MEP.simplif5.egaux([[v[0], q.p], [v[2], q.k]], [[v[1], q.k], [v[3], q.p]])], [MEP.simplif5.fr(MEP.simplif5.reduire(MEP.simplif5.total(q.l)))]]);
  };
  // (□ × p)/(□ × k) × (□ × k)/(□ × p)
  const trous = function (q, champ) { return [MEP.fraction([champ('a'), ' × ' + q.p], [champ('b'), ' × ' + q.k]), ' × ', MEP.fraction([champ('c'), ' × ' + q.k], [champ('d'), ' × ' + q.p])]; };
  const DITS = { a: 'Première fraction, facteur du numérateur', b: 'Première fraction, facteur du dénominateur', c: 'Seconde fraction, facteur du numérateur', d: 'Seconde fraction, facteur du dénominateur', num: 'Numérateur', den: 'Dénominateur', n1: 'Numérateur du résultat', d1: 'Dénominateur du résultat', n2: 'Numérateur du résultat', d2: 'Dénominateur du résultat' };
  const champs = function (noms, max) { const c = {}; noms.forEach(function (n) { c[n] = { max: max, etiquette: DITS[n] }; }); return c; };
  const REMARQUES = { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', choix: 'Choisis d’abord une méthode !', direct: 'C’est égal, mais il faut effectuer directement, sans simplifier !' };
  const MESSAGES = { zero: 'Faux ! Il est interdit de diviser par 0 !', non_simplifie: 'C’est égal, mais la fraction n’est pas simplifiée le plus possible !', facteurs: 'Faux ! Une décomposition est fausse !' };

  const direct = function () {
    return { titre: 'Calculer directement', remarques: REMARQUES, messages: MESSAGES,
      consigne: function (q, champ) { return [MEP.fractions.p('Effectue directement cette multiplication, sans la simplifier, en utilisant la calculatrice.'), MEP.fractions5.ligne(q.lettre, [MEP.fraction(champ('num'), champ('den'))])]; },
      saisie: { type: 'champs', touches: chiffres, champs: champs(['num', 'den'], 6) },
      verifier: function (q, r) { const t = MEP.simplif5.total(q.l), c = MEP.fractions5.fraction.verifier(r, t[0], t[1]); return c === 'juste' && Number(r.num) !== t[0] ? 'direct' : c; },
      fautes: function (q, r) { const t = MEP.simplif5.total(q.l); return ['num', 'den'].filter(function (n, i) { return Number(r[n]) !== t[i]; }); },
      solution: function (q) { return objet(['num', 'den'], MEP.simplif5.total(q.l)); },
      explication: function (q) { const a = q.l[0], b = q.l[1]; return [MEP.fractions.ensemble([MEP.fractions.produits(a[0], b[0], a[1], b[1]), ' = ', MEP.fractions.fr(a[0] * b[0], a[1] * b[1])]), '.']; },
      exemples: function (q) { const t = MEP.simplif5.total(q.l), r = MEP.simplif5.reduire(t), e = function (a, b) { return objet(['num', 'den'], [a, b]); }; return [[e(t[0] + 1, t[1]), 'faux'], [e(r[0], r[1]), 'direct'], [e(t[0], 0), 'zero'], [e(t[0], ''), 'sansDen'], [e('', t[1]), 'sansNum'], [e('0' + t[0], t[1]), 'zeros']]; } };
  };
  const completer = function () {
    const N = A.slice(0, 4);
    return { titre: 'Simplifier plus astucieusement', remarques: REMARQUES,
      consigne: function (q, champ) { return [MEP.fractions.p('Complète les cases, pour simplifier plus astucieusement le produit ' + q.lettre + ' :'), MEP.fractions5.ligne(q.lettre, trous(q, champ))]; },
      saisie: { type: 'champs', touches: chiffres, champs: champs(N, 3) },
      verifier: function (q, r) {
        const vides = N.filter(function (n) { return !r[n]; }).length;
        return vides ? vides === 4 ? 'vide' : 'incomplet' : zeros(r, N) ? 'zeros' : facteurs(q).every(function (v, i) { return Number(r[N[i]]) === v; }) ? 'juste' : 'faux';
      },
      fautes: function (q, r) { return N.filter(function (n, i) { return Number(r[n]) !== facteurs(q)[i]; }); },
      solution: function (q) { return objet(N, facteurs(q)); },
      explication: function (q) { const v = facteurs(q); return q.l[0][0] + ' = ' + v[0] + ' × ' + q.p + ' ; ' + q.l[0][1] + ' = ' + v[1] + ' × ' + q.k + ' ; ' + q.l[1][0] + ' = ' + v[2] + ' × ' + q.k + ' ; ' + q.l[1][1] + ' = ' + v[3] + ' × ' + q.p + '.'; },
      exemples: function (q) { const v = facteurs(q); return [[objet(N, [v[0] + 1, v[1], v[2], v[3]]), 'faux'], [objet(N, [v[0], '', v[2], v[3]]), 'incomplet'], [objet(N, ['0' + v[0], v[1], v[2], v[3]]), 'zeros']]; } };
  };
  const observer = function (phrase, dessin) { return { titre: 'Observer', observer: true, consigne: function (q) { return [MEP.fractions.p(phrase), dessin(q)]; } }; };
  // Méthode au choix : simplifier le résultat, avec des étapes facultatives, ou simplifier les facteurs.
  const methodes = function (q) {
    const t = MEP.simplif5.total(q.l), f = MEP.simplif5.reduire(t), v = facteurs(q), tous = ['m', 'n1', 'd1'].concat(U, A), vide = objet(tous, tous.map(function () { return ''; }));
    const reponse = function (o) { return Object.assign({}, vide, o); };
    const directe = reponse({ m: 'directe', n1: String(f[0]), d1: String(f[1]) }), facteur = reponse(Object.assign({ m: 'facteurs' }, objet(A, v.concat(f))));
    return { titre: 'Simplifier avec la méthode de ton choix', remarques: REMARQUES, messages: MESSAGES,
      consigne: function (q, champ) {
        return [MEP.fractions.p(['Le produit est égal à ', MEP.fractions.fr(t[0], t[1]), '. Choisis comment simplifier, sans la calculatrice. Tu peux changer d’avis.']), champ('m'), champ('zone:m')];
      },
      saisie: function () {
        const c = { m: { choix: [['directe', 'simplifier directement la fraction résultat'], ['facteurs', 'simplifier les facteurs des produits']], boutons: true, etiquette: 'Méthode' } };
        Object.assign(c, champs(['n1', 'd1'].concat(A), 4));
        U.forEach(function (n, i) { c[n] = { max: 4, facultatif: true, etiquette: ['Étape, facteur du numérateur', 'Étape, diviseur commun au numérateur', 'Étape, facteur du dénominateur', 'Étape, diviseur commun au dénominateur', 'Étape, numérateur', 'Étape, dénominateur'][i] + ', facultatif' }; });
        return { type: 'champs', touches: chiffres, champs: c, selon: { champ: 'm', valeurs: {
          directe: function (champ) { return [MEP.fractions.p('La première ligne est facultative : elle sert à faire une étape.'), MEP.fractions5.ligne(q.lettre, [MEP.fraction([champ('u1'), ' × ', champ('u2')], [champ('u3'), ' × ', champ('u4')]), ' = ', MEP.fraction(champ('u5'), champ('u6'))]), MEP.fractions.p('Fraction simplifiée :'), MEP.fractions5.ligne(q.lettre, [MEP.fraction(champ('n1'), champ('d1'))])]; },
          facteurs: function (champ) { return [MEP.fractions5.ligne(q.lettre, trous(q, champ)), MEP.fractions.p('Fraction simplifiée :'), MEP.fractions5.ligne(q.lettre, [MEP.fraction(champ('n2'), champ('d2'))])]; }
        } } };
      },
      verifier: function (q, r) {
        if (!r.m) return 'choix';
        const noms = r.m === 'directe' ? ['n1', 'd1'] : A, vides = noms.filter(function (n) { return !r[n]; }).length;
        if (vides) return vides === noms.length ? 'vide' : 'incomplet';
        if (zeros(r, noms)) return 'zeros';
        if (r.m === 'facteurs' && !v.every(function (x, i) { return Number(r[A[i]]) === x; })) return 'facteurs';
        return MEP.simplif5.verifier(r.m === 'directe' ? { num: r.n1, den: r.d1 } : { num: r.n2, den: r.d2 }, t);
      },
      solution: function () { return facteur; },
      autresJustes: function () { return [directe]; },
      explication: function (q) { return ['En simplifiant les facteurs :', astuce(q), 'En simplifiant le résultat :', suite(q)]; },
      exemples: function () {
        const autre = function (base, o) { return Object.assign({}, base, o); }, d = String(2 * f[0]), e = String(2 * f[1]);
        return [[autre(facteur, { n2: String(f[0] + 1) }), 'faux'], [autre(directe, { n1: String(f[0] + 1) }), 'faux'], [autre(facteur, { a: String(v[0] + 1) }), 'facteurs'], [autre(directe, { n1: d, d1: e }), 'non_simplifie'], [autre(directe, { d1: '0' }), 'zero'], [autre(directe, { d1: '' }), 'incomplet'], [autre(directe, { n1: '0' + f[0] }), 'zeros'], [autre(vide, { m: 'directe' }), 'vide']];
      } };
  };
  const libre = function (q) {
    const t = MEP.simplif5.total(q.l);
    return { titre: 'Calculer et simplifier', remarques: REMARQUES, messages: MESSAGES,
      consigne: function (q, champ) { return [MEP.fractions.p('Effectue cette multiplication avec la méthode de ton choix. Seul le résultat simplifié est évalué. Tu peux utiliser le brouillon.'), MEP.fractions5.ligne(q.lettre, [MEP.fraction(champ('num'), champ('den'))])]; },
      saisie: function () { return MEP.simplif5.saisie(); },
      verifier: function (q, r) { return MEP.simplif5.verifier(r, t); },
      fautes: function (q, r) { return MEP.simplif5.fautes(r, [t[0], t[1]]); },
      solution: function () { return MEP.simplif5.solution(t); },
      explication: function (q) { return ['En simplifiant les facteurs :', astuce(q), 'En simplifiant le résultat :', suite(q)]; },
      exemples: function () { return MEP.simplif5.exemples(t); } };
  };

  const exo = {
    id: '5N2s4ex5',
    titre: 'Pourquoi simplifier avant de calculer',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'zones', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice', 'brouillon'],
    // Calculatrice aux questions 1, 3 et 5, comme dans l’original. Brouillon à la question 5, et à la question 4 pour les étapes de la première méthode.
    outilsPour: function (q) { return [[], ['calculatrice'], [], ['calculatrice'], ['brouillon'], ['calculatrice', 'brouillon']][q.numero]; },
    // Mêmes nombres aux questions 1 et 2, puis 3 et 4. q.p : diviseur commun du premier numérateur et du second dénominateur ; q.k : l'autre.
    preparer: function (alea) {
      const N = function () { return alea.entier(2, 10); }, pgcd = MEP.fractions.pgcd, lettres = alea.parmi(3, 'ABCDEFGHJKLMNPQRSTUVWXYZ'.split(''));
      const s = lettres.map(function (lettre) {
        const t = MEP.fractions.jusqua(function () { const x = N(), y = N(), z = N(); return [x * y, z * N(), z * N(), N() * y]; }, function (c) {
          const e = c[0], f = c[1], g = c[2], h = c[3], k = pgcd(f, g), p = pgcd(e, h), a = e * g, b = f * h, m = Math.min(p, k);
          return e % f !== 0 && g % h !== 0 && a > 100 && b > 100 && p !== e && p !== h && p > 4 && p < 14 && k !== f && k !== g && k > 4 && k < 14 && p !== k && p * k === pgcd(a, b) && b !== p * k && b % 10 !== 0 && a / m < 1000 && b / m < 1000;
        });
        return { lettre: lettre, l: [[t[0], t[1]], [t[2], t[3]]], p: pgcd(t[0], t[3]), k: pgcd(t[1], t[2]) };
      });
      return [0, 0, 1, 1, 2].map(function (i, n) { return Object.assign({ numero: n + 1 }, s[i]); });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    consigne: function (q) { return MEP.fractions5.ligne(q.lettre, [MEP.fractions.fr(q.l[0][0], q.l[0][1]), ' × ', MEP.fractions.fr(q.l[1][0], q.l[1][1])]); },
    temps: function (q) {
      if (q.numero === 1) return [direct(), observer('Observe toutes les étapes de la simplification du résultat :', suite)];
      if (q.numero === 2) return [completer(), observer('Observe la simplification des produits : elle se fait avec des nombres bien plus petits.', astuce)];
      return [q.numero === 3 ? direct() : q.numero === 4 ? methodes(q) : libre(q)];
    },
    aide: function (zone) {
      zone.append(MEP.fractions.p('Exemple : 15 et 25 sont dans la table de 5 ; 14 et 21 sont dans la table de 7.'),
        MEP.fractions.p(['On peut multiplier puis simplifier le résultat : ', MEP.fractions.ensemble([MEP.fractions.fr(15, 14), ' × ', MEP.fractions.fr(21, 25), ' = ', MEP.fractions.fr(315, 350)]), '. Il faut ensuite diviser par 5, puis par 7 : ', MEP.fractions.ensemble([MEP.fractions.fr(315, 350), ' = ', MEP.fractions.fr(63, 70), ' = ', MEP.fractions.fr(9, 10)]), '.']),
        MEP.fractions.p('On peut aussi simplifier avant de multiplier :'), MEP.fractions5.ligne('Z', [MEP.simplif5.egaux([[3, 5], [3, 7]], [[2, 7], [5, 5]]), ' = ', MEP.fractions.fr(9, 10)]),
        MEP.fractions.p('Dans une question où il faut effectuer directement, on multiplie seulement les numérateurs entre eux et les dénominateurs entre eux.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
