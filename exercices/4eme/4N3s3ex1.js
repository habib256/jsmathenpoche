/*
 * 4N3s3ex1.js — « Puissance de 1 ou −1 (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LISTES = ['f1', 'f2'], RESULTATS = ['r1', 'r2'];
  // Deux puissances de −1 à écrire en produits, puis à calculer (questions 7 et 8). q : { n: [exposant, exposant] }
  const DEUX = {
    lire: function (q, r) {
      const P = MEP.puissances4N3, t = { r1: P.v('(−1)^(' + P.n(q.n[0]) + ')'), r2: P.v('(−1)^(' + P.n(q.n[1]) + ')') };
      return { listes: LISTES.map(function (f, i) { return P.facteurs(r[f], '−1', Math.abs(q.n[i])); }), res: RESULTATS.map(function (k) { const a = {}, b = {}; a[k] = r[k]; b[k] = t[k]; return P.controler(a, b).code; }), t: t };
    },
    verifier: function (q, r) {
      const P = MEP.puissances4N3, l = DEUX.lire(q, r), tous = l.listes.concat(l.res), a = function (c) { return tous.indexOf(c) >= 0; };
      if (tous.every(function (c) { return c === 'vide'; })) return 'vide';
      if (a('vide') || a('incomplet')) return 'incomplet';
      const c = ['ecriture', 'zeros', 'parenthese', 'inutiles'].filter(a)[0];
      if (c) return c;
      if (tous.every(function (x) { return x === 'juste'; })) return 'juste';
      const memes = function (t, x) { return t.every(function (y) { return y === x; }); };
      return memes(l.listes, 'juste') && memes(l.res, 'faux') ? 'resultats' : memes(l.listes, 'nombre') ? 'nombres' : 'faux';
    },
    fautes: function (q, r) { const l = DEUX.lire(q, r); return LISTES.concat(RESULTATS).filter(function (k, i) { return l.listes.concat(l.res)[i] !== 'juste'; }); },
    solution: function (q) { const P = MEP.puissances4N3, t = DEUX.lire(q, {}).t; return { f1: P.listeDe('−1', Math.abs(q.n[0])), r1: t.r1, f2: P.listeDe('−1', Math.abs(q.n[1])), r2: t.r2 }; },
    exemples: function (q) {
      const P = MEP.puissances4N3, s = DEUX.solution(q), a = function (o) { return Object.assign({}, s, o); }, plus = q.n.map(function (n) { return P.listeDe('−1', Math.abs(n) + 1); });
      return [[a({ f1: plus[0], f2: plus[1] }), 'nombres'], [a({ f1: plus[0] }), 'faux'], [a({ r1: s.r2, r2: s.r1 }), 'resultats'], [a({ r1: s.r2 }), 'faux'], [a({ r2: '' }), 'incomplet'], [a({ f1: '' }), 'incomplet'], [a({ f1: s.f1.replace(/[()]/g, '') }), 'parenthese'], [a({ r2: '−' }), 'ecriture'], [a({ r1: '(1)' }), 'inutiles'], [a({ r1: '01' }), 'zeros']];
    },
    consigne: function (q, champ) {
      const P = MEP.puissances4N3, bas = q.n[0] < 0;
      return [MEP.html('p', {}, 'Écris sans utiliser la notation puissance, en choisissant d’abord le nombre de facteurs dont tu vas avoir besoin' + (bas ? ' au dénominateur' : '') + ', puis calcule.')].concat(q.n.map(function (n, i) {
        return MEP.html('p', {}, [MEP.formule('(−1)^(' + P.n(n) + ')'), ' = ', bas ? MEP.fraction('1', champ(LISTES[i])) : champ(LISTES[i]), ' = ', champ(RESULTATS[i])]);
      }));
    },
    saisie: function (q) {
      const P = MEP.puissances4N3, c = P.CHIFFRES.concat(['−', '(', ')']);
      return LISTES.map(function (f, i) { return P.saisieListe(f, (i ? 'Second' : 'Premier') + (q.n[0] < 0 ? ' dénominateur' : ' produit'), 7, ['−', '(', ')']); }).concat({ type: 'champs', touches: c, max: 4, champs: { r1: { etiquette: 'Premier résultat' }, r2: { etiquette: 'Second résultat' } } });
    },
    explication: function (q) {
      const P = MEP.puissances4N3;
      return P.expliquer(q.n.reduce(function (l, n) { const m = Math.abs(n), p = P.produit('−1', m); return l.concat('=(−1)^(' + P.n(n) + ') = ' + (n < 0 ? '1/(' + p + ')' : p) + ' = ' + (m % 2 ? '−1' : '1'), 'Il y a ' + m + ' facteurs négatifs' + (n < 0 ? ' au dénominateur' : '') + ' : le résultat est ' + (m % 2 ? 'négatif' : 'positif')); }, []));
    }
  };

  const exo = {
    id: '4N3s3ex1',
    titre: 'Puissance de 1 ou −1 (découverte)',
    essais: 2,
    large: true,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', parenthese: 'Il faut placer les nombres négatifs entre parenthèses !', inutiles: 'Les parenthèses autour d’un nombre positif sont inutiles !', calcul_oublie: function (q) { return q.n < 0 ? 'Tu as oublié d’effectuer le calcul !' : 'Tu as oublié de calculer ton produit !'; } },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !',
      faux: function (q) { return q.genre === 'cases' ? 'Faux !' : 'Corrige tes erreurs !'; },
      resultat: function (q) { return 'Le produit ' + (q.n < 0 ? 'au dénominateur ' : '') + 'est correct, mais le résultat final est faux !'; },
      nombre: function (q) { return 'Le nombre de facteurs ' + (q.n < 0 ? 'au dénominateur ' : '') + 'est incorrect !'; },
      produit: function (q) { return 'Le produit ' + (q.n < 0 ? 'au dénominateur ' : '') + 'est faux !'; },
      resultats: function (q) { return q.n[0] < 0 ? 'Les produits aux dénominateurs sont corrects, mais les résultats sont faux !' : 'Les produits sont corrects, mais les résultats sont faux !'; },
      nombres: function (q) { return 'Le nombre de facteurs dans chaque ' + (q.n[0] < 0 ? 'dénominateur' : 'produit') + ' est incorrect !'; } },
    preparer: function (alea) { const l = alea.parmi(2, [11, 12, 13, 14, 15, 16, 17, 18, 19]); return { l: l, pair: 2 * alea.entier(5, 10), impair: 2 * alea.entier(5, 9) + 1 }; },
    tirer: function (numero, alea, partie) {
      const s = partie.serie, m = function (n) { return '−' + n; };
      // Quatre puissances à calculer : [calcul, résultat].
      const quatre = function (avant, l, expl) { const t = {}; l.forEach(function (x, i) { t['r' + (i + 1)] = x[1]; }); return { genre: 'cases', corps: avant.concat('Complète :', l.map(function (x, i) { return '$' + x[0] + ' = {r' + (i + 1) + '}$'; })), t: t, plus: '−', max: 3, expl: expl.concat(l.map(function (x) { return '$' + x[0] + ' = ' + x[1] + '$'; })) }; };
      const REGLE1 = 'Règle : une puissance de 1, quel qu’en soit l’exposant (positif ou négatif), vaut toujours 1.', REGLE2 = 'Règle : soit n un entier naturel. Si n est pair, alors $(−1)^(n) = (−1)^(−n) = 1$ ; si n est impair, alors $(−1)^(n) = (−1)^(−n) = −1$.';
      switch (numero) {
        case 1: return quatre([], [['1^(0)', '1'], ['1^(1)', '1'], ['1^(2)', '1'], ['1^(3)', '1']], ['Un nombre différent de 0, à la puissance 0, est égal à 1. Un produit de facteurs égaux à 1 est égal à 1 :']);
        case 2: return { genre: 'liste', b: '1', n: alea.entier(4, 7), res: true };
        case 3: return { genre: 'liste', b: '1', n: -alea.entier(4, 6), maxi: 6, res: true };
        case 4: return { genre: 'cases', corps: ['Complète :', 'Une puissance du nombre 1, quel qu’en soit l’exposant (positif ou négatif), vaut toujours {reponse}.'], t: { reponse: '1' }, plus: '−', max: 3, expl: ['Un produit de facteurs égaux à 1 vaut 1, et l’inverse de 1 est 1.'] };
        case 5: return quatre([REGLE1], [['1^(' + s.l[0] + ')', '1'], ['1^(−' + s.l[1] + ')', '1'], ['−1^(' + s.l[0] + ')', '−1'], ['−1^(−' + s.l[1] + ')', '−1']], ['Sans parenthèses, l’exposant ne porte que sur 1 : on prend l’opposé de la puissance de 1 :']);
        case 6: return quatre([], [['(−1)^(0)', '1'], ['(−1)^(1)', '−1'], ['(−1)^(2)', '1'], ['(−1)^(3)', '−1']], ['Chaque facteur (−1) change le signe du produit :']);
        case 7: return { genre: 'deux', n: [alea.un([4, 6]), alea.un([5, 7])] };
        case 8: return { genre: 'deux', n: [-alea.un([4, 6]), -alea.un([3, 5])] };
        case 9: return { genre: 'cases', corps: ['Soit n un entier naturel.', 'Si n est pair, $(−1)^(n) = (−1)^(−n) = {r1}$', 'et si n est impair, $(−1)^(n) = (−1)^(−n) = {r2}$'], t: { r1: '1', r2: '−1' }, plus: '−', max: 3, expl: ['Un nombre pair de facteurs négatifs donne un produit positif : 1.', 'Un nombre impair de facteurs négatifs donne un produit négatif : −1.', 'L’inverse de 1 est 1 et l’inverse de −1 est −1.'] };
        default: return quatre([REGLE2], [['(−1)^(' + s.pair + ')', '1'], ['(−1)^(−' + s.impair + ')', '−1'], ['(−1)^(' + s.impair + ')', '−1'], ['(−1)^(−' + s.pair + ')', '1']], [s.pair + ' est un nombre pair et ' + s.impair + ' est un nombre impair :']);
      }
    },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p('Pour calculer une puissance, écris le produit de facteurs égaux, puis multiplie :'), P.liste(['multiplier un nombre par 1 ne le change pas : $25×1 = 25$ ;', 'multiplier un nombre par −1 donne son opposé : $25×(−1) = −25$, puis $−25×(−1) = 25$ ;', 'un exposant négatif donne l’inverse : $a^(−8) = 1/(a^(8))$ ;', 'pour tout nombre a différent de 0, $a^(0) = 1$ et $a^(1) = a$ ;', 'dans $−a^(8)$, l’exposant ne porte pas sur le signe − : c’est l’opposé de $a^(8)$.']),
        P.p('Un produit est positif s’il a un nombre pair de facteurs négatifs, négatif s’il en a un nombre impair. Exemple : $(−2)×(−2)×(−2) = −8$.'));
    }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = q.genre === 'deux' ? DEUX : MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
