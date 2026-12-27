/*
 * 6G3s4ex4.js — « Codage des quadrilatères particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { carre: 'carré', rectangle: 'rectangle', quelconque: 'quadrilatère quelconque', losange: 'losange' };
  const COTES = { AB: 1, BC: 1, CD: 1, AD: 1 }, DEMIS = { AO: 1, BO: 1, CO: 1, DO: 1 };
  // Codages du quadrilatère ABCD ; O : point d'intersection des diagonales, tracées si besoin.
  const CODAGES = [
    { marques: COTES, a: 'losange', dit: 'Ses quatre côtés ont la même longueur ; on ne sait rien de ses angles.' },
    { marques: { AB: 1, AD: 1 }, a: 'quelconque', dit: 'Deux côtés de même longueur ne suffisent pas pour un losange.' },
    { droits: ['DAB', 'ABC', 'BCD', 'CDA'], a: 'rectangle', dit: 'Il a quatre angles droits ; on ne sait rien de ses côtés.' },
    { droits: ['DAB', 'BCD'], a: 'quelconque', dit: 'Deux angles droits ne suffisent pas : il en faut trois pour être sûr que c’est un rectangle.' },
    { droits: ['DAB', 'BCD', 'CDA'], a: 'rectangle', dit: 'Avec trois angles droits, le quatrième est droit aussi.' },
    { droits: ['DAB', 'BCD'], marques: { AB: 1, AD: 1 }, a: 'quelconque', dit: 'Deux angles droits et deux côtés de même longueur ne suffisent pas.' },
    { droits: ['BCD'], marques: COTES, a: 'carre', vague: ['losange', 'rectangle'], dit: 'C’est un losange (quatre côtés de même longueur) qui a un angle droit.' },
    { diagonales: true, droits: ['AOB'], marques: { AB: 1, BC: 1, AD: 1 }, a: 'losange', dit: 'AB = BC et (BD) est perpendiculaire à (AC) : la droite (BD) est un axe de symétrie, donc DC = AD. Les quatre côtés ont la même longueur.' },
    { diagonales: true, marques: DEMIS, a: 'rectangle', dit: 'Ses diagonales ont le même milieu et la même longueur.' },
    { diagonales: true, marques: DEMIS, droits: ['AOB'], a: 'carre', vague: ['losange', 'rectangle'], dit: 'Ses diagonales ont le même milieu, la même longueur et sont perpendiculaires.' }
  ];
  const PLACES = { A: [200, 75], B: [500, 55], C: [570, 285], D: [150, 265] };

  const exo = {
    id: '6G3s4ex4',
    titre: 'Codage des quadrilatères particuliers',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G3figures'],
    get remarques() { return Object.assign({}, MEP.g3.remarques, { vide: 'Il faut choisir une réponse !' }); },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const c = CODAGES[numero - 1], q = { numero: numero, lettres: MEP.g3.lettres(alea, 4, 4), attendu: { a: c.a }, ordre: alea.melange(Object.keys(NOMS)) };
      if (c.vague) q.vague = { a: c.vague };
      return q;
    },
    nommer: function (q, texte) { return texte.replace(/\b[ABCD]{2,3}\b/g, function (m) { return m.replace(/[ABCD]/g, function (n) { return q.lettres['ABCD'.indexOf(n)]; }); }); },
    verifier: function (q, r) { return MEP.g3.juger(q, r); },
    solution: function (q) { return q.attendu; },
    explication: function (q) { return exo.nommer(q, CODAGES[q.numero - 1].dit); },
    consigne: function (q, champ) { return MEP.g3.phrase('D’après le codage, le quadrilatère ' + q.lettres.join('') + ' est un {a}', champ); },
    saisie: function (q) { return { type: 'etiquettes', cibles: ['a'], etiquettes: q.ordre.map(function (n) { return [n, NOMS[n]]; }) }; },
    exemples: function (q) { return Object.keys(NOMS).map(function (n) { return [{ a: n }, n === q.attendu.a ? 'juste' : ((q.vague || {}).a || []).indexOf(n) >= 0 ? 'precis' : 'faux']; }); },
    figure: function (q, zone) {
      const c = CODAGES[q.numero - 1], l = q.lettres, points = {}, marques = {};
      const n = function (s) { return s.split('').map(function (x) { return x === 'O' ? 'o' : l['ABCD'.indexOf(x)]; }).join(''); }; // « o » ne peut pas être une lettre tirée
      Object.keys(PLACES).forEach(function (k) { points[n(k)] = PLACES[k]; });
      if (c.diagonales) points.o = MEP.g3.croisement(PLACES.A, PLACES.C, PLACES.B, PLACES.D);
      Object.keys(c.marques || {}).forEach(function (s) { marques[n(s)] = c.marques[s]; });
      MEP.g3.dessiner(MEP.g3.feuille(zone, [100, 15, 520, 310], 'Croquis codé du quadrilatère ' + l.join('')), { croquis: true, points: points, polygones: [l.join('')], segments: c.diagonales ? ['AO', 'OC', 'BO', 'OD'].map(n) : [], marques: marques, droits: (c.droits || []).map(n), lettres: { o: null } });
      MEP.g3.avertissement(zone, 'Ce dessin est un croquis : seul le codage compte.');
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 420, 170], 'Quadrilatère codé MNPQ', 'schema');
      MEP.g3.dessiner(svg, { croquis: true, points: { M: [80, 40], N: [320, 30], P: [360, 135], Q: [60, 130] }, polygones: ['MNPQ'], droits: ['QMN'], marques: { MN: 1, NP: 1 } });
      zone.append(h('p', {}, 'Lis d’abord tout ce que dit le codage : des traits identiques sur des segments de même longueur, un petit carré sur un angle droit.'),
        h('p', {}, 'Puis cherche ce dont tu es sûr :'), h('p', {}, '• quatre côtés de même longueur, ou des diagonales perpendiculaires de même milieu : losange ;'),
        h('p', {}, '• trois angles droits, ou des diagonales de même longueur et de même milieu : rectangle ;'), h('p', {}, '• les deux à la fois : carré.'),
        h('p', {}, 'Exemple : MNPQ a un angle droit et deux côtés de même longueur. Cela ne suffit pas : il est quelconque.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
