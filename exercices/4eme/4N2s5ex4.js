/*
 * 4N2s5ex4.js — « Multiplier par l'inverse »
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
    id: '4N2s5ex4',
    titre: 'Multiplier par l’inverse',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', oppose: 'Attention ! Tu confonds inverse et opposé !', retourne: 'Tu as recopié le diviseur : il faut écrire son inverse !', faux: 'Faux !' },

    // Les questions 1 à 3, puis 4 à 6, portent sur les mêmes nombres.
    preparer: function (alea) {
      const D = MEP.divisions4N2, r = function () { return alea.entier(2, 29); };
      const couple = function () { let e, f; do { e = r(); f = r(); } while (D.pgcd(e, f) !== 1); return { e: e, f: f }; };
      const deux = function () { let e, f, g; do { e = r(); f = r(); g = r(); } while (D.pgcd(e, f) !== 1 || D.pgcd(g, f) !== 1); return { e: e, f: f, g: g }; };
      return { un: couple(), deux: deux(), neuf: { e: r(), f: 1 }, dix: couple() };
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie;
      return Object.assign({ numero: numero, lettre: numero === 7 || numero === 8 }, numero < 4 ? s.un : numero < 7 ? s.deux : numero === 9 ? s.neuf : numero === 10 ? s.dix : { e: 'a', f: 'b' });
    },
    // cases : ce que l'élève complète ; but : [numérateur, dénominateur] de la fraction à écrire.
    noms: function (q) { return [['d'], ['n', 'op'], ['num', 'den'], ['num', 'den'], ['num', 'den', 'op'], ['num', 'den'], ['d'], ['op', 'num', 'den'], ['num', 'den'], ['num', 'den']][q.numero - 1]; },
    but: function (q) { return [null, null, [1, q.f], [q.f, q.g], [q.f, q.g], [q.g, q.f], null, [1, 'b'], [1, q.e], [q.f, q.e]][q.numero - 1]; },
    examiner: function (q, r) {
      const D = MEP.divisions4N2, b = exo.but(q);
      return D.cases(r, exo.noms(q), function (v) {
        const f = [];
        if (v.den === 0) return { code: 'denominateur_nul', fautes: ['den'] };
        ['d', 'n'].forEach(function (n) { if (v[n] !== undefined && v[n] !== q.f) f.push(n); });
        if (v.op && v.op !== 'inverse') f.push('op');
        const bon = !b || (q.lettre ? v.num === b[0] && v.den === b[1] : D.egales(v.num, v.den, b));
        if (!bon) f.push('num', 'den');
        const inverse = !bon && q.numero !== 4 && q.numero !== 5 && !f.some(function (n) { return n === 'op'; }) && (q.lettre ? v.num === b[1] && v.den === b[0] : D.egales(v.num, v.den, [b[1], b[0]]));
        return { code: !f.length ? 'juste' : inverse ? 'retourne' : f[0] === 'op' && f.length === 1 ? 'oppose' : 'faux', fautes: f };
      });
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) {
      const b = exo.but(q) || [], v = { d: q.f, n: q.f, op: 'inverse', num: b[0], den: b[1] }, r = {};
      exo.noms(q).forEach(function (n) { r[n] = String(v[n]); });
      return r;
    },
    autresJustes: function (q) { const b = exo.but(q), s = exo.solution(q); return b && !q.lettre ? [Object.assign({}, s, { num: String(2 * b[0]), den: String(2 * b[1]) })] : []; },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }, l = [], dernier = exo.noms(q)[exo.noms(q).length - 1];
      if (s.op) l.push([a({ op: 'oppose' }), 'oppose']);
      if (s.d) l.push([{ d: '1' }, 'faux']);
      if (s.den) {
        if ([4, 5].indexOf(q.numero) < 0) l.push([a({ num: s.den, den: s.num }), 'retourne']); else l.push([a({ num: s.den, den: s.num }), q.f === q.g ? 'juste' : 'faux']);
        if (!q.lettre) l.push([a({ den: '0' }), 'denominateur_nul'], [a({ num: '01' }), 'zeros']);
      }
      if (exo.noms(q).length > 1) { const v = a({}); v[dernier] = ''; l.push([v, 'incomplet']); }
      return l;
    },
    // Écriture de l'énoncé : le quotient, son diviseur et l'inverse de ce diviseur.
    consigne: function (q, champ) {
      const D = MEP.divisions4N2, n = q.numero, E = D.ensemble, p = function (l) { return MEP.html('p', {}, l); }, fr = function () { return MEP.fraction(champ('num'), champ('den')); };
      const titre = D.p(q.lettre ? 'a et b sont deux nombres quelconques, b différent de 0. Complète :' : 'Complète :'), y = n < 4 ? String(q.f) : q.f + '/' + q.g, egal = n < 4 ? q.e + '/' + q.f + '=' + q.e + '×1/' + q.f : q.e + '/(' + q.f + '/' + q.g + ')=' + q.e + '×1/(' + q.f + '/' + q.g + ')';
      if (n === 1) return [titre, p([MEP.formule(q.e + '/' + q.f + '=' + q.e + '×1/{d}', champ)])];
      if (n === 4) return [titre, p([MEP.formule(q.e + '/(' + q.f + '/' + q.g + ')=' + q.e + '×1/({num}/{den})', champ)])];
      if (n === 7) return [titre, p([MEP.formule('a/b=a×1/{d}', champ)])];
      if (n === 9) return [titre, p(['Diviser par ' + q.e + ' revient à multiplier par ', fr(), '.'])];
      if (n === 10) return [titre, p(['Diviser par ', E(q.e + '/' + q.f), ' revient à multiplier par ', fr(), '.'])];
      if (n === 8) return [titre, p([E('a/b=a×1/b'), ', donc diviser un nombre par le nombre b, différent de 0, revient à le multiplier par ', champ('op'), ' de b, c’est-à-dire par ', fr(), '.'])];
      if (n === 2 || n === 5) return [titre, p([E(egal), ', donc diviser le nombre ' + q.e + ' par ', n === 2 ? champ('n') : fr(), ' revient à le multiplier par ', champ('op'), ' de ', E(y), '.'])];
      return [titre, p([E(egal), ', donc diviser le nombre ' + q.e + ' par ', E(y), ' revient à le multiplier par l’inverse de ', E(y), ', c’est-à-dire à le multiplier par ', fr(), '.'])];
    },
    saisie: function (q) {
      const D = MEP.divisions4N2, m = q.lettre ? 1 : 3, c = {}, noms = { d: 'Dénominateur', n: 'Diviseur', num: 'Numérateur', den: 'Dénominateur' };
      exo.noms(q).forEach(function (n) { c[n] = n === 'op' ? { choix: [['inverse', 'l’inverse'], ['oppose', 'l’opposé']], etiquette: 'Inverse ou opposé' } : { max: m, etiquette: noms[n] }; });
      return { type: 'champs', touches: q.lettre ? ['1', 'a', 'b'] : D.CHIFFRES, champs: c };
    },
    explication: function (q) {
      const D = MEP.divisions4N2, E = D.ensemble, n = q.numero;
      if (n === 1 || n === 7) return [E(q.e + '/' + q.f + '=' + q.e + '×1/' + q.f), ' : diviser par ' + q.f + ', c’est multiplier par l’inverse de ' + q.f + '.'];
      if (n < 4 || n === 8) return ['Diviser un nombre par ' + q.f + ' revient à le multiplier par l’inverse de ' + q.f + ', c’est-à-dire par ', E('1/' + q.f), '.'];
      if (n === 4) return [E(q.e + '/(' + q.f + '/' + q.g + ')=' + q.e + '×1/(' + q.f + '/' + q.g + ')'), ' : diviser par ', E(q.f + '/' + q.g), ', c’est multiplier par l’inverse de ', E(q.f + '/' + q.g), '.'];
      const x = n > 8 ? (n === 9 ? String(q.e) : q.e + '/' + q.f) : q.f + '/' + q.g, y = n > 8 ? q.f + '/' + q.e : q.g + '/' + q.f;
      return ['Diviser par ', E(x), ' revient à multiplier par l’inverse de ', E(x), ', c’est-à-dire par ', E(y), '.'];
    },
    aide: function (zone) {
      const D = MEP.divisions4N2;
      zone.append(D.p('Diviser par un nombre différent de 0 revient à multiplier par son inverse.'),
        D.p([D.ensemble('31/40=31×1/40'), ' : diviser par 40, c’est multiplier par l’inverse de 40, qui est ', D.ensemble('1/40'), '.']),
        D.p([D.ensemble('31/(7/40)=31×1/(7/40)=31×40/7'), ' : diviser par ', D.ensemble('7/40'), ', c’est multiplier par l’inverse de ', D.ensemble('7/40'), ', qui est ', D.ensemble('40/7'), '.']),
        D.p('Attention : l’opposé de 40 est −40. Ce n’est pas son inverse !'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
