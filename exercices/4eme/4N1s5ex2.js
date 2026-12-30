/*
 * 4N1s5ex2.js — « Énigmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const MOTS = { m1: ['l’opposé', 'opposé'], m2: ['positif'] };

  const exo = {
    id: '4N1s5ex2',
    titre: 'Énigmes',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire toutes les réponses !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', accent: 'Attention aux accents !' },
    messages: { e1: 'Faux ! Une erreur.', e2: 'Faux ! Deux erreurs.', e3: 'Faux ! Trois erreurs.', e4: 'Faux ! Quatre erreurs.', faux: 'Faux !' },
    tirer: function (numero, alea) { return numero === 1 ? { numero: 1, n: 2 * alea.entier(1001, 1012) } : numero === 5 ? { numero: 5, x: alea.entier(3, 6) } : { numero: numero }; },
    attendu: function (q) { return { a: -q.n, b: -q.n - 1, c: 1, d: -1 }; },
    fautes: function (q, r) {
      if (q.numero === 1) return MEP.calculs4N1.fautes(r, exo.attendu(q));
      if (q.numero === 2) return Object.keys(MOTS).filter(function (n) { return MEP.comparerMot(r[n], MOTS[n]) !== 'juste'; });
      const s = exo.solution(q);
      return q.numero === 5 ? (r === s ? [] : ['reponse']) : ['a', 'b'].filter(function (n) { return r[n] !== s[n]; });
    },
    verifier: function (q, r) {
      if (q.numero === 1) return MEP.calculs4N1.verifierTout(r, exo.attendu(q));
      if (q.numero === 5) return !r ? 'vide' : exo.fautes(q, r).length ? 'faux' : 'juste';
      const noms = q.numero === 2 ? ['m1', 'm2'] : ['a', 'b'], vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 2 ? 'vide' : 'incomplet';
      const codes = q.numero === 2 ? noms.map(function (n) { return MEP.comparerMot(r[n], MOTS[n]); }) : [];
      if (codes.indexOf('accent') >= 0 && codes.indexOf('faux') < 0) return 'accent';
      return MEP.sommesRelatifs.compter(exo.fautes(q, r).length);
    },
    solution: function (q) {
      if (q.numero === 1) return MEP.calculs4N1.solutionDe(exo.attendu(q));
      if (q.numero === 5) return q.x % 2 ? '+' : '−';
      return q.numero === 2 ? { m1: MOTS.m1[0], m2: MOTS.m2[0] } : q.numero === 3 ? { a: '+', b: '−' } : { a: '−', b: '−' };
    },
    explication: function (q) {
      const t = function (n) { return q.n ? MEP.nb(n).texte() : ''; };
      return MEP.calculs4N1.phrases([
        ['Une somme de termes tous égaux à −1 : on ajoute les distances à zéro. ' + t(q.n) + ' × (−1) = ' + t(-q.n) + ' et ' + t(q.n + 1) + ' × (−1) = ' + t(-q.n - 1) + '.', 'Un produit est positif si le nombre de facteurs négatifs est pair (' + t(q.n) + ' est pair) et négatif s’il est impair (' + t(q.n + 1) + ' est impair).'],
        ['Multiplier par −1 change seulement le signe : on obtient l’opposé.', 'Le carré d’un nombre est le produit de deux facteurs de même signe : il n’est jamais négatif.'],
        ['Le produit est négatif : A et B sont de signes contraires.', 'A est supérieur à B : A est donc le nombre positif, et B le nombre négatif.'],
        ['Le produit est positif : A et B sont de même signe.', 'Leur somme est négative : ils sont donc tous les deux négatifs.'],
        ['x est négatif. Le produit de ' + q.x + ' facteurs égaux à x est ' + (q.x % 2 ? 'négatif, car ' + q.x + ' est impair.' : 'positif, car ' + q.x + ' est pair.'), 'Le signe − devant ce produit le change en son opposé : le nombre est ' + (q.x % 2 ? 'positif.' : 'négatif.')]
      ][q.numero - 1]);
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = function (l) { return h('p', {}, l); }, t = function (n) { return MEP.nb(n).texte(); };
      if (q.numero === 1) return [p('Complète :'), p(['La somme de ' + t(q.n) + ' termes tous égaux à −1 est égale à ', champ('a'), ' et la somme de ' + t(q.n + 1) + ' termes tous égaux à −1 est égale à ', champ('b'), ',']),
        p(['mais le produit de ' + t(q.n) + ' facteurs tous égaux à −1 est égal à ', champ('c'), ' alors que le produit de ' + t(q.n + 1) + ' facteurs tous égaux à −1 est égal à ', champ('d'), '.'])];
      if (q.numero === 2) return [p('Complète chaque phrase par un mot :'), p(['Le produit d’un nombre relatif par −1 est ', champ('m1'), ' de ce nombre relatif.']), p(['Le carré d’un nombre relatif différent de 0 est toujours ', champ('m2'), '.'])];
      if (q.numero === 5) return [p('x est un nombre relatif strictement négatif. Complète par un signe :'), p(['Le signe du nombre ', h('strong', {}, '−x' + ' × x'.repeat(q.x - 1)), ' est ', champ('reponse'), '.'])];
      return [p('A et B sont deux nombres relatifs différents de 0.'), p(q.numero === 3 ? 'Leur produit est négatif et A est supérieur à B.' : 'Leur produit est positif et leur somme est négative.'), p(['Le signe de A est ', champ('a'), ' et le signe de B est ', champ('b'), '.'])];
    },
    saisie: function (q) {
      if (q.numero === 1) return { type: 'champs', touches: '1234567890'.split('').concat([' ', '+', '−']), max: 7, champs: { a: { etiquette: 'Première somme' }, b: { etiquette: 'Seconde somme' }, c: { etiquette: 'Premier produit' }, d: { etiquette: 'Second produit' } } };
      if (q.numero === 2) return { type: 'deroulement:mot', champs: { m1: { max: 12, etiquette: 'Premier mot' }, m2: { max: 12, etiquette: 'Second mot' } } };
      const signe = function (e) { return { choix: [['+', '+'], ['−', '−']], etiquette: e }; };
      return { type: 'champs', touches: [], champs: q.numero === 5 ? { reponse: signe('Signe du nombre') } : { a: signe('Signe de A'), b: signe('Signe de B') } };
    },
    exemples: function (q) {
      const s = exo.solution(q), autre = function (x) { return x === '+' ? '−' : '+'; };
      if (q.numero === 1) return MEP.calculs4N1.exemplesTout(exo.attendu(q)).concat([[Object.assign({}, s, { a: '−' + q.n }), 'juste']]);
      if (q.numero === 2) return [[{ m1: 'l’inverse', m2: 'positif' }, 'e1'], [{ m1: 'l’inverse', m2: 'négatif' }, 'e2'], [{ m1: 'opposé', m2: 'positif' }, 'juste'], [{ m1: 'l’oppose', m2: 'positif' }, 'accent'], [{ m1: 'l’opposé', m2: '' }, 'incomplet']];
      if (q.numero === 5) return [[autre(s), 'faux']];
      return [[{ a: autre(s.a), b: s.b }, 'e1'], [{ a: autre(s.a), b: autre(s.b) }, 'e2'], [{ a: s.a, b: '' }, 'incomplet']];
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, h('strong', {}, 'Somme et produit de nombres égaux :')), h('ul', {}, [l('−1 + (−1) + (−1) = 3 × (−1) = −3 : on compte les termes ;'), l('(−1) × (−1) = 1 et (−1) × (−1) × (−1) = −1 : on compte les facteurs négatifs.')]),
        h('p', {}, h('strong', {}, 'Signe d’un produit :')), h('ul', {}, [l('un nombre pair de facteurs négatifs donne un produit positif ;'), l('un nombre impair de facteurs négatifs donne un produit négatif ;'), l('si le produit de deux nombres est positif, ils sont de même signe ; s’il est négatif, ils sont de signes contraires.')]),
        h('p', {}, 'Pour trouver une règle, essaie avec des nombres : multiplie 5 par −1, puis −8 par −1, et compare chaque résultat au nombre de départ. Calcule aussi 5² et (−8)², et regarde leurs signes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
