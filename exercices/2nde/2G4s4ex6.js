/*
 * 2G4s4ex6.js — « Cercles »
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
    const C = MEP.coordonnees2G4, D = MEP.distances2G4;
    return D.exercice({
      id: '2G4s4ex6',
      titre: 'Cercles',
      questions: 5,
      essais: 2,
      toujoursExpliquer: true,
      outils: ['calculatrice-scientifique'],
      messages: { choix: 'Les longueurs sont justes, mais pas ta conclusion !' },
      preparer: function (alea) {
        const lettres = C.lettres(alea, 13), depart = alea.entier(0, 3), oui = [0, 1, 1, 0, 1, 1, 0], l = [];
        // Q1 à Q3 : centre, puis deux points placés à la même distance ou presque
        [[[2, 5], [-8, -3], 1, 2], [[-5, -2], [3, 8], 1, 3], [[-5, -2], [-8, -3], 2, 3]].forEach(function (z, i) {
          const a = [alea.entier(z[0][0], z[0][1]), alea.entier(z[1][0], z[1][1])], k = alea.entier(2, 4), x = k * z[2], y = k * z[3], sur = oui[depart + i + 1] === 1;
          const c = D.plus(a, alea.un([[-x, y], [-y, x], [x, -y], [-x, -y]]));
          if (!sur) c[0]++;
          l.push({ l: lettres.slice(3 * i, 3 * i + 3), P: [a, D.plus(a, [x, y]), c], sur: sur });
        });
        const a = [alea.entier(7, 10), alea.entier(-8, -3)], k = alea.entier(2, 4), q4 = { l: lettres.slice(9), P: [a].concat([[-2, 3], [-3, -2], [3, -2]].map(function (u) { return D.plus(a, [k * u[0], k * u[1]]); })) };
        return l.concat(q4, q4);
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[numero - 1]); },
      page: function (q) {
        const P = D.nommer(q.l, q.P), A = q.l[0], noms = q.l.slice(1).map(function (n) { return A + n; }), d = noms.map(function (s) { return D.d2(P[s[0]], P[s[1]]); });
        const L = D.longueurs(noms.map(function (s, i) { return [s, d[i]]; })), avec = 'Le repère est orthonormé. Avec ' + D.points(P), B = q.l[1], K = q.l[2], M = q.l[3];
        if (q.numero < 4) return {
          texte: [avec + ', calcule :'].concat(L.lignes, 'Le cercle de centre ' + A + ' passant par ' + B + ' passe aussi par ' + K + ' :'),
          items: [L.item, C.choix('c', q.sur ? 'vrai' : 'faux', [['vrai', 'Vrai'], ['faux', 'Faux']], { colonnes: 2 })],
          special: function (r) { const s = L.item.sol; return r.l1 === s[0] && r.l2 === s[1] ? 'choix' : ''; },
          exp: D.calculs(noms, P).concat('Le cercle de centre ' + A + ' passant par ' + B + ' a pour rayon $' + A + B + '$. ' + (q.sur ? 'Comme $' + A + K + ' = ' + A + B + '$, il passe aussi par ' + K + '.' : 'Comme $' + A + K + ' ≠ ' + A + B + '$, il ne passe pas par ' + K + '.'))
        };
        if (q.numero === 4) return { texte: [avec + ', calcule :'].concat(L.lignes), items: [L.item], exp: D.calculs(noms, P) };
        return {
          texte: [avec + ', on a obtenu ' + L.bilan + '.', 'Sélectionne la bonne proposition :'],
          items: [C.choix('reponse', 'centre', [['milieu', A + ' est le milieu des segments [' + B + K + '] et [' + K + M + '].'], ['alignes', 'Les points ' + A + ', ' + B + ', ' + K + ' et ' + M + ' sont alignés.'], ['diametre', '[' + B + K + '] est un diamètre du cercle de centre ' + A + ' passant par ' + B + '.'], ['centre', A + ' est le centre du cercle circonscrit au triangle ' + B + K + M + '.']], { colonnes: 1 })],
          apres: function (zone) { C.autour(P, [['cercle', P[A][0], P[A][1], Math.sqrt(d[0]), { style: 'correction' }]].concat(D.segments([B + K, K + M, M + B], P)))(zone); },
          exp: ['$' + noms.join(' = ') + '$ : le point ' + A + ' est à égale distance des trois sommets du triangle ' + B + K + M + '. C’est le centre de son cercle circonscrit.', 'Le point ' + A + ' n’est sur aucun des côtés : il n’est le milieu ni de [' + B + K + '], ni de [' + K + M + '].']
        };
      },
      aide: function (zone) {
        D.aideDistance(zone);
        D.puces(zone, ['Le cercle de centre R passant par S contient tous les points T tels que $RT = RS$.', 'Le centre du cercle circonscrit à un triangle est à égale distance des trois sommets.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
