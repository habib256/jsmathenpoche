/*
 * 3N9s2ex8.js — « Étendue et graphique »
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
    const classe = function (alea) { return alea.entier(20, 36); }, HAUTS = [1, 8, 8, 8, 8, 8, 8, 8, 8, 8];
    return [
      probleme({ mins: D.suite(0, 10), noms: D.suite(0, 10), tirage: { classes: 11, haut: HAUTS, max: 36 }, total: classe, titreX: 'Note', texte: function () { return 'Voici un diagramme en bâtons donnant les résultats des élèves d’une classe de 3ᵉ lors d’un contrôle.'; }, demande: 'L’étendue de cette série de notes', unite: 'points' }),
      probleme({ mins: D.suite(35, 45), noms: D.suite(35, 45), tirage: { classes: 11, haut: HAUTS, max: 2 }, total: classe, titreX: 'Pointure', texte: function () { return 'Voici un diagramme en bâtons donnant la pointure des élèves d’une classe de 3ᵉ.'; }, demande: 'L’étendue de cette série de pointures', unite: 'pointures' }),
      probleme({ mins: D.suite(1, 10), noms: D.suite(1, 10), tirage: { classes: 10, haut: 18, max: 3 }, total: function (alea) { return alea.entier(50, 149); }, titreX: 'Nombre de pièces', texte: function () { return 'Voici un diagramme en bâtons donnant la répartition des habitations d’un village en fonction du nombre de pièces.'; }, demande: 'L’étendue de cette série', unite: 'pièces' }),
      probleme({ mins: D.suite(90, 120, 5), maxs: D.suite(95, 125, 5), noms: D.suite(90, 125, 5), tirage: { classes: 7, haut: 8, max: 2 }, total: classe, titreX: 'Durée (min)', texte: function () { return 'L’histogramme représente les résultats d’un semi-marathon (course à pied de 21 km).'; }, demande: 'L’étendue de cette série de durées', unite: 'min' }),
      probleme({ mins: D.suite(47, 97, 10), maxs: D.suite(57, 107, 10), noms: D.suite(47, 107, 10), tirage: { classes: 6, bas: 10, haut: 28, max: 19 }, total: function (alea) { return alea.entier(80, 130); }, titreX: 'Calibre (mm)', texte: function (t) { return 'L’histogramme donne la répartition d’un lot de ' + t + ' tomates suivant leur calibre.'; }, demande: 'L’étendue de cette série de calibres', unite: 'mm' })
    ];
  };

  const exo = {
    id: '3N9s2ex8',
    titre: 'Étendue et graphique',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('L’étendue d’une série est la différence entre la plus grande valeur et la plus petite valeur. Les valeurs se lisent sur l’axe horizontal ; la hauteur donne l’effectif.'), p('Exemple 1 : âges des joueurs d’un club.'));
      D.graphe(zone, { genre: 'batons', valeurs: D.suite(10, 15), n: [0, 6, 4, 7, 3, 0], titreX: 'Âge (ans)' });
      zone.append(p('Les âges vont de 11 à 14 ans : l’étendue est 14 − 11 = 3 ans. Il n’y a pas de bâton à 10 ni à 15.'), p('Exemple 2 : distances parcourues, regroupées en classes.'));
      D.graphe(zone, { genre: 'classes', valeurs: [1, 2, 3, 4], n: [5, 8, 2], titreX: 'Distance (km)' });
      zone.append(p('On suppose que les valeurs extrêmes sont atteintes : l’étendue est 4 − 1 = 3 km.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
