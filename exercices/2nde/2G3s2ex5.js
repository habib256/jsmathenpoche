/*
 * 2G3s2ex5.js — « Égalité et translation »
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
      id: '2G3s2ex5',
      titre: 'Égalité et translation',
      questions: 10,
      essais: 1,
      toujoursExpliquer: true, // l'original montre la figure et les flèches aussi après une réponse juste
      tirer: function (numero, alea) { return { l: V.lettres(alea, 4), P: V.tirerPara(alea).slice(0, 4), paire: alea.un(PAIRES), numero: numero }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, a = q.paire[0], b = q.paire[1], P = V.para(q);
        return {
          texte: [n('Si ' + a[1] + ' est l’image de ' + a[0] + ' dans la translation de vecteur ' + (q.numero % 2 ? '$vec({v})$, alors $vec(' + a + ') = vec(' + b + ')$.' : '$vec(' + b + ')$, alors $vec({v}) = vec({w})$.'))],
          items: [q.numero % 2 ? V.vec(P, 'v', n(b), n(a)) : V.egal(P, 'v', 'w', [n(a), n(b)])],
          exp: [n('La translation de vecteur $vec(' + b + ')$ transforme ' + b[0] + ' en ' + b[1] + ', et aussi ' + a[0] + ' en ' + a[1] + ' : $vec(' + a + ') = vec(' + b + ')$.')],
          fig: q.numero < 6 ? V.fig(q, { fleches: q.numero < 3 ? [a, b] : [] }) : null,
          apres: V.fig(q, { tirets: ['12', '23', '34', '41'], fleches: [a, b] })
        };
      },
      aide: V.aideEgalite
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
