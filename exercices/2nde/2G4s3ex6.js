/*
 * 2G4s3ex6.js — « Détermination par le milieu, symétrique »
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
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s3ex6',
      titre: 'Détermination par le milieu, symétrique',
      questions: 5,
      essais: 2,
      remarques: { vide: 'Il faut répondre à la question !' },
      preparer: function (alea) { const suite = function (a, b, sauf) { const l = []; for (let i = a; i <= b; i++) if (i !== sauf) l.push(i); return l; }; return { x: alea.parmi(5, suite(-6, 5, 0)), y: alea.parmi(5, suite(-5, 6)) }; },
      tirer: function (numero, alea, partie) { const a = [partie.serie.x[numero - 1], partie.serie.y[numero - 1]]; return { numero: numero, l: C.lettres(alea, 3), a: a, c: [C.tirerSauf(alea, -6, 6, [a[0]]), C.tirerSauf(alea, -5, 6, [a[1]])] }; },
      page: function (q) {
        const l = q.l, a = q.a, c = q.c, s = q.numero > 2, A = s ? l[1] : l[2], M = s ? l[2] : l[1], r = [2 * c[0] - a[0], 2 * c[1] - a[1]], P = {}, n = C.n;
        P[A] = a; P[M] = c; P[l[0]] = r;
        const calc = function (x, i) { return '$(' + n(a[i]) + '+' + x + ')/2 = ' + n(c[i]) + '$, donc $' + n(a[i]) + '+' + x + ' = ' + n(2 * c[i]) + '$ et $' + x + ' = ' + n(2 * c[i]) + '−' + C.par(a[i]) + ' = ' + n(r[i]) + '$.'; };
        return { texte: [(s ? 'Calcule les coordonnées de ' + l[0] + ', symétrique de ' + A + ' par rapport à ' + M : 'Calcule les coordonnées de ' + l[0] + ' pour que ' + M + ' soit le milieu de [' + A + l[0] + ']') + ', où ' + C.pt(A, a[0], a[1]) + ' et ' + C.pt(M, c[0], c[1]) + '.', '[[' + l[0] + '({x} ; {y})]]', 'Utilise un brouillon pour tes calculs intermédiaires.'], items: [C.nombres({ x: r[0], y: r[1] })],
          apres: C.autour(P, [['segment', a[0], a[1], r[0], r[1]]]), exp: [(s ? l[0] + ' est le symétrique de ' + A + ' par rapport à ' + M + ', donc ' : '') + M + ' est le milieu de [' + A + l[0] + ']. En notant [[' + l[0] + '($x$ ; $y$)]] :', 'Abscisse : ' + calc('x', 0), 'Ordonnée : ' + calc('y', 1)] };
      },
      aide: function (zone) {
        C.schema({ E: [0, 0], F: [5, 1.5], G: [10, 3] }, { traits: ['EG'], codes: { EF: 2, FG: 2 } })(zone);
        C.dire(zone, 'Si F est le milieu de [EG], alors G est le symétrique de E par rapport à F, et $x_F = (x_E+x_G)/2$, $y_F = (y_E+y_G)/2$.', 'Exemple avec ' + C.pt('E', -2, -3) + ' et ' + C.pt('F', 1, -1) + ', en notant [[G($x$ ; $y$)]] :', '$(−2+x)/2 = 1$, donc $−2+x = 2$ et $x = 4$.', '$(−3+y)/2 = −1$, donc $−3+y = −2$ et $y = 1$. Le point cherché est G(4 ; 1).');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
