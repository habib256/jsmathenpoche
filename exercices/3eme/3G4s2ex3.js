/*
 * 3G4s2ex3.js — « Même mesure ? »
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
    const PAIRES = ['AB', 'AC', 'AE', 'AF', 'BC', 'BD', 'BE', 'BF', 'CD', 'CE', 'CF', 'DE', 'DF', 'EF'];
    const mobile = function (q) {
      const deg = function (g, n) { const p = g.point(n); return Math.round(Math.atan2(C.O[1] - p[1], p[0] - C.O[0]) * 180 / Math.PI); };
      const mesure = function (nom) { return function (g) { return C.arc({ A: deg(g, 'A'), B: deg(g, 'B'), C: deg(g, 'C'), D: deg(g, 'D') }, nom) / 2; }; };
      return C.cercle({ A: 215, B: 325, C: q.d, D: q.c }, Object.assign({}, C.marque('ACB', '1'), C.marque('ADB', '2')), { mobiles: ['B', 'C', 'D'], conseil: 'Tu peux tirer les points B, C et D.',
        accepte: function (g) { return ['AB', 'AC', 'AD', 'BC', 'BD', 'CD'].every(function (s) { return g.distance(s[0], s[1]) > 25; }) && C.memeArc({ A: deg(g, 'A'), B: deg(g, 'B'), C: deg(g, 'C'), D: deg(g, 'D') }, 'ACB').length > 1; }, // C et D restent du même côté de (AB)
        mesures: [{ nom: 'Angle ACB', valeur: mesure('ACB'), unite: '°', arrondi: 1 }, { nom: 'Angle ADB', valeur: mesure('ADB'), unite: '°', arrondi: 1 }] });
    };
    return C.exercice({
      id: '3G4s2ex3',
      titre: 'Même mesure ?',
      preparer: function (alea) { return alea.melange(PAIRES); },
      tirer: function (numero, alea, partie) {
        const q = { numero: numero, c: alea.entier(50, 80), d: alea.entier(105, 140) };
        if (numero < 4) return q;
        const p = ((partie && partie.serie) || PAIRES)[numero];
        do q.pts = C.six(alea); while (Math.abs(Math.abs(q.pts[p[0]] - q.pts[p[1]]) - 180) < 5);
        q.donne = alea.un(C.duCentre(q.pts, p[0], p[1]));
        if (alea.entier(0, 1)) q.donne = C.retourne(q.donne);
        return q;
      },
      page: function (q) {
        const n = q.numero, L = ['A', 'B', 'C', 'D', 'O'];
        if (n === 1) return { fig: C.cercle({ A: 180, B: 0, C: q.d, D: q.c }, Object.assign(C.segments(['AB', 'AC', 'BC', 'AD', 'BD'])), { titre: 'Points C et D sur le cercle de diamètre [AB]' }), texte: ['C et D sont deux points du cercle de centre O et de diamètre [AB]. Complète :', '^ACB^ = {a}', '^ADB^ = {b}', '^AOB^ = {c}'], att: { a: C.mesure(90), b: C.mesure(90), c: C.mesure(180) },
          exp: 'Les triangles ACB et ADB sont inscrits dans le cercle de diamètre [AB] : ils sont rectangles en C et en D, donc ^ACB^ = ^ADB^ = 90°. ^AOB^ est un angle plat, donc ^AOB^ = 180°.' };
        if (n === 2) return { fig: mobile(q), texte: ['Tire les points B, C et D, et observe les mesures. Complète la conjecture :', 'Si deux angles inscrits interceptent le même arc de cercle,', 'alors ces deux angles inscrits semblent avoir la même {a}.'], att: { a: C.motPresque(['mesure'], ['mesures']) }, exp: 'Si deux angles inscrits interceptent le même arc de cercle, alors ils semblent avoir la même mesure.' };
        if (n === 3) return { fig: C.cercle({ A: 215, B: 325, C: q.d, D: q.c }, Object.assign({}, C.marque('ACB', '1'), C.marque('ADB', '2'), C.marque('AOB', '3'))), lettres: L, texte: ['Les angles inscrits ^ACB^ et ^ADB^ interceptent le même arc que l’angle au centre ^AOB^. Écris les nombres sous forme décimale.', 'D’après le théorème de l’angle inscrit :', '^ACB^ = {a} × ^AOB^ et ^ADB^ = {b} × ^AOB^', 'Donc {c} = {d}'], att: { a: C.nombre('0,5'), b: C.nombre('0,5'), c: C.angle('ACB'), d: C.angle('ADB') }, echange: [['c', 'd']],
          exp: '^ACB^ = 0,5 × ^AOB^ et ^ADB^ = 0,5 × ^AOB^, donc ^ACB^ = ^ADB^.' };
        const autres = C.duCentre(q.pts, q.donne[0], q.donne[2]).filter(function (x) { return x !== q.donne && x !== C.retourne(q.donne); });
        return { fig: C.cercle(q.pts, Object.assign({}, n === 4 ? C.marque(q.donne, '1') : C.si(C.marque(q.donne, '1')), C.si(C.marque(autres[0], '2')))), lettres: ['A', 'B', 'C', 'D', 'E', 'F', 'O'],
          texte: ['Les points A, B, C, D, E et F sont sur le cercle de centre O.', 'Cite un angle inscrit qui a la même mesure que l’angle ^' + q.donne + '^, parce qu’il intercepte le même arc : {a}'], att: { a: C.angle(autres) },
          juger: function (r) { return r.a === q.donne || r.a === C.retourne(q.donne) ? 'meme' : ''; }, plus: [[{ a: q.donne }, 'meme']],
          exp: 'Une réponse possible : ^' + autres[0] + '^. Il intercepte l’arc d’extrémités ' + q.donne[0] + ' et ' + q.donne[2] + ', comme ^' + q.donne + '^. ' + (autres.length > 1 ? 'Il y avait ' + autres.length + ' réponses possibles.' : 'C’était la seule réponse possible.') };
      },
      remarques: { meme: 'Tu as choisi le même angle !' },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        if (n === 1) { C.puces(zone, ['Si un triangle est inscrit dans un cercle et a pour côté un diamètre de ce cercle, alors il est rectangle.', 'Un angle plat mesure 180° : ses deux côtés sont dans le prolongement l’un de l’autre.']); return; }
        if (n === 2) { C.vocabulaire(zone); zone.append(C.p('Compare les deux nombres affichés pour plusieurs positions des points.')); return; }
        C.puces(zone, ['Un angle inscrit mesure la moitié de l’angle au centre qui intercepte le même arc de cercle.', 'Pour trouver un autre angle inscrit qui intercepte le même arc, on garde les deux extrémités de l’arc et on change le sommet, en restant du même côté de la corde.']);
        C.schema(zone, Object.assign({}, C.marque('PLK', '1'), C.marque('PMK', '2')));
        zone.append(C.p('Exemple : ^PLK^ et ^PMK^ interceptent tous les deux l’arc d’extrémités P et K. Ils ont la même mesure.'));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
