/*
 * 5G2s1ex1.js — « Caractérisations des triangles particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // A, B, C : sommets de rang 0, 1, 2 (en haut, à droite, à gauche). a, b : réponses.
  const CODAGES = [
    { marques: { AB: 1, AC: 1 }, a: 'iA', dit: 'AB = AC : ABC est isocèle en A.' },
    { marques: { AB: 1, AC: 1, BC: 1 }, a: 'e', dit: 'AB = AC = BC : ABC est équilatéral.' },
    { marques: { AB: 1, AC: 2, BC: 3 }, a: 'q', dit: 'Les trois codages sont différents : ABC est quelconque.' },
    { droits: ['BAC'], a: 'rA', dit: 'L’angle ^BAC^ est droit : ABC est rectangle en A.' },
    { angles: ['BAC', 'ABC', 'ACB'], a: 'e', dit: 'Les trois angles ont la même mesure : ABC est équilatéral.' },
    { angles: ['BAC', 'ACB'], a: 'iB', dit: 'Les angles ^BAC^ et ^BCA^ ont la même mesure : ce sont les angles à la base, donc ABC est isocèle en B.' },
    { angles: ['ABC', 'ACB'], a: 'iA', tourne: true, dit: 'Les angles ^ABC^ et ^ACB^ ont la même mesure : ce sont les angles à la base, donc ABC est isocèle en A.' },
    { droits: ['BAC'], angles: ['ABC', 'ACB'], a: 'iA', b: 'rA', dit: 'L’angle ^BAC^ est droit, et les angles ^ABC^ et ^ACB^ ont la même mesure : ABC est rectangle et isocèle en A.' },
    { droits: ['ACB'], marques: { CA: 1, CB: 1 }, a: 'iC', b: 'rC', dit: 'L’angle ^ACB^ est droit et CA = CB : ABC est rectangle et isocèle en C.' },
    { angles: ['BAC', 'ABC'], marques: { AB: 1, AC: 1 }, a: 'e', dit: 'Les angles ^BAC^ et ^ABC^ ont la même mesure, donc CA = CB. Le codage montre aussi que AB = AC. Les trois côtés sont égaux : ABC est équilatéral.' }
  ];
  const ORDRE = ['q', 'e', 'iA', 'iB', 'iC', 'rA', 'rB', 'rC'];
  // Remplace A, B, C par les lettres de la question.
  const nommer = function (q, t) { return t.replace(/(^|[^A-Z])([ABC]{1,3})(?![A-Za-zÀ-ÿ])/g, function (m, avant, n) { return avant + n.replace(/[ABC]/g, function (c) { return q.lettres['ABC'.indexOf(c)]; }); }); };
  const noms = function (q) {
    const r = {};
    ORDRE.forEach(function (n) { r[n] = [n === 'q' ? 'quelconque' : n === 'e' ? 'équilatéral' : (n[0] === 'i' ? 'isocèle' : 'rectangle') + ' en ' + q.lettres['ABC'.indexOf(n[1])]]; });
    return r;
  };

  const exo = {
    id: '5G2s1ex1',
    titre: 'Caractérisations des triangles particuliers',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !' },
    messages: { precis: 'Oui, mais ta réponse n’est pas assez précise !', faux: function (q, r) { return MEP.g3.direErreurs(q, r); } },
    tirer: function (numero, alea) {
      const c = CODAGES[numero - 1], q = { numero: numero, lettres: MEP.g3.lettres(alea, 3, 3), attendu: { a: c.a }, ordre: ORDRE };
      if (c.a === 'e') q.vague = { a: ['iA', 'iB', 'iC'] };
      if (c.b) { q.attendu.b = c.b; q.echange = [['a', 'b']]; }
      return q;
    },
    verifier: function (q, r) { return MEP.g3.juger(q, r); },
    autresJustes: function (q) { return MEP.g3.autresJustes(q); },
    solution: function (q) { return q.attendu; },
    explication: function (q) { return MEP.g3.phrase(nommer(q, CODAGES[q.numero - 1].dit)); },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Observe les codages, puis complète la phrase.'), MEP.g3.phrase('Le triangle ' + q.lettres.join('') + ' est {a}' + (q.attendu.b ? ' et {b}.' : '.'), champ)]; },
    saisie: function (q) { return MEP.g3.saisieEtiquettes(q, noms(q)); },
    exemples: function (q) { return MEP.g3.exemplesEtiquettes(q); },
    figure: function (q, zone) {
      const c = CODAGES[q.numero - 1], points = {}, marques = {}, angles = {}, n = function (s) { return s.replace(/[ABC]/g, function (x) { return q.lettres['ABC'.indexOf(x)]; }); };
      (c.tourne ? [[590, 235], [300, 65], [170, 290]] : [[300, 65], [590, 235], [170, 290]]).forEach(function (p, i) { points[q.lettres[i]] = p; });
      Object.keys(c.marques || {}).forEach(function (s) { marques[n(s)] = c.marques[s]; });
      (c.angles || []).forEach(function (s) { angles[n(s)] = { traits: 1, rayon: 34 }; });
      MEP.g3.dessiner(MEP.g3.feuille(zone, [110, 25, 540, 305], 'Croquis codé du triangle ' + q.lettres.join('')), { croquis: true, points: points, polygones: [q.lettres.join('')], marques: marques, angles: angles, droits: (c.droits || []).map(n) });
      MEP.g3.avertissement(zone, 'Ce dessin est un croquis : seul le codage compte.');
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 390, 165], 'Un triangle isocèle et un triangle rectangle codés', 'schema');
      MEP.g3.dessiner(svg, { points: { R: [95, 30], S: [40, 130], T: [150, 130] }, polygones: ['RST'], marques: { RS: 2, RT: 2 }, angles: { RST: { traits: 1 }, RTS: { traits: 1 } } });
      MEP.g3.dessiner(svg, { points: { U: [250, 35], V: [250, 130], W: [350, 130] }, polygones: ['UVW'], droits: ['UVW'] });
      [ 'Isocèle : deux côtés de même longueur, ou deux angles de même mesure. Ici RS = RT : le sommet commun à ces deux côtés est R, donc RST est isocèle en R. Ses angles égaux sont en S et en T.',
        'Rectangle : un angle droit. UVW est rectangle en V, car l’angle droit est en V.',
        'Équilatéral : trois côtés de même longueur, ou trois angles de même mesure.',
        'Quelconque : le codage ne montre rien de tout cela.',
        'Un triangle peut avoir deux particularités à la fois. Regarde les côtés, puis les angles.' ].forEach(function (t) { zone.append(h('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
