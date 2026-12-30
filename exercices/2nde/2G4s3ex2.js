/*
 * 2G4s3ex2.js — « Calcul des coordonnées (à trous) »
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
      id: '2G4s3ex2',
      titre: 'Calcul des coordonnées (à trous)',
      questions: 5,
      essais: 2,
      preparer: function (alea) { const n = []; for (let i = -8; i < 9; i++) n.push(i); return { x: alea.parmi(5, n.filter(Boolean)), y: alea.parmi(5, n), z: alea.parmi(5, n), t: alea.parmi(5, n) }; },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, k = numero - 1, pos = numero === 1 ? Math.abs : function (v) { return v; }, a = [pos(s.x[k]), pos(s.y[k])], b = [pos(s.z[k]), pos(s.t[k])];
        if (numero === 4 && a[0] !== -b[0]) b[1] = -a[1] || 0; // une ordonnée nulle
        if (a[0] === b[0]) b[0] = b[0] < 8 ? b[0] + 1 : 1;
        if (a[1] === b[1] && a[1]) b[1] = b[1] < 8 && b[1] !== -1 ? b[1] + 1 : 1;
        return { a: a, b: b };
      },
      page: function (q) {
        const a = q.a, b = q.b, x = a[0] + b[0], y = a[1] + b[1];
        return { texte: ['Si [[M($x_M$ ; $y_M$)]] est le milieu du segment [AB] avec ' + C.pt('A', a[0], a[1]) + ' et ' + C.pt('B', b[0], b[1]) + ', alors :', '$x_M = ({a}+{b})/2 = {c}/2 = {d}$', '$y_M = ({e}+{f})/2 = {g}/2 = {h}$', 'Donc les coordonnées du point M sont [[({x} ; {y})]].'],
          items: [C.nombres({ a: a[0], b: b[0], c: x, d: C.demi(x), e: a[1], f: b[1], g: y, h: C.demi(y), x: C.demi(x), y: C.demi(y) }, { virgule: true, echangeables: [['a', 'b'], ['e', 'f']], parentheses: ['b', 'f'], max: 4 })],
          apres: C.autour({ A: a, B: b, M: [x / 2, y / 2] }, [['segment', a[0], a[1], b[0], b[1]]]), exp: C.calculMilieu('M', a, b, 'AB').concat('Donc ' + C.pt('M', C.demi(x), C.demi(y)) + '.') };
      },
      aide: C.aideMilieu
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
