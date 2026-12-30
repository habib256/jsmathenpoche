/*
 * 3G4s2ex7.js — « Utilisation du théorème de l’angle inscrit »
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
    const NATURES = [['inscrit', 'inscrit'], ['centre', 'au centre']];
    const tirage = function (alea) {
      let a, b;
      do { a = alea.entier(40, 109); b = alea.entier(70, 139); } while (a === 105 || b === 105 || Math.abs(a + b - 180) < 24 || Math.abs(a - 90) < 2 || Math.abs(b - 90) < 2); // D reste loin de A et de C, O loin de [AC]
      return { a: a, b: b, t: alea.entier(0, 359) };
    };
    return C.exercice({
      id: '3G4s2ex7',
      titre: 'Utilisation du théorème de l’angle inscrit',
      preparer: tirage,
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, (partie && partie.serie) || tirage(alea)); }, // mêmes mesures dans toute la partie
      page: function (q) {
        const n = q.numero, a = q.a, b = q.b, da = C.demi(a), db = C.demi(b), pts = { A: q.t, B: q.t + a, C: q.t + a + b }, donnee = 'A, B et C sont sur le cercle de centre O. On donne : ^AOB^ = ' + a + '° et ^BOC^ = ' + b + '°.';
        if (n > 3) pts.D = q.t + a + 180;
        const fig = function (o) { return C.cercle(pts, Object.assign(C.segments(['OA', 'OB', 'OC', 'AB', 'BC', 'CA'].concat(n > 3 ? ['OD', 'AD', 'CD'] : [])), { x1: ['angle', 'A', 'O', 'B', { style: '1', rayon: 26 }], x2: ['angle', 'B', 'O', 'C', { style: '2', rayon: 34 }] }, o)); }, ang = function (x) { return ['angle', x[0], x[1], x[2], { style: '3', rayon: 40, droit: false }]; };
        if (n < 3) {
          const x = n === 1 ? 'BAC' : 'BCA', y = n === 1 ? 'BOC' : 'BOA', m = n === 1 ? b : a;
          return { fig: fig({ x3: ang(x) }), texte: [donnee, 'L’angle {a} ^' + x + '^ intercepte le même arc de cercle que l’angle {b} ^' + y + '^. Complète avec un nombre décimal :', 'donc ^' + x + '^ = {c} × ^' + y + '^', 'donc ^' + x + '^ = {d}'], att: { a: C.liste('inscrit', NATURES), b: C.liste('centre', NATURES), c: C.nombre('0,5'), d: C.mesure(C.demi(m)) },
            exp: 'L’angle inscrit ^' + x + '^ intercepte le même arc de cercle que l’angle au centre ^' + y + '^, donc ^' + x + '^ = 0,5 × ' + m + '° = ' + C.demi(m) + '°.' };
        }
        if (n === 3) return { fig: fig({ x3: ang('ABC') }), texte: ['On a montré que ^BAC^ = ' + db + '° et que ^BCA^ = ' + da + '°.', 'Calcule la mesure de l’angle ^ABC^ :', '^ABC^ = {a}'], att: { a: C.mesure(C.demi(360 - a - b)) }, exp: 'La somme des mesures des angles du triangle ABC est 180°. Donc ^ABC^ = 180° − (' + db + '° + ' + da + '°) = ' + C.demi(360 - a - b) + '°.' };
        if (n === 4) return { fig: fig({ x3: ang('CAD') }), texte: [donnee + ' Le point D est diamétralement opposé au point B.', 'Calcule la mesure de l’angle ^CAD^ :', '^CAD^ = {a}'], att: { a: C.mesure(C.demi(180 - b)) }, exp: ['[BD] est un diamètre, donc ^BOD^ = 180° et ^COD^ = 180° − ' + b + '° = ' + (180 - b) + '°.', 'L’angle inscrit ^CAD^ intercepte le même arc que l’angle au centre ^COD^, donc ^CAD^ = 0,5 × ' + (180 - b) + '° = ' + C.demi(180 - b) + '°.'] };
        return { fig: fig({ x3: ang('CDA') }), texte: [donnee + ' Le point D est diamétralement opposé au point B.', 'Calcule la mesure de l’angle ^CDA^ :', '^CDA^ = {a}'], att: { a: C.mesure(C.demi(a + b)) }, exp: ['^CDB^ intercepte le même arc que ^COB^, donc ^CDB^ = ' + db + '°. ^BDA^ intercepte le même arc que ^BOA^, donc ^BDA^ = ' + da + '°.', 'Les angles ^CDB^ et ^BDA^ sont adjacents, donc ^CDA^ = ' + db + '° + ' + da + '° = ' + C.demi(a + b) + '°.'] };
      },
      outils: ['calculatrice'],
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        if (n < 3) C.vocabulaire(zone);
        C.theoreme(zone);
        if (n === 3) C.puces(zone, ['Dans un triangle, la somme des mesures des angles est égale à 180°.', 'Exemple : si deux angles d’un triangle mesurent 41,5° et 60°, le troisième mesure 180° − 101,5° = 78,5°.']);
        if (n > 3) C.puces(zone, ['Deux points diamétralement opposés sont les extrémités d’un diamètre : ils forment avec O un angle plat.', 'Cherche d’abord un angle au centre, ou partage l’angle cherché en deux angles adjacents.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
