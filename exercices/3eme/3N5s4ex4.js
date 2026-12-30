/*
 * 3N5s4ex4.js — « Opérations sur les inégalités »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; }, R = function () { return MEP.resoudre3N5; };
  const exo = {
    id: '3N5s4ex4',
    titre: 'Opérations sur les inégalités',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations', 'exercices/communs/3N5s3resoudre'],
    outils: ['calculatrice'],
    preparer: function (alea) { return { fin: alea.parmi(2, [0, 1, 2]) }; },
    tirer: function (numero, alea, partie) {
      if (numero === 1) return { genre: 'preuve' };
      const i = I(), l = alea.parmi(2, ['a', 'b', 'c', 'x', 'y', 'z']), x = l[0], y = l[1], s = alea.un(['<', '≤']), E = function (m, n) { return alea.entier(m, n); };
      const t = i.jusqua(function () { const a = numero === 3 ? E(-4, 7) : E(1, 4), c = numero === 3 ? E(-5, 8) : E(2, 5); return { a: a, b: a + E(3, 5), c: c, d: c + E(4, 7) }; }, function (v) { return v.a && v.b && v.c && v.d; });
      const enc = function (g, e, d) { return '$' + i.n(g) + ' ' + s + ' ' + e + ' ' + s + ' ' + i.n(d) + '$'; };
      const p = t.a * t.c, u = t.b * t.d, xy = [x, y].sort().join(''), produit = 'Les nombres sont positifs, on multiplie membre à membre : ' + enc(p, xy, u) + '.';
      const fois = function (k, e, g, d) { const v = [k * g, k * d]; return 'On multiplie par $' + i.n(k) + '$' + (k < 0 ? ', qui est négatif, donc l’ordre change' : '') + ' : ' + (k < 0 ? enc(v[1], i.mono(k, e), v[0]) : enc(v[0], i.mono(k, e), v[1])) + '.'; };
      let e, g, d, corr, methode = '';
      if (numero === 3) {
        const v = alea.parmi(2, [2, 3, 4, 5, 6]);
        e = i.l([[v[0], x], [-v[1], y]]); g = v[0] * t.a - v[1] * t.d; d = v[0] * t.b - v[1] * t.c; corr = [fois(v[0], x, t.a, t.b), fois(-v[1], y, t.c, t.d), 'On ajoute membre à membre ces deux inégalités :'];
      } else {
        const choix = numero === 2 ? E(0, 2) : 3 + partie.serie.fin[numero - 4];
        const simple = function (k, c, avant) { e = i.l(avant ? [[c, ''], [k, xy]] : [[k, xy], [c, '']]); g = k * (k < 0 ? u : p) + c; d = k * (k < 0 ? p : u) + c; corr = [produit].concat(k === 1 ? [] : [fois(k, xy, p, u)], 'On ' + (c < 0 ? 'soustrait ' : 'ajoute ') + Math.abs(c) + ' :'); };
        if (choix === 0) simple(2, -E(1, 5));
        if (choix === 1) simple(1, E(2, 6));
        if (choix === 2) simple(3, E(4, 6), true);
        if (choix === 3) simple(-2, E(1, 5), true);
        if (choix === 4) { const v = E(2, 6); e = i.l([[1, xy], [-v, x]]); g = p - v * t.b; d = u - v * t.a; corr = [produit, fois(-v, x, t.a, t.b), 'On ajoute membre à membre ces deux inégalités :']; methode = ' Pour cela, encadre $' + xy + '$ et $' + i.mono(-v, x) + '$, puis ajoute membre à membre.'; }
        if (choix === 5) { const v = E(2, 5), w = E(3, 5); e = i.l([[-v, y], [w, xy]]); g = w * p - v * t.d; d = w * u - v * t.c; corr = [produit, fois(w, xy, p, u), fois(-v, y, t.c, t.d), 'On ajoute membre à membre ces deux inégalités :']; methode = ' Pour cela, encadre $' + i.mono(w, xy) + '$ et $' + i.mono(-v, y) + '$, puis ajoute membre à membre.'; }
      }
      return { genre: 'encadrer', bas: ['On donne un encadrement de $' + x + '$ et un encadrement de $' + y + '$ : ' + enc(t.a, x, t.b) + ' et ' + enc(t.c, y, t.d) + '.', 'Donne l’encadrement de $' + e + '$ qu’on en déduit avec les opérations sur les inégalités.' + methode + (numero > 2 ? ' Attention au signe moins !' : ''), '{g} $' + s + ' ' + e + ' ' + s + '$ {d}'],
        champs: [{ n: 'g', g: 'n', v: g, e: 'Borne de gauche', max: 5 }, { n: 'd', g: 'n', v: d, e: 'Borne de droite', max: 5 }], corr: corr.concat(enc(g, e, d) + '.') };
    },
    temps: function (q) {
      const i = I();
      if (q.genre === 'encadrer') return [R().question(q, { remarques: Object.assign(i.remarques(['ecriture', 'zeros', 'calculer']), { incomplet: 'Il faut compléter les deux zones de saisie !' }), messages: { faux: 'Faux !' } })];
      return [['+', 'Somme', 'a < b$ et $c < d', 'ajoute', 'a + c', 'b + c', 'b + d', 'c + b', 'd + b'], ['', 'Produit', '0 < a < b$ et $0 < c < d', 'multiplie', 'ac', 'bc', 'bd', 'cb', 'db']].map(function (t) {
        const net = function (e) { return e.replace(/ /g, ''); }, o = ['<', '>'];
        return R().question({ lettres: ['a', 'b', 'c', 'd'], sans: [','], bas: ['Complète la démonstration. On sait que $' + t[2] + '$.', 'On ' + t[3] + (t[0] ? ' $c$ aux deux membres de $a < b$ :' : ' par $c$ les deux membres de $a < b$ :'), '$' + net(t[4]) + '$ {s} {e}', 'On ' + t[3] + (t[0] ? ' $b$ aux deux membres de $c < d$ :' : ' par $b$ les deux membres de $c < d$ :'), '$' + net(t[5]) + '$ {t} {f}', 'Ainsi : $' + net(t[4]) + '$ {u} $' + net(t[6]) + '$'],
          champs: [i.champSigne('s', '<', o, 'Premier signe'), { n: 'e', g: 'e', v: net(t[5]), e: 'Premier membre de droite', max: 7 }, i.champSigne('t', '<', o, 'Deuxième signe'), { n: 'f', g: 'e', v: net(t[6]), e: 'Deuxième membre de droite', max: 7 }, i.champSigne('u', '<', o, 'Dernier signe')],
          justes: [{ s: '<', e: net(t[7]), t: '<', f: net(t[8]), u: '<' }],
          corr: ['$' + net(t[4]) + ' < ' + net(t[5]) + '$ et $' + net(t[5]) + ' < ' + net(t[6]) + '$, donc $' + net(t[4]) + ' < ' + net(t[6]) + '$ : on peut ' + (t[0] ? 'ajouter membre à membre deux inégalités de même sens.' : 'multiplier membre à membre deux inégalités de même sens entre nombres positifs.')] },
        { titre: t[1], remarques: i.remarques(['incomplet', 'ecriture']), messages: i.messages(['faux', 'sens', 'non_reduite']) });
      });
    },
    aide: function (zone) {
      I().aide(zone, ['On peut ajouter membre à membre des inégalités de même sens. On peut les multiplier membre à membre si tous les nombres sont positifs.', 'On ne soustrait pas des inégalités membre à membre : on encadre d’abord l’opposé, puis on ajoute.',
        'Exemple : $10 < r < 11$ et $20 < t < 30$. Pour encadrer $r−2t$ :', { l: [[null, '−60 < −2t < −40'], [null, '10−60 < r−2t < 11−40'], [null, '−50 < r−2t < −29']] }, 'Pour encadrer $rt$ : $10×20 < rt < 11×30$, donc $200 < rt < 330$.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
