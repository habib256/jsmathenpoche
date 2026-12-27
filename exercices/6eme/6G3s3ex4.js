/*
 * 6G3s3ex4.js — « Codage des triangles particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { isocele: ['isocèle'], rectangle: ['rectangle'], quelconque: ['quelconque'], equilateral: ['équilatéral'] };
  // Codages d'un triangle ABC : marques (côtés), droits et angles égaux, avec la réponse et son explication.
  const E = ['isocele'];
  const CODAGES = [
    { marques: { AB: 1, AC: 1 }, a: 'isocele', dit: 'Deux côtés ont la même longueur.' },
    { marques: { AB: 1, AC: 1, BC: 1 }, a: 'equilateral', vague: E, dit: 'Les trois côtés ont la même longueur.' },
    { marques: { AB: 1, AC: 2, BC: 3 }, a: 'quelconque', dit: 'Les trois codages sont différents : on ne sait pas s’il a des côtés de même longueur ou un angle droit.' },
    { droits: ['BAC'], a: 'rectangle', dit: 'Il a un angle droit.' },
    { angles: ['BAC', 'ABC', 'ACB'], a: 'equilateral', vague: E, dit: 'Ses trois angles ont la même mesure : ses trois côtés ont la même longueur.' },
    { angles: ['BAC', 'ACB'], a: 'isocele', dit: 'Deux angles ont la même mesure : il a deux côtés de même longueur.' },
    { angles: ['BAC', 'ACB'], a: 'isocele', dit: 'Deux angles ont la même mesure : il a deux côtés de même longueur.' },
    { droits: ['BAC'], angles: ['ABC', 'ACB'], a: 'isocele', b: 'rectangle', dit: 'Il a un angle droit, et deux angles de même mesure.' },
    { droits: ['BAC'], marques: { AB: 1, AC: 1 }, a: 'isocele', b: 'rectangle', dit: 'Il a un angle droit, et deux côtés de même longueur.' },
    { angles: ['BAC', 'ABC'], marques: { AB: 1, AC: 1 }, a: 'equilateral', vague: E, dit: 'Les angles égaux montrent que [CA] et [CB] ont la même longueur ; [AB] et [AC] aussi. Les trois côtés sont donc égaux.' }
  ];

  const exo = {
    id: '6G3s3ex4',
    titre: 'Codage des triangles particuliers',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G3figures'],
    get remarques() { return Object.assign({}, MEP.g3.remarques, { vide: 'Il faut choisir une réponse !' }); },
    messages: { faux: function (q, r) { return MEP.g3.direErreurs(q, r); } },
    tirer: function (numero, alea) {
      const c = CODAGES[numero - 1], q = { numero: numero, lettres: MEP.g3.lettres(alea, 3, 3), attendu: { a: c.a }, ordre: alea.melange(Object.keys(NOMS)) };
      if (c.vague) q.vague = { a: c.vague };
      if (c.b) { q.attendu.b = c.b; q.echange = [['a', 'b']]; }
      return q;
    },
    // Remplace A, B, C par les lettres de la question.
    nommer: function (q, texte) { return texte.replace(/\[?[ABC]{2,3}\]?/g, function (m) { return m.replace(/[ABC]/g, function (n) { return q.lettres['ABC'.indexOf(n)]; }); }); },
    verifier: function (q, r) { return MEP.g3.juger(q, r); },
    autresJustes: function (q) { return MEP.g3.autresJustes(q); },
    solution: function (q) { return q.attendu; },
    explication: function (q) { return exo.nommer(q, CODAGES[q.numero - 1].dit); },
    consigne: function (q, champ) { return MEP.g3.phrase('D’après le codage, ' + q.lettres.join('') + ' est un triangle {a}' + (q.attendu.b ? ' et {b}.' : '.'), champ); },
    saisie: function (q) { return MEP.g3.saisieEtiquettes(q, NOMS); },
    exemples: function (q) { return MEP.g3.exemplesEtiquettes(q); },
    figure: function (q, zone) {
      const c = CODAGES[q.numero - 1], points = {}, marques = {}, angles = {}, n = function (s) { return exo.nommer(q, s); };
      [[300, 65], [590, 235], [170, 290]].forEach(function (p, i) { points[q.lettres[i]] = p; });
      Object.keys(c.marques || {}).forEach(function (s) { marques[n(s)] = c.marques[s]; });
      (c.angles || []).forEach(function (s) { angles[n(s)] = { traits: 1, rayon: 34 }; });
      MEP.g3.dessiner(MEP.g3.feuille(zone, [110, 25, 540, 305], 'Croquis codé du triangle ' + q.lettres.join('')), { croquis: true, points: points, polygones: [q.lettres.join('')], marques: marques, angles: angles, droits: (c.droits || []).map(n) });
      MEP.g3.avertissement(zone, 'Ce dessin est un croquis : seul le codage compte.');
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 510, 165], 'Trois triangles codés', 'schema');
      MEP.g3.dessiner(svg, { points: { R: [75, 30], S: [30, 130], T: [120, 130] }, polygones: ['RST'], marques: { RS: 2, RT: 2 }, angles: { RST: { traits: 1 }, RTS: { traits: 1 } } });
      MEP.g3.dessiner(svg, { points: { U: [195, 35], V: [195, 130], W: [290, 130] }, polygones: ['UVW'], droits: ['UVW'] });
      MEP.g3.dessiner(svg, { points: { X: [415, 35], Y: [372, 130], Z: [475, 115] }, polygones: ['XYZ'], marques: { XY: 1, YZ: 2, XZ: 3 } });
      zone.append(h('p', {}, 'Des traits identiques sur des côtés : ces côtés ont la même longueur. Des arcs identiques sur des angles : ces angles ont la même mesure. Un petit carré : un angle droit.'),
        h('p', {}, 'RS = RT : RST est isocèle en R. Alors ses deux angles à la base sont égaux, et réciproquement.'),
        h('p', {}, 'UVW a un angle droit : il est rectangle. Dans XYZ, les codages sont tous différents : il est quelconque.'),
        h('p', {}, 'Un triangle qui a trois côtés de même longueur, ou trois angles de même mesure, est équilatéral.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
