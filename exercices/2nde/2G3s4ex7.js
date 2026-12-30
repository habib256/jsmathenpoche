/*
 * 2G3s4ex7.js — « Point dans une somme de vecteurs »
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
    // Rangs des points dans les vecteurs : 1 → départ, puis 23, 45 et 67 (tirage de l'original).
    const FORMES = { 6: [1, 2, 3, 3, 5, 5, 7], 7: [1, 2, 3, 4, 5, 3, 2], 8: [1, 2, 3, 4, 5, 5, 7], 9: [1, 5, 7, 3, 5, 1, 3], 10: [1, 7, 3, 3, 5, 5, 7] };
    return S.surQuadrillage({
      id: '2G3s4ex7',
      titre: 'Point dans une somme de vecteurs',
      preparer: function (alea) { return S.jusque(function () { const l = []; for (let i = 0; i < 300 && l.length < 10; i++) { const p = [alea.entier(2, 21), alea.entier(1, 9)]; if (l.every(function (a) { return S.distance(a, p) >= 2.2; })) l.push(p); } return l.length === 10 && l; }); },
      tirer: function (numero, alea, partie) {
        const P = numero === 1 ? partie.serie : partie.precedentes[numero - 2].P.concat([partie.precedentes[numero - 2].but]);
        return S.jusque(function () {
          const r = alea.parmi(7, P.map(function (p, i) { return i; })), t = (FORMES[numero] || [1, 2, 3, 4, 5, 6, 7]).map(function (k) { return r[k - 1]; }).slice(0, numero <= 3 ? 5 : 7);
          if (t.some(function (a) { return t.some(function (b) { return a !== b && S.meme(P[a], P[b]); }); })) return null; // deux noms du même point
          let ici = P[t[0]];
          for (let i = 1; i < t.length; i += 2) { ici = S.plus(ici, S.vers(P[t[i]], P[t[i + 1]])); if (!S.dans(ici, 1, 22, 1, 9)) return null; }
          if (numero < 9 && P.some(function (p) { return S.distance(p, ici) < 1.9; })) return null;
          return { numero: numero, P: P, t: t, but: ici };
        });
      },
      page: function (q) {
        const n = function (i) { return 'ABCDEFGHIJKLMNOPQRST'[i]; }, P = {}, t = q.t.map(n), v = function (a, b) { return 'vec(' + a + b + ')'; };
        q.P.forEach(function (p, i) { const m = n(i); P[m] = p; });
        const fin = { 6: 'Relation de Chasles : $' + v(t[1], t[2]) + '+' + v(t[3], t[4]) + '+' + v(t[5], t[6]) + ' = ' + v(t[1], t[6]) + '$.', 7: '$' + v(t[1], t[2]) + '$ et $' + v(t[5], t[6]) + '$ sont opposés : il reste $' + v(t[3], t[4]) + '$.', 8: 'Relation de Chasles : $' + v(t[3], t[4]) + '+' + v(t[5], t[6]) + ' = ' + v(t[3], t[6]) + '$.',
          9: 'En changeant l’ordre, on utilise la relation de Chasles : $' + v(t[5], t[6]) + '+' + v(t[3], t[4]) + '+' + v(t[1], t[2]) + ' = ' + v(t[5], t[2]) + '$.', 10: 'Relation de Chasles : la somme est $' + v(t[1], t[6]) + ' = vec(0)$.' }[q.numero];
        return { points: P, X: n(q.P.length), depart: t[0], termes: q.t.length > 5 ? [t[1] + t[2], t[3] + t[4], t[5] + t[6]] : [t[1] + t[2], t[3] + t[4]], fin: fin };
      },
      aide: function (zone) {
        S.aideSomme(zone, { trois: true });
        S.aideCarreaux(zone);
        V.puces(zone, ['On part du point qui est l’origine du vecteur cherché, et on fait les chemins l’un après l’autre.', 'Cherche d’abord si la relation de Chasles simplifie la somme : $vec(RS)+vec(ST) = vec(RT)$.', 'Deux vecteurs opposés s’annulent : $vec(RS)+vec(SR) = vec(0)$.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
