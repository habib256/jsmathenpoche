/*
 * 6G3s2ex1.js — « Vocabulaire des quadrilatères quelconques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { diagonale: ['diagonale', 'diagonales', 'diagonale(s)'], cote: ['côté', 'côtés', 'côté(s)'], oppose: ['opposé', 'opposés', 'opposé(s)'], consecutif: ['consécutif', 'consécutifs', 'consécutif(s)'], sommet: ['sommet', 'sommets', 'sommet(s)'] };
  // %A, %B, %C, %D : les quatre sommets, dans l'ordre du nom du quadrilatère.
  const PHRASES = [
    ['%A, %B, %C et %D sont les quatre {a} du quadrilatère %ABCD.', { a: 'sommet' }],
    ['[%AB], [%CB], [%CD] et [%AD] sont les quatre {a} du quadrilatère %ABCD.', { a: 'cote' }],
    ['[%AC] est une {a} du quadrilatère %ABCD.', { a: 'diagonale' }],
    ['%B et %C sont deux {a} {b} du quadrilatère %ABCD.', { a: 'sommet', b: 'consecutif' }],
    ['%A et %C sont deux {a} {b} du quadrilatère %ABCD.', { a: 'sommet', b: 'oppose' }],
    ['[%AD] et [%CB] sont deux {a} {b} du quadrilatère %ABCD.', { a: 'cote', b: 'oppose' }],
    ['[%AD] et [%CD] sont deux {a} {b} du quadrilatère %ABCD.', { a: 'cote', b: 'consecutif' }],
    ['[%AC] et [%DB] sont les deux {a} du quadrilatère %ABCD.', { a: 'diagonale' }],
    ['[%AB] et [%CD] sont deux {a} {b} du quadrilatère %ABCD.', { a: 'cote', b: 'oppose' }],
    ['[%BC] et [%CD] sont deux {a} {b} du quadrilatère %ABCD.', { a: 'cote', b: 'consecutif' }]
  ];

  const exo = {
    id: '6G3s2ex1',
    titre: 'Vocabulaire des quadrilatères quelconques',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G3figures'],
    get remarques() { return MEP.g3.remarques; },
    messages: { faux: function (q, r) { return MEP.g3.direErreurs(q, r); } },
    tirer: function (numero, alea) {
      const l = MEP.g3.lettres(alea, 4, 4), p = PHRASES[numero - 1];
      return { nom: l.join(''), attendu: p[1], pluriel: numero === 3 ? '' : 'ab', ordre: alea.melange(Object.keys(NOMS)),
        texte: p[0].replace(/%[A-D]+/g, function (m) { return m.slice(1).split('').map(function (n) { return l['ABCD'.indexOf(n)]; }).join(''); }) };
    },
    verifier: function (q, r) { return MEP.g3.juger(q, r); },
    solution: function (q) { return q.attendu; },
    explication: function (q) {
      return { sommet: 'Les sommets sont des points', cote: 'Les côtés sont les segments qui relient deux sommets consécutifs', diagonale: 'Les diagonales relient deux sommets opposés' }[q.attendu.a] +
        (q.attendu.b === 'oppose' ? (q.attendu.a === 'cote' ? ' ; deux côtés opposés n’ont pas de sommet commun.' : ' ; deux sommets opposés ne sont pas sur un même côté.')
          : q.attendu.b ? (q.attendu.a === 'cote' ? ' ; deux côtés consécutifs ont un sommet commun.' : ' ; deux sommets consécutifs sont sur un même côté.') : '.');
    },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Complète la phrase avec les étiquettes. Fais un dessin si tu en as besoin.'), MEP.g3.phrase(q.texte, champ)]; },
    saisie: function (q) { return MEP.g3.saisieEtiquettes(q, NOMS); },
    exemples: function (q) { return MEP.g3.exemplesEtiquettes(q); },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 360, 170], 'Quadrilatère MATH et ses diagonales', 'schema');
      MEP.g3.dessiner(svg, { points: { M: [60, 130], A: [90, 35], T: [250, 30], H: [310, 135] }, polygones: ['MATH'], tirets: ['MT', 'AH'] });
      zone.append(h('p', {}, 'MATH a quatre sommets : M, A, T et H, et quatre côtés : [MA], [AT], [TH] et [HM].'),
        h('p', {}, 'M et A sont consécutifs : ils se suivent dans le nom. M et T sont opposés.'),
        h('p', {}, '[MA] et [AT] sont consécutifs : ils ont le sommet A en commun. [MA] et [TH] sont opposés : ils n’ont pas de sommet commun.'),
        h('p', {}, 'Les diagonales, en pointillés, relient deux sommets opposés : [MT] et [AH].'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
