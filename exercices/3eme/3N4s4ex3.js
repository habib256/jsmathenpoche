/*
 * 3N4s4ex3.js — « Trois équations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s4ex3',
    titre: 'Trois équations',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'fois']); },
    // Un seul système pour les cinq questions ; prix en centimes.
    preparer: function (alea) {
      const e = function (a, b) { return alea.entier(a, b); };
      return S().jusqua(function () {
        const t = { x: 10 * e(5, 15), y: 10 * e(5, 15), z: 10 * e(5, 15), k1: e(2, 4), k2: e(2, 4), a: [e(2, 3), e(2, 6), e(2, 6)], b: [0, e(2, 6), e(2, 6)], c: [0, e(2, 6), e(2, 6)] };
        t.b[0] = t.k1 * t.a[0]; t.c[0] = t.k2 * t.a[0];
        t.g = [t.k1 * t.a[1] - t.b[1], t.k1 * t.a[2] - t.b[2]]; t.h = [t.k2 * t.a[1] - t.c[1], t.k2 * t.a[2] - t.c[2]];
        return t;
      }, function (t) { return t.x !== t.y && t.x !== t.z && t.y !== t.z && t.k1 !== t.k2 && t.g.concat(t.h).every(function (v) { return v > 1; }) && t.g[0] * t.h[1] !== t.g[1] * t.h[0]; });
    },
    tirer: function (numero, alea, partie) {
      const s = S(), t = partie.serie, cout = function (v) { return v[0] * t.x + v[1] * t.y + v[2] * t.z; }, d = function (c) { return s.d(c, 2); }, eu = s.euros, fois = function (k, v) { return v.map(function (w) { return k * w; }); };
      const lot = function (v) { return v[0] + ' croissants, ' + v[1] + ' baguettes et ' + v[2] + ' pains'; }, duo = function (v) { return v[0] + ' baguettes et ' + v[1] + ' pains'; }, prix = function (v) { return lot(v) + ' coûtent ' + eu(cout(v)) + '.'; };
      const eq = function (v) { return s.l([[v[0], 'x'], [v[1], 'y'], [v[2], 'z']]) + ' = ' + d(cout(v)); }, reste = function (v) { return v[0] * t.y + v[1] * t.z; }, eq2 = function (v) { return s.eq(v[0], 'y', v[1], 'z', d(reste(v))); };
      const N = function (n, v, quoi, p) { return { n: n, g: 'n', v: s.n(v), e: quoi, f: 'faux', max: 6, p: p || [] }; }, q = { lettres: ['x', 'y', 'z'], nombres: true };
      if (numero === 1) {
        q.bas = ['On donne ce système :', { l: [t.a, t.b, t.c].map(function (v) { return [null, eq(v)]; }) }, 'On note $x$ le prix d’un croissant, $y$ le prix d’une baguette et $z$ le prix d’un pain, en euros. Complète le problème que traduit ce système :', prix(t.a), '{b} croissants, ' + t.b[1] + ' baguettes et ' + t.b[2] + ' pains coûtent ' + eu(cout(t.b)) + '.', t.c[0] + ' croissants, {c} baguettes et ' + t.c[2] + ' pains coûtent {p} €.'];
        q.champs = [N('b', t.b[0], 'Nombre de croissants, deuxième achat'), N('c', t.c[1], 'Nombre de baguettes, troisième achat'), N('p', d(cout(t.c)), 'Prix du troisième achat')];
        q.corr = ['Le nombre devant $x$ est le nombre de croissants : ' + t.b[0] + ' dans la deuxième équation. Le nombre devant $y$ est le nombre de baguettes : ' + t.c[1] + ' dans la troisième. Le membre de droite est le prix à payer : ' + eu(cout(t.c)) + '.'];
      } else if (numero === 2) {
        const A = fois(t.k1, t.a), B = fois(t.k2, t.a), p = cout(t.a);
        q.bas = [prix(t.a), prix(t.b), prix(t.c), 'Combien coûtent ' + lot(A) + ' ?', '{u} €', 'Combien coûtent ' + lot(B) + ' ?', '{v} €'];
        q.champs = [N('u', d(cout(A)), 'Premier prix', [['fois', d(p)]]), N('v', d(cout(B)), 'Second prix', [['fois', d(p)]])];
        q.textes = { fois: 'Compare avec les quantités du premier achat !' };
        q.corr = ['Les quantités du premier achat sont multipliées par ' + t.k1 + ', puis par ' + t.k2 + '. Les prix aussi :', { l: [[null, t.k1 + '×' + d(p) + ' = ' + d(cout(A))], [null, t.k2 + '×' + d(p) + ' = ' + d(cout(B))]] }];
      } else if (numero === 3) {
        const A = fois(t.k1, t.a), B = fois(t.k2, t.a);
        q.bas = ['On sait que :', prix(A), prix(t.b), 'Combien coûtent ' + duo(t.g) + ' ?', '{u} €', 'On sait aussi que :', prix(B), prix(t.c), 'Combien coûtent ' + duo(t.h) + ' ?', '{v} €'];
        q.champs = [N('u', d(reste(t.g)), 'Premier prix'), N('v', d(reste(t.h)), 'Second prix')];
        q.corr = ['Les deux premiers achats ont le même nombre de croissants. La différence est de ' + duo(t.g) + ' :', { l: [[null, d(cout(A)) + '−' + d(cout(t.b)) + ' = ' + d(reste(t.g))]] }, 'De même, la différence entre les deux autres achats est de ' + duo(t.h) + ' :', { l: [[null, d(cout(B)) + '−' + d(cout(t.c)) + ' = ' + d(reste(t.h))]] }];
      } else if (numero === 4) {
        q.bas = ['On sait que :', duo(t.g) + ' coûtent ' + eu(reste(t.g)) + '.', duo(t.h) + ' coûtent ' + eu(reste(t.h)) + '.', 'Prix d’une baguette : {y} €', 'Prix d’un pain : {z} €'];
        q.champs = [N('y', d(t.y), 'Prix d’une baguette'), N('z', d(t.z), 'Prix d’un pain')];
        q.corr = ['On note $y$ le prix d’une baguette et $z$ le prix d’un pain :', { s: [eq2(t.g), eq2(t.h)] }, { e: [[eq2(t.g), eq2(t.h)], { elimine: 'z' }] }];
      } else {
        const m = t.a[1] * t.y + t.a[2] * t.z, verif = function (v) { return [null, v[0] + '×' + d(t.x) + '+' + v[1] + '×' + d(t.y) + '+' + v[2] + '×' + d(t.z) + ' = ' + d(cout(v))]; };
        q.bas = ['On sait qu’une baguette coûte ' + eu(t.y) + ' et qu’un pain coûte ' + eu(t.z) + '. ' + prix(t.a), 'Combien coûte un croissant ?', 'Prix d’un croissant : {x} €'];
        q.champs = [N('x', d(t.x), 'Prix d’un croissant')];
        q.corr = [{ l: [[null, t.a[0] + 'x+' + t.a[1] + '×' + d(t.y) + '+' + t.a[2] + '×' + d(t.z) + ' = ' + d(cout(t.a))], [null, t.a[0] + 'x = ' + d(cout(t.a)) + '−' + d(m) + ' = ' + d(t.a[0] * t.x)], [null, 'x = ' + d(t.x)]] }, 'On vérifie que le triplet (' + d(t.x) + ' ; ' + d(t.y) + ' ; ' + d(t.z) + ') est solution des trois équations de départ :', { l: [verif(t.a), verif(t.b), verif(t.c)] }];
      }
      return q;
    },
    aide: function (zone) {
      S().aide(zone, ['Avec trois inconnues, on se ramène à deux inconnues, puis à une seule.', 'Exemple : 2 cafés et 11 thés coûtent 27 €. Donc 4 cafés et 22 thés, deux fois plus, coûtent 54 €.', 'Si 4 cafés et 10 thés coûtent 30 €, la différence entre ces deux achats est de 12 thés : ils coûtent $54−30 = 24$ €.', 'Un thé coûte donc 2 €. On remplace ensuite ce prix dans un achat pour trouver l’autre.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
