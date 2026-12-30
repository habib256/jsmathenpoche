/*
 * 3G4s4ex3.js — « Vers une formule générale »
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
      id: '3G4s4ex3',
      titre: 'Vers une formule générale',
      preparer: function (alea) { return { n: alea.un([9, 10, 12]), m: alea.un([18, 24, 30]), sorte: alea.entier(1, 2) }; },
      tirer: function (numero, alea, partie) { const s = (partie && partie.serie) || { n: 9, m: 18, sorte: 1 }; return { numero: numero, n: numero === 5 ? s.m : s.n, sorte: numero === 5 ? s.sorte : numero }; },
      page: function (q) {
        const s = q.sorte, n = q.n, c = 360 / n, general = s > 2, pose = general ? 'A, B et C sont trois sommets consécutifs d’un polygone régulier de centre O à *n* côtés.' : 'A, B et C sont trois sommets consécutifs d’un polygone régulier de centre O à ' + n + ' côtés.';
        const fig = function (zone) { C.dessinPolygone(zone, n, { cercle: true, centre: 'O', rayons: [0, 1, 2], noms: { 0: 'A', 1: 'B', 2: 'C' }, titre: 'Polygone régulier de centre O, avec les rayons [OA], [OB] et [OC]' }); };
        if (s === 1) return { fig: fig, texte: [pose, 'Calcule la mesure de l’angle ^AOB^ :', '^AOB^ = {a}'], att: { a: C.mesure(c) }, noms: { a: 'Mesure de l’angle AOB' }, exp: 'On peut former ' + n + ' triangles isocèles superposables de sommet O. Donc ^AOB^ = 360° ÷ ' + n + ' = ' + c + '°.' };
        if (s === 2) return { fig: fig, texte: [pose + (q.numero === 2 ? ' Rappel : ^AOB^ = ' + c + '°.' : ''), 'Calcule la mesure de l’angle ^ABC^ :', '^ABC^ = {a}'], att: { a: C.mesure(180 - c) }, noms: { a: 'Mesure de l’angle ABC' }, exp: ['^AOB^ = 360° ÷ ' + n + ' = ' + c + '°. Le triangle AOB est isocèle en O, donc ^ABO^ = (180° − ' + c + '°) ÷ 2 = ' + C.demi(180 - c) + '°.', '^ABC^ = 2 × ^ABO^ = 180° − ' + c + '° = ' + (180 - c) + '°.'] };
        if (s === 3) return { fig: fig, signes: ['n'], texte: [pose, 'En joignant O à tous les sommets, on peut former {a} triangles isocèles tous superposables.', 'Donc ^AOB^ = {b} ÷ {c} (en degrés).'], att: { a: C.lettre('n'), b: C.nombre(360), c: C.lettre('n') }, exp: 'Il y a un triangle isocèle par côté, donc *n* triangles superposables. Leurs angles en O ont la même mesure et leur somme est 360°, donc ^AOB^ = 360 ÷ *n*.' };
        return { fig: fig, signes: ['n'], texte: [pose + ' On a montré que ^AOB^ = 360 ÷ *n* (en degrés).', 'Donc ^CBA^ = {a} − {b} ÷ {c} (en degrés).'], att: { a: C.nombre(180), b: C.nombre(360), c: C.lettre('n') }, exp: '^CBA^ = 2 × ^ABO^. Or, dans le triangle isocèle AOB, 2 × ^ABO^ = 180 − ^AOB^. Donc ^CBA^ = 180 − 360 ÷ *n*.' };
      },
      outils: ['calculatrice'],
      aide: function (zone, c) {
        const s = c && c.question ? c.question.sorte : 1;
        C.dessinPolygone(zone, 5, { cercle: true, centre: 'O', rayons: [0, 1, 2, 3, 4], noms: { 0: 'R', 1: 'S', 2: 'T' }, titre: 'Pentagone régulier de centre O partagé en cinq triangles' });
        C.puces(zone, ['Exemple : un pentagone régulier est formé de 5 triangles isocèles superposables. Leurs 5 angles en O ont la même mesure et leur somme est 360°, donc ^ROS^ = 360° ÷ 5 = 72°.'].concat(s % 2 ? [] : ['Dans le triangle isocèle ROS : ^RSO^ + ^SRO^ = 180° − 72° = 108°.', 'Les angles ^RSO^, ^OST^ et ^SRO^ ont la même mesure, donc ^RST^ = 108° aussi.']).concat(s > 2 ? ['Pour un polygone à *n* côtés, refais le même raisonnement en remplaçant 5 par *n*.'] : []));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
