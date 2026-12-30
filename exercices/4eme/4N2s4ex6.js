/*
 * 4N2s4ex6.js — « Carré d’une fraction »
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
    id: '4N2s4ex6',
    titre: 'Carré d’une fraction',
    essais: 2,
    modules: ['champs', 'formules', 'nombres-reels', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', signes: 'C’est égal, mais supprime les deux signes « − » !' },
    messages: { faux: 'Faux !', inter: 'Faux ! Le calcul intermédiaire est incorrect !', negatif: 'Faux ! Le carré d’un nombre est toujours positif !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // Questions 1 et 2 : avec la définition du carré ; ensuite, directement. devant : un signe − devant la fraction, dans la parenthèse.
    tirer: function (numero, alea) {
      const S = MEP.sommes4N2, t = S.jusqua(function () { return [alea.entier(1, 13), alea.entier(2, 13)]; }, function (t) { return S.pgcd(t[0], t[1]) === 1; });
      if (numero === 2) t[0] *= -1;
      if (numero > 2 && alea.entier(1, 3) === 3) t[0] *= -1;
      if (numero === 10) t[0] = alea.signe();
      return { nom: S.nom(alea), e: t[0], f: t[1], devant: numero > 2 && t[0] > 0 && alea.entier(0, 1) === 1, detail: numero < 3 };
    },
    noms: function (q) { return (q.detail ? ['a', 'c', 'b', 'd'] : []).concat('num', 'den'); },
    juger: function (q, r) {
      const S = MEP.sommes4N2, noms = exo.noms(q), v = {}, vides = noms.filter(function (n) { return !r[n]; }).length, H = q.e * q.e, B = q.f * q.f, non = function (code, fautes) { return { code: code, fautes: fautes || [] }; };
      if (vides) return non(vides === noms.length ? 'vide' : 'incomplet');
      const mal = noms.filter(function (n) { const l = S.lire(r[n]); v[n] = l && l.v; return !l || !l.simple; });
      if (mal.length) return non('ecriture', mal);
      if (q.detail && (v.a * v.b !== H || v.c * v.d !== B)) return non('inter', (v.a * v.b === H ? [] : ['a', 'b']).concat(v.c * v.d === B ? [] : ['c', 'd']));
      if (v.den === 0) return non('zero', ['den']);
      if (v.num * v.den < 0) return non('negatif', [v.num < 0 ? 'num' : 'den']);
      if (v.num * B !== v.den * H) return non('faux', (v.num === H ? [] : ['num']).concat(v.den === B ? [] : ['den']));
      return non(v.den < 0 ? 'signes' : 'juste');
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) {
      const s = MEP.sommes4N2.saisi, r = { num: s(q.e * q.e), den: s(q.f * q.f) };
      return q.detail ? Object.assign({ a: s(q.e), c: s(q.f), b: s(q.e), d: s(q.f) }, r) : r;
    },
    saisie: function (q) {
      const dits = { a: 'Premier numérateur', c: 'Premier dénominateur', b: 'Deuxième numérateur', d: 'Deuxième dénominateur', num: 'Numérateur du résultat', den: 'Dénominateur du résultat' }, c = {};
      exo.noms(q).forEach(function (n) { c[n] = { max: 4, etiquette: dits[n] }; });
      return { type: 'champs', touches: '1234567890−'.split(''), champs: c };
    },
    fraction: function (q) { const S = MEP.sommes4N2; return (q.devant ? '−' : '') + S.par(q.e) + '/' + q.f; },
    consigne: function (q, champ) {
      const S = MEP.sommes4N2;
      return [S.p(q.detail ? 'Complète en utilisant la définition du carré d’un nombre, puis effectue le calcul.' : 'Effectue directement le calcul.'),
        S.lignes(q.nom, ['(' + exo.fraction(q) + ')²'].concat(q.detail ? '{a}/{c} × {b}/{d}' : [], '{num}/{den}'), champ)];
    },
    explication: function (q) {
      const S = MEP.sommes4N2, f = '(' + exo.fraction(q) + ')', e = Math.abs(q.e);
      return [S.lignes(q.nom, [f + '²', q.devant ? f + ' × ' + f : exo.fraction(q) + ' × ' + exo.fraction(q), '(' + e + '×' + e + ')/(' + q.f + '×' + q.f + ')', e * e + '/' + q.f * q.f])].concat(q.e < 0 || q.devant ? S.p('Le produit de deux nombres négatifs est positif : un carré n’est jamais négatif.') : []);
    },
    exemples: function (q) {
      const s = MEP.sommes4N2.saisi, j = exo.solution(q), avec = function (o) { return Object.assign({}, j, o); };
      return [[avec({ num: s(-q.e * q.e) }), 'negatif'], [avec({ num: s(q.e * q.e + 1) }), 'faux'], [avec({ den: '0' }), 'zero'], [avec({ num: s(-q.e * q.e), den: s(-q.f * q.f) }), 'signes'], [avec({ num: '' }), 'incomplet'], [avec({ num: '5−' }), 'ecriture']]
        .concat(q.detail ? [[avec({ a: '0' }), 'inter'], [avec({ a: s(-q.e), b: s(-q.e) }), 'juste']] : []);
    },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      zone.append(S.p('Le carré d’un nombre est le produit de ce nombre par lui-même. Pour une fraction, on obtient le carré du numérateur sur le carré du dénominateur.'), S.lignes('A', ['(3/17)²', '3/17 × 3/17', '(3×3)/(17×17)', '9/289']),
        S.p('Si la fraction est négative, son carré est positif, car le produit de deux nombres négatifs est positif :'), S.lignes('B', ['((−14)/15)²', '(−14)/15 × (−14)/15', '196/225']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
