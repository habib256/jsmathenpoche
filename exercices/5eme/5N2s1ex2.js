/*
 * 5N2s1ex2.js — « Fractions égales »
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
    id: '5N2s1ex2',
    titre: 'Fractions égales',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', autre: 'Ces égalités sont justes, mais garde les nombres de la première fraction : multiplie son numérateur et son dénominateur par un même nombre.' },
    messages: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le dernier numérateur !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // e/f = (e × k)/(f × k) ; à la question 9, e et f sont des dixièmes et l'on multiplie par 10k.
    tirer: function (numero, alea) {
      const t = MEP.fractions.jusqua(function () { return [alea.entier(1, 9), alea.entier(1, 9)]; }, function (c) { return c[0] !== c[1]; });
      return { genre: numero < 3 ? 'facteurs' : numero < 5 ? 'produits' : 'direct', e: t[0], f: t[1], k: alea.entier(2, numero === 9 ? 10 : 9), dixiemes: numero === 9 };
    },
    noms: function (q) { return q.genre === 'facteurs' ? ['x', 'y', 'n'] : q.genre === 'produits' ? ['a', 'x', 'b', 'y', 'n'] : ['n']; },
    examiner: function (q, r) {
      const C = MEP.fractions5;
      return C.examiner(r, exo.noms(q), q.genre === 'produits' ? ['b', 'y'] : [], ['n'], function (v) {
        const res = v.n === q.e * q.k ? [] : ['n'];
        if (q.genre === 'direct') return { fautes: res };
        if (q.genre === 'facteurs') return { fautes: C.paire(v, 'x', 'y', q.k, q.k, true).concat(res) };
        const fautes = C.paire(v, 'a', 'x', q.e, q.k).concat(C.paire(v, 'b', 'y', q.f, q.k), res);
        return { fautes: fautes, code: fautes.length && !res.length && v.a * v.x === q.e * q.k && v.b * v.y === q.f * q.k ? 'autre' : '' };
      });
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) {
      const s = { a: q.e, x: q.k, b: q.f, y: q.k, n: q.e * q.k }, r = {};
      exo.noms(q).forEach(function (n) { r[n] = String(s[n]); });
      return r;
    },
    haut: function (q) { return q.dixiemes ? MEP.decimal(q.e, 1) : q.e; },
    bas: function (q) { return q.dixiemes ? MEP.decimal(q.f, 1) : q.f; },
    explication: function (q) {
      const F = MEP.fractions, e = exo.haut(q), f = exo.bas(q), m = q.dixiemes ? 10 * q.k : q.k, d = q.f * q.k;
      return [F.texte(f) + ' × ' + m + ' = ' + d + ' : on multiplie donc aussi le numérateur par ' + m + '. ',
        F.ensemble([F.fr(e, f), ' = ', F.produits(e, m, f, m), ' = ', F.fr(q.e * q.k, d)])].concat(q.e % q.f === 0 ? ['. Remarque : ces nombres sont égaux à ' + q.e / q.f + '.'] : []);
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, C = MEP.fractions5, d = q.f * q.k, debut = F.fr(exo.haut(q), exo.bas(q)), fin = MEP.fraction(champ('n'), String(d));
      const milieu = q.genre === 'facteurs' ? MEP.fraction([q.e + ' × ', champ('x')], [q.f + ' × ', champ('y')])
        : q.genre === 'produits' ? MEP.fraction([champ('a'), ' × ', champ('x')], [champ('b'), ' × ', champ('y')]) : null;
      return [F.p('Complète pour obtenir une fraction égale ' + (q.dixiemes ? 'à cette écriture fractionnaire' : 'à cette fraction') + ', de dénominateur ' + d + ' :'),
        C.ligne('', [debut, ' = '].concat(milieu ? [milieu, ' = '] : [], fin))];
    },
    saisie: function (q) {
      const tous = { a: 'Numérateur, premier facteur', x: 'Numérateur, deuxième facteur', b: 'Dénominateur, premier facteur', y: 'Dénominateur, deuxième facteur', n: 'Numérateur de la dernière fraction' }, d = {};
      exo.noms(q).forEach(function (n) { d[n] = tous[n]; });
      return MEP.fractions5.saisie(d, 3);
    },
    exemples: function (q) {
      const s = exo.solution(q), A = MEP.fractions5.avec, l = [[A(s, { n: String(q.e * q.k + 1) }), q.genre === 'direct' ? 'faux' : 'resultat'], [A(s, { n: '0' + s.n }), 'zeros']];
      if (q.genre !== 'direct') l.push([A(s, { x: String(q.k + 1) }), 'faux'], [A(s, { y: '' }), 'incomplet']);
      if (q.genre === 'produits') l.push([A(s, { a: s.x, x: s.a }), 'juste'], [A(s, { b: '0' }), 'zero'], [A(s, { a: '1', x: String(q.e * q.k), b: '1', y: String(q.f * q.k) }), q.e === 1 && q.f === 1 ? 'juste' : 'autre']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions, h = MEP.html;
      zone.append(F.p(['Une fraction ne change pas quand on multiplie son numérateur ', h('strong', {}, 'et'), ' son dénominateur par un même nombre.']),
        F.p(['Exemple : ', F.fr(5, 12), ' = ', MEP.fraction('?', '36')]),
        F.liste(['On cherche par combien 12 a été multiplié : 12 × 3 = 36.', 'On multiplie aussi 5 par 3 : 5 × 3 = 15.', [F.fr(5, 12), ' = ', F.produits(5, 3, 12, 3), ' = ', F.fr(15, 36)]]),
        F.p(['Avec des nombres décimaux, la règle est la même : ', F.fr('1,1', '1,3'), ' = ', F.produits('1,1', 20, '1,3', 20), ' = ', F.fr(22, 26), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
