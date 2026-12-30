/*
 * 2G3s4ex3.js — « Somme de deux vecteurs (quadrillage) »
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
    const S = MEP.sommes2G3, V = MEP.vecteurs2G3;
    return S.parFleche({
      id: '2G3s4ex3',
      titre: 'Somme de deux vecteurs (quadrillage)',
      papier: 'carreaux', toujoursExpliquer: true,
      tirer: function (numero, alea) {
        const k = numero === 7 ? 2 : numero === 9 ? -2 : 0;
        const q = S.jusque(function () {
          const p = S.nuage(alea, 4, 2, 21, 0, 6), u = S.vers(p[0], p[1]);
          if (k) { p[3] = S.plus(p[2], u, k); if (!S.dans(p[3], 1, 22, 2, 6)) return null; }
          const v = S.vers(p[2], p[3]), fin = S.plus(p[1], v), s = S.plus(u, v), t = { v: [{ nom: 'u', de: p[0], vers: p[1] }, { nom: 'v', de: p[2], vers: p[3] }] };
          if (!k && (Math.abs(s[0]) < 4 && Math.abs(s[1]) < 2 || S.ecart(p[1], p[0], S.plus(p[0], v)) < 0.5)) return null;
          return S.dans(fin, 1, 22, 1, 6) && S.separes(t) && t;
        });
        q.numero = numero;
        q.carreaux = true;
        return S.decaler(q, [0, 1]);
      },
      consigne: function () { return V.ps('Dessine un représentant de la somme des deux vecteurs $vec(u)$ et $vec(v)$ représentés.'); },
      explication: function (q) { return V.ps(['On met les deux vecteurs bout à bout : la somme $vec(u)+vec(v)$ va de l’origine du premier à l’extrémité du second.', '$vec(u)$ : ' + S.chemin(S.vers(q.v[0].de, q.v[0].vers)) + ' ; $vec(v)$ : ' + S.chemin(S.vers(q.v[1].de, q.v[1].vers)) + '. Au total : ' + S.chemin(S.somme(q)) + '.', 'Ta flèche peut partir de n’importe quel nœud du quadrillage.']); },
      aide: function (zone) { S.aideSomme(zone); S.aideCarreaux(zone); V.dire(zone, 'Le représentant de la somme peut partir de n’importe quel point : le plus simple est de partir de l’origine de l’un des deux vecteurs.'); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
