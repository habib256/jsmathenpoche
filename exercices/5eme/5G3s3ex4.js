/*
 * 5G3s3ex4.js — « Codages des propriétés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COTES = ['AB', 'BC', 'CD', 'DA'], DEMIS = ['EA', 'EB', 'EC', 'ED'], NOMS = { rectangle: 'rectangle', losange: 'losange', carre: 'carré' };
  // cible : ce qu'il faut colorier ; une : les quatre éléments de la même couleur.
  const QUESTIONS = [
    { genre: 'rectangle', cible: 'cotes', dit: 'Les côtés opposés d’un rectangle ont la même longueur : AB = CD et BC = DA.' },
    { genre: 'rectangle', cible: 'demis', une: true, dit: 'Les diagonales d’un rectangle ont la même longueur et le même milieu : EA = EB = EC = ED.' },
    { genre: 'rectangle', cible: 'axes', bons: ['m1', 'm2', 'E'], dit: 'Les médiatrices des côtés sont les deux axes de symétrie d’un rectangle. Son centre E est son centre de symétrie. Ses diagonales ne sont pas des axes de symétrie.' },
    { genre: 'losange', cible: 'cotes', une: true, dit: 'Les quatre côtés d’un losange ont la même longueur.' },
    { genre: 'losange', cible: 'demis', dit: 'Les diagonales d’un losange sont perpendiculaires et ont le même milieu : EA = EC et EB = ED.' },
    { genre: 'losange', cible: 'axes', bons: ['d1', 'd2', 'E'], dit: 'Les diagonales sont les deux axes de symétrie d’un losange. Son centre E est son centre de symétrie.' },
    { genre: 'carre', cible: 'cotes', une: true, dit: 'Les quatre côtés d’un carré ont la même longueur.' },
    { genre: 'carre', cible: 'demis', une: true, dit: 'Les diagonales d’un carré ont la même longueur et le même milieu : EA = EB = EC = ED.' },
    { genre: 'carre', cible: 'axes', bons: ['m1', 'm2', 'd1', 'd2', 'E'], dit: 'Les médiatrices des côtés et les diagonales sont les quatre axes de symétrie d’un carré. Son centre E est son centre de symétrie.' },
    { genre: 'carre', cible: 'droits', bons: ['A', 'B', 'C', 'D', 'E'], dit: 'Les quatre angles d’un carré sont des angles droits, et ses diagonales sont perpendiculaires en E.' }
  ];
  const TEXTES = { cotes: 'Colorie d’une même couleur les côtés de même longueur.', demis: 'Colorie d’une même couleur les longueurs égales sur les diagonales.', droits: 'Touche tous les points où se trouve un angle droit.' };
  const axes = function (f) { // un peu plus longs que la figure
    const m = MEP.g3.milieu, p = f.p, long = function (a, b, plus) { const d = MEP.g3.distance(a, b), k = plus / d; return [[a[0] + (a[0] - b[0]) * k, a[1] + (a[1] - b[1]) * k], [b[0] + (b[0] - a[0]) * k, b[1] + (b[1] - a[1]) * k]]; };
    return { m1: long(m(p[0], p[1]), m(p[2], p[3]), 42), m2: long(m(p[1], p[2]), m(p[3], p[0]), 42), d1: long(p[0], p[2], 42), d2: long(p[1], p[3], 42) };
  };
  const DROITES = { m1: 'droite qui passe par les milieux de [AB] et de [CD]', m2: 'droite qui passe par les milieux de [BC] et de [DA]', d1: 'droite (AC)', d2: 'droite (BD)' };
  const exo = {
    id: '5G3s3ex4',
    titre: 'Codages des propriétés',
    essais: 2,
    modules: ['figures', 'zones', 'exercices/communs/6G3figures', 'exercices/communs/5G3couleurs'],
    remarques: { vide: function (q) { const c = QUESTIONS[q.numero - 1].cible; return c === 'droits' ? 'Tu dois toucher les sommets des angles droits !' : c === 'axes' ? 'Tu dois toucher des droites ou un point !' : 'Tu dois colorier des segments !'; } },
    messages: {
      ailleurs: function (q) { return QUESTIONS[q.numero - 1].cible === 'cotes' ? 'Tu ne dois colorier que les côtés !' : 'Tu ne dois colorier que les diagonales !'; },
      memes: function (q) { return QUESTIONS[q.numero - 1].genre === 'rectangle' ? 'Ce rectangle n’est pas un carré !' : 'Les diagonales n’ont pas la même longueur !'; },
      precis: function (q) { return { rectangle: 'Un rectangle est un parallélogramme particulier !', losange: 'Un losange est un parallélogramme particulier !', carre: QUESTIONS[q.numero - 1].cible === 'cotes' ? 'Un carré est un losange !' : 'Un carré est un rectangle !' }[QUESTIONS[q.numero - 1].genre]; },
      opposes: function (q) { return 'Un ' + NOMS[QUESTIONS[q.numero - 1].genre] + ' est un parallélogramme !'; },
      incomplet: 'Ta réponse est incomplète !',
      faux: 'Faux !'
    },
    // La même figure pour les questions sur un même quadrilatère.
    preparer: function (alea) { const f = {}; Object.keys(NOMS).forEach(function (g) { f[g] = MEP.couleurs5.particulier(alea, g, 48); }); return f; },
    tirer: function (numero, alea, partie) { return { numero: numero, f: partie.serie[QUESTIONS[numero - 1].genre] }; },
    verifier: function (q, r) {
      const d = QUESTIONS[q.numero - 1];
      if (d.bons) { const c = MEP.comparerZones(r, d.bons); return c === 'manque' ? 'incomplet' : c === 'trop' ? 'faux' : c; }
      return MEP.couleurs5.juger(MEP.couleurs5.lire(r), d.cible === 'cotes' ? COTES : DEMIS, d.cible === 'cotes' ? DEMIS : COTES, d.une);
    },
    solution: function (q) { const d = QUESTIONS[q.numero - 1]; return d.bons ? { zones: d.bons.join(' ') } : MEP.couleurs5.ecrire(d.cible === 'cotes' ? COTES : DEMIS, d.une ? [1, 1, 1, 1] : [1, 2, 1, 2]); },
    autresJustes: function (q) { const d = QUESTIONS[q.numero - 1]; return d.bons ? [] : [MEP.couleurs5.ecrire(d.cible === 'cotes' ? COTES : DEMIS, d.une ? [2, 2, 2, 2] : [2, 1, 2, 1])]; },
    explication: function (q) { return QUESTIONS[q.numero - 1].dit; },
    consigne: function (q) {
      const d = QUESTIONS[q.numero - 1], n = NOMS[d.genre];
      return [MEP.html('p', {}, 'Le quadrilatère ABCD est un ' + n + '. ' + (TEXTES[d.cible] || 'Touche tous les éléments de symétrie (centre et axes) de ce ' + n + '.')),
        d.bons ? '' : MEP.html('p', { 'class': 'mode' }, 'Choisis une couleur, puis touche les segments. Laisse les autres sans couleur.')];
    },
    saisie: function (q) {
      const d = QUESTIONS[q.numero - 1], P = MEP.couleurs5.points(q.f, 'E'), a = axes(q.f), s = { type: 'zones', nombre: 'libre' };
      const point = function (n) { return { id: n, forme: ['point', P[n]], etiquette: 'point ' + n }; };
      if (d.cible === 'axes') s.zones = Object.keys(a).map(function (n) { return { id: n, forme: ['segment', a[n][0], a[n][1]], etiquette: DROITES[n], coche: a[n][0], dessin: false }; }).concat(point('E'));
      else if (d.cible === 'droits') s.zones = 'ABCDE'.split('').map(point);
      else { s.zones = MEP.couleurs5.zones(P, COTES.concat(DEMIS)); s.couleurs = ['', '']; }
      const petit = function (g, i, a1, b1) { // petit carré au point i, le long des directions de a1 et b1
        const u = [a1, b1].map(function (p) { const l = MEP.g3.distance(p, i); return [(p[0] - i[0]) / l * 20, (p[1] - i[1]) / l * 20]; });
        MEP.svg('path', { 'class': 'trait codage', fill: 'none', d: 'M' + [[i[0] + u[0][0], i[1] + u[0][1]], [i[0] + u[0][0] + u[1][0], i[1] + u[0][1] + u[1][1]], [i[0] + u[1][0], i[1] + u[1][1]]].map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') }, g);
      };
      if (d.cible === 'droits') s.suivre = function (ids, g) { ids.forEach(function (n) { const i = 'ABCD'.indexOf(n); petit(g, P[n], n === 'E' ? P.A : P['DABC'[i]], n === 'E' ? P.D : P['BCDA'[i]]); }); };
      s.fond = function (svg) {
        const f = { points: P, polygones: ['ABCD'], segments: d.cible === 'axes' ? [] : ['AC', 'BD'], centre: q.f.o, droits: d.genre === 'rectangle' ? ['DAB', 'ABC', 'BCD', 'CDA'] : [], lettres: {} };
        let vers = q.f.p;
        if (d.cible === 'axes') {
          vers = [];
          Object.keys(a).forEach(function (n) { vers = vers.concat(a[n]); MEP.svg('path', { 'class': 'trait', 'stroke-dasharray': '7 6', d: 'M' + a[n][0].join(' ') + 'L' + a[n][1].join(' ') }, svg); });
          // Lettres des sommets à côté des diagonales prolongées.
          'ABCD'.split('').forEach(function (n) { const u = [(P[n][0] - P.E[0]), (P[n][1] - P.E[1])], l = Math.sqrt(u[0] * u[0] + u[1] * u[1]); f.lettres[n] = [(u[0] * .55 - u[1] * .85) / l * 24, (u[1] * .55 + u[0] * .85) / l * 24]; });
        }
        if (d.cible === 'droits') vers = vers.concat([MEP.g3.milieu(P.A, P.D)]);
        f.lettres.E = MEP.couleurs5.lettreCentre(q.f.o, vers);
        MEP.g3.dessiner(svg, f);
      };
      return s;
    },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    exemples: function (q) {
      const d = QUESTIONS[q.numero - 1];
      if (d.cible === 'droits') return [[{ zones: 'A B C D' }, 'incomplet'], [{ zones: 'A' }, 'incomplet']];
      if (d.bons) return [[{ zones: d.bons.slice(0, 2).join(' ') }, 'incomplet']].concat(d.genre === 'carre' ? [] : [[{ zones: 'm1 m2 d1 d2 E' }, 'faux'], [{ zones: d.genre === 'losange' ? 'm1 m2 E' : 'd1 d2 E' }, 'faux']]);
      return MEP.couleurs5.exemples(d.cible === 'cotes' ? COTES : DEMIS, d.cible === 'cotes' ? DEMIS : COTES, d.une);
    },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.html('p', {}, t)); }, svg = MEP.g3.feuille(zone, [0, 0, 560, 200], 'Un parallélogramme FGHI, un rectangle, un losange et un carré', 'schema');
      const dessin = function (s) { MEP.g3.dessiner(svg, { points: { F: s[0], G: s[1], H: s[2], I: s[3] }, polygones: ['FGHI'], tirets: ['FH', 'GI'] }); };
      dessin([[25, 55], [165, 55], [165, 140], [25, 140]]); dessin([[215, 98], [285, 45], [355, 98], [285, 151]]); dessin([[420, 45], [525, 45], [525, 150], [420, 150]]);
      p('Un rectangle est un parallélogramme : ses côtés opposés sont parallèles et de même longueur. Ses angles sont droits, ses diagonales ont la même longueur et le même milieu. Plie-le : seuls les plis qui font coïncider deux côtés opposés le partagent en deux moitiés superposables.');
      p('Un losange est un parallélogramme : ses diagonales ont le même milieu. Elles sont aussi perpendiculaires, et ses quatre côtés ont la même longueur. Il se replie exactement le long de ses diagonales.');
      p('Un carré est à la fois un rectangle et un losange : il a toutes les propriétés des deux.');
      p('Le centre de symétrie est le point autour duquel la figure se superpose à elle-même après un demi-tour.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
