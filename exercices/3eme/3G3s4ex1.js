/*
 * 3G3s4ex1.js — « Cube, pavé »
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
    id: '3G3s4ex1',
    titre: 'Cube, pavé',
    questions: 5,
    essais: 1,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'choix', 'exercices/communs/3G3s4sections'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !', imprecis: 'Ta réponse n’est pas assez précise !' },
    // Trois plans parallèles à une face (deux cubes, un pavé) et deux parallèles à une arête seulement (un cube, un pavé), mélangés.
    preparer: function (alea) {
      const faces = alea.melange([7, 8, 9]), aretes = alea.melange([2, 4, 6]);
      return alea.melange([[true, faces[0]], [true, faces[1]], [false, faces[2]], [true, aretes[0]], [false, aretes[1]]]);
    },
    PLANS: {
      2: { aretes: ['AD', 'BC', 'FG', 'EH'], points: [['B', 'A', 1 / 3], ['C', 'D', 1 / 3], ['C', 'G', 2 / 3], ['B', 'F', 2 / 3]] },
      4: { aretes: ['BF', 'DH'], points: [['A', 'D', 1 / 6], ['B', 'C', 5 / 6], ['F', 'G', 5 / 6], ['E', 'H', 1 / 6]] },
      6: { aretes: ['AB', 'GH'], points: [['A', 'D', 1 / 3], ['B', 'C', 1 / 3], ['B', 'F', 2 / 3], ['A', 'E', 2 / 3]] },
      7: { faces: ['ABCD', 'EFGH'], points: [['A', 'E', 1 / 3], ['B', 'F', 1 / 3], ['C', 'G', 1 / 3], ['D', 'H', 1 / 3]] },
      8: { faces: ['BCGF', 'ADHE'], points: [['A', 'B', 1 / 3], ['D', 'C', 1 / 3], ['H', 'G', 1 / 3], ['E', 'F', 1 / 3]] },
      9: { faces: ['ABFE', 'CDHG'], points: [['A', 'D', 1 / 3], ['B', 'C', 1 / 3], ['F', 'G', 1 / 3], ['E', 'H', 1 / 3]] }
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1], p = exo.PLANS[s[1]];
      return { cube: s[0], cas: s[1], element: alea.un(p.faces || p.aretes) };
    },
    solution: function (q) { return q.cube && q.cas > 6 ? 'carre' : 'rectangle'; },
    verifier: function (q, r) { const s = exo.solution(q); return !r ? 'vide' : r === s ? 'juste' : r === 'parallelogramme' || (r === 'rectangle' && s === 'carre') ? 'imprecis' : 'faux'; },
    exemples: function (q) { return exo.solution(q) === 'carre' ? [['rectangle', 'imprecis'], ['parallelogramme', 'imprecis']] : [['carre', 'faux'], ['parallelogramme', 'imprecis']]; },
    explication: function (q) {
      const solide = q.cube ? 'cube' : 'pavé droit';
      return q.cas > 6 ? 'La section d’un ' + solide + ' par un plan parallèle à une face a la même forme et les mêmes dimensions que cette face. C’est donc un ' + (q.cube ? 'carré (un rectangle particulier).' : 'rectangle (un parallélogramme particulier).')
        : 'La section d’un ' + solide + ' par un plan parallèle à une arête est un rectangle (un parallélogramme particulier). Un des côtés a la même longueur que l’arête [' + q.element + '].';
    },
    consigne: function (q) {
      const S = MEP.sections3G3;
      return [S.p('On a coupé le ' + (q.cube ? 'cube' : 'pavé droit') + ' ABCDEFGH par un plan parallèle à ' + (q.cas > 6 ? 'la face ' + q.element + '.' : 'l’arête [' + q.element + '], mais qui n’est parallèle à aucune face.')), S.p('La section IJKL est un…'), S.p('Attention : tu n’as droit qu’à un seul essai. Donne la réponse la plus précise.')];
    },
    saisie: { type: 'choix', choix: [['parallelogramme', 'parallélogramme'], ['rectangle', 'rectangle'], ['carre', 'carré']] },
    // La figure est fixe pendant la question ; on peut la faire tourner ensuite, comme dans l'original.
    figure: function (q, zone) {
      const solide = q.cube ? ['cube', { cote: 6, noms: 'ABCDEFGH' }] : ['pave', { longueur: 7, largeur: 3, hauteur: 5.5, noms: 'ABCDEFGH' }], points = {};
      exo.PLANS[q.cas].points.forEach(function (p, i) { points['IJKL'[i]] = ['sur'].concat(p); });
      const dessin = { points: points, section: { plan: { points: ['I', 'J', 'K'] } } }, svg = MEP.sections3G3.svg(zone, 'Le solide coupé par le plan ; la section est IJKL', 420, 360);
      MEP.dessinerSolide(svg, MEP.solide(solide[0], solide[1]), Object.assign({ vue: [28, 22] }, dessin));
      return { bloquer: function () {
        zone.removeChild(svg);
        MEP.creerSolideTournant(zone, { solide: solide, vue: [28, 22], dessin: dessin });
      } };
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      [['pave', { longueur: 5, largeur: 3, hauteur: 3 }, { hauteur: 1.2 }, 'Plan parallèle à une face : la section a exactement la forme et les dimensions de cette face. Ici, la face est un rectangle de 5 cm sur 3 cm ; la section aussi.'],
        ['pave', { longueur: 5, largeur: 3, hauteur: 3 }, { point: [3.5, 0, 3], normale: [1, 0, .8] }, 'Plan parallèle à une arête, sans être parallèle à une face : la section est un rectangle. Un de ses côtés a la longueur de cette arête.']].forEach(function (x) {
        const svg = MEP.svg('svg', { viewBox: '0 0 360 220', 'class': 'figure', role: 'img', 'aria-label': 'Pavé droit et sa section' });
        zone.append(svg, S.p(x[3]));
        MEP.dessinerSolide(svg, MEP.solide(x[0], x[1]), { noms: false, section: { plan: x[2] } });
      });
      zone.append(S.p('Demande-toi donc quelle est la forme des faces du solide. Un carré est un rectangle particulier ; un rectangle est un parallélogramme particulier.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
