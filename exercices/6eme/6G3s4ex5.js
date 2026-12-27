/*
 * 6G3s4ex5.js — « Codage des diagonales »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Cibles : A, B, C, D au milieu de chaque demi-diagonale, O au point d'intersection des diagonales.
  const PLACES = ['A', 'B', 'C', 'D', 'O'];
  const GENRES = {
    cerfvolant: { nom: 'cerf-volant', attendu: { A: 'simple', B: '', C: 'simple', D: '', O: 'droit' }, dit: 'Les diagonales d’un cerf-volant sont perpendiculaires, et l’une coupe l’autre en son milieu.' },
    rectangle: { nom: 'rectangle', attendu: { A: 'simple', B: 'simple', C: 'simple', D: 'simple', O: '' }, dit: 'Les diagonales d’un rectangle ont la même longueur et le même milieu.' },
    losange: { nom: 'losange', attendu: { A: 'simple', B: 'double', C: 'simple', D: 'double', O: 'droit' }, dit: 'Les diagonales d’un losange sont perpendiculaires et ont le même milieu.' },
    carre: { nom: 'carré', attendu: { A: 'simple', B: 'simple', C: 'simple', D: 'simple', O: 'droit' }, dit: 'Les diagonales d’un carré sont perpendiculaires, ont la même longueur et le même milieu.' }
  };
  GENRES.concave = GENRES.cerfvolant;
  const SYMBOLES = { simple: ['trait simple', 'M14 27L22 5'], double: ['trait double', 'M10 27L18 5M18 27L26 5'], droit: ['angle droit', 'M9 25H27V7H9Z'] };
  const compter = function (r) { return PLACES.filter(function (n) { return r[n]; }).length; };
  // Remplace un trait par l'autre : même sens.
  const inverser = function (r) { const s = {}; PLACES.forEach(function (n) { s[n] = r[n] === 'simple' ? 'double' : r[n] === 'double' ? 'simple' : r[n]; }); return s; };
  const memes = function (a, b) { return PLACES.every(function (n) { return (a[n] || '') === (b[n] || ''); }); };

  const exo = {
    id: '6G3s4ex5',
    titre: 'Codage des diagonales',
    questions: 5,
    essais: 2,
    modules: ['figures', 'champs', 'etiquettes', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Il faut coder les diagonales en plaçant les symboles !' },
    messages: {
      precis: 'Oui, mais tu peux être plus précis !', trop: 'Tu as placé trop de symboles !', manque: 'Tu n’as pas placé assez de symboles !', faux: 'Faux !'
    },
    preparer: function (alea) { return alea.melange(['cerfvolant', 'rectangle', 'losange']).concat(['concave', 'carre']); },
    tirer: function (numero, alea, partie) {
      const genre = partie.serie[numero - 1], sens = alea.signe(), h = alea.entier(146, 158), y = 210;
      let p; // A, B, C, D, puis O, pour une figure tournée vers la droite
      if (genre === 'rectangle') { const l = alea.entier(200, 280), k = alea.entier(105, 145); p = [[360 - l, y - k], [360 + l, y - k], [360 + l, y + k], [360 - l, y + k], [360, y]]; }
      else if (genre === 'carre') p = [[360 - h, y - h], [360 + h, y - h], [360 + h, y + h], [360 - h, y + h], [360, y]];
      else if (genre === 'losange') { const l = alea.entier(210, 290); p = [[360, y - h], [360 - l, y], [360, y + h], [360 + l, y], [360, y]]; }
      else if (genre === 'cerfvolant') { const d = alea.entier(230, 320); p = [[270, y - h], [270 - alea.entier(146, 170), y], [270, y + h], [270 + d, y], [270, y]]; }
      else p = [[170, y - h], [170 + 146, y], [170, y + h], [170 + alea.entier(340, 420), y], [170, y]];
      if (sens < 0) p = p.map(function (c) { return [720 - c[0], c[1]]; });
      return { genre: genre, lettres: MEP.g3.lettres(alea, 4, 4), points: p };
    },
    verifier: function (q, r) {
      if (!r || !compter(r)) return 'vide';
      const a = GENRES[q.genre].attendu, n = compter(r), m = compter(a);
      if (memes(r, a) || memes(r, inverser(a))) return 'juste';
      const losange = GENRES.losange.attendu, paires = Object.assign({}, losange, { O: '' });
      if (q.genre === 'carre' && (memes(r, losange) || memes(r, inverser(losange)))) return 'precis';
      if (q.genre === 'rectangle' && (memes(r, paires) || memes(r, inverser(paires)))) return 'precis';
      return n > m ? 'trop' : n < m ? 'manque' : 'faux';
    },
    solution: function (q) { return Object.assign({}, GENRES[q.genre].attendu); },
    autresJustes: function (q) { return [inverser(GENRES[q.genre].attendu)]; },
    explication: function (q) { return GENRES[q.genre].dit; },
    consigne: function (q) {
      return [MEP.html('p', {}, q.lettres.join('') + ' est un ' + GENRES[q.genre].nom + '. Code ses diagonales en conséquence.'),
        MEP.html('p', { 'class': 'mode' }, 'Un symbole peut servir plusieurs fois. Laisse vides les places inutiles.')];
    },
    saisie: { type: 'etiquettes', plusieurs: true,
      etiquettes: function () {
        return Object.keys(SYMBOLES).map(function (n) {
          const s = MEP.svg('svg', { viewBox: '0 0 36 32', width: 36, height: 32, style: 'vertical-align:middle' });
          MEP.svg('title', {}, s).textContent = SYMBOLES[n][0];
          MEP.svg('path', { d: SYMBOLES[n][1], fill: 'none', stroke: 'currentColor', 'stroke-width': 3 }, s);
          return [n, s];
        });
      },
      cibles: function (q) {
        const l = q.lettres, c = {};
        PLACES.forEach(function (n, i) { c[n] = { classe: 'petite', etiquette: n === 'O' ? 'Point où se coupent les diagonales' : n === 'D' && q.genre === 'concave' ? 'Milieu de [' + l[1] + l[3] + ']' : 'Entre le point ' + l[i] + ' et l’autre diagonale' }; });
        return c;
      } },
    exemples: function (q) {
      const a = GENRES[q.genre].attendu, v = function (o) { return Object.assign({}, a, o); };
      const l = [[v({ O: a.O ? '' : 'droit' }), a.O ? 'manque' : 'trop'], [{ A: 'simple', B: '', C: '', D: '', O: '' }, 'manque']];
      if (q.genre === 'carre') l.push([Object.assign({}, GENRES.losange.attendu), 'precis']);
      if (q.genre === 'rectangle') l.push([v({ B: 'double', D: 'double' }), 'precis']);
      if (q.genre === 'cerfvolant' || q.genre === 'concave') l.push([{ A: '', B: 'simple', C: '', D: 'simple', O: 'droit' }, 'faux'], [Object.assign({}, GENRES.losange.attendu), 'trop']);
      return l;
    },
    figure: function (q, zone, champ) {
      const l = q.lettres, p = q.points, points = {}, nom = l.join(''), k = function (i, j) { return l[i] + l[j]; };
      l.forEach(function (n, i) { points[n] = p[i]; });
      points.o = p[4];
      const f = { points: points, polygones: [nom], tirets: [k(0, 2), q.genre === 'concave' ? 'o' + l[3] : k(1, 3)], marques: {}, droits: [], lettres: { o: null }, centre: p[4] };
      if (q.genre === 'concave') f.lettres[l[1]] = [q.points[3][0] > 360 ? 14 : -14, -24];
      if (q.genre === 'rectangle' || q.genre === 'carre') f.droits = [k(3, 0) + l[1], k(0, 1) + l[2], k(1, 2) + l[3], k(2, 3) + l[0]];
      // Trois traits ou un rond : un côté n'a pas la longueur d'une demi-diagonale.
      if (q.genre !== 'rectangle') [[0, 1], [1, 2], [2, 3], [0, 3]].forEach(function (c, i) { f.marques[k(c[0], c[1])] = /cerfvolant|concave/.test(q.genre) && i > 1 ? 'o' : 3; });
      const svg = MEP.g3.feuille(zone, [0, 15, 720, 390], GENRES[q.genre].nom + ' ' + nom + ' et ses diagonales');
      MEP.g3.dessiner(svg, f);
      PLACES.forEach(function (n, i) {
        const c = n === 'O' ? p[4] : MEP.g3.milieu(p[i], n === 'D' && q.genre === 'concave' ? p[1] : p[4]);
        MEP.surFigure(svg, champ(n), c[0], c[1]);
      });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 420, 190], 'Parallélogramme RSTU et ses diagonales codées', 'schema'), P = { R: [110, 40], S: [340, 40], T: [290, 150], U: [60, 150], o: [200, 95] };
      MEP.g3.dessiner(svg, { points: P, polygones: ['RSTU'], segments: ['Ro', 'oT', 'So', 'oU'], marques: { Ro: 1, oT: 1, So: 2, oU: 2 }, lettres: { o: null } });
      zone.append(h('p', {}, 'Exemple : les diagonales du parallélogramme RSTU ont le même milieu. Chacune est partagée en deux moitiés égales : même symbole sur les deux moitiés. Les deux diagonales n’ont pas la même longueur : deux symboles différents.'),
        h('p', {}, 'Pour ta figure, demande-toi :'), h('p', {}, '• les diagonales sont-elles perpendiculaires ? Si oui, il faut un angle droit ;'),
        h('p', {}, '• se coupent-elles en leur milieu ? Toutes les deux, ou une seule ?'), h('p', {}, '• ont-elles la même longueur ? Si oui, leurs moitiés portent toutes le même symbole.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
