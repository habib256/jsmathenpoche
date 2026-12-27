/*
 * 6N3mental.js — calcul mental sur les décimaux (6N3s1, 6N3s7ex4 et ex5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Sommes et différences : q = { op: '+' ou '−', a: '10,7', b: '8,52' }.
// Produits et quotients par une puissance de dix : q = { op: '×' ou '÷', n: '0,56', k: 2 (100) ou -2 (0,01), avant: puissance écrite d'abord }.
// À charger après « nombres », « numeration », « 6N1decimaux » et « 6N2calcul ».
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const BLANC = String.fromCharCode(160);
  const ec = function (n, d) { return MEP.decimal(n, d).texte(0, false); };
  const jusqua = function (tirer, convient) { let t; do t = tirer(); while (!convient(t)); return t; };
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const p = function (t) { return h('p', {}, t); };
  const liste = function (l) { return h('ul', {}, l.map(function (t) { return h('li', {}, t); })); };

  const M = MEP.mental = {
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },

    /* ---------- Additions (exercices 2 et 3) ---------- */

    // Tirage en centièmes : parties entières e, parties décimales d.
    tirerSomme: function (numero, alea) {
      const c = function () { return alea.entier(1, 9); }, cc = function () { return c() * 10 + c(); };
      const deux = function (f, g, convient) { return jusqua(function () { return [f(), g()]; }, function (t) { return convient(t[0], t[1]); }); };
      const e19 = function () { return alea.entier(0, 19); }, e9 = function () { return alea.entier(0, 9); };
      const petit = function (a, b) { return a + b < 20; }, retenue = function (a, b) { return a % 10 + b % 10 >= 10; };
      let d, e;
      if (numero === 1) { d = [0, c() * 10]; e = [c(), c()]; }
      if (numero === 2) { d = [c() * 10, 0]; e = [c(), c()]; }
      if (numero === 3) {
        d = deux(c, c, function (a, b) { return a + b < 10; }).map(function (x) { return 10 * x; });
        e = deux(function () { return alea.entier(1, 19); }, function () { return alea.entier(1, 19); }, petit);
      }
      if (numero === 4) { d = deux(function () { return c() * 10; }, cc, function (a, b) { return a + b < 100; }); e = deux(e19, e19, petit); }
      if (numero === 5) { d = deux(c, cc, function (a, b) { return a + b % 10 < 10; }); e = deux(e19, e19, petit); }
      if (numero === 6 || numero === 7) { d = deux(cc, cc, function (a, b) { return a + b < 100; }); e = deux(e19, e19, function (a, b) { return numero === 7 || !retenue(a, b); }); }
      if (numero > 7) { d = deux(cc, cc, function (a, b) { return a + b > 99; }); e = numero < 10 ? [e9(), e9()] : deux(e19, e19, retenue); }
      return { op: '+', a: ec(e[0] * 100 + d[0], 2), b: ec(e[1] * 100 + d[1], 2) };
    },

    /* ---------- Soustractions (exercices 5 et 6) ---------- */

    // Par question : parties entières (de, à, deuxième : de, à), puis parties décimales en centièmes.
    tirerDifference: function (numero, alea) {
      const c = function () { return alea.entier(1, 9) * 10; }, cc = function () { return alea.entier(1, 99); }, zero = function () { return 0; };
      const plus = function (a, b) { return a > b; }, moins = function (a, b) { return a < b; }, tout = function () { return true; };
      const l = [
        [[0, 10, 1, 10], c, zero, tout], [[0, 10, 0, 10], c, c, plus], [[0, 20, 0, 20], c, c, plus], [[1, 9, 1, 9], zero, c, tout], [[0, 20, 0, 20], zero, cc, tout],
        [[0, 10, 0, 10], cc, c, plus], [[0, 20, 0, 20], c, cc, plus], [[0, 20, 0, 20], c, c, moins], [[0, 10, 0, 0], c, cc, moins], [[0, 10, 0, 10], cc, c, moins]
      ][numero - 1], b = l[0];
      const e = jusqua(function () { return [alea.entier(b[0], b[1]), alea.entier(b[2], b[3])]; }, function (t) { return t[0] > t[1]; });
      const d = jusqua(function () { return [l[1](), l[2]()]; }, function (t) { return l[3](t[0], t[1]); });
      return { op: '−', a: ec(e[0] * 100 + d[0], 2), b: ec(e[1] * 100 + d[1], 2) };
    },

    /* ---------- Niveaux au choix (exercices 4 et 7) ---------- */

    // v : { entiers, decimales, retenues } ; retenues : -1 au hasard, 0 aucune, 1 peu, 2 beaucoup.
    tirerReglee: function (op, v, alea) {
      const moins = op === '−', n = v.entiers + v.decimales, dix = function (k) { return Math.pow(10, k); };
      let a, b;
      if (v.retenues < 0) {
        if (moins && v.entiers + v.decimales === 2) { // niveau facile : un seul des deux nombres a une virgule
          do {
            const virgule = alea.entier(0, 1), x = alea.entier(1, 9);
            a = alea.entier(0, 9) * 10 + virgule * x;
            b = alea.entier(0, 9) * 10 + (1 - virgule) * x;
          } while (a <= b || !b);
        } else {
          const nombre = function () { return alea.entier(0, dix(v.entiers)) * dix(v.decimales) + alea.entier(1, dix(v.decimales) - 1); };
          do { a = nombre(); b = nombre(); } while (moins && a <= b);
        }
        return { op: op, a: ec(a, v.decimales), b: ec(b, v.decimales) };
      }
      // Chiffre par chiffre : les colonnes choisies ont une retenue, les autres non.
      const combien = !v.retenues ? 0 : v.retenues === 1 ? (n < 4 ? 1 : alea.entier(1, 2)) : moins ? n - 1 : n === 2 ? 2 : alea.entier(n - 1, n);
      const rangs = [];
      for (let i = moins ? 1 : 0; i < n; i++) rangs.push(i); // une soustraction n'a pas de retenue dans la première colonne
      const avec = alea.parmi(combien, rangs);
      const convient = function (x, y, i) {
        if ((i === 0 || i === n - 1) && !(x && y)) return false;
        if (avec.indexOf(i) >= 0) return moins ? x < y : x + y > 9;
        return moins ? x - y >= (v.retenues ? 1 : 0) : x + y <= (v.retenues ? 8 : 9);
      };
      do {
        a = b = 0;
        for (let i = 0; i < n; i++) {
          const t = jusqua(function () { return [alea.entier(0, 9), alea.entier(0, 9)]; }, function (u) { return convient(u[0], u[1], i); });
          a = a * 10 + t[0];
          b = b * 10 + t[1];
        }
      } while (moins && a === b);
      return { op: op, a: ec(a, v.decimales), b: ec(b, v.decimales) };
    },

    /* ---------- Multiplier ou diviser par 10, 100… 0,1 ; 0,01… ---------- */

    // t : { op, k: [de, à], e: [de, à], n: fonction, somme: k + e plus petit que somme } ; le nombre est n × 10^e.
    tirerPuissance: function (t, alea) {
      const u = jusqua(function () { return [alea.entier(t.k[0], t.k[1]), alea.entier(t.e[0], t.e[1])]; }, function (v) { return !t.somme || v[0] + v[1] < t.somme; });
      return { op: t.op, n: MEP.decimaux.decaler(t.n(alea), u[1]).texte(0, false), k: u[0], avant: t.op === '×' && alea.entier(0, 1) === 1 };
    },
    puissance: function (k) { return MEP.decimaux.decaler(1, k); },

    /* ---------- Commun ---------- */

    resultat: function (q) {
      if (q.op === '+') return MEP.nb(q.a).plus(q.b);
      if (q.op === '−') return MEP.nb(q.a).moins(q.b);
      return MEP.decimaux.decaler(q.n, q.op === '×' ? q.k : -q.k);
    },
    ecrire: function (q) {
      const t = q.n ? [q.n, M.puissance(q.k)] : [q.a, q.b];
      if (q.avant) t.reverse();
      return t.map(function (x) { return MEP.nb(x).texte(); }).join(' ' + q.op + ' ');
    },
    // Un calcul ne doit pas être coupé en fin de ligne.
    expliquer: function (q) { return M.phrase(q).replace(/ ([+−×÷=]) /g, BLANC + '$1' + BLANC); },
    phrase: function (q) {
      const r = M.resultat(q), n = MEP.nb(q.n || 0).texte();
      if (!q.n) {
        const a = MEP.nb(q.a), b = MEP.nb(q.b), d = Math.max(a.decimales, b.decimales), meme = a.decimales === b.decimales;
        return (meme ? '' : 'Avec autant de chiffres après la virgule : ') + a.texte(d) + ' ' + q.op + ' ' + b.texte(d) + ' = ' + r.texte(d) + (r.decimales < d ? ' = ' + r.texte() : '') +
          (q.op === '−' ? ', car ' + r.texte() + ' + ' + b.texte() + ' = ' + a.texte() : '') + '.';
      }
      const x = MEP.decimaux.puissance(Math.abs(q.k)).texte(), pk = M.puissance(q.k).texte(), fois = (q.op === '×') === (q.k > 0);
      return (q.k > 0 ? (fois ? 'Multiplier' : 'Diviser') + ' par ' + x + ' donne à chaque chiffre une valeur ' + x + ' fois plus ' + (fois ? 'grande' : 'petite')
        : (q.op === '×' ? 'Multiplier' : 'Diviser') + ' par ' + pk + ' revient à ' + (fois ? 'multiplier' : 'diviser') + ' par ' + x) + ' : ' + n + (fois ? ' × ' : ' ÷ ') + x + ' = ' + r.texte() + '.';
    },
    verifier: function (q, reponse) { return MEP.decimaux.verifier(reponse, M.resultat(q)); },
    solution: function (q) { return MEP.saisi(M.resultat(q)); },
    exemples: function (q) {
      const r = M.resultat(q), e = MEP.decimaux.malEcrits(r);
      if (q.n) return e.concat([[MEP.saisi(MEP.decimaux.decaler(r, 1)), 'faux'], [MEP.saisi(MEP.decimaux.decaler(r, -1)), 'faux'], [MEP.saisi(MEP.decimaux.decaler(q.n, q.op === '×' ? -q.k : q.k)), 'faux']]);
      return e.concat([[MEP.saisi(r.plus('0,1')), 'faux'], [MEP.saisi(r.plus(1)), 'faux']]);
    },

    /* ---------- Aides : exemples pris hors des tirages ---------- */

    aideSomme: function (zone) {
      zone.append(p(['Exemple : ', h('strong', {}, '130,7 + 28,52')]), h('ol', {}, [
        'Écris les deux nombres avec autant de chiffres après la virgule : 130,70 + 28,52. Ainsi, tu n’ajoutes pas des dixièmes avec des centièmes.',
        'Ajoute les centièmes : 0 + 2 = 2.',
        'Ajoute les dixièmes : 7 + 5 = 12. 12 dixièmes, c’est 1 unité et 2 dixièmes : écris 2 et retiens 1.',
        'Ajoute les parties entières, sans oublier la retenue : 130 + 28 + 1 = 159.',
        'Place la virgule : 130,7 + 28,52 = 159,22.'
      ].map(function (t) { return h('li', {}, t); })));
    },
    aideDifference: function (zone) {
      zone.append(p(['Exemple : ', h('strong', {}, '139,7 − 28,52')]), h('ol', {}, [
        'Écris les deux nombres avec autant de chiffres après la virgule : 139,70 − 28,52.',
        'Centièmes : 0 − 2 est impossible. On prend 1 dixième, c’est-à-dire 10 centièmes : 10 − 2 = 8.',
        'Dixièmes : il en reste 6 sur les 7. 6 − 5 = 1.',
        'Parties entières : 139 − 28 = 111.',
        'Place la virgule : 139,7 − 28,52 = 111,18. Vérifie : 111,18 + 28,52 = 139,7.'
      ].map(function (t) { return h('li', {}, t); })));
    },
    tableaux: function (zone, legende, avant, apres) { // le même nombre avant et après, dans le tableau des rangs
      const noms = ['centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes'];
      zone.append(p(legende), MEP.decimaux.tableau([noms], avant, 2), p('devient'), MEP.decimaux.tableau([noms], apres, 2));
    },
    aidePuissances: function (zone, op, negatif) {
      const grand = ['', '', '6', '2', '3', '4'], petit = ['6', '2', '3', '4', '', ''];
      if (!negatif && op === '×') {
        zone.append(p('Multiplier par 10, 100, 1 000…, c’est donner à chaque chiffre une valeur 10, 100, 1 000… fois plus grande.'));
        M.tableaux(zone, '6,234 × 100 : chaque chiffre avance de deux rangs vers la gauche.', grand, petit);
        zone.append(liste(['6,234 × 100 = 623,4. Dans l’écriture, la virgule se trouve deux rangs plus à droite.', 'Pour × 10, c’est un rang ; pour × 1 000, trois rangs…', 'On complète avec des zéros si besoin : 6,234 × 10 000 = 62 340.', 'On enlève les zéros inutiles : 0,6234 × 10 = 6,234.']));
      } else if (!negatif) {
        zone.append(p('Diviser par 10, 100, 1 000…, c’est donner à chaque chiffre une valeur 10, 100, 1 000… fois plus petite.'));
        M.tableaux(zone, '623,4 ÷ 100 : chaque chiffre recule de deux rangs vers la droite.', petit, grand);
        zone.append(liste(['623,4 ÷ 100 = 6,234. Dans l’écriture, la virgule se trouve deux rangs plus à gauche.', 'Pour ÷ 10, c’est un rang ; pour ÷ 1 000, trois rangs…', 'On complète avec des zéros si besoin : 6,234 ÷ 100 = 0,06234.']));
      } else if (op === '×') {
        zone.append(p('0,1, c’est un dixième. Prendre un dixième d’un nombre, c’est le diviser par 10.'), liste(['Multiplier par 0,1 revient à diviser par 10.', 'Multiplier par 0,01 revient à diviser par 100.', 'Multiplier par 0,001 revient à diviser par 1 000, et ainsi de suite.']),
          p('Exemple : 623,4 × 0,01 = 623,4 ÷ 100 = 6,234. Chaque chiffre recule de deux rangs vers la droite.'), p('On complète avec des zéros si besoin : 6,234 × 0,01 = 0,06234.'));
      } else {
        zone.append(p('Dans 1 unité, il y a 10 dixièmes : 1 ÷ 0,1 = 10.'), liste(['Diviser par 0,1 revient à multiplier par 10.', 'Diviser par 0,01 revient à multiplier par 100.', 'Diviser par 0,001 revient à multiplier par 1 000, et ainsi de suite.']),
          p('Exemple : 6,234 ÷ 0,01 = 6,234 × 100 = 623,4. Chaque chiffre avance de deux rangs vers la gauche.'), p('On complète avec des zéros si besoin : 6,234 ÷ 0,0001 = 62 340.'));
      }
    },
    aideQuatre: function (zone) {
      zone.append(p('Cherche d’abord si le résultat est plus grand ou plus petit que le nombre de départ.'), liste([
        'Il devient plus grand si on multiplie par 10, 100… ou si on divise par 0,1 ; 0,01…',
        'Il devient plus petit si on divise par 10, 100… ou si on multiplie par 0,1 ; 0,01…'
      ]), p('Exemples :'), liste(['6,234 × 100 = 623,4', '6,234 ÷ 0,01 = 6,234 × 100 = 623,4', '623,4 ÷ 100 = 6,234', '623,4 × 0,01 = 623,4 ÷ 100 = 6,234']),
      p('Compte bien les rangs : un pour 10 et 0,1 ; deux pour 100 et 0,01 ; trois pour 1 000 et 0,001…'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
