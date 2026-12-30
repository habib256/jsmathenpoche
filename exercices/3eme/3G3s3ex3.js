/*
 * 3G3s3ex3.js — « Application de la règle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const PHRASES = ['', 'Si le rapport de réduction d’une reproduction d’un solide est', 'Si le coefficient de réduction d’une reproduction d’un solide est', 'Si l’échelle d’une reproduction d’un solide est', 'Si le rapport d’agrandissement d’une reproduction d’un solide est', 'Si le coefficient d’agrandissement d’une reproduction d’un solide est'];
  const pgcd = function (a, b) { return b ? pgcd(b, a % b) : a; };

  const exo = {
    id: '3G3s3ex3',
    titre: 'Application de la règle',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres-reels', 'formules', 'exercices/communs/3G3s1echelles'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²', '³'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’écriture de ce nombre est incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', croise: 'As-tu confondu les aires et les volumes ?', produit: 'k² est égal à k × k, et k³ à k × k × k : ce ne sont pas des produits par 2 ou par 3 !', lineaire: 'Les aires et les volumes ne sont pas multipliés par le même nombre que les longueurs !' },
    // Questions 1 et 2 : un décimal et une fraction plus petits que 1, avec le détail ; 3 à 5 : un décimal, une fraction, un entier.
    preparer: function (alea) { return alea.melange(['decimal', 'fraction']).concat(alea.melange(['decimal', 'fraction', 'entier'])); },
    tirer: function (numero, alea, partie) {
      let nature = partie.serie[numero - 1], k;
      if (nature === 'fraction') { do k = { num: alea.entier(1, 9), den: alea.entier(2, 9) }; while (pgcd(k.num, k.den) > 1 || numero < 3 && k.num > k.den || numero > 3 && k.num < k.den); }
      else if (nature === 'entier') k = { dix: 10 * alea.entier(2, 10) };
      else do k = { dix: numero < 3 ? alea.entier(1, 9) : numero === 3 ? alea.entier(1, 29) : alea.entier(11, 39) }; while (k.dix % 10 === 0);
      return { numero: numero, k: k };
    },
    detail: function (q) { return q.numero < 3; },
    // Valeurs des cases, dans l'ordre : base, exposant, résultat, pour les aires puis les volumes.
    solution: function (q) {
      const E = MEP.echelles3G3, r = {}, f = !!q.k.den;
      [2, 3].forEach(function (e) {
        const v = E.puissance(q.k, e), b = E.puissance(q.k, 1);
        if (exo.detail(q)) { if (f) { r['n' + e] = String(b.num); r['d' + e] = String(b.den); } else r['b' + e] = E.texte(b); r['e' + e] = String(e); }
        if (f) { r['N' + e] = String(v.num); r['D' + e] = String(v.den); } else r['r' + e] = E.texte(v);
      });
      return r;
    },
    fautes: function (q, r) {
      const s = exo.solution(q), l = [], ratio = function (a, b) { const n = Number(r[a]), d = Number(r[b]); if (!(d > 0 && n * Number(s[b]) === d * Number(s[a]))) l.push(a, b); };
      [2, 3].forEach(function (e) {
        if (s['n' + e]) ratio('n' + e, 'd' + e);
        ['b' + e, 'e' + e, 'r' + e].forEach(function (c) { if (s[c] && MEP.comparerReels(r[c], s[c], {}) !== 'juste') l.push(c); });
        if (s['N' + e]) ratio('N' + e, 'D' + e);
      });
      return l;
    },
    verifier: function (q, r) {
      const s = exo.solution(q), n = Object.keys(s), c = n.map(function (x) { return r[x] ? MEP.lireNombre(r[x]).code || '' : 'vide'; }), a = function (x) { return c.indexOf(x) >= 0; };
      if (c.every(function (x) { return x === 'vide'; })) return 'vide';
      if (a('vide')) return 'incomplet';
      if (a('ecriture')) return 'ecriture';
      if (a('zeros')) return 'zeros';
      const f = exo.fautes(q, r);
      if (!f.length) return 'juste';
      if (f.some(function (x) { return !/^[rND]/.test(x); })) return 'faux';
      const val = function (e) { return q.k.den ? r['N' + e] + '/' + r['D' + e] : r['r' + e]; }, k = q.k.den ? q.k.num + '/' + q.k.den : MEP.echelles3G3.texte(MEP.echelles3G3.puissance(q.k, 1)), vaut = function (x, t) { return !/\/0*$/.test(x) && MEP.comparerReels(x, t, {}) === 'juste'; };
      if (vaut(val(2), '(' + k + ')³') && vaut(val(3), '(' + k + ')²')) return 'croise';
      if (vaut(val(2), k) && vaut(val(3), k)) return 'lineaire';
      return vaut(val(2), '2×(' + k + ')') || vaut(val(3), '3×(' + k + ')') ? 'produit' : 'faux';
    },
    autresJustes: function (q) { if (!q.k.den) return []; const s = exo.solution(q); s.N2 = String(2 * s.N2); s.D2 = String(2 * s.D2); return [s]; },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }, k = MEP.echelles3G3.puissance(q.k, 1), t = q.k.den ? null : MEP.echelles3G3.texte(k), x = function (n) { return MEP.saisi(MEP.decimal(q.k.dix * n, 1)).replace(/\s/g, ''); };
      const l = q.k.den ? [[a({ N2: s.N3, D2: s.D3, N3: s.N2, D3: s.D2 }), 'croise'], [a({ N2: String(k.num), D2: String(k.den), N3: String(k.num), D3: String(k.den) }), 'lineaire'], [a({ N2: String(2 * k.num), D2: String(k.den), N3: String(3 * k.num), D3: String(k.den) }), 'produit'], [a({ D3: String(k.den) }), 'faux'], [a({ D3: '' }), 'incomplet'], [a({ D3: '07' }), 'zeros']]
        : [[a({ r2: s.r3, r3: s.r2 }), 'croise'], [a({ r2: t, r3: t }), 'lineaire'], [a({ r2: x(2), r3: x(3) }), 'produit'], [a({ r3: '7777' }), 'faux'], [a({ r3: '' }), 'incomplet'], [a({ r3: '07' }), 'zeros'], [a({ r3: '2,,5' }), 'ecriture']];
      if (exo.detail(q)) l.push([a({ e2: '3', e3: '2' }), 'faux']);
      return l.filter(function (y) { return exo.verifier(q, y[0]) === y[1]; });
    },
    coefficient: function (q) { const k = MEP.echelles3G3.puissance(q.k, 1); return q.k.den ? MEP.fraction(String(k.num), String(k.den)) : MEP.echelles3G3.texte(k); },
    consigne: function (q, champ) {
      const p = MEP.echelles3G3.p, f = !!q.k.den, d = exo.detail(q), par = function (t) { return MEP.html('span', { style: 'padding:0 .3em' }, t); };
      const valeur = function (e) { return f ? MEP.fraction(champ('N' + e), champ('D' + e)) : champ('r' + e); };
      const membre = function (e) { return d ? [MEP.puissance(MEP.html('span', {}, [par('('), f ? MEP.fraction(champ('n' + e), champ('d' + e)) : champ('b' + e), par(')')]), champ('e' + e)), ' = ', valeur(e)] : [valeur(e)]; };
      return [p([PHRASES[q.numero] + ' ', MEP.html('strong', {}, [exo.coefficient(q)]), ',']), p(['alors les aires sont multipliées par : '].concat(membre(2))), p(['et les volumes sont multipliés par : '].concat(membre(3)))];
    },
    saisie: function (q) {
      const c = {}, nom = { b: 'Nombre', e: 'Exposant', r: 'Résultat', n: 'Numérateur', d: 'Dénominateur', N: 'Numérateur du résultat', D: 'Dénominateur du résultat' };
      Object.keys(exo.solution(q)).forEach(function (n) { c[n] = { etiquette: nom[n[0]] + (n[1] === '2' ? ', aires' : ', volumes'), max: n[0] === 'e' ? 1 : n[0] === 'r' ? 7 : 4 }; });
      return { type: 'champs', touches: '1234567890'.split('').concat(q.k.den ? [] : [',']), max: 7, champs: c };
    },
    explication: function (q) {
      const k = q.k.den ? '(' + q.k.num + '/' + q.k.den + ')' : MEP.echelles3G3.texte(MEP.echelles3G3.puissance(q.k, 1)), E = MEP.echelles3G3, ligne = function (t, e) { const v = E.puissance(q.k, e); return MEP.html('div', { style: 'margin:.3em 0' }, [t, MEP.formule(k + (e === 2 ? '²' : '³') + ' = ' + E.texte(v))]); };
      return [ligne('Les aires sont multipliées par le carré du coefficient : ', 2), ligne('Les volumes sont multipliés par le cube du coefficient : ', 3)];
    },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.echelles3G3.p(t)); };
      p('Quand on agrandit ou réduit un solide, toutes ses longueurs sont multipliées par un même nombre k. On l’appelle rapport, coefficient ou échelle.');
      p('Les aires sont alors multipliées par k² = k × k. Les volumes sont multipliés par k³ = k × k × k.');
      p('Si k est plus grand que 1, c’est un agrandissement. Si k est plus petit que 1, c’est une réduction.');
      p('Exemple : k = 1,2. Les aires sont multipliées par 1,2² = 1,44 et les volumes par 1,2³ = 1,728.');
      p(['Exemple avec une fraction : on élève le numérateur et le dénominateur à la même puissance. ', MEP.formule('(3/10)² = 9/100'), ' et ', MEP.formule('(3/10)³ = 27/1000'), '.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
