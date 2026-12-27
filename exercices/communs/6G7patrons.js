/*
 * 6G7patrons.js — patrons de pavés droits : données, pliage, dessin (6G7, série 2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « exercices/communs/6G7solides ». Un patron est une liste de six rectangles [x, y, largeur, hauteur].
// Unité : celle de la feuille des instruments, 30 pour 1 cm.
(function (racine) {
  'use strict';
  const MEP = racine.MEP, S = MEP.solides;

  const P = MEP.patrons = {
    // Dix pavés, trois patrons chacun, relevés dans l'original. Deux patrons y étaient faux : voir ecarts/6G7.md, 6G7s2ex1.
    PAVES: [[90, 60, 30], [60, 60, 90], [45, 75, 90], [75, 75, 90], [60, 75, 105], [54, 75, 105], [54, 90, 90], [54, 90, 96], [45, 54, 81], [54, 66, 81]],
    PATRONS: [
      [[[0,0,30,60],[30,0,90,60],[30,60,90,30],[30,90,90,60],[120,90,30,60],[120,150,30,90]],
        [[0,0,90,30],[90,0,60,30],[90,30,60,90],[90,120,60,30],[90,150,60,90],[150,150,30,90]],
        [[0,0,60,90],[60,0,30,90],[60,90,30,60],[60,150,30,90],[60,240,30,60],[90,0,60,90]]],
      [[[0,0,90,60],[90,0,60,60],[90,60,60,90],[90,150,60,60],[150,150,90,60],[150,210,90,60]],
        [[0,150,90,60],[90,0,60,60],[90,60,60,90],[90,150,60,60],[150,150,90,60],[150,210,90,60]],
        [[0,0,60,60],[0,60,60,90],[60,60,60,90],[60,150,60,60],[120,150,90,60],[120,210,90,60]]],
      [[[0,0,90,75],[90,0,45,75],[90,75,45,90],[90,165,45,75],[90,240,45,90],[135,165,90,75]],
        [[0,0,90,75],[90,0,45,75],[90,75,45,90],[90,165,45,75],[135,165,90,75],[135,240,90,45]],
        [[0,0,45,90],[0,90,45,75],[45,90,90,75],[45,165,90,45],[135,165,75,45],[135,210,75,90]]],
      [[[0,0,90,75],[90,0,75,75],[90,75,75,90],[90,165,75,75],[165,165,90,75],[90,240,75,90]],
        [[75,0,75,75],[0,75,75,90],[75,75,75,90],[75,165,75,75],[150,165,90,75],[150,240,90,75]],
        [[0,0,75,90],[0,90,75,75],[75,90,90,75],[75,165,90,75],[165,165,75,75],[165,240,75,90]]],
      [[[0,0,75,60],[75,0,105,60],[75,60,105,75],[75,135,105,60],[75,195,105,75],[180,195,60,75]],
        [[60,0,105,75],[60,75,105,60],[0,135,60,75],[60,135,105,75],[165,135,60,75],[165,210,60,105]],
        [[0,0,75,60],[0,60,75,105],[75,60,60,105],[75,165,60,75],[135,165,105,75],[135,240,105,60]]],
      [[[105,0,75,105],[180,0,54,105],[0,105,105,54],[105,105,75,54],[105,159,75,105],[105,264,75,54]],
        [[0,0,54,105],[54,0,75,105],[54,105,75,54],[54,159,75,105],[129,159,54,105],[129,264,54,75]],
        [[0,0,105,75],[105,0,54,75],[105,75,54,105],[105,180,54,75],[159,180,105,75],[159,255,105,54]]],
      [[[0,0,90,54],[90,0,90,54],[90,54,90,90],[180,54,54,90],[90,144,90,54],[90,198,90,90]],
        [[90,0,54,90],[90,90,54,90],[0,90,90,90],[90,180,54,90],[144,180,90,90],[144,270,90,54]],
        [[54,0,90,54],[0,54,54,90],[54,54,90,90],[54,144,90,54],[144,144,90,54],[144,198,90,90]]],
      [[[0,0,90,54],[0,54,90,96],[90,54,54,96],[90,150,54,90],[90,240,54,96],[144,240,90,96]],
        [[54,0,90,96],[54,96,90,54],[0,150,54,96],[54,150,90,96],[144,150,54,96],[144,246,54,90]],
        [[54,0,96,54],[0,54,54,90],[54,54,96,90],[54,144,96,54],[150,144,90,54],[150,198,90,96]]],
      [[[0,0,81,45],[81,0,54,45],[81,45,54,81],[81,126,54,45],[81,171,54,81],[135,171,45,81]],
        [[0,0,81,45],[81,0,54,45],[81,45,54,81],[81,126,54,45],[135,126,81,45],[135,171,81,54]],
        [[54,0,81,54],[0,54,54,45],[54,54,81,45],[54,99,81,54],[135,99,45,54],[135,153,45,81]]],
      [[[66,0,81,54],[66,54,81,66],[0,120,66,54],[66,120,81,54],[66,174,81,66],[147,174,54,66]],
        [[54,0,81,66],[54,66,81,54],[0,120,54,66],[54,120,81,66],[135,120,54,66],[135,186,54,81]],
        [[54,0,66,54],[0,54,54,81],[54,54,66,81],[54,135,66,54],[120,135,81,54],[120,189,81,66]]]
    ],
    // Dix patrons à étudier (exercices 3 et 4) ; le troisième est celui d'un cube.
    ETUDES: [
      [[90,0,60,30],[0,0,90,30],[90,30,60,90],[90,120,60,30],[90,150,60,90],[150,150,30,90]],
      [[0,0,60,90],[60,0,30,90],[90,0,60,90],[60,90,30,60],[60,150,30,90],[60,240,30,60]],
      [[0,48,48,48],[48,48,48,48],[96,48,48,48],[96,0,48,48],[96,96,48,48],[144,96,48,48]],
      [[0,0,45,60],[0,60,45,65],[0,125,45,60],[45,125,65,60],[45,185,65,45],[45,230,65,60]],
      [[0,0,60,70],[0,70,60,75],[60,70,70,75],[60,145,70,60],[130,145,75,60],[130,205,75,70]],
      [[60,0,70,60],[60,60,70,80],[0,60,60,80],[60,140,70,60],[130,140,80,60],[130,200,80,70]],
      [[60,0,40,60],[60,60,40,50],[100,60,60,50],[0,60,60,50],[60,110,40,60],[60,170,40,50]],
      [[0,0,60,45],[60,0,50,45],[60,45,50,60],[60,105,50,45],[110,105,60,45],[110,150,60,50]],
      [[0,0,60,45],[60,0,50,45],[60,45,50,60],[60,105,50,45],[110,105,60,45],[60,150,50,60]],
      [[0,0,60,45],[60,0,50,45],[60,45,50,60],[110,45,45,60],[60,105,50,45],[60,150,50,60]]
    ],

    // Côté commun entier entre deux rectangles : 'E', 'O', 'S', 'N' (place du second), ou ''.
    voisin: function (a, b) {
      if (a[1] === b[1] && a[3] === b[3]) { if (b[0] === a[0] + a[2]) return 'E'; if (b[0] + b[2] === a[0]) return 'O'; }
      if (a[0] === b[0] && a[2] === b[2]) { if (b[1] === a[1] + a[3]) return 'S'; if (b[1] + b[3] === a[1]) return 'N'; }
      return '';
    },
    // Côtés d'un rectangle : haut, droite, bas, gauche.
    cotes: function (r) {
      const x = r[0], y = r[1], X = x + r[2], Y = y + r[3];
      return [[[x, y], [X, y]], [[X, y], [X, Y]], [[x, Y], [X, Y]], [[x, y], [x, Y]]];
    },
    // Plie vraiment le patron, face après face. Renvoie, pour chaque rectangle, le nom de l'arête du solide où va chacun
    // de ses côtés ; null si le solide ne se ferme pas (faces superposées, face manquante, arêtes qui ne se rejoignent pas).
    plier: function (rects) {
      if (rects.length !== 6) return null;
      const poses = [{ o: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0] }], file = [0];
      const plus = function (a, b, k) { return a.map(function (x, i) { return x + b[i] * k; }); };
      const croise = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
      const point = function (i, p) { return plus(plus(poses[i].o, poses[i].u, p[0] - rects[i][0]), poses[i].v, p[1] - rects[i][1]); };
      while (file.length) {
        const i = file.shift(), u = poses[i].u, v = poses[i].v, n = croise(u, v), m = n.map(function (x) { return -x; }), r = rects[i];
        for (let j = 0; j < 6; j++) {
          const s = poses[j] ? '' : P.voisin(r, rects[j]);
          if (!s) continue;
          if (s === 'E') poses[j] = { o: point(i, [r[0] + r[2], r[1]]), u: n, v: v };
          if (s === 'O') poses[j] = { o: plus(point(i, [r[0], r[1]]), n, rects[j][2]), u: m, v: v };
          if (s === 'S') poses[j] = { o: point(i, [r[0], r[1] + r[3]]), u: u, v: n };
          if (s === 'N') poses[j] = { o: plus(point(i, [r[0], r[1]]), n, rects[j][3]), u: u, v: m };
          file.push(j);
        }
      }
      const compte = {}, sommets = {}, noms = [];
      for (let i = 0; i < 6; i++) {
        if (!poses[i]) return null;
        noms.push(P.cotes(rects[i]).map(function (c) {
          const e = c.map(function (p) { const q = point(i, p).join(','); sommets[q] = true; return q; }).sort().join(' ');
          compte[e] = (compte[e] || 0) + 1;
          return e;
        }));
      }
      const aretes = Object.keys(compte), faces = noms.map(function (f) { return f.slice().sort().join('|'); });
      if (faces.some(function (f, i) { return faces.indexOf(f) !== i; })) return null;
      if (Object.keys(sommets).length !== 8 || aretes.length !== 12 || aretes.some(function (e) { return compte[e] !== 2; })) return null;
      return noms.map(function (f) { return f.map(function (e) { return aretes.indexOf(e); }); });
    },
    // Change les dimensions d'un patron sans changer sa forme. table : { ancienne: nouvelle }.
    etirer: function (rects, table) {
      const r = [], file = [0], m = function (q) { return [table[q[2]], table[q[3]]]; };
      r[0] = [0, 0].concat(m(rects[0]));
      while (file.length) {
        const i = file.shift(), a = r[i];
        for (let j = 0; j < 6; j++) {
          const s = r[j] ? '' : P.voisin(rects[i], rects[j]);
          if (!s) continue;
          const t = m(rects[j]);
          r[j] = [s === 'E' ? a[0] + a[2] : s === 'O' ? a[0] - t[0] : a[0], s === 'S' ? a[1] + a[3] : s === 'N' ? a[1] - t[1] : a[1]].concat(t);
          file.push(j);
        }
      }
      return P.deplacer(r, 0, 0);
    },
    // Coin en haut à gauche en (x, y), avec une échelle.
    deplacer: function (rects, x, y, echelle) {
      const k = echelle || 1, b = P.bornes(rects);
      return rects.map(function (r) { return [x + (r[0] - b[0]) * k, y + (r[1] - b[1]) * k, r[2] * k, r[3] * k]; });
    },
    tourner: function (rects) { return rects.map(function (r) { return [-r[1] - r[3], r[0], r[3], r[2]]; }); }, // un quart de tour
    bornes: function (rects) {
      const min = function (i) { return Math.min.apply(null, rects.map(function (r) { return r[i]; })); };
      const x = min(0), y = min(1);
      return [x, y, Math.max.apply(null, rects.map(function (r) { return r[0] + r[2]; })) - x, Math.max.apply(null, rects.map(function (r) { return r[1] + r[3]; })) - y];
    },
    // Les 19 segments du patron : { a, b, longueur, plis: true pour un pli, dehors: direction de l'extérieur }.
    segments: function (rects) {
      const vus = {}, r = [];
      rects.forEach(function (q) {
        P.cotes(q).forEach(function (c, k) {
          const cle = c.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join(' '); // le patron peut être à l'échelle
          if (vus[cle]) { vus[cle].pli = true; return; }
          vus[cle] = { a: c[0], b: c[1], longueur: k % 2 ? q[3] : q[2], pli: false, dehors: [[0, -1], [1, 0], [0, 1], [-1, 0]][k] };
          r.push(vus[cle]);
        });
      });
      return r;
    },
    dessiner: function (g, rects) {
      rects.forEach(function (r) { MEP.svg('rect', { x: r[0], y: r[1], width: r[2], height: r[3], style: 'fill:#eaf2fa' }, g); });
      P.segments(rects).forEach(function (s) { S.trait(g, s.a, s.b, false, 'stroke-width:' + (s.pli ? 1.6 : 2.6)); });
    },
    // Pavé en vraie grandeur de face, fuyantes deux fois plus courtes ; (x, y) : coin en bas à gauche de la face avant.
    pave: function (g, dimensions, x, y) {
      const v = S.vue({ x: x, y: y });
      S.dessiner(g, S.pave(dimensions[0], dimensions[1], dimensions[2]), v);
    },
    taille: function (d) { const f = d[1] * .5 * Math.SQRT1_2; return [d[0] + f, d[2] + f]; }, // encombrement du dessin
    cm: function (n) { return MEP.decimal(Math.round(n * 10 / 3), 2).texte() + ' cm'; },
    // Longueurs communes à deux pavés.
    communes: function (a, b) { const reste = b.slice(); return a.filter(function (n) { const i = reste.indexOf(n); if (i >= 0) reste.splice(i, 1); return i >= 0; }).length; }
  };

  /* ---------- Exercices 1 et 2 : associer pavé et patron, avec la règle ---------- */

  P.associer = {
    LETTRES: ['A', 'B', 'C'],
    messages: {
      partiel: 'Certaines longueurs conviennent, mais pas toutes !',
      faux: 'Faux !'
    },
    // Types proches deux à deux dans l'original : 1-2, 3-4, 5-6, 7-8, 9-10. Un intrus n'est jamais pris dans la même paire.
    intrus: function (type, n, alea) {
      return alea.parmi(n, P.PAVES.map(function (p, i) { return i; }).filter(function (i) { return i >> 1 !== type >> 1; }));
    },
    verifier: function (q, r) {
      if (!r || !r.choix) return 'vide';
      const i = P.associer.LETTRES.indexOf(r.choix);
      if (q.types[i] === q.type) return 'juste';
      return P.communes(P.PAVES[q.type], P.PAVES[q.types[i]]) ? 'partiel' : 'faux';
    },
    solution: function (q) { return P.associer.LETTRES[q.types.indexOf(q.type)]; },
    dimensions: function (q) { return P.PAVES[q.type].slice().sort(function (a, b) { return b - a; }); },
    enCm: function (q) { const d = P.associer.dimensions(q).map(P.cm); return d[0] + ', ' + d[1] + ' et ' + d[2]; },
    // Règle posée le long d'un segment, le zéro sur la première extrémité.
    pose: function (a, b) { return { regle: { x: a[0], y: a[1], rotation: MEP.geo.cap(a, b) } }; },
    etapes: function (q, pave, rects) { // pave : coin en bas à gauche de la face avant
      const d = P.PAVES[q.type], A = P.associer, x = pave[0], y = pave[1], f = d[1] * .5 * Math.SQRT1_2;
      const r = rects.filter(function (c) { return c[2] !== c[3]; })[0], longueurs = [r[2], r[3]].map(P.cm);
      return [
        { texte: 'La face avant est en vraie grandeur : ' + P.cm(d[0]) + ' sur ' + P.cm(d[2]) + '.', instruments: A.pose([x, y], [x + d[0], y]) },
        { texte: 'Sur une fuyante, on mesure ' + P.cm(d[1] / 2) + ' : cette arête mesure en réalité le double, ' + P.cm(d[1]) + '.', instruments: A.pose([x + d[0], y], [x + d[0] + f, y - f]) },
        { texte: 'Sur le patron, ce rectangle mesure ' + longueurs[0] + ' sur ' + longueurs[1] + ' : c’est bien une face du pavé.', instruments: A.pose([r[0], r[1] + r[3]], [r[0] + r[2], r[1] + r[3]]) }
      ];
    },
    explication: function (q) { return 'Les arêtes de ce pavé mesurent ' + P.associer.enCm(q) + ' : sur son patron, on retrouve ces trois longueurs, et chaque sorte de rectangle s’y trouve deux fois.'; },
    note: 'Tu peux mesurer avec la règle. La face avant d’un pavé est en vraie grandeur ; les arêtes fuyantes, penchées, sont dessinées deux fois plus courtes.',
    plan: function (zone, q, largeur, hauteur, dessiner, etapes) {
      const plan = MEP.creerPlan(zone, { outils: ['regle'], modes: [], largeur: largeur, hauteur: hauteur, objets: [] });
      dessiner(MEP.svg('g', {}, zone.querySelector('.calque-donnees')));
      return { lire: function (choix) { return { choix: choix, plan: plan.lire() }; }, corriger: function () { plan.animer(etapes(q)); }, bloquer: plan.bloquer };
    },
    nom: function (g, x, y, lettre) { MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em' }, g, lettre); },
    aide: function (zone, dernier) {
      const svg = S.feuille(zone, 460, 200, 'Un pavé droit et un de ses patrons', 'schema'), k = .62, d = [90, 45, 60];
      P.pave(svg, d.map(function (n) { return n * .9; }), 20, 130);
      const net = [[45, 0, 90, 45], [0, 45, 45, 60], [45, 45, 90, 60], [135, 45, 45, 60], [45, 105, 90, 45], [45, 150, 90, 60]];
      P.dessiner(svg, P.deplacer(P.tourner(net), 180, 40, k * 1.05));
      S.puces(zone, ['Mesure les arêtes de la face avant : elles sont en vraie grandeur.',
        'Mesure une arête fuyante, penchée sur le dessin, et prends le double : tu connais les trois dimensions du pavé.',
        'Sur un patron du pavé, on retrouve les six faces : trois sortes de rectangles, chacune deux fois. ' + dernier]);
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
