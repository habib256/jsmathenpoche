/*
 * 5G6cube.js — droites et plans portés par les sommets d’un pavé droit (5G6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « solides ». Sommets par rang : 0 1 2 3 en bas (devant à gauche, puis en tournant), 4 5 6 7 au-dessus.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const P = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  const moins = function (a, b) { return a.map(function (v, i) { return v - b[i]; }); };
  const scal = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  const vect = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  const nul = function (v) { return v.every(function (x) { return x === 0; }); };
  const rangs = function (s) { return s.split('').map(Number); };
  const dir = function (d) { const r = rangs(d); return moins(P[r[1]], P[r[0]]); };
  const normale = function (f) { const r = rangs(f); return vect(moins(P[r[1]], P[r[0]]), moins(P[r[2]], P[r[0]])); };
  const dansPlan = function (r, f) { return scal(normale(f), moins(P[r], P[Number(f[0])])) === 0; };

  const K = MEP.cube5 = {
    // Une droite : deux rangs croissants ; un plan : quatre rangs, en faisant le tour.
    ARETES: ['01', '12', '23', '03', '45', '56', '67', '47', '04', '15', '26', '37'],
    DIAGONALES: ['02', '13', '46', '57', '05', '14', '27', '36', '07', '34', '16', '25'], // des faces
    GRANDES: ['06', '17', '24', '35'],
    FACES: ['0123', '4567', '0154', '3267', '0374', '1265'],
    PLANS: ['0167', '2345', '1375', '0264', '1274', '0365'], // plans diagonaux
    points: function (r) { return P[r]; },
    arete: function (d) { return K.ARETES.indexOf(d) >= 0; },
    face: function (f) { return K.FACES.indexOf(f) >= 0; },
    paralleles: function (a, b) { return nul(vect(dir(a), dir(b))); },
    orthogonales: function (a, b) { return scal(dir(a), dir(b)) === 0; }, // sécantes ou non
    coplanaires: function (a, b) { return K.paralleles(a, b) || scal(vect(dir(a), dir(b)), moins(P[Number(b[0])], P[Number(a[0])])) === 0; },
    droitePlan: { // droite d, plan f
      paralleles: function (d, f) { return scal(dir(d), normale(f)) === 0; },
      perpendiculaires: function (d, f) { return nul(vect(dir(d), normale(f))); },
      incluse: function (d, f) { return dansPlan(d[0], f) && dansPlan(d[1], f); }
    },
    plans: {
      paralleles: function (f, g) { return nul(vect(normale(f), normale(g))); },
      perpendiculaires: function (f, g) { return scal(normale(f), normale(g)) === 0; }
    },
    toutesDroites: function () { return K.ARETES.concat(K.DIAGONALES, K.GRANDES); },
    tousPlans: function () { return K.FACES.concat(K.PLANS); },
    // Rangs triés d'une réponse faite de lettres : « B A » -> « 01 ».
    rangs: function (texte, lettres) { return String(texte).replace(/ /g, '').split('').map(function (l) { return lettres.indexOf(l); }).sort().join(''); },
    memes: function (a, b) { return a.split('').sort().join('') === b.split('').sort().join(''); },
    nom: function (r, lettres) { return r.split('').map(function (i) { return lettres[i]; }).join(''); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
