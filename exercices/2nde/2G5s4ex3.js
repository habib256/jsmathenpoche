/*
 * 2G5s4ex3.js — « Retrouver l’image d’une figure (pavage) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations', 'exercices/communs/2G5s3transformations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5, T = MEP.transfo2G5, RAC = Math.sqrt(3), S = 1.36, X0 = 82, Y0 = 2, LARGE = 410, HAUT = 305;
    const plus = function (p) { return [Math.round((X0 + S * p[0]) * 100) / 100, Math.round((Y0 + S * p[1]) * 100) / 100]; };
    // Pavage de l'original : six flèches autour de chaque nœud, des losanges entre elles
    const FLECHE = [[0, 0], [0, -60], [10 * RAC, -30], [30 * RAC, -30]], LOSANGE = [[0, 0], [20 * RAC, 0], [30 * RAC, -30], [10 * RAC, -30]];
    const TUILES = (function () {
      const l = [], ajouter = function (genre, forme, x, y, tour) {
        const pts = forme.map(function (p) { return R.pol([x, y], Math.hypot(p[0], p[1]), tour + R.cap([0, 0], p)); });
        if (pts.every(function (p) { return p[0] > -0.1 && p[0] < LARGE && p[1] > -0.1 && p[1] < HAUT; })) l.push({ genre: genre, pts: pts, tour: ((tour % 360) + 360) % 360, c: [0, 1].map(function (n) { return pts.reduce(function (s, p) { return s + p[n] / 4; }, 0); }) });
      };
      for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) for (let k = 1; k <= 6; k++) ajouter('fleche', FLECHE, i * 60 * RAC, 60 + 120 * j, (k - 1) * 60);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
        const x = i * 60 * RAC, y = 120 * j, d = 30 * RAC;
        ajouter('losange', LOSANGE, x, y, 0); ajouter('losange', LOSANGE, x, y, 60); ajouter('losange', LOSANGE, x + d, y - 30, 120); ajouter('losange', LOSANGE, x + d, y - 30, 60); ajouter('losange', LOSANGE, x + d, y + 30, 0); ajouter('losange', LOSANGE, x + d, y + 30, 120);
      }
      return l;
    })();
    const memes = function (a, b) { return a.every(function (p) { return b.some(function (r) { return R.dist(p, r) < 0.05; }); }); };
    const imageDe = function (f, t) { return f.pts.map(function (p) { return MEP.image(p, t); }); };
    const contour = function (f) { return f.pts.map(plus); };
    const exo = {
      id: '2G5s4ex3',
      titre: 'Retrouver l’image d’une figure (pavage)',
      questions: 5,
      essais: 2,
      TUILES: TUILES,
      modules: ['nombres', 'zones', 'formules', 'transformations'].concat(T.COMMUNS),
      remarques: { vide: 'Il faut sélectionner une figure !' },
      messages: { faux: 'Faux !' },
      preparer: function (alea) { return alea.melange(T.GENRES.concat('rotation')); },
      tirer: function (numero, alea, partie) {
        const genre = partie.serie[numero - 1], forme = genre === 'rotation' ? 'fleche' : alea.un(['fleche', 'losange']);
        for (;;) {
          const i = alea.entier(0, TUILES.length - 1), j = alea.entier(0, TUILES.length - 1), f = TUILES[i], g = TUILES[j], dx = g.c[0] - f.c[0], dy = g.c[1] - f.c[1], m = [(f.c[0] + g.c[0]) / 2, (f.c[1] + g.c[1]) / 2];
          let t = null;
          if (i === j || f.genre !== forme || g.genre !== forme) continue;
          if (genre === 'translation') { if (Math.abs(dx) < 20 || Math.abs(dy) < 50 || Math.abs(dx) > 300) continue; t = [genre, [0, 0], [dx, dy]]; }
          if (genre === 'axiale') {
            if (Math.abs(dy) < 0.1 && Math.abs(dx) >= 100) t = [genre, m, [m[0], m[1] + 50]]; else if (Math.abs(dx) < 0.1 && Math.abs(dy) >= 100) t = [genre, m, [m[0] + 50, m[1]]]; else continue;
          }
          if (genre === 'centrale') { if (R.dist(f.c, g.c) < 90) continue; t = [genre, m]; }
          if (genre === 'rotation') {
            const d = ((g.tour - f.tour) % 360 + 540) % 360 - 180;
            if (d === 0 || Math.abs(d) === 180 || R.dist(f.c, g.c) < 60) continue;
            const k = Math.tan(d / 2 * Math.PI / 180);
            t = [genre, [m[0] - dy / 2 / k, m[1] + dx / 2 / k], Math.abs(d), d < 0 ? 'direct' : 'indirect'];
          }
          if (t[0] !== 'translation' && (t[1][0] < 10 || t[1][0] > 390 || t[1][1] < 10 || t[1][1] > 292) || !memes(imageDe(f, t), g.pts)) continue;
          if (genre === 'translation') { const v = T.placerVecteur(alea, [dx, dy], [-45, 12, 455, 293], [f.c]); if (!v || R.auSegment(f.c, v[0], v[1]) < 45) continue; t = [genre, v[0], v[1]]; }
          return { genre: genre, forme: forme, depart: i, image: j, t: [t[0], plus(t[1])].concat(t.length === 3 ? [plus(t[2])] : t.slice(2)) };
        }
      },
      verifier: function (q, r) { const c = MEP.comparerZones(r, ['t' + q.image]); return c === 'juste' || c === 'vide' ? c : 'faux'; },
      solution: function (q) { return { zones: 't' + q.image }; },
      explication: function (q) {
        const O = { translation: ['On suit le ', MEP.vecteur('v'), ' : chaque point de la figure 1 avance de la même longueur, dans la même direction et le même sens.'], axiale: ['L’axe (Δ) est la médiatrice des segments qui joignent un point et son image.'], centrale: ['Le point O est le milieu des segments qui joignent un point et son image.'], rotation: ['On tourne de ' + q.t[2] + '° autour de O, dans le sens ' + q.t[3] + '. Les distances à O ne changent pas.'] };
        if (q.genre === 'translation') O.translation[0] = 'On suit le vecteur ';
        return [MEP.html('p', {}, O[q.genre])];
      },
      consigne: function (q) { return [MEP.html('p', {}, ['Sélectionne l’image de la figure 1 par '].concat(T.dire(q.t), '.'))]; },
      saisie: function (q) {
        const d = TUILES[q.depart];
        return { type: 'zones', nombre: 1, annonce: false, zones: TUILES.map(function (f, k) { return { id: 't' + k, forme: ['polygone', contour(f)], etiquette: (f.genre === 'fleche' ? 'flèche' : 'losange') + ' (pièce n° ' + (k + 1) + ' du pavage)' }; }).filter(function (z, k) { return k !== q.depart; }),
          fond: function (svg) { MEP.svg('path', { d: 'M' + contour(d).map(function (p) { return p.join(' '); }).join('L') + 'Z', fill: '#8fc0ea', stroke: '#0b4f9e', 'stroke-width': 4 }, svg); },
          dessus: function (g) {
            const c = plus(d.genre === 'fleche' ? d.pts.reduce(function (s, p, i) { return [s[0] + p[0] * [.42, .06, .46, .06][i], s[1] + p[1] * [.42, .06, .46, .06][i]]; }, [0, 0]) : d.c), e = MEP.svg('text', { x: c[0], y: c[1], dy: '.35em', 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, 'class': 'halo-blanc', fill: '#0b2f5e' }, g);
            e.textContent = '1';
            T.dessiner(g, q.t, { L: 720, H: 420, fleche: [44, 60], A: null });
          } };
      },
      figure: function (q, zone, champ) {
        zone.append(champ('zones'));
        return { corriger: function () {
          const svg = zone.querySelector('svg');
          if (q.genre === 'rotation') T.dessiner(svg, q.t, { L: 720, H: 420, A: plus(TUILES[q.depart].c), rayon: 34, noms: false, nomO: '' });
          T.animer(svg, [['polygone', contour(TUILES[q.depart])]], q.t);
        } };
      },
      aide: function (zone) { T.aide(zone, ['Choisis un sommet de la figure 1, cherche son image, puis repère la bonne figure du pavage autour de ce point.']); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
