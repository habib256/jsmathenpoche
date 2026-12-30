/*
 * 2G3s2ex6.js — « Égalité et parallélogramme »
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
      id: '2G3s2ex6',
      titre: 'Égalité et parallélogramme',
      questions: 10,
      essais: 1,
      toujoursExpliquer: true, // l'original montre la figure et les flèches aussi après une réponse juste
      tirer: function (numero, alea) { return { l: V.lettres(alea, 4), P: V.tirerPara(alea).slice(0, 4), paire: alea.un(PAIRES), nom: alea.un(V.noms8('1234')), numero: numero }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, a = q.paire[0], b = q.paire[1], impair = q.numero % 2, voir = [1, 2, 6, 7].indexOf(q.numero) >= 0;
        const egalite = impair ? '$vec(' + a + ') = vec(' + b + ')$' : '$vec({v}) = vec({w})$', nom = impair ? '{nom}' : q.nom;
        return {
          texte: [n(q.numero < 6 ? 'Si le quadrilatère ' + nom + ' est un parallélogramme, alors ' + egalite + '.' : 'Si ' + egalite + ', alors le quadrilatère ' + nom + ' est un parallélogramme.')],
          items: [impair ? V.nom('nom', n('1234')) : V.egal(V.para(q), 'v', 'w', [n(a), n(b)])],
          exp: [n('Dire que 1234 est un parallélogramme, c’est dire que $vec(' + a + ') = vec(' + b + ')$' + (impair ? '. Le nom suit le tour de la figure : 1, 2, 3, 4.' : ' (' + (/12|21|34|43/.test(a) ? 'ou $vec(23) = vec(14)$' : 'ou $vec(12) = vec(43)$') + ', par exemple).'))],
          fig: voir ? V.fig(q, { tour: '1234', fleches: impair ? [a, b] : [] }) : null,
          apres: V.fig(q, { tour: '1234', fleches: [a, b] })
        };
      },
      aide: V.aideEgalite
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
