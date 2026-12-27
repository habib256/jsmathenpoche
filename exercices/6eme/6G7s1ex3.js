/*
 * 6G7s1ex3.js — « Dénombrer faces, arêtes et sommets »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Quinze solides, dans l'ordre du fichier d'origine : formes et nombres vérifiés sur ses dessins.
  // [forme, contour de la base, hauteur, debout, décalage]
  const SOLIDES = [
    ['pyramide', [[0, 0], [4.2, 0], [4.4, 4]], [2.4, 1.4, 4.4]],
    ['prisme', [[0, 0], [6, 0], [6, 3], [0, 3]], 4],
    ['prisme', [[0, 0], [4.4, 0], [1.4, 3.4]], 6],
    ['prisme', [[0, 0], [4, 0], [4, 4], [0, 4]], 4],
    ['prisme', [[0, 0], [4, 0], [4, 2.2], [1.4, 4.6], [0, 2.2]], 6],
    ['prisme', [[0, 0], [4, 0], [4, 1.8], [6.4, 1.8], [6.4, 3.8], [2.2, 3.8], [2.2, 2], [0, 2]], 4],
    ['prisme', [[0, 0], [6, 0], [4.2, 3], [1.2, 3]], 5],
    ['prisme', [[0, 0], [5, 0], [5, 2], [2.2, 2], [2.2, 4.6], [0, 4.6]], 4],
    ['prisme', [[0, 1], [2, 0], [5, .8], [4.4, 3.4], [1, 4]], 4.4, true],
    ['pyramide', [[0, 0], [4.6, 0], [4.6, 4.6], [0, 4.6]], [2.3, 2.3, 4.6]],
    ['prisme', [[0, 0], [5.6, 0], [5.6, 2.6], [4.2, 4.2], [2.8, 2.4], [1.4, 4.2], [0, 2.6]], 4],
    ['prisme', [[0, 0], [4.4, 0], [4.4, 4], [0, 4]], 3.4, true, [1.6, 0]],
    ['prisme', [[0, 0], [6, 0], [6, 4], [4.2, 4], [4.2, 1.6], [1.8, 1.6], [1.8, 4], [0, 4]], 4],
    ['prisme', [[0, 0], [5, 0], [0, 3]], 5],
    ['prisme', [[1.8, 0], [3.8, 0], [3.8, 1.8], [5.6, 1.8], [5.6, 3.8], [3.8, 3.8], [3.8, 5.6], [1.8, 5.6], [1.8, 3.8], [0, 3.8], [0, 1.8], [1.8, 1.8]], 3.4]
  ];
  const NOMS = ['faces', 'aretes', 'sommets'];

  const exo = {
    id: '6G7s1ex3',
    titre: 'Dénombrer faces, arêtes et sommets',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/6G7solides'],
    remarques: { vide: 'Il faut compléter les trois réponses !' },
    messages: { deux: 'Deux réponses sont justes !', une: 'Une seule réponse juste !', faux: 'Faux !' },
    preparer: function (alea) { return alea.parmi(10, SOLIDES.map(function (s, i) { return i; })); },
    tirer: function (numero, alea, partie) { return { solide: partie.serie[numero - 1] }; },
    construire: function (q) {
      const s = SOLIDES[q.solide];
      return s[0] === 'pyramide' ? MEP.solides.pyramide(s[1], s[2]) : MEP.solides.prisme(s[1], s[2], s[3], s[4]);
    },
    solution: function (q) {
      const s = exo.construire(q);
      return { faces: String(s.faces.length), aretes: String(MEP.solides.aretes(s).length), sommets: String(s.sommets.length) };
    },
    verifier: function (q, r) {
      const bon = exo.solution(q);
      if (NOMS.some(function (n) { return !r[n]; })) return 'vide';
      return ['faux', 'une', 'deux', 'juste'][NOMS.filter(function (n) { return Number(r[n]) === Number(bon[n]); }).length];
    },
    explication: function (q) {
      const s = SOLIDES[q.solide], n = s[1].length;
      if (s[0] === 'pyramide') return 'La face du dessous a ' + n + ' côtés. Faces : ' + n + ' + 1 = ' + (n + 1) + '. Arêtes : ' + n + ' en bas et ' + n + ' qui montent, soit ' + 2 * n + '. Sommets : ' + n + ' en bas et 1 en haut, soit ' + (n + 1) + '.';
      return 'Deux faces ont la même forme, avec ' + n + ' côtés chacune ; ' + n + ' faces les relient. Faces : ' + n + ' + 2 = ' + (n + 2) + '. Arêtes : ' + n + ' + ' + n + ' + ' + n + ' = ' + 3 * n + '. Sommets : ' + n + ' + ' + n + ' = ' + 2 * n + '.';
    },
    exemples: function (q) {
      const b = exo.solution(q), un = function (t) { return String(Number(t) + 1); };
      return [[{ faces: un(b.faces), aretes: b.aretes, sommets: b.sommets }, 'deux'], [{ faces: un(b.faces), aretes: un(b.aretes), sommets: b.sommets }, 'une'],
        [{ faces: un(b.faces), aretes: un(b.aretes), sommets: un(b.sommets) }, 'faux'], [{ faces: b.faces, aretes: '', sommets: '' }, 'vide']];
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Compte le nombre de faces, le nombre d’arêtes et le nombre de sommets de ce solide.')].concat(NOMS.map(function (n, i) {
        return h('p', {}, ['Nombre ' + ['de faces', 'd’arêtes', 'de sommets'][i] + ' : ', champ(n)]);
      }));
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 2, champs: { faces: { etiquette: 'Nombre de faces' }, aretes: { etiquette: 'Nombre d’arêtes' }, sommets: { etiquette: 'Nombre de sommets' } } },
    figure: function (q, zone) {
      const S = MEP.solides, solide = exo.construire(q), svg = S.feuille(zone, 500, 360, 'Un solide en perspective');
      S.dessiner(svg, solide, S.cadrer(solide, [25, 25, 450, 310]));
    },
    aide: function (zone) {
      const S = MEP.solides, svg = S.feuille(zone, 380, 190, 'Solide à huit faces en perspective', 'schema');
      const hexagone = [[0, 1], [1, 0], [3, 0], [4, 1], [3, 2], [1, 2]].map(function (p) { return [p[0], p[1] * 1.6]; }), solide = S.prisme(hexagone, 3, true);
      S.dessiner(svg, solide, S.cadrer(solide, [60, 15, 260, 160]));
      S.puces(zone, ['Compte dans l’ordre, sans oublier ce qui est caché : les arêtes cachées sont en pointillés.',
        'Ici, la face du dessus a 6 côtés et celle du dessous aussi. 6 autres faces font le tour : 2 + 6 = 8 faces.',
        'Arêtes : 6 en haut, 6 en bas et 6 qui les relient, soit 18. Sommets : 6 en haut et 6 en bas, soit 12.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
