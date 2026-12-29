/*
 * tests/demos/demo104.js — solides : toucher des points dans l’ordre pour tracer une section
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: 'demo104',
    titre: 'Tracer une section',
    modules: ['solides'],
    questions: 4,
    essais: 2,
    remarques: { vide: 'Il faut toucher les sommets de la section !', incomplet: 'Il manque un point !' },
    messages: { croise: 'Ce sont les bons points, mais dans le désordre !', plan: 'Ces quatre points ne sont pas dans un même plan !', faux: 'Faux !' },
    milieux: { I: ['milieu', 'A', 'B'], J: ['milieu', 'D', 'C'], K: ['milieu', 'H', 'G'], L: ['milieu', 'E', 'F'], M: ['milieu', 'A', 'E'], N: ['milieu', 'B', 'F'], P: ['milieu', 'C', 'G'], R: ['milieu', 'D', 'H'] },
    tirer: function (numero) { return [{ s: 'IJKL', face: 'ADHE', p: 'I' }, { s: 'MNPR', face: 'ABCD', p: 'M' }, { s: 'IJKL', face: 'BCGF', p: 'K' }, { s: 'MNPR', face: 'EFGH', p: 'P' }][numero - 1]; },
    verifier: function (q, r) { return MEP.verifierSection(MEP.solide('pave', exo.pave), r.solide, [q.s], exo.milieux); },
    pave: { longueur: 5, largeur: 3, hauteur: 3, noms: 'ABCDEFGH' },
    exemples: function (q) { const l = q.s.split(''); return [[{ solide: [l[0], l[2], l[1], l[3]].join(' ') }, 'croise'], [{ solide: l.slice(0, 3).join(' ') }, 'incomplet'], [{ solide: (q.s === 'IJKL' ? 'M N P R' : 'I J K L') }, 'faux'], [{ solide: q.s === 'IJKL' ? 'I J K M' : 'M N P I' }, 'plan']]; },
    autresJustes: function (q) { return MEP.nomsPolygone(q.s).map(function (l) { return { solide: l.join(' ') }; }); },
    solution: function (q) { return { solide: q.s.split('').join(' ') }; },
    explication: function (q) { return 'La section est le rectangle ' + q.s + ', superposable à la face ' + q.face + '.'; },
    consigne: function (q) { return 'Trace la section du pavé par le plan parallèle à la face ' + q.face + ' passant par ' + q.p + ' : touche ses quatre sommets dans l’ordre.'; },
    saisie: function () { return { type: 'solides:tourner', solide: ['pave', exo.pave], points: exo.milieux, choisir: 'points', ordre: true, nombre: 4, vue: [25, 25], largeur: 640 }; },
    figure: function (q, zone, champ) { zone.append(champ('solide')); },
    aide: function (zone) { const svg = MEP.svg('svg', { viewBox: '0 0 400 320' }); zone.append(svg); MEP.dessinerSolide(svg, MEP.solide('cube', { cote: 3 }), { section: { plan: { point: 'centre', normale: [1, 0, 0] } } }); zone.append(MEP.html('p', {}, 'La section d’un cube par un plan parallèle à une face est un carré superposable à cette face.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
