/*
 * 2G3s2ex2.js — « Lien avec la translation »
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
      id: '2G3s2ex2',
      titre: 'Lien avec la translation',
      questions: 10,
      essais: 1,
      tirer: function (numero, alea) { return { l: V.lettres(alea, 2), forme: alea.entier(1, 3) }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); };
        return {
          texte: [n(['', 'La translation de vecteur $vec(12)$ est la translation qui transforme {a} en {b}.', 'Dans la translation de vecteur $vec(12)$, l’image du point {a} est le point {b}.', 'Dans la translation de vecteur $vec(12)$, le point {b} est l’image du point {a}.'][q.forme])],
          items: [q.forme === 3 ? V.points(q.l, ['b', 'a'], [q.l[1], q.l[0]]) : V.points(q.l, ['a', 'b'], q.l)],
          exp: [n('Le vecteur $vec(12)$ se lit de 1 vers 2 : la translation de vecteur $vec(12)$ transforme 1 en 2. Donc 2 est l’image de 1.')]
        };
      },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [60, 80], S: [330, 30] }, taille: [390, 110], fleches: ['RS'], titre: 'Vecteur RS' });
        V.dire(zone, 'La translation qui transforme R en S s’appelle la translation de vecteur $vec(RS)$. R est l’origine du vecteur, S est son extrémité.');
        V.puces(zone, ['L’image de R est S.', 'S est l’image de R.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
