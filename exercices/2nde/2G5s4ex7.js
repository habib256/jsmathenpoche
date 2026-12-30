/*
 * 2G5s4ex7.js — « Construire l’image d’une figure »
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
    const R = MEP.rot2G5, T = MEP.transfo2G5, COL = 13, LIG = 12, G = 120 / 27;
    const DRAPEAU = [[[0, 0], [0, 4]], [[0, 0], [3, 1]], [[3, 1], [0, 2]]]; // mât et deux bords
    const cle = function (s) { return s.map(function (p) { return p.map(function (n) { return Math.round(n * 100) / 100; }).join(','); }).sort().join(' '); };
    const boite = function (l) { const p = l.reduce(function (s, a) { return s.concat(a); }, []), x = p.map(function (a) { return a[0]; }), y = p.map(function (a) { return a[1]; }); return [Math.min.apply(null, x), Math.min.apply(null, y), Math.max.apply(null, x), Math.max.apply(null, y)]; };
    const NB = ['Aucun segment n’est correct !', 'Un seul segment est correct !', 'Deux segments sont corrects !'];
    const exo = {
      id: '2G5s4ex7',
      titre: 'Construire l’image d’une figure',
      questions: 5,
      essais: 2,
      modules: ['nombres', 'quadrillage', 'formules', 'transformations'].concat(T.COMMUNS),
      remarques: { vide: 'Il faut tracer trois segments !', nombre: function (q, r) { const n = MEP.lireSegments(r.figure).length; return 'Tu as construit ' + n + (n > 1 ? ' segments' : ' segment') + ' : il faut tracer trois segments !'; } },
      messages: { aucun: NB[0], un: NB[1], deux: NB[2] },
      preparer: function (alea) { return { genres: alea.melange(T.GENRES.concat('rotation')), sens: R.sens(alea) }; },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, genre = s.genres[numero - 1], e = alea.entier, sens = numero % 2 ? s.sens : s.sens === 'direct' ? 'indirect' : 'direct';
        for (;;) {
          const P = [e(0, 10), e(0, 8)], c = [e(3, 10), e(4, 8)], dep = DRAPEAU.map(function (l) { return l.map(function (p) { return [p[0] + P[0], p[1] + P[1]]; }); });
          let t;
          if (genre === 'translation') {
            const d = [e(0, 10) - P[0], e(0, 8) - P[1]];
            if (!d[0] || !d[1] || Math.hypot(d[0], d[1]) <= G) continue;
            const v = T.placerVecteur(alea, d, [0, 0, COL, LIG], [P, [P[0] + 3, P[1] + 1], [P[0], P[1] + 2], [P[0], P[1] + 4], [P[0] + 1.5, P[1] + 1]], 1);
            if (!v || R.auSegment([P[0] + 1, P[1] + 1], v[0], v[1]) < 2.2) continue;
            t = [genre].concat(v);
          }
          if (genre === 'axiale') t = alea.un([true, false]) ? [genre, [c[0], 0], [c[0], LIG]] : [genre, [0, c[1]], [COL, c[1]]];
          if (genre === 'centrale') t = [genre, c];
          if (genre === 'rotation') t = [genre, [e(0, 10), e(1, 10)], 90, sens];
          const im = dep.map(function (l) { return l.map(function (p) { return MEP.image(p, t); }); }), a = boite(dep), b = boite(im);
          if (b[0] < 0 || b[1] < 0 || b[2] > COL || b[3] > LIG) continue;
          if (a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3]) continue; // le drapeau et son image ne se touchent pas
          if (dep[0].concat(dep[1]).some(function (p) { return genre !== 'translation' && genre !== 'axiale' && R.dist(p, t[1]) < 1; })) continue;
          if (genre === 'axiale' && (t[1][0] === t[2][0] ? t[1][0] === a[0] || t[1][0] === a[2] : t[1][1] === a[1] || t[1][1] === a[3])) continue;
          return { genre: genre, t: t, depart: dep, images: im };
        }
      },
      verifier: function (q, r) {
        const l = r && r.figure ? MEP.lireSegments(r.figure).map(cle) : [], b = q.images.map(cle).filter(function (s) { return l.indexOf(s) >= 0; }).length;
        return !l.length ? 'vide' : l.length !== 3 ? 'nombre' : ['aucun', 'un', 'deux', 'juste'][b];
      },
      solution: function (q) { return { figure: MEP.ecrireSegments(q.images) }; },
      explication: function (q) {
        return [T.p({ translation: 'Chaque extrémité avance comme l’indique le vecteur : même direction, même sens, même longueur.', axiale: 'L’axe (Δ) est la médiatrice du segment qui joint chaque extrémité à son image.', centrale: 'Le point O est le milieu du segment qui joint chaque extrémité à son image.', rotation: 'Chaque extrémité fait un quart de tour autour de O, dans le sens ' + q.t[3] + ' : sa distance à O ne change pas.' }[q.genre]),
          T.p('On construit les images des extrémités du mât et de la pointe du drapeau, puis on trace les trois segments.')];
      },
      consigne: function (q) { return [MEP.html('p', {}, ['En traçant (exactement) trois segments, trace l’image du drapeau par '].concat(T.dire(q.t), '.'))]; },
      saisie: function (q) {
        return { type: 'quadrillage', colonnes: COL, lignes: LIG, papier: 'points', champs: { figure: { genre: 'segments' } },
          fond: function (g, place) {
            const v = function (p) { return place(p[0], p[1]); }, H = v([COL, LIG]);
            q.depart.forEach(function (s) { MEP.svg('path', { d: 'M' + v(s[0]).join(' ') + 'L' + v(s[1]).join(' '), stroke: '#0b4f9e', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' }, g); });
            const t = [q.t[0], v(q.t[1])].concat(q.t.length === 3 ? [v(q.t[2])] : q.t.slice(2)), b = boite(q.depart), libre = [[1, .9], [COL - 1, .9], [1, LIG - .3], [COL - 1, LIG - .3]].filter(function (c) { return (c[0] < b[0] - 1 || c[0] > b[2] + 1 || c[1] < b[1] - .5 || c[1] > b[3] + 1) && (q.genre !== 'rotation' || R.dist(c, q.t[1]) > 1.8); })[0];
            T.dessiner(g, t, { L: H[0], H: H[1], fleche: v(libre), A: null });
          } };
      },
      figure: function (q, zone, champ) { zone.append(champ('quadrillage')); },
      aide: function (zone) { T.aide(zone, ['Construis d’abord les images des extrémités des segments, en comptant les carreaux, puis joins-les.', 'L’image d’un segment est un segment de même longueur.']); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
