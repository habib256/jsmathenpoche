/*
 * 3N9s4ex2.js — « Avec un jeu de 32 cartes »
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
    const COULEURS = ['cœur', 'carreau', 'pique', 'trèfle'], CARTES = [['un 7', '7'], ['un 8', '8'], ['un 9', '9'], ['un 10', '10'], ['un valet', 'valets'], ['une dame', 'dames'], ['un roi', 'rois'], ['un as', 'as']];
    const JEU = 'On tire au hasard une carte dans un jeu de 32 cartes. Il y a quatre couleurs (cœur et carreau, rouges ; pique et trèfle, noires) et, dans chaque couleur, huit cartes : 7, 8, 9, 10, valet, dame, roi, as.';
    // o : { tirer, quoi(q), n(q), raison(q) }
    const probleme = function (o) {
      return { tirer: o.tirer, texte: function (q) { return [JEU].concat(o.quoi(q), 'Réponse : {reponse}'); }, rep: function (q) { return { reponse: { v: MEP.quotient(o.n(q), 32), texte: o.n(q) + '/32', genre: 'proba' } }; },
        dire: function (q) { return ['Il y a 32 cartes et chacune a la même probabilité d’être tirée. ' + o.raison(q), ['La probabilité est ', D.quotient(o.n(q), 32), '.'].reduce(function (l, x) { return l.concat(x); }, [])]; } };
    };
    return [
      probleme({ tirer: function (alea) { return { c: alea.entier(0, 3), v: alea.entier(0, 7) }; }, quoi: function (q) { return 'Quelle est la probabilité d’obtenir ' + CARTES[q.v][0].replace(/^une? /, function (a) { return { 'un ': 'le ', 'une ': 'la ' }[a]; }).replace('le as', 'l’as') + ' de ' + COULEURS[q.c] + ' ?'; }, n: function () { return 1; }, raison: function () { return 'Une seule carte convient.'; } }),
      probleme({ tirer: function (alea) { return { rouge: alea.entier(0, 1) }; }, quoi: function (q) { return 'Quelle est la probabilité d’obtenir une carte ' + (q.rouge ? 'rouge' : 'noire') + ' ?'; }, n: function () { return 16; }, raison: function (q) { return 'Il y a 16 cartes ' + (q.rouge ? 'rouges : 8 cœurs et 8 carreaux.' : 'noires : 8 piques et 8 trèfles.'); } }),
      probleme({ tirer: function (alea) { return { c: alea.entier(0, 3) }; }, quoi: function (q) { return 'Quelle est la probabilité d’obtenir un ' + COULEURS[q.c] + ' ?'; }, n: function () { return 8; }, raison: function (q) { return 'Il y a 8 cartes de ' + COULEURS[q.c] + '.'; } }),
      probleme({ tirer: function (alea) { return { v: alea.entier(0, 7) }; }, quoi: function (q) { return 'Quelle est la probabilité d’obtenir ' + CARTES[q.v][0] + ' ?'; }, n: function () { return 4; }, raison: function (q) { return 'Il y a 4 ' + CARTES[q.v][1] + ', un par couleur.'.replace('un ', q.v === 5 ? 'une ' : 'un '); } }),
      probleme({ tirer: function (alea) { return { pair: alea.entier(0, 1) }; }, quoi: function (q) { return ['Quelle est la probabilité d’obtenir un nombre ' + (q.pair ? 'pair' : 'impair') + ' ?', 'L’as compte pour le nombre 1. Le valet, la dame et le roi ne sont pas des nombres.']; }, n: function (q) { return q.pair ? 8 : 12; }, raison: function (q) { return q.pair ? 'Les nombres pairs sont 8 et 10 : 2 × 4 = 8 cartes.' : 'Les nombres impairs sont 1 (l’as), 7 et 9 : 3 × 4 = 12 cartes.'; } })
    ];
  };

  const exo = {
    id: '3N9s4ex2',
    titre: 'Avec un jeu de 32 cartes',
    questions: 5,
    essais: 1,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !', borne: 'Attention ! La probabilité d’un évènement est toujours comprise entre 0 et 1 !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : je choisis au hasard un jour dans un mois de 28 jours qui commence un lundi.'),
        liste([['Probabilité de choisir le 3 du mois : 1 jour sur 28, donc ', MEP.fraction('1', '28'), '.'], ['Probabilité de choisir un samedi ou un dimanche : 8 jours sur 28, donc ', MEP.fraction('8', '28'), ' = ', MEP.fraction('2', '7'), '.'], ['Probabilité de choisir un jour dont le numéro est supérieur à 21 : 7 jours sur 28, donc ', MEP.fraction('7', '28'), ' = ', MEP.fraction('1', '4'), ' = 0,25.']]),
        p(['Quand tous les résultats ont la même probabilité : probabilité = ', MEP.fraction('nombre de résultats qui conviennent', 'nombre de résultats possibles'), '. Elle est toujours comprise entre 0 et 1.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
