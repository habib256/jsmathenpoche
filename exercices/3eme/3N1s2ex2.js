/*
 * 3N1s2ex2.js — « Détermination en listant les diviseurs »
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
    id: '3N1s2ex2',
    titre: 'Détermination en listant les diviseurs',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les zones !', ecriture: 'Ta liste est mal écrite : sépare les nombres par un point-virgule !', zeros: 'Supprime les zéros inutiles !', ordre: 'Écris les nombres dans l’ordre croissant !', double: 'Tu as écrit plusieurs fois la même réponse !', lignes: 'Il manque des décompositions !', surplus: 'Il y a trop de lignes !' },
    messages: { faux: 'Faux !', manque: 'Faux ! Il manque des nombres dans ta liste !', trop: 'Faux ! Il y a des nombres en trop dans ta liste !' },
    // Questions 1 à 6 : n et m ; 7 et 8 : n et p = 13 × son plus grand diviseur autre que lui-même.
    preparer: function (alea) {
      const A = MEP.arithmetique3N1, ok = function (x) { const k = A.diviseurs(x).length; return x < 100 && k >= 6 && k <= 12 && [36, 49, 64, 81].indexOf(x) < 0; };
      let n, m;
      do { n = A.produitPremiers(alea); m = A.produitPremiers(alea); } while (!ok(n) || !ok(m) || A.divise(n, m) || A.diviseurs(A.pgcd(n, m)).length < 3);
      const d = A.diviseurs(n), k = alea.entier(5, 10), l = alea.parmi(2, [11, 13, 17, 19, 23, 29, 31, 37, 41, 47]);
      return { n: n, m: m, p: 13 * d[d.length - 2], k: k, u: k * l[0], v: k * l[1], x: alea.entier(15, 48) };
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    // Nombre à décomposer aux questions 1 et 3.
    nombre: function (q) { return q.numero === 1 ? q.n : q.numero === 3 ? q.m : 0; },
    attendu: function (q) {
      const A = MEP.arithmetique3N1, D = A.diviseurs, L = 'Liste des diviseurs', G = 'PGCD';
      return [null, null, { liste: [D(q.n), L] }, null, { liste: [D(q.m), L] }, { liste: [D(A.pgcd(q.n, q.m)), L] }, { g: [A.pgcd(q.n, q.m), G] },
        { liste: [D(A.pgcd(q.n, q.p)), L] }, { g: [A.pgcd(q.n, q.p), G] }, { g: [q.k, G] }, { g: [q.x, G] }][q.numero];
    },
    produits: function (n) { return MEP.arithmetique3N1.decompositions(n).map(function (d) { return n + ' = ' + d[0] + ' × ' + d[1]; }).join(' ; ') + '.'; },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, x = exo.nombre(q), n = q.n, m = q.m, p = q.p, D = function (k) { return 'Diviseurs de ' + k + ' : ' + A.liste(A.diviseurs(k)) + '.'; }, C = 'Écris les nombres dans l’ordre croissant, séparés par un point-virgule : {liste}';
      if (x) return [A.p('Écris le nombre ' + x + ' de toutes les façons possibles comme un produit de deux nombres entiers positifs. Ajoute autant de lignes que nécessaire (6 au plus).'), A.p('Exemple : 15 = 15 × 1 et 15 = 3 × 5. Les produits 3 × 5 et 5 × 3 comptent pour une seule décomposition.'), champ('l')];
      return A.ps([null, null, [exo.produits(n), 'Donne tous les diviseurs de ' + n + '. ' + C], null, [exo.produits(m), 'Donne tous les diviseurs de ' + m + '. ' + C],
        [D(n), D(m), 'Quels sont les diviseurs communs à ' + n + ' et à ' + m + ' ? ' + C],
        ['Diviseurs communs à ' + n + ' et à ' + m + ' : ' + A.liste(A.diviseurs(A.pgcd(n, m))) + '.', 'Quel est le PGCD de ' + n + ' et de ' + m + ' ?', 'PGCD(' + n + ' ; ' + m + ') = {g}'],
        [D(n), 'Parmi les diviseurs de ' + n + ', quels sont ceux qui sont aussi des diviseurs de ' + p + ' ? ' + C],
        ['Diviseurs de ' + n + ' qui sont aussi des diviseurs de ' + p + ' : ' + A.liste(A.diviseurs(A.pgcd(n, p))) + '.', 'Quel est le PGCD de ' + n + ' et de ' + p + ' ?', 'PGCD(' + n + ' ; ' + p + ') = {g}'],
        ['Sachant que ' + q.u + ' = ' + q.k + ' × ' + q.u / q.k + ' et que ' + q.v + ' = ' + q.k + ' × ' + q.v / q.k + ', quel est le PGCD de ' + q.u + ' et de ' + q.v + ' ?', 'PGCD(' + q.u + ' ; ' + q.v + ') = {g}'],
        ['Sachant que ' + q.x + ' divise ' + 2 * q.x + ', quel est le PGCD de ' + q.x + ' et de ' + 2 * q.x + ' ?', 'PGCD(' + q.x + ' ; ' + 2 * q.x + ') = {g}']][q.numero], champ);
    },
    saisie: function (q) {
      const x = exo.nombre(q);
      return x ? { type: 'deroulement:liste', nom: 'l', max: 6, lignes: ['a', 'b'], modele: x + ' = {a} × {b}', ajouter: 'Ajouter une ligne', enlever: 'Enlever une ligne' } : MEP.arithmetique3N1.saisie(exo.attendu(q));
    },
    verifier: function (q, r) {
      const A = MEP.arithmetique3N1, x = exo.nombre(q);
      if (!x) return A.juger(r, exo.attendu(q)).code;
      const c = MEP.comparerLignes(r.l, A.decompositions(x).map(function (d) { return d.map(String); }), { commute: true });
      if (c !== 'manque' && c !== 'trop') return c;
      // Le nombre de lignes n'est signalé que si un des produits est juste, comme dans l'original.
      if (!r.l.split(' ; ').some(function (l) { const d = l.split('|'); return Number(d[0]) * Number(d[1]) === x; })) return 'faux';
      return c === 'manque' ? 'lignes' : 'surplus';
    },
    fautes: function (q, r) { return exo.nombre(q) ? [] : MEP.arithmetique3N1.juger(r, exo.attendu(q)).fautes; },
    solution: function (q) {
      const A = MEP.arithmetique3N1, x = exo.nombre(q);
      return x ? { l: A.decompositions(x).map(function (d) { return d.join('|'); }).join(' ; ') } : A.solution(exo.attendu(q));
    },
    autresJustes: function (q) {
      const A = MEP.arithmetique3N1, x = exo.nombre(q);
      return x ? [{ l: A.decompositions(x).reverse().map(function (d) { return d[1] + '|' + d[0]; }).join(' ; ') }] : A.autresListes(exo.attendu(q));
    },
    exemples: function (q) {
      const A = MEP.arithmetique3N1, x = exo.nombre(q);
      if (!x) return A.exemples(exo.attendu(q));
      const d = A.decompositions(x).map(function (y) { return y.join('|'); }), s = d.join(' ; ');
      return [[{ l: d.slice(1).join(' ; ') }, 'lignes'], [{ l: [d[0].replace(/\d+$/, x + 1)].concat(d.slice(1)).join(' ; ') }, 'faux'], [{ l: s.replace('1|', '01|') }, 'zeros'], [{ l: s + ' ; ' + d[0] }, 'double'], [{ l: '1|' + (x + 1) }, 'faux']].concat(d.length < 6 ? [[{ l: s + ' ; 2|' + x }, 'surplus']] : []);
    },
    explication: function (q) {
      const A = MEP.arithmetique3N1, x = exo.nombre(q), L = function (k) { return A.liste(A.diviseurs(k)) + '.'; }, n = q.n, m = q.m, p = q.p, g = A.pgcd(n, m), h = A.pgcd(n, p);
      if (x) return A.ps(['On essaie 1, puis 2, puis 3… : ' + exo.produits(x)]);
      return A.ps([null, null, ['Chaque facteur est un diviseur de ' + n + ' : ' + L(n)], null, ['Chaque facteur est un diviseur de ' + m + ' : ' + L(m)],
        ['Les nombres écrits dans les deux listes sont : ' + L(g)], ['Le plus grand des diviseurs communs est ' + g + ', donc PGCD(' + n + ' ; ' + m + ') = ' + g + '.'],
        ['On divise ' + p + ' par chacun des diviseurs de ' + n + '. Le reste est 0 pour : ' + L(h)], ['Le plus grand des diviseurs communs est ' + h + ', donc PGCD(' + n + ' ; ' + p + ') = ' + h + '.'],
        [q.u / q.k + ' et ' + q.v / q.k + ' ont pour seul diviseur commun 1, donc ' + q.k + ' est le plus grand diviseur commun : PGCD(' + q.u + ' ; ' + q.v + ') = ' + q.k + '.'],
        ['Le plus grand diviseur de ' + q.x + ' est ' + q.x + ', et il divise aussi ' + 2 * q.x + '. Donc PGCD(' + q.x + ' ; ' + 2 * q.x + ') = ' + q.x + '.']][q.numero]);
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      A.aideDiviseurs(zone);
      zone.append(A.p('Si deux nombres sont écrits comme produits avec un même facteur, par exemple 26 = 2 × 13 et 34 = 2 × 17, regarde si les autres facteurs ont encore un diviseur commun plus grand que 1.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
