/*
 * 3N9s4ex1.js — « Une chance sur … »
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
    const EQUILIBRE = 'équilibré', choisir = function (l, bonne) { return { reponse: { genre: 'choix', choix: l, bonne: bonne } }; }, proba = function (a, b) { return { reponse: { v: MEP.quotient(a, b), texte: a + '/' + b, genre: 'proba' } }; };
    return [
      { tirer: function () { return {}; }, texte: function () { return ['On lance une pièce de monnaie ' + EQUILIBRE + 'e. Quelle est la probabilité d’obtenir « pile » ?', 'Réponse : {reponse}']; }, rep: function () { return proba(1, 2); },
        dire: function () { return ['Il y a deux possibilités, « pile » et « face », et elles ont la même probabilité.', ['J’ai donc une chance sur deux d’obtenir « pile » : la probabilité est ', MEP.fraction('1', '2'), '.']]; } },
      { tirer: function (alea) { return { k: alea.entier(1, 6) }; }, texte: function (q) { return ['On lance un dé à six faces, numérotées de 1 à 6 et bien ' + EQUILIBRE + '. Quelle est la probabilité d’obtenir la face « ' + q.k + ' » ?', 'Réponse : {reponse}']; }, rep: function () { return proba(1, 6); },
        dire: function (q) { return ['Il y a six possibilités, les faces 1 ; 2 ; 3 ; 4 ; 5 et 6, et elles ont la même probabilité.', ['J’ai donc une chance sur six d’obtenir la face « ' + q.k + ' » : la probabilité est ', MEP.fraction('1', '6'), '.']]; } },
      { tirer: function (alea) { return { ordre: alea.melange(['pile', 'face', 'egal']) }; }, texte: function () { return ['On a lancé une fois une pièce de monnaie ' + EQUILIBRE + 'e et on a obtenu « face ». On la relance une deuxième fois. Quelle affirmation est vraie ?']; },
        rep: function (q) { const t = { pile: 'J’ai plus de chances d’obtenir « pile » que « face ».', face: 'J’ai plus de chances d’obtenir « face » que « pile ».', egal: 'J’ai autant de chances d’obtenir « pile » que « face ».' }; return choisir(q.ordre.map(function (n) { return [n, t[n]]; }), 'egal'); },
        dire: function () { return ['La pièce ne garde pas la mémoire du premier lancer : les deux lancers sont indépendants.', ['À chaque lancer, la probabilité d’obtenir « pile » est ', MEP.fraction('1', '2'), ' et celle d’obtenir « face » aussi.']]; } },
      { tirer: function (alea) { return { k: alea.entier(1, 6), n: alea.entier(6, 15), ordre: alea.melange(['plus', 'moins', 'egal']) }; }, texte: function (q) { return ['On a lancé ' + q.n + ' fois un dé ' + EQUILIBRE + ' à six faces, numérotées de 1 à 6. On n’a jamais obtenu la face « ' + q.k + ' ». On relance le dé. Quelle affirmation est vraie ?']; },
        rep: function (q) { const t = { plus: 'J’ai plus d’une chance sur 6', moins: 'J’ai moins d’une chance sur 6', egal: 'J’ai exactement une chance sur 6' }; return choisir(q.ordre.map(function (n) { return [n, t[n] + ' d’obtenir la face « ' + q.k + ' ».']; }), 'egal'); },
        dire: function (q) { return ['Le dé ne garde pas la mémoire des lancers précédents : les lancers sont indépendants.', ['À chaque lancer, la probabilité d’obtenir la face « ' + q.k + ' » est ', MEP.fraction('1', '6'), '.']]; } },
      { tirer: function (alea) { return { ordre: alea.melange(['pere', 'ami', 'egal']) }; }, texte: function () { return ['Mon père et celui de mon ami jouent au loto chaque semaine, séparément, une seule grille chacun. Cette semaine, mon père n’a rien gagné, mais le père de mon ami a gagné. Quelle affirmation est vraie pour la semaine prochaine ?']; },
        rep: function (q) { const t = { pere: 'Mon père aura plus de chances de gagner.', ami: 'Le père de mon ami aura plus de chances de gagner.', egal: 'Ils auront autant de chances de gagner l’un que l’autre.' }; return choisir(q.ordre.map(function (n) { return [n, t[n]]; }), 'egal'); },
        dire: function () { return 'Les tirages du loto sont indépendants : le résultat de cette semaine ne change rien au tirage de la semaine prochaine. Avec une grille chacun, ils ont la même probabilité de gagner.'; } }
    ];
  };

  const exo = {
    id: '3N9s4ex1',
    titre: 'Une chance sur …',
    questions: 5,
    essais: 1,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !', borne: 'Attention ! La probabilité d’un évènement est toujours comprise entre 0 et 1 !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : je choisis au hasard un jour dans un mois de 28 jours qui commence un lundi.'),
        liste(['Il y a 28 jours possibles et chacun a la même probabilité d’être choisi.', ['J’ai donc 1 chance sur 28 de choisir le 14 de ce mois : la probabilité est ', MEP.fraction('1', '28'), '.'], ['Il y a 4 mardis dans ce mois : j’ai 4 chances sur 28 de choisir un mardi. La probabilité est ', MEP.fraction('4', '28'), ' = ', MEP.fraction('1', '7'), '.'], 'Si je recommence le lendemain, les probabilités sont les mêmes : le hasard ne se souvient pas du premier choix.']),
        p('Une probabilité est toujours comprise entre 0 et 1.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
