/*
 * 6G3s4ex6.js — « La bonne figure »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Six figures exactes sur la feuille (30 unités pour 1 cm) et leurs quatre croquis codés.
  //   reel : points sur la feuille ; croquis : points du dessin à main levée ; traits : segments tracés
  //   juste, faux, manque, trop : codages ; mesurer : côté mesuré dans la correction
  const FIGURES = [
    { reel: { A: [115, 100], B: [325, 100], C: [325, 220], D: [115, 220], M: [115, 160], N: [325, 160] }, croquis: { A: [90, 34], B: [270, 34], C: [270, 124], D: [90, 124], M: [90, 79], N: [270, 79] },
      polygone: 'ABCD', traits: ['MN'], mesurer: 'AB',
      juste: { droits: ['DAB', 'ABC', 'CDA', 'AMN'], marques: { AM: 1, MD: 1 }, mesures: { AB: '7 cm', BC: '4 cm' } },
      faux: [{ droits: ['DAB', 'ABC', 'CDA', 'AMN'], marques: { AM: 1, MD: 1 }, mesures: { DC: '7,5 cm', BC: '4 cm' } }],
      manque: [{ droits: ['DAB', 'ABC', 'CDA', 'AMN'], mesures: { AB: '7 cm', BC: '4 cm' } }],
      trop: { droits: ['DAB', 'ABC', 'BCD', 'CDA', 'AMN'], marques: { AM: 1, MD: 1, BN: 1, NC: 1 }, mesures: { AB: '7 cm', DC: '7 cm', BC: '4 cm' } },
      dit: 'Trois angles droits suffisent pour le rectangle ; il reste à donner sa longueur, sa largeur, et à placer le segment du milieu.' },
    { reel: { A: [160, 99], B: [280, 99], C: [160, 219] }, croquis: { A: [100, 34], B: [240, 34], C: [100, 124] }, polygone: 'ABC', mesurer: 'AB',
      juste: { droits: ['BAC'], marques: { AB: 1, AC: 1 }, mesures: { AB: '4 cm' } },
      faux: [], manque: [{ marques: { AB: 1, AC: 1 }, mesures: { AB: '4 cm' } }, { droits: ['BAC'], mesures: { AB: '4 cm' } }],
      trop: { droits: ['BAC'], marques: { AB: 1, AC: 1 }, mesures: { AB: '4 cm', AC: '4 cm', BC: '5,7 cm' } },
      dit: 'Le triangle est rectangle et isocèle : l’angle droit, l’égalité des deux côtés et une longueur suffisent.' },
    { reel: { A: [145, 197.5], B: [145, 122.5], C: [295, 197.5], M: [220, 197.5] }, croquis: { A: [90, 118], B: [90, 38], C: [270, 118], M: [180, 118] }, polygone: 'ABC', traits: ['BM'], mesurer: 'AB',
      juste: { droits: ['BAC'], marques: { AB: 1, AM: 1, MC: 1 }, mesures: { AB: '2,5 cm' } },
      faux: [], manque: [{ droits: ['BAC'], mesures: { AB: '2,5 cm' }, cotes: { AC: '5 cm' } }, { marques: { AB: 1, AM: 1, MC: 1 }, mesures: { AB: '2,5 cm' } }],
      trop: { droits: ['BAC'], marques: { AB: 1, AM: 1, MC: 1 }, mesures: { AB: '2,5 cm', BC: '5,6 cm' } },
      dit: 'L’angle droit, les trois segments de même longueur et une seule mesure suffisent.' },
    { reel: { A: [143.2, 111.1], B: [262.9, 111.1], C: [295.9, 201.3], D: [176.1, 201.3], E: [230.2, 201.3] }, croquis: { A: [50, 34], B: [225, 34], C: [285, 114], D: [110, 114], E: [165, 114] }, polygone: 'ABCD', traits: ['BE'], mesurer: 'AB',
      juste: { marques: { AD: 1, BE: 1, BC: 1 }, mesures: { AB: '4 cm', BC: '3,2 cm' }, dedans: { EC: '2,2 cm' }, cotes: { DC: '4 cm' } },
      faux: [{ droits: ['DAB', 'BCD'], marques: { AD: 1, BE: 1, BC: 1 }, mesures: { AB: '4 cm', BC: '3,2 cm' }, dedans: { EC: '2,2 cm' }, cotes: { DC: '4 cm' } }],
      manque: [{ marques: { BE: 1, BC: 1 }, mesures: { AB: '4 cm', BC: '3,2 cm' }, dedans: { EC: '2,2 cm' }, cotes: { DC: '4 cm' } }],
      trop: { marques: { AD: 1, BE: 1, BC: 1 }, mesures: { AB: '4 cm', BC: '3,2 cm', AD: '3,2 cm' }, dedans: { EC: '2,2 cm' }, cotes: { DC: '4 cm' } },
      dit: 'Les trois segments de 3,2 cm portent le même codage : la mesure n’est écrite qu’une fois.' },
    { reel: { A: [158.4, 101.2], B: [278.4, 101.2], C: [278.4, 221.2], D: [158.4, 221.2], M: [218.4, 221.2] }, croquis: { A: [110, 34], B: [250, 34], C: [250, 124], D: [110, 124], M: [180, 124] }, polygone: 'ABCD', traits: ['AM', 'BM'], mesurer: 'AB',
      juste: { droits: ['DAB', 'ABC', 'CDA'], marques: { AB: 1, AD: 1, DM: 2, MC: 2 }, mesures: { AB: '4 cm' } },
      faux: [], manque: [{ droits: ['DAB', 'ABC', 'CDA'], marques: { DM: 2, MC: 2 }, mesures: { AB: '4 cm' } }, { droits: ['DAB', 'ABC', 'CDA'], marques: { AB: 1, AD: 1 }, mesures: { AB: '4 cm' } }],
      trop: { droits: ['DAB', 'ABC', 'BCD', 'CDA'], marques: { AB: 1, AD: 1, BC: 1, DM: 2, MC: 2 }, mesures: { AB: '4 cm', AD: '4 cm' } },
      dit: 'Trois angles droits et deux côtés consécutifs égaux suffisent pour le carré ; il reste à donner un côté et à coder le milieu.' },
    { reel: { A: [220, 100], B: [340, 100], C: [340, 220], D: [220, 220], S: [99, 160] }, croquis: { A: [165, 34], B: [275, 34], C: [275, 124], D: [165, 124], S: [45, 79] }, polygone: 'ABCD', traits: ['SA', 'SD'], mesurer: 'AB',
      juste: { droits: ['DAB', 'ABC', 'CDA'], marques: { AB: 1, AD: 1, SA: 2, SD: 2 }, mesures: { AB: '4 cm', SA: '4,5 cm' } },
      faux: [{ droits: ['DAB', 'ABC', 'CDA'], marques: { AB: 1, AD: 1, SA: 1, SD: 1 }, mesures: { AB: '4 cm' } }],
      manque: [{ marques: { AB: 1, AD: 1, SA: 2, SD: 2 }, mesures: { AB: '4 cm', SA: '4,5 cm' } }],
      trop: { droits: ['DAB', 'ABC', 'BCD', 'CDA'], marques: { AB: 1, AD: 1, BC: 1, SA: 2, SD: 2 }, mesures: { AB: '4 cm', BC: '4 cm', SA: '4,5 cm', SD: '4,5 cm' } },
      dit: 'Le carré est déterminé par trois angles droits, deux côtés consécutifs égaux et une longueur ; le triangle isocèle, par ses deux côtés égaux et leur longueur.' }
  ];
  const genres = function (f) { return ['juste', 'trop'].concat(f.faux.map(function (x, i) { return 'faux' + i; }), f.manque.map(function (x, i) { return 'manque' + i; })); };
  const codage = function (f, g) { return /\d$/.test(g) ? f[g.slice(0, -1)][g.slice(-1)] : f[g]; };

  const exo = {
    id: '6G3s4ex6',
    titre: 'La bonne figure',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'instruments', 'choix', 'exercices/communs/6G3figures'],
    styles: ['instruments'],
    remarques: { vide: 'Touche un des quatre croquis !' },
    messages: { faux: 'Faux ! Ce croquis donne une information fausse.', manque: 'Faux ! Il manque une information sur ce croquis.', trop: 'Oui, mais ce n’est pas le schéma minimal !' },
    preparer: function (alea) { return alea.parmi(5, FIGURES.map(function (f, i) { return i; })); },
    tirer: function (numero, alea, partie) { const n = partie.serie[numero - 1]; return { figure: n, croquis: alea.melange(genres(FIGURES[n])) }; },
    numero: function (q, genre) { return String(q.croquis.indexOf(genre) + 1); },
    verifier: function (q, r) { return !r || !r.texte ? 'vide' : q.croquis[r.texte - 1].replace(/\d/, ''); },
    solution: function (q) { return exo.numero(q, 'juste'); },
    etapes: function (q) {
      const f = FIGURES[q.figure], a = f.reel[f.mesurer[0]], b = f.reel[f.mesurer[1]], cap = Math.abs(a[1] - b[1]) < 1 ? 0 : -90;
      return [{ texte: 'La règle donne ' + MEP.g3.cm(Math.round(MEP.g3.distance(a, b) / 3), 1) + '. Fais de même pour les autres longueurs, et vérifie les angles avec l’équerre.', instruments: { regle: { x: a[0], y: a[1], rotation: cap } } }];
    },
    explication: function (q) { return FIGURES[q.figure].dit; },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Parmi les quatre croquis, sélectionne celui dont le codage correspond le mieux à la figure : tout est exact, rien ne manque, rien n’est en trop.'), champ('reponse')]; },
    saisie: { type: 'choix', choix: function () { return MEP.g3.numeros.map(function (n) { return [n[0], 'Croquis ' + n[0]]; }); } },
    figure: function (q, zone, champ) {
      const f = FIGURES[q.figure], P = f.reel, traits = f.polygone.split('').map(function (n, i) { return n + f.polygone[(i + 1) % f.polygone.length]; }).concat(f.traits || []);
      const plan = MEP.creerPlan(zone, { outils: ['regle', 'equerre'], modes: [], objets: traits.map(function (s) { return { type: 'segment', a: P[s[0]], b: P[s[1]] }; }) });
      const liste = champ('reponse');
      liste.classList.add('en-colonnes'); // deux croquis par rangée quand la place le permet ; sans « colonnes », que choix.js réglerait lui-même
      liste.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
      [].forEach.call(liste.querySelectorAll('label'), function (e, i) {
        const boite = e.querySelector('span');
        boite.style.flex = '1';
        boite.style.minWidth = '0';
        MEP.g3.dessiner(MEP.g3.feuille(boite, [20, 6, 320, 144], 'Croquis ' + (i + 1), 'schema'),
          Object.assign({ croquis: true, points: f.croquis, polygones: [f.polygone], segments: f.traits || [], lettres: false }, codage(f, q.croquis[i])));
      });
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 480, 150], 'Deux croquis codés d’un losange', 'schema');
      [[0, { AB: 1, BC: 1, CD: 1, DA: 1 }, { AB: '3 cm' }], [240, { AB: 1, BC: 1, CD: 1, DA: 1 }, { AB: '3 cm', BC: '3 cm' }]].forEach(function (d) {
        MEP.g3.dessiner(svg, { croquis: true, points: { A: [d[0] + 40, 75], B: [d[0] + 120, 25], C: [d[0] + 200, 75], D: [d[0] + 120, 125] }, polygones: ['ABCD'], marques: d[1], mesures: d[2], lettres: false });
      });
      zone.append(h('p', {}, 'Mesure les longueurs avec la règle et vérifie les angles droits avec l’équerre. Élimine d’abord les croquis qui donnent une information fausse.'),
        h('p', {}, 'Demande-toi ensuite : « Avec ce croquis seulement, pourrais-je refaire exactement la figure ? » Si ce n’est pas possible, il manque une information.'),
        h('p', {}, 'S’il en reste deux, choisis celui qui ne répète rien. Exemple : les quatre côtés de ce losange portent le même codage, donc 3 cm ne s’écrit qu’une fois. Le croquis de droite en dit trop.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
