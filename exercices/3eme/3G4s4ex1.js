/*
 * 3G4s4ex1.js — « Angle entre corde et tangente »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const degre = function (p) { return Math.round(Math.atan2(C.O[1] - p[1], p[0] - C.O[0]) * 180 / Math.PI); };
    return C.exercice({
      id: '3G4s4ex1',
      titre: 'Angle entre corde et tangente',
      tirer: function (numero, alea) { return { numero: numero, a: alea.entier(200, 220), x: alea.entier(25, 45), t: alea.entier(130, 160) }; },
      page: function (q) {
        const n = q.numero, B = q.a - 180 + 2 * q.x, L = ['A', 'B', 'M', 'O', 'T'], dir = C.polaire(q.a - 90, q.t, C.polaire(q.a)); // T : sur la tangente en A, du côté de l'arc AB
        const T = { T: ['point', Math.round(dir[0] * 100) / 100, Math.round(dir[1] * 100) / 100], tg: ['droite', 'A', 'T'] };
        const f1 = function (mobiles, m, o, options) { return C.cercle({ A: q.a, B: B, M: m }, Object.assign(C.segments(['OA', 'OB', 'MB']), { dM: ['droite', 'A', 'M'], u: ['angle', 'A', 'M', 'B', { style: '1', rayon: 40, droit: false }], v: ['angle', 'A', 'O', 'B', { style: '2', rayon: 28, droit: false }] }, o), Object.assign({ mobiles: mobiles, conseil: 'Tu peux tirer le point M.', accepte: function (g) { return g.distance('A', 'M') > 3 && g.distance('B', 'M') > 20 && C.arc({ A: q.a, B: B, M: degre(g.point('M')) }, 'AMB') < 180; } }, options)); };
        const f2 = function (o) { return C.cercle({ A: q.a, B: B }, Object.assign(C.segments(['OA', 'OB', 'AB']), T, o), { titre: 'Triangle OAB et tangente (AT) en A' }); };
        if (n === 1) return { fig: f1(['M'], 330, {}), texte: ['A, B et M sont sur le cercle de centre O. Complète avec un nombre décimal :', '^AMB^ = {a} × ^AOB^'], att: { a: C.nombre('0,5') }, exp: 'L’angle inscrit ^AMB^ et l’angle au centre ^AOB^ interceptent le même arc de cercle, donc ^AMB^ = 0,5 × ^AOB^.' };
        if (n === 2) return { fig: f1(['M'], q.a + 60, C.si({ T: T.T.concat([{ cache: true }]), tg: ['droite', 'A', 'zT', { style: 'tirets' }] })), placer: { M: 360 - q.a - 3 }, texte: ['Tire le point M le long du cercle vers le point A, et observe la droite (AM).', 'Quand M se rapproche de A, la position limite de la droite (AM) est la {a} au cercle au point A.'], att: { a: C.motPresque(['tangente'], ['tangeante', 'tengente', 'tangentes']) }, exp: 'Quand M se rapproche de A, la droite (AM) se rapproche de la tangente au cercle au point A.' };
        if (n === 3) return { fig: f2(), lettres: L, texte: ['La droite (AT) est la tangente au cercle de centre O au point A.', 'Donc (AT) est {a} en {b} au rayon [OA].'], att: { a: C.motPresque(['perpendiculaire'], ['perpendiculaires', 'perpandiculaire']), b: C.point('A') }, exp: 'La tangente à un cercle en un point est perpendiculaire en ce point au rayon : (AT) est perpendiculaire en A à (OA).' };
        const pose = 'On note *x* la mesure, en degrés, de ^OAB^.', x = { u: ['angle', 'O', 'A', 'B', { style: '1', rayon: 42 }] };
        if (n === 4) return { fig: f2(x), lettres: L, texte: [pose, 'OA = OB, donc le triangle OAB est {a} en {b}.', 'Donc ^AOB^ = {c} (en fonction de *x*).'], att: { a: C.motPresque(['isocèle'], ['isocéle', 'isocel']), b: C.point('O'), c: C.expression('180−2x', 'x') }, exp: '[OA] et [OB] sont deux rayons, donc OAB est isocèle en O : ^OAB^ = ^OBA^ = *x*. Donc ^AOB^ = 180 − 2*x*.' };
        return { fig: f2(Object.assign(x, { w: ['angle', 'B', 'A', 'T', { style: '2', rayon: 34 }], k: ['angle', 'O', 'A', 'T', { droit: 5, si: 'sol' }] })), texte: [pose + ' (AT) est la tangente au cercle au point A.', '(AT) est perpendiculaire à (OA), donc ^OAB^ et ^BAT^ sont {a}.', 'Donc ^BAT^ = {b} (en fonction de *x*).', 'Or ^AOB^ = 180 − 2*x*. Complète avec un nombre décimal :', 'donc ^BAT^ = {c} × ^AOB^'], att: { a: C.motPresque(['complémentaires'], ['complémentaire']), b: C.expression('90−x', 'x'), c: C.nombre('0,5') },
          exp: ['^OAT^ = 90°, donc ^OAB^ et ^BAT^ sont complémentaires : ^BAT^ = 90 − *x*.', '180 − 2*x* = 2 × (90 − *x*), donc ^BAT^ = 0,5 × ^AOB^ : l’angle entre une corde et la tangente mesure la moitié de l’angle au centre qui intercepte le même arc.'] };
      },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        if (n === 1) { C.theoreme(zone); return; }
        C.puces(zone, [[], ['Une droite qui coupe un cercle en deux points est une sécante. Quand les deux points se confondent, la droite n’a plus qu’un seul point commun avec le cercle.', 'Le nom de cette droite vient d’un mot latin qui veut dire « toucher ».'], ['La distance du centre du cercle à la tangente est égale au rayon.', 'La plus courte distance d’un point à une droite se mesure à angle droit : quelle est alors la position des deux droites ?'],
          ['Tous les rayons d’un cercle ont la même longueur.', 'La somme des mesures des angles d’un triangle est 180°.', 'Exemple : si un triangle RST est isocèle en R et si ^RST^ = 40°, alors ^SRT^ = 180° − 2 × 40° = 100°.'], ['Deux angles dont la somme des mesures est 90° ont un nom qui commence par « compl ».', 'Exemple : si ^OAB^ mesurait 20°, alors ^BAT^ mesurerait 90° − 20° = 70° et ^AOB^ mesurerait 180° − 40° = 140°. Compare 70 et 140.']][n - 1]);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
