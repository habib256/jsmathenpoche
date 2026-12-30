/*
 * 3N9s2ex7.js — « Étendue et tableau »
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
    // o : { mins et maxs : plus petite et plus grande valeur de chaque colonne, en E-ièmes, noms, tirage, total(alea), texte(total), demande, unite, E, d: décimales écrites, legende ou titreX, bornes }
    const probleme = function (o) {
      const classes = !!o.maxs, maxs = o.maxs || o.mins, E = o.E || 1, bouts = function (n) { const l = n.map(function (v, i) { return v ? i : -1; }).filter(function (i) { return i >= 0; }); return [o.mins[l[0]], maxs[l[l.length - 1]]]; }, x = function (v) { return MEP.nb(v).divise(E); };
      return {
        tirer: function (alea) { return { n: D.effectifs(alea, Object.assign({ si: function (n) { return n.filter(Boolean).length > 1; } }, o.tirage, { total: function () { return o.total(alea); } })) }; },
        texte: function (q) { return [].concat(o.texte(D.somme(q.n)), o.titreX ? [] : D.tableau([[o.legende].concat(o.noms), ['Effectif'].concat(q.n)]), classes ? 'On suppose que les valeurs extrêmes des classes sont atteintes.' : [], o.demande + ' est égale à {reponse} ' + o.unite + '.'); },
        rep: function (q) { const b = bouts(q.n); return { reponse: { v: x(b[1] - b[0]), genre: 'nombre' } }; },
        dire: function (q) { const b = bouts(q.n); return (q.n[0] && q.n[q.n.length - 1] ? [] : [classes ? 'Une classe d’effectif 0 ne contient aucune valeur : on ne la prend pas en compte.' : 'Une valeur d’effectif 0 n’est pas dans la série : on ne la prend pas en compte.']).concat(D.direEtendue(x(b[1]), x(b[0]), o.unite, o.d)); },
        figure: o.titreX ? function (q, zone) { return D.graphe(zone, { genre: classes ? 'classes' : 'batons', valeurs: o.noms, n: q.n, titreX: o.titreX }); } : undefined
      };
    };
    const classe = function (alea) { return alea.entier(20, 36); }, large = function (alea) { return alea.entier(10, 69); }, METRES = [150, 160, 170, 180, 190, 200], ecrire = function (v) { return T(MEP.decimal(v, 2), 2); }, POULS = D.suite(58, 88, 5);
    return [
      probleme({ mins: D.suite(0, 10), noms: D.suite(0, 10), tirage: { classes: 11, haut: [1, 8, 8, 8, 8, 8, 8, 8, 8, 8], max: 1 }, total: classe, legende: 'Note', texte: function () { return 'Voici un tableau donnant les résultats des élèves d’une classe de 3ᵉ lors d’un contrôle.'; }, demande: 'L’étendue de cette série de notes', unite: 'points' }),
      probleme({ E: 100, d: 2, mins: METRES.slice(0, 5), maxs: METRES.slice(1), noms: D.classes(METRES.map(ecrire), true), tirage: { classes: 5, haut: 12, max: 1 }, total: classe, legende: 'Taille (m)', texte: function (t) { return 'Voici un tableau donnant la répartition, selon leur taille, d’un groupe de ' + t + ' personnes.'; }, demande: 'L’étendue des tailles de ce groupe', unite: 'm' }),
      probleme({ mins: [25, 35, 45, 55], maxs: [35, 45, 55, 65], noms: D.classes(D.suite(25, 65, 10), true), tirage: { classes: 4, haut: 17, max: 69 }, total: large, legende: 'Âge (ans)', texte: function (t) { return 'Voici un tableau donnant la répartition, selon leur âge, des ' + t + ' professeurs d’un collège.'; }, demande: 'L’étendue des âges de ces professeurs', unite: 'ans' }),
      probleme({ mins: POULS, maxs: POULS.map(function (v) { return v + 4; }), noms: POULS.map(function (v) { return v + ' à ' + (v + 4); }), tirage: { classes: 7, haut: 17, max: 69 }, total: large, legende: 'Pulsations', texte: function () { return 'On a relevé le nombre de battements de cœur par minute d’un groupe d’adultes. Voici les résultats.'; }, demande: 'L’étendue des pulsations de ce groupe d’adultes', unite: 'pulsations par minute' }),
      probleme({ mins: D.suite(0, 6), noms: D.suite(0, 6), tirage: { classes: 7, haut: 17, max: 49 }, total: function (alea) { return alea.entier(20, 49); }, legende: 'Nombre de frères et sœurs', texte: function () { return 'Voici les réponses à la question « Combien as-tu de frères et sœurs ? », posée à un groupe d’adolescents.'; }, demande: 'L’étendue de cette série statistique', unite: 'enfants' })
    ];
  };

  const exo = {
    id: '3N9s2ex7',
    titre: 'Étendue et tableau',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('L’étendue d’une série est la différence entre la plus grande valeur et la plus petite valeur. On regarde les valeurs, pas les effectifs.'), p('Exemple 1 : nombre de livres empruntés par des élèves.'), D.tableau([['Nombre de livres', '0', '1', '2', '3', '4'], ['Effectif', '0', '9', '6', '5', '2']]), p('Personne n’a emprunté 0 livre : la plus petite valeur est 1. L’étendue est 4 − 1 = 3 livres.'),
        p('Exemple 2 : âges des membres d’une équipe de football.'), D.tableau([['Âge (ans)', '[15 ; 20[', '[20 ; 25[', '[25 ; 30['], ['Effectif', '4', '6', '7']]), p('On suppose que les âges extrêmes sont atteints : l’étendue est 30 − 15 = 15 ans.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
