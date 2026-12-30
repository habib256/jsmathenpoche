/*
 * 4G3s5ex1.js — « Distance, cosinus »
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
    const K = MEP.calculs43, n = K.nom;
    const refaire = function (alea, tirage) { for (;;) { const q = tirage(); if (K.net(q)) return Object.assign(q, { tour: alea.un([0, 90, 180, 270]) + alea.entier(-20, 20), miroir: alea.un([false, true]) }); } };
    return K.exercice({
      id: '4G3s5ex1',
      titre: 'Distance, cosinus',
      calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'acos', 'π', '^', 'inverse', '×10^'] },
      // Questions 1 à 3 : le côté cherché est adjacent à l'angle donné. Questions 4 et 5 : il faut d'abord l'autre angle.
      tirer: function (numero, alea) {
        return refaire(alea, function () {
          const q = { type: 'triangle', genre: 'nombre', tol: '0,1', n: K.lettres(alea, 'ABC'), l: { BC: 10 * alea.entier(60, 99) }, angle: alea.un([alea.entier(27, 39), alea.entier(51, 63)]), complement: numero > 3 }, bc = K.s(q.l.BC);
          q.calcul = bc + '×cos(' + (q.complement ? 90 - q.angle : q.angle) + ')';
          q.pieges = [bc + '×cos(' + (q.complement ? q.angle : 90 - q.angle) + ')', bc + '÷cos(' + q.angle + ')'];
          return q;
        });
      },
      consigne: function (q, champ) {
        return [K.phrase([n(q, 'ABC') + ' est un triangle rectangle en ' + q.n.A + '. On donne : ', K.f('ang(' + n(q, 'ABC') + ') = ' + q.angle + '"°"'), ' et ' + K.donne(q, ['BC'])[0] + '.']),
          q.complement ? K.distance(q, champ, 'C', 'AB') : K.distance(q, champ, 'B', 'AC'), K.precision(q)];
      },
      explication: function (q) {
        const c = q.complement ? 'AC' : 'AB', angle = q.complement ? 'ACB' : 'ABC', m = q.complement ? 90 - q.angle : q.angle;
        const l = [['La distance cherchée est ' + n(q, c) + ', car (' + n(q, 'AB') + ') et (' + n(q, 'AC') + ') sont perpendiculaires.']];
        if (q.complement) l.push([K.f('ang(' + n(q, 'ACB') + ') = 90 − ' + q.angle + ' = ' + m), ' (en degrés), car les angles aigus d’un triangle rectangle sont complémentaires.']);
        l.push([K.f('cos(ang(' + n(q, angle) + ')) = ' + n(q, c) + '/' + n(q, 'BC')), ', donc ', K.f(n(q, c) + ' = ' + K.s(q.l.BC) + ' × cos(' + m + '"°")' + K.resultat(q)), ' cm.']);
        return K.lignes(l);
      },
      aide: function (zone) {
        K.aideCosinus(zone, [[K.aideDistance + ' Ici, la distance de S à la droite (RT) est ST.'], ['L’hypoténuse [RS] est le côté opposé à l’angle droit. Le cosinus d’un angle aigu est le quotient : côté adjacent à cet angle sur hypoténuse. ', K.f('cos(ang(RST)) = ST/RS')],
          ['Exemple : si RS = 5 cm et si l’angle de sommet S mesure 72°, alors ', K.f('ST = 5 × cos(72"°") ≈ 1,5'), ' cm.'], ['Les deux angles aigus d’un triangle rectangle sont complémentaires : leur somme est égale à 90°.']]);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/4G3s1calculs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
