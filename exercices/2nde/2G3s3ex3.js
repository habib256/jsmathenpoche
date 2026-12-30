/*
 * 2G3s3ex3.js — « Relation de Chasles (niveau 1) »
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
    return V.exercice({
      id: '2G3s3ex3',
      titre: 'Relation de Chasles (niveau 1)',
      questions: 10,
      tirer: function (numero, alea) { return { l: alea.parmi(3, 'ABCDEFGHIJ'.split('')), cas: Math.ceil(numero / 2) }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, P = V.libres(q), somme = 'vec(12)+vec(23)';
        const t = ['', somme + ' = vec({a})', 'vec(13) = vec(12)+vec({a})', 'vec(13) = vec({a}2)+vec({b})', 'vec(1{a})+vec(2{b}) = vec(13)', 'vec(1{a})+vec(2{b}) = vec({c}3)'][q.cas];
        return {
          texte: [n('1, 2 et 3 sont trois points quelconques. Complète pour que l’égalité corresponde à une utilisation de la relation de Chasles :'), n('$' + t + '$')],
          items: [[], [V.vec(P, 'a', n('13'))], [V.vec(P, 'a', n('23'))], [V.equation(P, ['a', 'b'], n('vec({a}2)+vec({b})'), n('vec(13)'), [n('1'), n('23')])], [V.equation(P, ['a', 'b'], n('vec(1{a})+vec(2{b})'), n('vec(13)'), [n('2'), n('3')])], [V.equation(P, ['a', 'b', 'c'], n('vec(1{a})+vec(2{b})'), n('vec({c}3)'), q.l.slice(1).concat(q.l[0]))]][q.cas],
          exp: [n('Aller de 1 à 2, puis de 2 à 3, revient à aller de 1 à 3 : $vec(12)+vec(23) = vec(13)$.')]
        };
      },
      remarques: { vide: 'Il faut compléter l’égalité !' },
      aide: function (zone) { V.aideChasles(zone); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
