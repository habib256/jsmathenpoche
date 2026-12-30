/*
 * 2G3s4ex6.js — « Point dans une somme de deux vecteurs »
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
    return S.surQuadrillage({
      id: '2G3s4ex6',
      titre: 'Point dans une somme de deux vecteurs',
      questions: 5,
      tirer: function (numero, alea) {
        const t = S.jusque(function () {
          const t = [1, 2, 3, 4, 5].map(function () { return alea.entier(0, 4); });
          if (t[3] === t[2] || t[1] === t[2] || t[3] === t[4] || t[1] === t[3] && t[2] === t[4]) return null;
          const dx = alea.entier(2, 5), ex = alea.entier(2, 5), dy = alea.entier(1, 3), I = [alea.entier(10, 14), alea.entier(4, 5)];
          const P = [[I[0] - dx, I[1] - dy], [I[0] + ex, I[1] - dy], [I[0] + dx, I[1] + dy], [I[0] - ex, I[1] + dy], I];
          if (dx === ex && dy > 0 && P[0][0] === P[3][0]) return null; // deux sommets sur la même verticale, refusés par l'original
          const m = S.plus(P[t[0]], S.vers(P[t[1]], P[t[2]])), fin = S.plus(m, S.vers(P[t[3]], P[t[4]])), sur = P.some(function (p) { return S.meme(p, fin); });
          return S.dans(fin, 1, 22, 1, 9) && S.dans(m, 1, 22, 1, 9) && sur === numero >= 4 && { P: P, t: t };
        });
        return Object.assign(t, { numero: numero, l: V.lettres(alea, 6) });
      },
      page: function (q) {
        const n = function (i) { return q.l[i]; }, P = {};
        q.P.forEach(function (p, i) { P[n(i)] = p; });
        return { points: P, traits: [[n(0), n(1)], [n(1), n(2)], [n(2), n(3)], [n(3), n(0)]], tirets: [[n(0), n(2)], [n(1), n(3)]], X: q.l[5], depart: n(q.t[0]), termes: [n(q.t[1]) + n(q.t[2]), n(q.t[3]) + n(q.t[4])] };
      },
      aide: function (zone) {
        V.aideDessin(zone, { P: { R: [90, 40], S: [250, 20], T: [300, 120], U: [140, 140], K: [195, 80] }, tirets: ['RT', 'SU'], fleches: ['RS', 'UT', 'RK', 'KT'], teintes: [0, 0, 1, 1], titre: 'Parallélogramme RSTU de centre K' });
        V.dire(zone, 'Dans un parallélogramme RSTU de centre K, beaucoup de vecteurs sont égaux : $vec(RS) = vec(UT)$, $vec(RU) = vec(ST)$, $vec(RK) = vec(KT)$, $vec(SK) = vec(KU)$.');
        V.puces(zone, ['Exemple : on cherche M tel que $vec(RM) = vec(UT)+vec(ST)$. On part de R.', '$vec(UT) = vec(RS)$ : on arrive en S. Puis $vec(ST)$ : on arrive en T. Donc M est confondu avec T.', 'Tu peux aussi compter les carreaux de chaque vecteur et refaire le même chemin.']);
        S.aideSomme(zone);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
