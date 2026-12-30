/*
 * 3N9s4ex3.js — « Avec deux lancers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const D = MEP.donnees3N9, T = D.T;
    const noeud = function (nom, l) { return l ? { nom: nom, branches: l } : { nom: nom }; };
    const deuxFois = function (x, y) { const s = function () { return [noeud(x), noeud(y)]; }; return { branches: [noeud(x, s()), noeud(y, s())] }; };
    const FACES = D.suite(1, 6), PIECES = 'On lance deux fois une pièce de monnaie équilibrée.', DES = 'On lance deux dés équilibrés à six faces, un premier dé et un deuxième dé.';
    const couples = function (ok) { const l = []; FACES.forEach(function (a) { FACES.forEach(function (b) { if (ok(a, b)) l.push('(' + a + ' ; ' + b + ')'); }); }); return l; }, somme = function (t) { return function (a, b) { return a + b === t; }; };
    const quoi = function (n) { return n + (n > 1 ? ' combinaisons conviennent' : ' combinaison convient'); };
    const grille = function (q, zone) { zone.append(D.p('Les 36 combinaisons possibles (premier dé ; deuxième dé)'), MEP.tableauDonnees([['1er dé \\ 2e dé'].concat(FACES)].concat(FACES.map(function (a) { return [String(a)].concat(FACES.map(function (b) { return a + ' ; ' + b; })); })))); return null; };
    const arbreMontre = function (q, zone, champ) { zone.append(MEP.arbreProbabilites(deuxFois('P', 'F'), champ, { titres: ['1er lancer', '2e lancer'] })); return null; };
    const rien = function () { return {}; }, rep = function (n, d) { return { reponse: { v: MEP.quotient(n, d), texte: n + '/' + d, genre: 'proba' } }; };
    const fin = function (n, d) { return ['La probabilité est '].concat(D.quotient(n, d), '.'); };
    const pieces = function (question, n, dire) { return { tirer: rien, texte: function () { return [PIECES, question, 'Réponse : {reponse}']; }, rep: function () { return rep(n, 4); }, dire: function () { return ['L’arbre montre 4 résultats de même probabilité : PP ; PF ; FP ; FF.', dire, fin(n, 4)]; }, figure: arbreMontre }; };
    const compter = function (sommes) {
      return { tirer: rien, texte: function () { return [DES, 'Combien y a-t-il de combinaisons donnant chacune de ces sommes ?'].concat(sommes.map(function (s) { return 'Somme égale à ' + s + ' : {s' + s + '}'; })); },
        rep: function () { const r = {}; sommes.forEach(function (s) { r['s' + s] = { v: couples(somme(s)).length, genre: 'entier', etiquette: 'Somme égale à ' + s }; }); return r; },
        dire: function () { return sommes.map(function (s) { const l = couples(somme(s)); return 'Somme ' + s + ' : ' + l.join(' ') + ', soit ' + l.length + '.'; }); }, figure: grille };
    };
    // o : { tirer, question(q), ok(q) -> condition sur les deux dés, raison(q, n) }
    const des = function (o) {
      const n = function (q) { return couples(o.ok(q)).length; };
      return { tirer: o.tirer, texte: function (q) { return [DES, 'Quelle est la probabilité d’obtenir ' + o.question(q) + ' ?', 'Réponse : {reponse}']; }, rep: function (q) { return rep(n(q), 36); }, dire: function (q) { return ['Il y a 6 × 6 = 36 combinaisons de même probabilité. ' + o.raison(q, n(q), couples(o.ok(q))), fin(n(q), 36)]; }, figure: grille };
    };
    const total = function (i) { return des({ tirer: function (alea, partie) { return { t: partie.serie[i] }; }, question: function (q) { return 'une somme égale à ' + q.t; }, ok: function (q) { return somme(q.t); }, raison: function (q, n, l) { return quoi(n) + ' : ' + l.join(' ') + '.'; } }); };
    return [
      { tirer: rien, texte: function () { return [PIECES, 'Complète l’arbre des résultats possibles avec P (pile) et F (face).']; }, arbre: function () { return { modele: { branches: [noeud('{a}', [noeud('{a1}'), noeud('{a2}')]), noeud('{b}', [noeud('{b1}'), noeud('{b2}')])] }, attendu: deuxFois('P', 'F'), solution: { a: 'P', a1: 'P', a2: 'F', b: 'F', b1: 'P', b2: 'F' }, autres: [{ a: 'F', a1: 'P', a2: 'F', b: 'P', b1: 'F', b2: 'P' }, { a: 'P', a1: 'F', a2: 'P', b: 'F', b1: 'F', b2: 'P' }], touches: ['P', 'F'], titres: ['1er lancer', '2e lancer'] }; },
        dire: function () { return 'Au premier lancer, on peut obtenir P ou F. Après chacun de ces résultats, on peut encore obtenir P ou F au deuxième lancer. Il y a donc 4 résultats possibles : PP ; PF ; FP ; FF.'; } },
      pieces('Quelle est la probabilité d’obtenir deux fois « pile » ?', 1, 'Un seul convient : PP.'),
      pieces('Quelle est la probabilité d’obtenir une fois « pile » et une fois « face », dans n’importe quel ordre ?', 2, 'Deux conviennent : PF et FP.'),
      compter([2, 3, 4, 5, 6]), compter([7, 8, 9, 10, 11, 12]), total(0), total(1),
      des({ tirer: function (alea) { return { pair: alea.entier(0, 1) }; }, question: function (q) { return 'une somme ' + (q.pair ? 'paire' : 'impaire'); }, ok: function (q) { return function (a, b) { return (a + b) % 2 === 1 - q.pair; }; }, raison: function (q) { return 'Pour chaque résultat du premier dé, 3 résultats du deuxième dé donnent une somme ' + (q.pair ? 'paire' : 'impaire') + ' : 6 × 3 = 18 combinaisons conviennent.'; } }),
      des({ tirer: rien, question: function () { return 'un double (deux fois le même nombre)'; }, ok: function () { return function (a, b) { return a === b; }; }, raison: function (q, n, l) { return quoi(n) + ' : ' + l.join(' ') + '.'; } }),
      des({ tirer: function (alea) { return { t: alea.entier(6, 10) }; }, question: function (q) { return 'une somme supérieure ou égale à ' + q.t; }, ok: function (q) { return function (a, b) { return a + b >= q.t; }; }, raison: function (q, n) { const l = D.suite(q.t, 12); return 'On compte les combinaisons pour les sommes de ' + q.t + ' à 12 : ' + l.map(function (s) { return couples(somme(s)).length; }).join(' + ') + ' = ' + n + '.'; } })
    ];
  };

  const exo = {
    id: '3N9s4ex3',
    titre: 'Avec deux lancers',
    questions: 10,
    essais: 1,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !', borne: 'Attention ! La probabilité d’un évènement est toujours comprise entre 0 et 1 !', double: 'La même issue est écrite deux fois au même endroit !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Deux sommes différentes pour les questions 6 et 7
    preparer: function (alea) { return alea.melange([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 2); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      const noeud = function (nom, l) { return l ? { nom: nom, branches: l } : { nom: nom }; }, abc = function () { return [noeud('A'), noeud('B'), noeud('C')]; };
      zone.append(p('Exemple : une roue a trois secteurs identiques A, B et C. On la fait tourner deux fois.'), MEP.arbreProbabilites({ branches: [noeud('A', abc()), noeud('B', abc()), noeud('C', abc())] }),
        liste(['Il y a 3 × 3 = 9 résultats de même probabilité.', ['Obtenir A puis A : un seul résultat, donc ', MEP.fraction('1', '9'), '.'], ['Obtenir une fois A et une fois B, dans n’importe quel ordre : A puis B, ou B puis A. La probabilité est ', MEP.fraction('2', '9'), '.']]),
        p('Avec deux dés, 2 puis 5 et 5 puis 2 sont deux combinaisons différentes. Une probabilité est toujours comprise entre 0 et 1.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
