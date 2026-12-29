/*
 * 5N3s5ex4.js — « Succession d’additions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LETTRES = 'ABCDEFGHIJ';
  // Signes (? : au hasard) et bornes des nombres, question par question ; à la question 3, en dixièmes.
  const petits = [[1, 6], [1, 9], [1, 6]], quinze = [1, 15];
  const PLANS = [['?+-', petits], ['-+?', [[2, 6], [7, 15], [20, 27]]], ['+?-', [[10, 49], [10, 49], [10, 49]]]];
  const plan = function (n) { return PLANS[n - 1] || (n < 8 ? ['?+?-', [quinze, quinze, quinze, quinze]] : ['??+?-', [quinze, quinze, quinze, quinze, quinze]]); };

  const exo = {
    id: '5N3s5ex4',
    titre: 'Succession d’additions',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire toutes les réponses !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', e3: 'Faux ! Trois erreurs !' },
    tirer: function (numero, alea) {
      const p = plan(numero), l = [];
      p[1].forEach(function (b) { let n; do n = alea.entier(b[0], b[1]); while (l.indexOf(n) >= 0); l.push(n); });
      return { nom: LETTRES[numero - 1], termes: l.map(function (n, i) {
        const s = p[0][i] === '?' ? alea.un(['+', '-']) : p[0][i];
        return (s === '-' ? '-' : '') + MEP.decimal(n, numero === 3 ? 1 : 0).texte(0, false);
      }) };
    },
    totaux: function (q) { // [total des positifs, total des négatifs, somme]
      const S = MEP.sommesRelatifs, n = q.termes.map(MEP.nb), t = [1, -1].map(function (s) { return S.total(n.filter(function (x) { return x.signe() === s; })); });
      return t.concat(t[0].plus(t[1]));
    },
    // Les deux totaux sont admis dans les deux ordres : on garde celui qui laisse le moins d'erreurs.
    fautes: function (q, r) {
      const S = MEP.sommesRelatifs, v = S.lireTout(r, ['a', 'b', 'resultat']).valeurs, t = exo.totaux(q);
      const manques = function (x, y) { return [['a', x], ['b', y]].filter(function (c) { return !v[c[0]].egale(c[1]); }).map(function (c) { return c[0]; }); };
      const un = manques(t[0], t[1]), deux = manques(t[1], t[0]);
      return (deux.length < un.length ? deux : un).concat(v.resultat.egale(t[2]) ? [] : ['resultat']);
    },
    verifier: function (q, r) {
      const S = MEP.sommesRelatifs, lu = S.lireTout(r, ['a', 'b', 'resultat']);
      return lu.code || S.compter(exo.fautes(q, r).length);
    },
    solution: function (q) { const t = exo.totaux(q).map(function (n) { return MEP.sommesRelatifs.signe(n); }); return { a: t[0], b: t[1], resultat: t[2] }; },
    autresJustes: function (q) { const s = exo.solution(q); return [{ a: s.b, b: s.a.replace('+', ''), resultat: s.resultat.replace('+', '') }]; },
    explication: function (q) {
      const S = MEP.sommesRelatifs, h = MEP.html, t = exo.totaux(q);
      const groupe = function (s) { return q.termes.filter(function (n) { return MEP.nb(n).signe() === s; }).map(S.affiche); };
      const ligne = function (nom, s, total) { const g = groupe(s); return h('p', {}, nom + ' : ' + g.join(' + ') + (g.length > 1 ? ' = ' + S.affiche(total) : '') + '.'); };
      return [ligne('Positifs', 1, t[0]), ligne('Négatifs', -1, t[1]), h('p', {}, S.expliquerDeux(t[0], t[1]))];
    },
    consigne: function (q, champ) {
      const S = MEP.sommesRelatifs;
      return [MEP.html('p', {}, 'Regroupe les termes de même signe, puis termine le calcul.')].concat(S.lignes([[q.nom, q.termes.map(S.affiche).join(' + ')], [q.nom, [S.bloc(['( ', champ('a'), ' ) + ']), S.bloc(['( ', champ('b'), ' )'])]], [q.nom, [champ('resultat')]]]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−']), max: 6, champs: { a: { etiquette: 'Total des termes d’un signe' }, b: { etiquette: 'Total des termes de l’autre signe' }, resultat: { etiquette: 'Résultat' } } },
    exemples: function (q) {
      const s = exo.solution(q), change = function (o) { return Object.assign({}, s, o); }, sans = s.b.replace('−', '');
      return [[change({ b: sans }), 'e1'], [change({ a: '99', resultat: '98' }), 'e2'], [{ a: '97', b: '98', resultat: '99' }, 'e3'], [change({ a: '' }), 'incomplet'], [change({ b: '−−4' }), 'ecriture'], [change({ a: '0' + s.a.slice(1) }), 'zeros']];
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Exemple : A = (+7) + (−13) + (−11) + (+17) + (−5)'), h('ol', {}, [
        l('On regroupe les termes de même signe. Les positifs : (+7) + (+17) = +24. Les négatifs : (−13) + (−11) + (−5) = −29. On écrit : A = (+24) + (−29).'),
        l('On ajoute ces deux nombres, qui sont de signes contraires. 29 est plus grand que 24, donc la somme est négative. 29 − 24 = 5, donc A = −5.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
