/*
 * 3G3s2ex3.js — « Triangle dans une sphère »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const R = 3, unite = function (v) { const n = Math.hypot(v[0], v[1], v[2]); return v.map(function (x) { return x / n; }); }, croix = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  // Cinq figures par genre : perpendiculaire au plan du cercle et angle de départ, en degrés.
  const PLANS = [[[0, 0, 1], 200], [[.5, -.6, .6], 170], [[-.5, -.6, .6], 25], [[.8, -.4, .5], 60], [[-.75, -.5, .4], 100]];
  const ANGLES = { diametre: [50, 65, 125, 38, 110], section: [20, 150, 65, 110, 40], isocele: [110, 75, 130, 105, 140], 'rectangle-isocele': [90, 90, 90, 90, 90], equilateral: [60, 60, 60, 60, 60] };

  const exo = {
    id: '3G3s2ex3',
    titre: 'Triangle dans une sphère',
    questions: 5,
    essais: 1,
    modules: ['choix', 'figures', 'solides', 'exercices/communs/3G3s1triangles'],
    remarques: { vide: 'Il faut choisir une proposition !', precis: 'Ta réponse est imprécise !', particulier: 'Ce triangle est un triangle particulier !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.melange(['diametre', 'section', 'isocele', 'rectangle-isocele', 'equilateral']); },
    tirer: function (numero, alea, partie) { return { genre: partie.serie[numero - 1], figure: alea.entier(0, 4), noms: alea.parmi(3, 'ABDEFGJKLMNPRSTUV'.split('')) }; },
    // Points de la figure ; O est le centre de la sphère, H celui du cercle (C).
    situer: function (q) {
      const n = unite(PLANS[q.figure][0]), u = unite(croix(n, Math.abs(n[2]) > .9 ? [0, 1, 0] : [0, 0, 1])), v = croix(n, u), h = q.genre === 'section' ? .55 * R : 0, r = Math.sqrt(R * R - h * h), O = [0, 0, R];
      const sur = function (a) { const t = a * Math.PI / 180; return [0, 1, 2].map(function (i) { return O[i] + h * n[i] + r * (Math.cos(t) * u[i] + Math.sin(t) * v[i]); }); }, d = PLANS[q.figure][1], a = ANGLES[q.genre][q.figure], l = q.noms, p = {};
      if (q.genre === 'section') { p.O = O; p.H = O.map(function (x, i) { return x + h * n[i]; }); p[l[0]] = sur(d + a); return { p: p, t: ['O', 'H', l[0]], n: n, c: 'H', r: r, angle: a }; }
      if (q.genre === 'diametre') { p[l[0]] = sur(d); p[l[1]] = sur(d + 180); p[l[2]] = sur(d + a); return { p: p, t: [l[0], l[1], l[2]], n: n, c: 'O', r: r }; }
      p.O = O; p[l[0]] = sur(d); p[l[1]] = sur(d + a);
      return { p: p, t: ['O', l[0], l[1]], n: n, c: 'O', r: r };
    },
    nature: function (q) { const f = exo.situer(q); return MEP.triangles3G3.nature(f.t.map(function (n) { return f.p[n]; })); },
    verifier: function (q, r) {
      const n = exo.nature(q).nature;
      return !r ? 'vide' : r === n ? 'juste' : r === 'quelconque' ? 'particulier' : n === 'equilateral' && r === 'isocele' || n === 'rectangle-isocele' && (r === 'isocele' || r === 'rectangle') ? 'precis' : 'faux';
    },
    solution: function (q) { return exo.nature(q).nature; },
    exemples: function (q) { const n = exo.nature(q).nature, f = [['quelconque', 'particulier'], [n === 'equilateral' ? 'rectangle' : 'equilateral', 'faux']]; return /^rectangle-/.test(n) ? f.concat([['isocele', 'precis'], ['rectangle', 'precis']]) : n === 'equilateral' ? f.concat([['isocele', 'precis']]) : f; },
    donnees: function (q) {
      const l = q.noms;
      return { diametre: '[' + l[0] + l[1] + '] est un diamètre de la sphère et ' + l[2] + ' est un point de la sphère.', section: '(C) est un cercle tracé sur la sphère, de centre H. ' + l[0] + ' est un point de (C).', isocele: l[0] + ' et ' + l[1] + ' sont deux points de la sphère.', 'rectangle-isocele': l[0] + ' et ' + l[1] + ' sont deux points de la sphère. L’angle droit est codé.', equilateral: l[0] + ' et ' + l[1] + ' sont deux points de la sphère. L’angle de 60° est codé.' }[q.genre];
    },
    consigne: function (q) {
      const p = function (t) { return MEP.html('p', {}, t); };
      return [p('O est le centre de la sphère. ' + exo.donnees(q)), p('Quelle est la nature du triangle ' + exo.situer(q).t.join('') + ' ?'), p('Tu n’as droit qu’à un seul essai et ta réponse doit être la plus précise possible.')];
    },
    saisie: function () { return { type: 'choix', colonnes: 2, choix: MEP.triangles3G3.choix }; },
    explication: function (q) {
      const l = q.noms, t = 'Le triangle ' + exo.situer(q).t.join('') + ' est ', deux = '[O' + l[0] + '] et [O' + l[1] + '] sont deux rayons de la sphère : ils ont la même longueur. ';
      return { diametre: 'Le plan du triangle passe par O : il coupe la sphère suivant un grand cercle de diamètre [' + l[0] + l[1] + ']. ' + l[2] + ' est sur ce cercle. ' + t + 'rectangle en ' + l[2] + '.', section: 'La droite (OH) est perpendiculaire au plan du cercle (C), donc à [H' + l[0] + ']. ' + t + 'rectangle en H.', isocele: deux + t + 'isocèle en O.', 'rectangle-isocele': deux + 'De plus, l’angle en O est droit. ' + t + 'rectangle isocèle en O.', equilateral: deux + 'De plus, l’angle en O mesure 60° : les trois angles mesurent 60°. ' + t + 'équilatéral.' }[q.genre];
    },
    dessiner: function (svg, q, corrige) {
      const f = exo.situer(q), t = f.t, s = q.genre === 'section', o = { vue: [0, 18], points: Object.assign({ O: 'centre' }, f.p), polygones: [t], segments: [[t[0], t[1], 'fort'], [t[1], t[2], 'fort'], [t[2], t[0], 'fort']], cercles: [{ centre: f.p[f.c] || [0, 0, R], rayon: f.r, normale: f.n }] };
      if (corrige && q.genre === 'diametre') o.droits = [[t[0], t[2], t[1]]];
      if (corrige && s) o.droits = [['O', 'H', t[2]]];
      if (q.genre === 'rectangle-isocele') o.droits = [[t[1], 'O', t[2]]];
      if (q.genre === 'equilateral') o.angles = [{ points: [t[1], 'O', t[2]], nom: '60°' }];
      const d = MEP.dessinerSolide(svg, MEP.solide('sphere', { rayon: R }), o);
      if (s) { // nom du cercle, du côté opposé au point
        const n = f.n, M = f.p[t[2]], C = f.p.H, e = d.ecran(C.map(function (x, i) { return 2 * x - M[i]; })), c = d.ecran(C), k = Math.hypot(e[0] - c[0], e[1] - c[1]) || 1;
        MEP.svg('text', { x: c[0] + (e[0] - c[0]) * (k - 26) / k, y: c[1] + (e[1] - c[1]) * (k - 26) / k + 8, 'class': 'cote', 'text-anchor': 'middle' }, svg, '(C)');
        if (!n) return;
      }
    },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 440 420', 'class': 'figure', role: 'img', 'aria-label': 'Sphère de centre O et triangle ' + exo.situer(q).t.join('') });
      zone.append(svg);
      exo.dessiner(svg, q);
      return { corriger: function () { MEP.vider(svg); exo.dessiner(svg, q, true); } };
    },
    aide: function (zone) {
      ['Le dessin en perspective déforme les longueurs et les angles : raisonne avec les propriétés.', 'Tous les rayons d’une sphère ont la même longueur.', 'Un plan qui passe par le centre coupe la sphère suivant un grand cercle. Si un triangle a pour sommets les extrémités d’un diamètre d’un cercle et un autre point de ce cercle, il est rectangle.',
        'Si H est le centre d’un cercle tracé sur une sphère de centre O, la droite (OH) est perpendiculaire au plan de ce cercle.', 'Un triangle isocèle peut aussi avoir un angle droit ou un angle de 60° : cherche s’il a une propriété de plus.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
