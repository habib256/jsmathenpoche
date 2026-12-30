/*
 * 3G4s2ex2.js — « Théorème de l’angle inscrit »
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
    return C.exercice({
      id: '3G4s2ex2',
      titre: 'Théorème de l’angle inscrit',
      questions: 10,
      tirer: function (numero, alea) { return { numero: numero, a: alea.entier(55, 80), b: alea.entier(-50, -25), t: alea.entier(-12, 12) }; },
      page: function (q) {
        const n = q.numero, moitie = C.motPresque(['moitié'], ['moité', 'moitiée']), adj = C.motPresque(['adjacents'], ['adjacent', 'adjaçents']), demi = C.nombre('0,5'), dec = 'Écris les nombres sous forme décimale.', triangle = 'Triangle ABC inscrit dans le cercle de diamètre [BC]';
        const f1 = function (centre) { return C.cercle({ B: 180 + q.t, C: q.t, A: q.a + 45 }, Object.assign(C.segments(['BC', 'AB', 'AC'].concat(centre ? ['OA'] : [])), { b: ['angle', 'A', 'B', 'C', { style: '1', rayon: 40 }], i: ['angle', 'A', 'C', 'B', { style: '2', rayon: 40 }] }, centre ? { o: ['angle', 'A', 'O', 'B', { style: '3', rayon: 28 }] } : {}), { titre: triangle }); };
        const f2 = function (dehors) { // [CD] diamètre ; A et B de part et d'autre, ou du même côté
          return C.cercle({ C: 180 + q.t, D: q.t, A: dehors ? 40 : q.a, B: dehors ? 100 : q.b }, Object.assign(C.segments(['CD', 'CA', 'CB', 'OA', 'OB']), { i: ['angle', 'A', 'C', 'B', { style: '1', rayon: 60 }], o: ['angle', 'A', 'O', 'B', { style: '2', rayon: 34 }] }), { titre: 'Angle inscrit ACB, angle au centre AOB et diamètre [CD]' });
        };
        const L = ['A', 'B', 'C', 'D', 'O'], pose = 'Le segment [BC] est un diamètre du cercle de centre O. On note *b* la mesure, en degrés, de ^ABC^.';
        const cote = 'Le segment [CD] est un diamètre du cercle de centre O. Les points A et B sont ', oppose = cote + 'de part et d’autre de (CD).', meme = cote + 'du même côté de (CD).', acquis = 'On sait que ^ACD^ = 0,5 × ^AOD^ et que ^DCB^ = 0,5 × ^DOB^.';
        if (n === 1) return { fig: f1(), lettres: ['A', 'B', 'C', 'O'], texte: [pose, 'Le triangle ABC est {a} dans le cercle de diamètre [ {b} ], donc il est {r} en {c}.', 'Donc les angles ^ABC^ et ^ACB^ sont {d}.', 'Donc ^ACB^ = {e} (en fonction de *b*).'], att: { a: C.motPresque(['inscrit'], ['inscri']), b: C.segment('BC'), r: C.mot('rectangle'), c: C.point('A'), d: C.motPresque(['complémentaires'], ['complémentaire']), e: C.expression('90−b', 'b') },
          exp: 'Le triangle ABC est inscrit dans le cercle de diamètre [BC], donc il est rectangle en A. Ses angles aigus ^ABC^ et ^ACB^ sont complémentaires : leur somme est 90°. Donc ^ACB^ = 90 − *b*.' };
        if (n === 2) return { fig: f1(true), lettres: ['A', 'B', 'C', 'O'], texte: [pose, 'OA = OB, donc le triangle AOB est {a} en {c}.', 'Donc ^AOB^ = {e} (en fonction de *b*).'], att: { a: C.motPresque(['isocèle'], ['isocéle', 'isocele', 'isocel']), c: C.point('O'), e: C.expression('180−2b', 'b') },
          exp: '[OA] et [OB] sont deux rayons, donc AOB est isocèle en O : ^OAB^ = ^OBA^ = *b*. Donc ^AOB^ = 180 − 2 × *b* = 180 − 2*b*.' };
        if (n === 3) return { fig: f1(true), texte: ['On sait que ^ACB^ = 90 − *b* et que ^AOB^ = 180 − 2*b*. ' + dec, 'Donc ^AOB^ = {a} × ^ACB^', 'Donc ^ACB^ = {b} × ^AOB^', 'La mesure de l’angle inscrit ^ACB^ est donc égale à la {c} de celle de l’angle au centre ^AOB^.'], att: { a: C.nombre(2), b: demi, c: moitie },
          exp: '180 − 2*b* = 2 × (90 − *b*), donc ^AOB^ = 2 × ^ACB^ et ^ACB^ = 0,5 × ^AOB^ : la mesure de l’angle inscrit est la moitié de celle de l’angle au centre.' };
        if (n === 4 || n === 7) return { fig: f2(n === 7), texte: [n === 4 ? oppose : meme, 'On a montré que, si un côté d’un angle inscrit passe par le centre, sa mesure est la moitié de celle de l’angle au centre qui intercepte le même arc. ' + dec, 'Donc ^ACD^ = {a} × ^AOD^', 'et ^DCB^ = {b} × ^DOB^'], att: { a: demi, b: demi },
          exp: 'Le diamètre [CD] est un côté commun à ces angles : ^ACD^ = 0,5 × ^AOD^ et ^DCB^ = 0,5 × ^DOB^.' };
        if (n === 5) return { fig: f2(), lettres: L, texte: [oppose, 'Les angles ^ACD^ et ^DCB^ sont {a}, donc ^ACB^ = ^ACD^ + ^DCB^.', 'Les angles ^AOD^ et ^DOB^ sont {b}, donc ^AOB^ = {c} + {d}.'], att: { a: adj, b: adj, c: C.angle('AOD'), d: C.angle('DOB') }, echange: [['c', 'd']],
          exp: '^ACD^ et ^DCB^ sont adjacents : même sommet C, côté commun [CD), de part et d’autre de ce côté. De même, ^AOD^ et ^DOB^ sont adjacents, donc ^AOB^ = ^AOD^ + ^DOB^.' };
        if (n === 6) return { fig: f2(), lettres: L, texte: [oppose, acquis + ' ' + dec, 'Or ^ACB^ = ^ACD^ + ^DCB^, donc ^ACB^ = 0,5 × ( {a} + {b} )', 'Donc ^ACB^ = {c} × {d}', 'La mesure de l’angle inscrit ^ACB^ est égale à la {e} de celle de l’angle au centre ^AOB^.'], att: { a: C.angle('AOD'), b: C.angle('DOB'), c: demi, d: C.angle('AOB'), e: moitie }, echange: [['a', 'b']],
          exp: '^ACB^ = 0,5 × ^AOD^ + 0,5 × ^DOB^ = 0,5 × (^AOD^ + ^DOB^) = 0,5 × ^AOB^ : c’est la moitié de l’angle au centre.' };
        if (n === 8) return { fig: f2(true), lettres: L, texte: [meme, 'Les angles ^DCA^ et ^ACB^ sont {a}, donc ^ACB^ = ^DCB^ − ^DCA^.', 'Les angles ^DOA^ et ^AOB^ sont {b}, donc ^AOB^ = {c} − {d}.'], att: { a: adj, b: adj, c: C.angle('DOB'), d: C.angle('DOA') },
          exp: '^DCA^ et ^ACB^ sont adjacents, et leur somme est ^DCB^. De même, ^DOA^ + ^AOB^ = ^DOB^, donc ^AOB^ = ^DOB^ − ^DOA^.' };
        if (n === 9) return { fig: f2(true), lettres: L, texte: [meme, acquis + ' ' + dec, 'Or ^ACB^ = ^DCB^ − ^DCA^, donc ^ACB^ = 0,5 × ( {a} − {b} )', 'Donc ^ACB^ = {c} × {d}', 'La mesure de l’angle inscrit ^ACB^ est égale à la {e} de celle de l’angle au centre ^AOB^.'], att: { a: C.angle('DOB'), b: C.angle('DOA'), c: demi, d: C.angle('AOB'), e: moitie },
          exp: '^ACB^ = 0,5 × ^DOB^ − 0,5 × ^DOA^ = 0,5 × (^DOB^ − ^DOA^) = 0,5 × ^AOB^ : c’est encore la moitié de l’angle au centre.' };
        return { fig: f2(), texte: ['Complète le théorème de l’angle inscrit :', 'Si un angle inscrit et un angle au centre interceptent le même {a} de cercle,', 'alors l’angle inscrit mesure la {b} de l’angle au centre.'], att: { a: C.mot('arc'), b: moitie }, exp: 'Si un angle inscrit et un angle au centre interceptent le même arc de cercle, alors l’angle inscrit mesure la moitié de l’angle au centre.' };
      },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        if (n < 4) { C.puces(zone, ['Si un triangle a pour côté un diamètre de son cercle circonscrit, alors il est rectangle.', 'Dans un triangle rectangle, la somme des mesures des deux angles aigus est 90°. Deux angles dont la somme est 90° ont un nom particulier.', 'Dans un triangle isocèle, les deux angles à la base ont la même mesure. La somme des trois angles vaut 180°.', 'Prendre la moitié d’un nombre, c’est le multiplier par un nombre décimal : pense à 7 qui devient 3,5.']); zone.append(C.p('Exemple : si un angle aigu d’un triangle rectangle mesure 25°, l’autre mesure 90° − 25° = 65°.')); return; }
        if (n < 10) {
          C.schema(zone, Object.assign({}, C.marque('POL', '1'), C.marque('LOK', '2')), { P: 10, L: 60, K: 130 });
          C.puces(zone, ['^POL^ et ^LOK^ ont le même sommet et un côté commun [OL), et ils sont placés de part et d’autre de ce côté. Deux angles ainsi placés ont un nom, qui commence par « adj ».', 'Dans ce cas, ^POK^ = ^POL^ + ^LOK^, donc ^LOK^ = ^POK^ − ^POL^.', 'Pour factoriser : 0,5 × 8 + 0,5 × 6 = 0,5 × (8 + 6).', 'Pour nommer un angle, on écrit son sommet au milieu.']);
          return;
        }
        C.vocabulaire(zone);
        zone.append(C.p('Relis les questions précédentes : tu as comparé un angle inscrit et l’angle au centre dans tous les cas de figure.'));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
