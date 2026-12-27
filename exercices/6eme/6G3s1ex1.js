/*
 * 6G3s1ex1.js — « Vocabulaire du triangle quelconque »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { sommet: ['sommet', 'sommets', 'sommet(s)'], angle: ['angle', 'angles', 'angle(s)'], triangle: ['triangle', 'triangles', 'triangle(s)'],
    cote: ['côté', 'côtés', 'côté(s)'], segment: ['segment', 'segments', 'segment(s)'], oppose: ['opposé', 'opposés', 'opposé'] };
  // Trois triangles : ABC, DEF et GHI. Dans les phrases, chaque lettre est remplacée par celle de la question.
  const PLACES = { A: [80, 60], B: [45, 255], C: [225, 195], D: [320, 75], E: [260, 250], F: [455, 165], G: [520, 110], H: [680, 60], I: [640, 265] };
  const V = ['segment'];
  const PHRASES = [
    { texte: '%ABC, %DEF et %GHI sont trois {a}.', attendu: { a: 'triangle' }, pluriel: 'a' },
    { texte: 'Les trois {a} du {b} %ABC sont : [%AB], [%BC] et [%AC].', attendu: { a: 'cote', b: 'triangle' }, pluriel: 'a', vague: { a: V } },
    { texte: '%D, %E et %F sont les trois {a} du {b} %DEF.', attendu: { a: 'sommet', b: 'triangle' }, pluriel: 'a' },
    { texte: 'Le triangle %GHI a trois {a} qui sont : ^%GHI^, ^%HIG^ et ^%IGH^.', attendu: { a: 'angle' }, pluriel: 'a' },
    { texte: 'Le {a} qui relie deux {b} d’un triangle s’appelle un {c}.', attendu: { a: 'segment', b: 'sommet', c: 'cote' }, pluriel: 'b' },
    { texte: 'Dans le {a} %DEF, %F est le {b} opposé au {c} [%DE].', attendu: { a: 'triangle', b: 'sommet', c: 'cote' }, vague: { c: V } },
    { texte: 'Dans le {a} %ABC, %A est le sommet {b} au {c} [%BC].', attendu: { a: 'triangle', b: 'oppose', c: 'cote' }, vague: { c: V } },
    { texte: 'Dans le {a} %GHI, %H est le {b} {c} au {d} [%GI].', attendu: { a: 'triangle', b: 'sommet', c: 'oppose', d: 'cote' }, vague: { d: V } },
    { texte: 'Dans le {a} %DEF, [%DE] est le {b} {c} au {d} %F.', attendu: { a: 'triangle', b: 'cote', c: 'oppose', d: 'sommet' }, vague: { b: V } },
    { texte: 'Dans le {a} %GHI, [%GH] est le {b} {c} au {d} %I.', attendu: { a: 'triangle', b: 'cote', c: 'oppose', d: 'sommet' }, vague: { b: V } }
  ];

  const exo = {
    id: '6G3s1ex1',
    titre: 'Vocabulaire du triangle quelconque',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G3figures'],
    get remarques() { return MEP.g3.remarques; },
    messages: { faux: function (q, r) { return MEP.g3.direErreurs(q, r); } },
    tirer: function (numero, alea) {
      const lettres = MEP.g3.lettres(alea, 9, 3), p = PHRASES[numero - 1];
      const texte = p.texte.replace(/%[A-I]+/g, function (m) { return m.slice(1).split('').map(function (n) { return lettres['ABCDEFGHI'.indexOf(n)]; }).join(''); });
      return Object.assign({}, p, { texte: texte, lettres: lettres, ordre: alea.melange(Object.keys(NOMS)) });
    },
    verifier: function (q, r) { return MEP.g3.juger(q, r); },
    solution: function (q) { return q.attendu; },
    explication: function (q) {
      return q.attendu.c === 'oppose' || q.attendu.b === 'oppose' || /opposé/.test(q.texte)
        ? 'Un côté et un sommet sont opposés quand le sommet n’est pas une extrémité du côté.'
        : 'Un triangle a trois sommets (des points), trois côtés (des segments) et trois angles.';
    },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Complète la phrase avec les étiquettes.'), MEP.g3.phrase(q.texte, champ)]; },
    saisie: function (q) { return MEP.g3.saisieEtiquettes(q, NOMS); },
    exemples: function (q) { return MEP.g3.exemplesEtiquettes(q); },
    figure: function (q, zone) {
      const svg = MEP.g3.feuille(zone, [10, 20, 720, 285], 'Trois triangles'), l = q.lettres;
      ['ABC', 'DEF', 'GHI'].forEach(function (nom, i) {
        const points = {};
        nom.split('').forEach(function (n, k) { points[l[3 * i + k]] = PLACES[n]; });
        MEP.g3.dessiner(svg, { points: points, polygones: [l.slice(3 * i, 3 * i + 3).join('')] });
      });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 340, 150], 'Triangle MAT', 'schema');
      MEP.g3.dessiner(svg, { points: { M: [60, 120], A: [130, 30], T: [290, 115] }, polygones: ['MAT'] });
      zone.append(h('p', {}, 'MAT est un triangle : il a trois côtés et trois angles.'),
        h('p', {}, 'Ses sommets sont les points M, A et T. Ses côtés sont les segments [MA], [AT] et [MT].'),
        h('p', {}, ['Ses angles sont ', MEP.chapeau('MAT'), ', ', MEP.chapeau('ATM'), ' et ', MEP.chapeau('TMA'), '.']),
        h('p', {}, 'Le sommet A n’est pas sur le côté [MT] : A et [MT] sont opposés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
