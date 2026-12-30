/*
 * 2G3s2ex3.js — « Lien avec le parallélogramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const V = MEP.vecteurs2G3;
    const PAIRES = [['12', '43'], ['43', '12'], ['23', '14'], ['14', '23'], ['21', '34'], ['34', '21'], ['32', '41'], ['41', '32']];
    return V.exercice({
      id: '2G3s2ex3',
      titre: 'Lien avec le parallélogramme',
      questions: 10,
      essais: 1,
      tirer: function (numero, alea) { return { l: V.lettres(alea, 4), P: V.tirerPara(alea).slice(0, 4), paire: alea.un(PAIRES), forme: alea.entier(1, 3), nom: alea.un(V.noms8('1234')) }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, a = q.paire[0], b = q.paire[1], P = V.para(q);
        return {
          texte: [n(['', 'Si ' + q.nom + ' est un parallélogramme, alors la translation de vecteur $vec(' + a + ')$ est aussi la translation de vecteur $vec({v})$.', 'Si ' + q.nom + ' est un parallélogramme, alors la translation de vecteur $vec({v})$ est aussi la translation de vecteur $vec(' + a + ')$.',
            'Si la translation de vecteur $vec(' + a + ')$ est aussi la translation de vecteur $vec(' + b + ')$, alors {nom} est un parallélogramme.'][q.forme])],
          items: [q.forme === 3 ? V.nom('nom', n('1234')) : V.vec(P, 'v', n(b), n(a))],
          exp: [n('Les droites (' + a + ') et (' + b + ') sont parallèles, ' + a + ' = ' + b + ', et on va dans le même sens de ' + a[0] + ' vers ' + a[1] + ' et de ' + b[0] + ' vers ' + b[1] + '. 1234 est un parallélogramme et $vec(' + a + ') = vec(' + b + ')$.')],
          fig: V.fig(q, q.forme === 3 ? { fleches: [a, b] } : { tour: '1234', fleches: [a] }),
          apres: V.fig(q, { tour: '1234', fleches: [a, b] })
        };
      },
      aide: V.aideEgalite
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
