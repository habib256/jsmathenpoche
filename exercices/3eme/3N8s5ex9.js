/*
 * 3N8s5ex9.js — « Déterminer l’expression (système) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s5ex9',
    titre: 'Déterminer l’expression (système)',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return Object.assign(A().remarques(), { systeme: 'Il faut écrire le système !' }); },
    get messages() { return Object.assign(A().messages(['faux', 'e1', 'e2']), { une_equation: 'Une des deux équations est fausse !', meme: 'Tu as écrit deux fois la même équation !' }); },
    // Cinq fonctions, deux questions chacune : écrire le système, puis le résoudre
    preparer: function (alea) {
      const g = function () { return alea.signe() * alea.entier(1, 9); };
      return [0, 1, 2, 3, 4].map(function (i) {
        return A().jusqua(function () { return { xA: g(), yA: g(), xB: g(), yB: g() }; }, function (t) {
          const k = t.xB - t.xA, m = t.yB - t.yA;
          return k && m && m % k === 0 && (i !== 0 || m > 0) && (i !== 1 || k > 0);
        });
      });
    },
    tirer: function (numero, alea, partie) {
      const s = S(), t = partie.serie[Math.ceil(numero / 2) - 1], n = s.n, E = [[t.xA, t.yA], [t.xB, t.yB]].map(function (p) { return [s.l([[p[0], 'a'], [1, 'b']]), n(p[1])]; }), systeme = E.map(function (e) { return e.join(' = '); });
      const debut = '$f$ est une fonction affine définie par $f(x) = ax+b$ telle que $f(' + n(t.xA) + ') = ' + n(t.yA) + '$ et $f(' + n(t.xB) + ') = ' + n(t.yB) + '$.';
      if (numero % 2) {
        const champ = function (nom, e, max) { return { n: nom, g: 'x', e: e, max: max }; };
        return { systeme: systeme, E: E, lettres: ['a', 'b'], sans: ['²', '×', '(', ')'], bas: [debut, 'Écris un système de deux équations d’inconnues $a$ et $b$ qui permet de calculer $a$ et $b$ :', '{g1} = {d1}', '{g2} = {d2}'],
          champs: [champ('g1', 'Première équation, membre de gauche', 9), champ('d1', 'Première équation, membre de droite', 6), champ('g2', 'Seconde équation, membre de gauche', 9), champ('d2', 'Seconde équation, membre de droite', 6)],
          corr: [[t.xA, t.yA, 0], [t.xB, t.yB, 1]].map(function (p) { return '$f(' + n(p[0]) + ') = ' + n(p[1]) + '$ s’écrit $a×' + s.par(p[0]) + '+b = ' + n(p[1]) + '$, donc $' + systeme[p[2]] + '$.'; }) };
      }
      const k = t.xB - t.xA, m = t.yB - t.yA, a = m / k, b = t.yA - a * t.xA;
      return { nombres: true, compte: true, bas: [debut, 'Résous maintenant le système d’inconnues $a$ et $b$ :', { s: systeme }, '$a =$ {a}', '$b =$ {b}'],
        champs: [{ n: 'a', g: 'n', v: n(a), e: 'Valeur de a', f: 'faux', max: 5 }, { n: 'b', g: 'n', v: n(b), e: 'Valeur de b', f: 'faux', max: 5 }],
        corr: ['On soustrait membre à membre la première équation de la seconde :', { l: [[null, E[1][0] + '−(' + E[0][0] + ') = ' + n(t.yB) + '−' + s.par(t.yA)]].concat([[null, s.mono(k, 'a') + ' = ' + n(m)]], k === 1 ? [] : [[null, 'a = ' + n(a), 'on divise par ' + n(k)]]) },
          'On remplace $a$ par ' + n(a) + ' dans la première équation :', { l: [[null, n(t.xA) + '×' + s.par(a) + '+b = ' + n(t.yA)], [null, 'b = ' + n(t.yA) + '−' + s.par(t.xA * a)], [null, 'b = ' + n(b)]] }, 'Donc $f(x) = ' + s.l([[a, 'x'], [b, '']]) + '$.'] };
    },
    analyser: function (q, r) {
      if (!q.systeme) return A().juger(q, r);
      const noms = ['g1', 'd1', 'g2', 'd2'], pleins = noms.filter(function (n) { return (r[n] || '').trim(); });
      if (pleins.length < 4) return { code: pleins.length ? 'incomplet' : 'systeme', fautes: [] };
      const mal = noms.filter(function (n) { return MEP.lireFormule(r[n]).code; });
      if (mal.length) return { code: 'ecriture', fautes: mal };
      const trouve = [1, 2].map(function (i) { return q.systeme.map(function (e) { return MEP.comparerEgalites(r['g' + i] + '=' + r['d' + i], e.replace(/ /g, ''), { mode: 'equivalente' }).code === 'juste'; }); });
      const quel = trouve.map(function (l) { return l.indexOf(true); }), fautes = quel.reduce(function (l, v, i) { return v < 0 ? l.concat('g' + (i + 1), 'd' + (i + 1)) : l; }, []);
      if (fautes.length) return { code: fautes.length === 4 ? 'faux' : 'une_equation', fautes: fautes };
      return quel[0] === quel[1] ? { code: 'meme', fautes: ['g2', 'd2'] } : { code: 'juste', fautes: [] };
    },
    verifier: function (q, r) { return exo.analyser(q, r).code; },
    fautes: function (q, r) { return exo.analyser(q, r).fautes; },
    ecrire: function (E) { return { g1: E[0][0], d1: E[0][1], g2: E[1][0], d2: E[1][1] }; },
    solution: function (q) { return q.systeme ? exo.ecrire(q.E) : A().solution(q); },
    autresJustes: function (q) {
      if (!q.systeme) return [];
      const s = S(), e = q.E;
      return [exo.ecrire([e[1], e[0]]), exo.ecrire([[s.renverser(e[0][0]), e[0][1]], [e[1][1], e[1][0]]])];
    },
    exemples: function (q) {
      if (!q.systeme) return A().exemples(q);
      const e = q.E, s = S(), non = function (x) { return [x[0], s.n(20 + Number(x[1].replace('−', '-')))]; };
      return [[{ g1: '', d1: '', g2: '', d2: '' }, 'systeme'], [Object.assign(exo.ecrire(e), { d2: '' }), 'incomplet'], [Object.assign(exo.ecrire(e), { g1: 'a+' }), 'ecriture'], [exo.ecrire([e[0], non(e[1])]), 'une_equation'], [exo.ecrire([non(e[0]), non(e[1])]), 'faux'], [exo.ecrire([e[0], e[0]]), 'meme']];
    },
    aide: function (zone) {
      A().aide(zone, ['$g(x) = ax+b$ signifie que l’on multiplie $x$ par $a$, puis que l’on ajoute $b$. Chaque image connue donne donc une équation d’inconnues $a$ et $b$.', 'Exemple : $g(10) = 25$ et $g(−2) = 1$. On obtient le système :', { s: ['10a+b = 25', '−2a+b = 1'] }, 'Pour le résoudre, on soustrait membre à membre les deux équations, ce qui élimine $b$ :', { l: [[null, '10a+b−(−2a+b) = 25−1'], [null, '12a = 24'], [null, 'a = 2']] }, 'On remplace $a$ par 2 dans une des équations :', { l: [[null, '10×2+b = 25'], [null, 'b = 5']] }, 'Donc $g(x) = 2x+5$.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
