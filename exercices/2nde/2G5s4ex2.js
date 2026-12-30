/*
 * 2G5s4ex2.js — « Retrouver l’image d’une figure »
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
    const R = MEP.rot2G5, T = MEP.transfo2G5, S = 1.34, X0 = 86, Y0 = 2, LARGE = 400, HAUT = 310;
    const FLECHE = [[0, 10], [40, 10], [40, 15], [55, 0], [40, -15], [40, -10], [0, -10]];
    // Figures de l'original : bout arrière de la flèche et direction (degrés, sens des aiguilles d'une montre)
    const base = function (a) { return [null, [300, 50, 0], [30, 200, -90], [150, 90, 180], [165, 190, 180], [195, 250, 0], [200, 40, a], [270, 174, 180], [290, 100, a], [370, 160, -90], [320, 170, 90]]; };
    const PAIRES = {
      translation: [[1, 5], [2, 9], [3, 4], [3, 7], [4, 3], [4, 7], [5, 1], [6, 8], [7, 3], [7, 4], [8, 6], [9, 2]],
      axiale: [[2, 9], [9, 2], [3, 4], [4, 3]],
      centrale: [[1, 4], [2, 10], [3, 5], [4, 5], [4, 1], [5, 3], [5, 4], [5, 7], [7, 5], [9, 10], [10, 2], [10, 9]],
      rotation: [[1, 8], [1, 9], [3, 8], [3, 10], [4, 5], [5, 4], [6, 5], [7, 3], [8, 3], [8, 1], [9, 1]]
    };
    const DEPARTS = { translation: [1, 2, 3, 4, 5, 6, 7, 8, 9], axiale: [2, 3, 4, 9], centrale: [1, 2, 3, 4, 5, 7, 9, 10], rotation: [1, 2, 3, 4, 5, 7, 9, 10] };
    const reste = function (a) { return ((a % 360) + 540) % 360 - 180; }; // de −180 à 180
    const bout = function (f) { return R.pol(f, 55, f[2]); };
    // Image d'une flèche (elle a un axe de symétrie : sa position et sa direction suffisent)
    const imageDe = function (f, t) { const p = MEP.image([f[0], f[1]], t), b = MEP.image(bout(f), t); return [p[0], p[1], R.cap(p, b)]; };
    // La transformation du genre donné qui envoie f sur g, ou null ; 'presque' : presque une symétrie axiale
    const relier = function (f, g, genre) {
      const d = reste(g[2] - f[2]), nul = Math.abs(d) < 0.01, demi = Math.abs(Math.abs(d) - 180) < 0.01, a = [f[0], f[1]], b = [g[0], g[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (genre === 'translation') return nul ? [genre, a, b] : null;
      if (genre === 'centrale') return demi ? [genre, m] : null;
      if (genre === 'axiale') {
        const c = f[2] + d / 2, u = R.pol([0, 0], 1, c), ecart = Math.abs((b[0] - a[0]) * u[0] + (b[1] - a[1]) * u[1]);
        return ecart < 0.01 ? [genre, m, [m[0] + u[0] * 50, m[1] + u[1] * 50]] : ecart < 12 ? 'presque' : null;
      }
      if (nul || demi) return null;
      const k = Math.tan(d / 2 * Math.PI / 180); // centre sur la médiatrice de [ab]
      return [genre, [m[0] - (b[1] - a[1]) / 2 / k, m[1] + (b[0] - a[0]) / 2 / k], Math.round(Math.abs(d)), d < 0 ? 'direct' : 'indirect'];
    };
    const entre = function (f, g) { let m = 1e9; for (let i = 0; i <= 11; i++) for (let j = 0; j <= 11; j++) m = Math.min(m, R.dist(R.pol(f, 5 * i, f[2]), R.pol(g, 5 * j, g[2]))); return m; };
    const placees = function (l) { return l.every(function (f, i) { return !f || [f, bout(f)].every(function (p) { return p[0] >= 8 && p[0] <= LARGE - 8 && p[1] >= 8 && p[1] <= HAUT - 8; }) && l.every(function (g, j) { return !g || i >= j || entre(f, g) > 28; }); }); };
    const rotationDe = function (i, j, a, alea) { // centre et angle de l'original
      const e = function () { return alea.entier(0, 9); }, axe = function (f, x, y) { const u = R.pol([0, 0], 1, f[2]), k = y === undefined ? (x - f[0]) / u[0] : (y - f[1]) / u[1]; return [f[0] + k * u[0], f[1] + k * u[1]]; }, F = base(a);
      const t = { '1-8': [[255, 50], -(40 + e())], '1-9': [[380, 50], 50 + e()], '3-8': [[210, 90], 140 + e()], '3-10': [[270, 90], 120 + e()], '4-5': [[200, 190], 120 + e()], '5-4': [[160, 250], 120 + e()], '6-5': [axe(F[6], 390), a], '7-3': [[80, 174], 55 + alea.entier(0, 5)], '8-3': [axe(F[8], 0, 40), -(180 - a)], '8-1': [axe(F[8], 0, 40), a], '9-1': [[370, 60], -90] }[i + '-' + j];
      if (i === 6 && t[0][1] > 300) t[0] = axe(F[6], 0, 300);
      return ['rotation', t[0], Math.abs(t[1]), t[1] > 0 ? 'direct' : 'indirect'];
    };
    const net = function (v) { return Math.round(v * 100) / 100; };
    const plus = function (p) { return [net(X0 + S * p[0]), net(Y0 + S * p[1])]; };
    const contour = function (f) { return FLECHE.map(function (p) { const c = R.pol(f, Math.hypot(p[0], p[1]), f[2] + R.cap([0, 0], p)); return plus(c); }); };
    const versFeuille = function (t) { return [t[0], plus(t[1])].concat(t[0] === 'translation' || t[0] === 'axiale' ? [plus(t[2])] : t.slice(2)); };
    const exo = {
      id: '2G5s4ex2',
      titre: 'Retrouver l’image d’une figure',
      questions: 10,
      essais: 2,
      modules: ['nombres', 'zones', 'formules', 'transformations'].concat(T.COMMUNS),
      remarques: { vide: 'Il faut sélectionner une figure !' },
      messages: { manque: 'C’est bon, mais il manque au moins une figure !', trop: 'Tu as sélectionné au moins une figure de trop !', faux: 'Faux !' },
      preparer: function (alea) { return { genres: T.series(alea), departs: alea.melange(DEPARTS.rotation), paires: alea.melange(PAIRES.rotation) }; },
      // Q1-5 : une seule image, par une transformation donnée ; Q6-10 : toutes les images par une sorte de transformation
      tirer: function (numero, alea, partie) {
        const s = partie.serie, genre = s.genres[numero - 1], seule = numero < 6, rang = s.genres.slice(seule ? 0 : 5, numero - 1).filter(function (g) { return g === 'rotation'; }).length;
        for (let essai = 0; ; essai++) {
          const a = alea.entier(45, 59), l = base(a);
          let i, t, bonnes;
          if (seule) {
            const c = genre === 'rotation' && essai < 30 ? s.paires[rang ? s.paires.map(function (p) { return p[0]; }).findIndex(function (n) { return n !== s.paires[0][0]; }) : 0] : alea.un(PAIRES[genre]), j = c[1];
            i = c[0];
            if (genre === 'axiale') l[j][i === 2 || i === 9 ? 1 : 0] = l[i][i === 2 || i === 9 ? 1 : 0];
            if (genre === 'rotation') { t = rotationDe(i, j, a, alea); l[j] = imageDe(l[i], t); } else t = relier(l[i], l[j], genre);
            bonnes = [j];
          } else {
            i = genre === 'rotation' ? s.departs[rang] : alea.un(DEPARTS[genre]);
            if (genre === 'axiale') { if (i === 2 || i === 9) l[9][1] = l[2][1]; if (i === 3) { l[3][1] = 50; l[4][0] = 150; } if (i === 4) { l[4][1] = 250; l[3][0] = 165; } }
            const r = l.map(function (f, j) { return f && j !== i ? relier(l[i], f, genre) : null; });
            if (r.indexOf('presque') >= 0) continue;
            bonnes = r.map(function (x, j) { return x ? j : 0; }).filter(Boolean);
            if (!bonnes.length) continue;
            t = r[bonnes[0]];
          }
          if (!placees(l) || !t || t === 'presque') continue;
          if (seule && (t[0] === 'centrale' || t[0] === 'rotation') && (t[1][0] < 10 || t[1][0] > 390 || t[1][1] < 10 || t[1][1] > 300 || l.some(function (f) { return f && [0, 1, 2, 3, 4, 5].some(function (k) { return R.dist(R.pol(f, 11 * k, f[2]), t[1]) < 13; }); }))) { if (genre === 'rotation' && essai < 60 || genre === 'centrale' && essai < 60) continue; }
          if (seule && genre === 'translation') { const v = T.placerVecteur(alea, [t[2][0] - t[1][0], t[2][1] - t[1][1]], [-50, 12, 455, 298], l.filter(Boolean).map(function (f) { return R.pol(f, 28, f[2]); })); t = ['translation', v[0], v[1]]; }
          // Numéros : 1 pour la figure de départ, puis l'ordre de la feuille
          const ordre = [i].concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (n) { return n !== i; }));
          return { genre: genre, seule: seule, figures: ordre.map(function (n) { return l[n].map(net); }), t: versFeuille(t), bonnes: bonnes.map(function (n) { return 'f' + (ordre.indexOf(n) + 1); }) };
        }
      },
      verifier: function (q, r) { const c = MEP.comparerZones(r, q.bonnes); return q.seule && c !== 'juste' && c !== 'vide' ? 'faux' : c; },
      solution: function (q) { return { zones: q.bonnes.slice().sort(function (a, b) { return a.slice(1) - b.slice(1); }).join(' ') }; },
      exemples: function (q) { return q.bonnes.length > 1 ? [[{ zones: q.bonnes[1] }, 'manque']] : []; },
      explication: function (q) {
        const n = q.bonnes.map(function (f) { return f.slice(1); }).sort(function (a, b) { return a - b; }), noms = n.length === 1 ? 'la figure ' + n[0] : 'les figures ' + n.slice(0, -1).join(', ') + ' et ' + n[n.length - 1];
        const I = { translation: 'Une translation fait glisser la figure : la flèche garde la même direction et le même sens.', axiale: 'Une symétrie axiale retourne la figure, comme si on pliait la feuille le long de l’axe.', centrale: 'Une symétrie centrale est un demi-tour : la flèche garde la même direction, mais son sens est contraire.', rotation: 'Une rotation fait tourner la figure autour du centre : la direction de la flèche change.' };
        return [T.p(I[q.genre]), T.p((q.seule ? 'L’image est ' : n.length === 1 ? 'La figure cherchée est ' : 'Les figures cherchées sont ') + noms + '.')].concat(q.seule || q.genre === 'translation' ? [] : [T.p('Le dessin montre le mouvement qui mène à la figure ' + q.bonnes[0].slice(1) + '.')]);
      },
      consigne: function (q) {
        const n = { translation: 'une translation', axiale: 'une symétrie axiale', centrale: 'une symétrie centrale', rotation: 'une rotation qui n’est pas une symétrie centrale' };
        return [MEP.html('p', {}, q.seule ? ['Sélectionne l’image de la figure 1 par '].concat(T.dire(q.t), '.') : 'Sélectionne la (ou les) figure(s) image(s) de la figure 1 par ' + n[q.genre] + '.')];
      },
      saisie: function (q) {
        const F = q.figures, texte = function (g, k) { const f = F[k], p = plus(R.pol(f, 22, f[2])), e = MEP.svg('text', { x: p[0], y: p[1], dy: '.35em', 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#1c2733', 'pointer-events': 'none' }, g); e.textContent = String(k + 1); };
        return { type: 'zones', nombre: q.seule ? 1 : 'libre', zones: F.slice(1).map(function (f, k) { return { id: 'f' + (k + 2), forme: ['polygone', contour(f)], etiquette: 'figure ' + (k + 2) }; }),
          fond: function (svg) { MEP.svg('path', { d: 'M' + contour(F[0]).map(function (p) { return p.join(' '); }).join('L') + 'Z', fill: '#bcd9f2', stroke: '#0b4f9e', 'stroke-width': 4 }, svg); },
          dessus: function (g) { F.forEach(function (f, k) { texte(g, k); }); if (q.seule) T.dessiner(g, q.t, { L: 720, H: 420, fleche: [46, 60], A: null }); } };
      },
      figure: function (q, zone, champ) {
        zone.append(champ('zones'));
        return { corriger: function () {
          const svg = zone.querySelector('svg');
          if (!q.seule || q.genre === 'rotation') T.dessiner(svg, q.t, { L: 720, H: 420, A: plus(R.pol(q.figures[0], 28, q.figures[0][2])), rayon: 34, noms: false, nomO: '' });
          T.animer(svg, [['polygone', contour(q.figures[0])]], q.t);
        } };
      },
      aide: function (zone) { T.aide(zone, ['Quand on demande toutes les images, compare la direction de chaque flèche avec celle de la figure 1.']); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
