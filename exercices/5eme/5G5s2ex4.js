/*
 * 5G5s2ex4.js — « Droites et sécante »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const CHOIX = [['correspondants', 'correspondants'], ['alternes-internes', 'alternes-internes'], ['complementaires', 'complémentaires'], ['supplementaires', 'supplémentaires'], ['opposes', 'opposés par le sommet']];
  // Angles numérotés comme dans 5G5angles.js ; les paires alternes-internes comptent double.
  const PAIRES = [[1, 5], [2, 6], [3, 7], [4, 8], [4, 6], [3, 5], [4, 6], [3, 5], [1, 3], [2, 4], [5, 7], [6, 8], [2, 3], [3, 4], [7, 8], [5, 8]];
  // Extrémités xA, yA, xB, yB, xC, yC, xD, yD, xE, yE, xF, yF : (EF) est la sécante.
  const FIGURES = [[120, 60, 650, 70, 100, 130, 640, 230, 400, 10, 300, 240], [30, 50, 630, 65, 80, 150, 630, 210, 430, 10, 230, 230], [60, 70, 660, 40, 50, 170, 660, 230, 460, 20, 360, 240],
    [80, 55, 680, 85, 70, 155, 680, 205, 380, 5, 480, 235], [100, 60, 700, 40, 100, 160, 700, 190, 400, 19, 450, 239], [110, 45, 710, 75, 90, 145, 700, 205, 300, 5, 400, 235],
    [90, 70, 690, 30, 80, 230, 670, 190, 270, 10, 470, 240], [70, 65, 670, 45, 80, 165, 670, 215, 470, 15, 270, 235], [40, 45, 640, 85, 60, 215, 670, 185, 370, 5, 470, 235],
    [250, 240, 290, 20, 370, 230, 400, 10, 100, 100, 680, 130]];

  const exo = {
    id: '5G5s2ex4',
    titre: 'Droites et sécante',
    essais: 2,
    modules: ['figures', 'choix', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // Une figure par question ; une paire d'angles tirée parmi seize, sans remise.
    preparer: function (alea) { return alea.parmi(10, PAIRES.map(function (p, i) { return i; })); },
    tirer: function (numero, alea, partie) { return { figure: numero - 1, paire: PAIRES[partie.serie[numero - 1]] }; },
    solution: function (q) { return MEP.angles5.genre(q.paire[0], q.paire[1]); },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    exemples: function (q) { return CHOIX.filter(function (c) { return c[0] !== exo.solution(q); }).map(function (c) { return [c[0], 'faux']; }); },
    explication: function (q) {
      return { correspondants: 'Les deux angles sont du même côté de la sécante, un seul est entre les deux droites : ils occupent la même position.',
        'alternes-internes': 'Les deux angles sont de part et d’autre de la sécante, et tous les deux entre les deux droites.',
        supplementaires: 'Les deux angles sont adjacents et forment un angle plat : leur somme est 180°.', opposes: 'Les deux angles ont le même sommet et leurs côtés sont dans le prolongement l’un de l’autre.' }[exo.solution(q)];
    },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Les angles coloriés sont…'), champ('reponse')]; },
    saisie: { type: 'choix', choix: CHOIX },
    figure: function (q, zone) {
      const A = MEP.angles5, f = FIGURES[q.figure].map(function (v, i) { return i % 2 ? v * 1.45 + 10 : v; }), p = function (i) { return [f[2 * i], f[2 * i + 1]]; };
      const ab = A.cap(p(0), p(1)), cd = A.cap(p(2), p(3)), ef = A.cap(p(4), p(5)), G = A.croiser(p(0), ab, p(4), ef), H = A.croiser(p(2), cd, p(4), ef);
      const xs = [f[0], f[2], f[4], f[6], f[8], f[10]], ys = [f[1], f[3], f[5], f[7], f[9], f[11]], x0 = Math.min.apply(null, xs) - 12, y0 = Math.min.apply(null, ys) - 12;
      const svg = A.feuille(zone, 640, 360, 'Deux droites coupées par une sécante, deux angles coloriés'), s = A.secante({ G: G, H: H, ab: ab, cd: cd });
      svg.setAttribute('viewBox', [x0, y0, Math.max.apply(null, xs) + 12 - x0, Math.max.apply(null, ys) + 12 - y0].join(' '));
      q.paire.forEach(function (k) { s.marquer(svg, k, { r: 40 }); });
      MEP.trait(p(0), p(1), svg); MEP.trait(p(2), p(3), svg);
      MEP.trait(p(4), p(5), svg).setAttribute('style', 'stroke:#a81414;stroke-width:3');
      zone.append(MEP.html('p', { style: 'margin:4px 8px' }, MEP.html('em', {}, 'La sécante est le trait rouge, plus épais.')));
    },
    aide: function (zone) {
      const A = MEP.angles5, l = function (i, j, t) { return A.ligneAide(A.vignette(i, j, t, { incline: 9, ef: 58 }), t); };
      zone.append(l(4, 8, 'Correspondants : du même côté de la sécante, l’un entre les deux droites, l’autre à l’extérieur.'), l(3, 5, 'Alternes-internes : de part et d’autre de la sécante, tous les deux entre les deux droites.'),
        l(5, 7, 'Opposés par le sommet : même sommet, côtés dans le prolongement l’un de l’autre.'), l(1, 2, 'Supplémentaires : ici, deux angles adjacents qui forment un angle plat.'),
        MEP.html('p', {}, 'Complémentaires : la somme des deux mesures est 90°.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
