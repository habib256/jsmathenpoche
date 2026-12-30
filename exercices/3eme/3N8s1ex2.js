/*
 * 3N8s1ex2.js — « Fonction et proportionnalité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };

  const exo = {
    id: '3N8s1ex2',
    titre: 'Fonction et proportionnalité',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'expressions', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    outils: ['calculatrice'],
    get remarques() { return D().remarques({ vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', expression: 'Ton expression est mal écrite !' }); },
    messages: { faux: function (q, r) { return D().erreurs(exo.fautes(q, r).length); } },
    // Une seule situation pour toute la partie : c, le prix d'un kg en dixièmes d'euro ; v, les masses en kg
    preparer: function (alea) {
      const c = alea.entier(11, 19), a = alea.entier(2, 3), b = alea.entier(4, 7), m = alea.entier(8, 12), v = [0, 1, a, b, m];
      const autre = function (de, fin, bon) { let k; do k = alea.entier(de, fin); while (v.indexOf(k) >= 0 || bon && !bon(c * k)); v.push(k); return k; };
      return { c: c, v: [1, 1, b, m, autre(2, 7, function (p) { return p < 100; }), autre(6, 14, function (p) { return p > 100; }), autre(2, 12), autre(2, 12), autre(2, 15), 0], a: a, b: b, m: m };
    },
    tirer: function (numero, alea, partie) { const s = partie.serie; return numero === 1 ? { n: 1, c: s.c, a: s.a, b: s.b, m: s.m } : { n: numero, c: s.c, v: s.v[numero - 1] }; },
    prix: function (q, v) { return MEP.fonctions3N7.ecrit(q.c * v, 1); },
    attendu: function (q) {
      const c = exo.prix(q, 1);
      if (q.n === 1) return { a: exo.prix(q, q.a), b: exo.prix(q, q.b), m: String(q.m), k: c };
      const x = String(q.v), y = exo.prix(q, q.v);
      return { 2: { x1: x, y1: y }, 3: { x2: x, y2: y }, 4: { x2: x, y2: y }, 5: { x1: x, x2: x, y2: y }, 6: { x1: x, x2: x, y2: y }, 7: { x1: x, y1: y, y2: y }, 8: { x1: x, y1: y, x2: x }, 9: { y1: y, x2: x, y2: y } }[q.n];
    },
    verifier: function (q, r) {
      if (q.n < 10) return D().verifier(exo.attendu(q), r);
      const l = [r.e1, r.e2];
      if (!l[0] && !l[1]) return 'vide';
      if (!l[0] || !l[1]) return 'incomplet';
      const k = l.map(function (t) { return exo.comparer(q, t); });
      return k.some(function (c) { return !/^(juste|faux)$/.test(c); }) ? 'expression' : k[0] === 'juste' && k[1] === 'juste' ? 'juste' : 'faux';
    },
    comparer: function (q, t) { return MEP.comparerExpressions(t, exo.prix(q, 1) + 'x').code; },
    solution: function (q) { const e = exo.prix(q, 1) + 'x'; return q.n < 10 ? D().solution(exo.attendu(q)) : { e1: e, e2: e }; },
    fautes: function (q, r) { return q.n < 10 ? D().fautes(exo.attendu(q), r) : ['e1', 'e2'].filter(function (n) { return exo.comparer(q, r[n]) !== 'juste'; }); },
    exemples: function (q) {
      const s = exo.solution(q), n = Object.keys(s), avec = function (k, v) { const o = Object.assign({}, s); o[k] = v; return o; }, c = exo.prix(q, 1);
      return q.n < 10 ? [[avec(n[0], '100'), 'faux'], [avec(n[0], ''), 'incomplet'], [avec(n[0], '−'), 'signes']]
        : [[{ e1: c + '×x', e2: 'x×' + c }, 'juste'], [avec('e1', 'x'), 'faux'], [avec('e2', c), 'faux'], [avec('e1', c + '×'), 'expression'], [avec('e2', 'x' + c), 'expression'], [avec('e2', ''), 'incomplet']];
    },
    explication: function (q) {
      const F = MEP.fonctions3N7, p = function (v) { return exo.prix(q, v); }, c = p(1);
      if (q.n === 1) return F.blocs(['Le prix est proportionnel à la masse : on multiplie la masse par ' + c + '. ' + q.a + ' × ' + c + ' = ' + p(q.a) + ' ; ' + q.b + ' × ' + c + ' = ' + p(q.b) + '.', 'Pour trouver la masse, on divise : ' + p(q.m) + ' ÷ ' + c + ' = ' + q.m + '.']);
      if (q.n === 10) return F.blocs(['On dit que $f$ est une fonction linéaire car elle correspond à une situation de proportionnalité et son expression est de la forme $f(x) = kx$, où $k$ est un nombre fixé. Ici, $k = ' + c + '$.']);
      return F.blocs(['L’image de ' + q.v + ' par $f$ est ' + p(q.v) + ', car ' + q.v + ' × ' + c + ' = ' + p(q.v) + '.']);
    },
    consigne: function (q, champ) {
      const F = MEP.fonctions3N7, c = exo.prix(q, 1), p = q.v ? exo.prix(q, q.v) : '', kg = function (n) { return n + ' kg de pommes ' + (q.v === 1 ? 'coûte ' : 'coûtent '); };
      if (q.n === 1) return F.blocs(['Sachant que 1 kg de pommes coûte ' + c + ' €, complète le tableau de proportionnalité.']);
      const suite = q.n === 2 ? ['Dans une telle situation, on dit que le prix est fonction de la masse. On note $f$ cette fonction. Complète :', '$f(1) = ' + c + '$ équivaut à dire que ' + kg('{x1}') + '{y1} €.']
        : q.n === 10 ? ['Complète :', kg('$x$') + '{e1} € se traduit par $f(x) = {e2}$.']
          : ['Complète :', kg(q.n > 4 && q.n < 9 ? '{x1}' : q.v) + (q.n > 6 ? '{y1}' : p) + ' € se traduit par $f(' + (q.n === 7 ? q.v : '{x2}') + ') = ' + (q.n === 8 ? p : '{y2}') + '$.'];
      return F.blocs(['1 kg de pommes coûte ' + c + ' €. ' + (q.n > 2 ? 'On note $f$ la fonction qui, à la masse de pommes en kg, associe le prix en €.' : '')].concat(suite), champ);
    },
    figure: function (q, zone, champ) {
      if (q.n === 1) zone.append(MEP.tableauProportionnel([['Masse de pommes (en kg)', '1', String(q.a), String(q.b), champ('m')], ['Prix (en €)', exo.prix(q, 1), champ('a'), champ('b'), exo.prix(q, q.m)]], { gauche: champ('k') }));
      else zone.hidden = true;
    },
    saisie: function (q) { return q.n === 10 ? { type: 'expressions', lettres: ['x'], avec: [',', '/'], sans: ['²'], champs: { e1: { max: 8 }, e2: { max: 8 } } } : D().champs(Object.keys(exo.attendu(q))); },
    aide: function (zone) {
      D().blocs(zone, ['Exemple : 1 kg de cerises coûte 5 €. Le prix est proportionnel à la masse : le prix est égal à 5 fois la masse.', MEP.tableauProportionnel([['Masse (en kg)', '1', '3', '10'], ['Prix (en €)', '5', '15', '50']], { gauche: '5' }),
        'On note $g$ la fonction qui, à la masse, associe le prix. « 3 kg de cerises coûtent 15 € » se traduit par $g(3) = 15$ : 15 est l’image de 3 par $g$.', 'Dans l’écriture $g(3) = 15$, la masse est entre parenthèses et le prix est après le signe =.', 'Pour $x$ kg de cerises, le prix est $5 × x$, que l’on écrit $5x$ : $g(x) = 5x$.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
