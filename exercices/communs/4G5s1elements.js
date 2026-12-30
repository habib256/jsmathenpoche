/*
 * 4G5s1elements.js — toucher une base ou une hauteur d’un solide dessiné (4G5s1ex3 et 4G5s1ex4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const CADRE = [110, 48, 500, 324];

  // Un solide décrit par { solide: [genre, dimensions], vue, points, segments, droits, elements } ;
  // elements : [{ id, sorte: 'hauteur', segment: ['S', 'O'] }, { id, sorte: 'base', face: ['A', 'B', 'C'] }, { id, sorte: 'cercle', cercle: 'base' }, …].
  const E = MEP.elements4G5 = {
    CADRE: CADRE,
    // Place à l'écran d'un point du solide, avec le même cadrage que MEP.dessinerSolide.
    projeter: function (d) {
      const s = MEP.solide(d.solide[0], d.solide[1]), r = MEP.regardSolide(d.vue), scal = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
      const plat = function (p) { return [scal(r.X, p), -scal(r.Y, p)]; }, l = s.contour.map(plat), b = [0, 1].map(function (i) { const v = l.map(function (p) { return p[i]; }); return [Math.min.apply(null, v), Math.max.apply(null, v)]; });
      const e = Math.min(CADRE[2] / (b[0][1] - b[0][0]), CADRE[3] / (b[1][1] - b[1][0]));
      return function (ref) { const p = plat(MEP.pointSolide(s, ref, d.points)); return [CADRE[0] + CADRE[2] / 2 + e * (p[0] - (b[0][0] + b[0][1]) / 2), CADRE[1] + CADRE[3] / 2 + e * (p[1] - (b[1][0] + b[1][1]) / 2)]; };
    },
    tour: function (P, cercle) { const l = []; for (let a = 0; a < 360; a += 5) l.push(P(['cercle', cercle, a])); return l; },
    // Contour d'un nuage de points (enveloppe convexe).
    enveloppe: function (points) {
      const l = points.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), demi = function (m) { const h = []; m.forEach(function (p) { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (p[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (p[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(p); }); h.pop(); return h; };
      return demi(l).concat(demi(l.slice().reverse()));
    },
    // Une surface n'est gardée que si le doigt peut la prendre : un endroit à elle, loin des traits. Les surfaces cachées cèdent la place aux autres.
    prenable: function (z, zones) {
      const l = z.forme[1], x = l.map(function (p) { return p[0]; }), y = l.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, x), y0 = Math.min.apply(null, y), dx = Math.max.apply(null, x) - x0, dy = Math.max.apply(null, y) - y0;
      const dedans = function (p, c) { return c.reduce(function (r, a, i) { const b = c[(i + 1) % c.length]; return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0] ? !r : r; }, false); };
      const aire = function (c) { return Math.abs(c.reduce(function (s, a, i) { const b = c[(i + 1) % c.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2; };
      const loin = function (p, a, b) { const u = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]))); return Math.hypot(p[0] - a[0] - t * u[0], p[1] - a[1] - t * u[1]); };
      const devant = zones.filter(function (v) { return v !== z && v.forme[0] === 'polygone' && (v.priorite > z.priorite || (v.priorite === z.priorite && aire(v.forme[1]) < aire(l))); }), traits = [];
      zones.forEach(function (v) { if (v.forme[0] === 'segment') traits.push([v.forme[1], v.forme[2]]); if (v.forme[0] === 'ligne') v.forme[1].forEach(function (p, i) { if (i) traits.push([v.forme[1][i - 1], p]); }); });
      for (let i = 1; i < 30; i++) for (let j = 1; j < 30; j++) {
        const p = [x0 + dx * i / 30, y0 + dy * j / 30];
        if (dedans(p, l) && !devant.some(function (v) { return dedans(p, v.forme[1]); }) && traits.every(function (t) { return loin(p, t[0], t[1]) > 24; })) return true;
      }
      return false;
    },
    zones: function (d) {
      const l = E.toutes(d);
      return l.filter(function (z) { return z.forme[0] !== 'polygone' || z.priorite === 2 || E.prenable(z, l); });
    },
    toutes: function (d) {
      const P = E.projeter(d), s = MEP.solide(d.solide[0], d.solide[1]), oeil = MEP.regardSolide(d.vue).oeil, m = MEP.pointSolide(s, 'centre', d.points);
      const vue = function (f) { // face tournée vers l'œil
        const p = f.map(function (n) { return MEP.pointSolide(s, n, d.points); }), u = [0, 1, 2].map(function (i) { return p[1][i] - p[0][i]; }), v = [0, 1, 2].map(function (i) { return p[2][i] - p[0][i]; }), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const scal = function (a) { return a[0] * n[0] + a[1] * n[1] + a[2] * n[2]; };
        return scal(oeil) * (scal(p[0]) - scal(m)) > 0;
      };
      return d.elements.map(function (e) {
        if (e.segment) return { id: e.id, forme: ['segment', P(e.segment[0]), P(e.segment[1])], etiquette: 'segment [' + e.segment.join('') + ']' };
        if (e.face) return { id: e.id, forme: ['polygone', e.face.map(P)], etiquette: 'face ' + e.face.join(''), priorite: e.devant ? 2 : vue(e.face) ? 1 : 0 };
        if (e.cercle) { const l = E.tour(P, e.cercle); return { id: e.id, forme: ['ligne', l.concat([l[0]])], etiquette: 'cercle de centre ' + e.centre }; }
        if (e.disque) return { id: e.id, priorite: 2, forme: ['polygone', E.tour(P, e.disque)], etiquette: 'disque de centre ' + e.centre };
        return { id: e.id, forme: ['polygone', E.enveloppe(e.autour.reduce(function (l, c) { return l.concat(c === 'sommet' ? [P(c)] : E.tour(P, c)); }, []))], etiquette: 'surface qui fait le tour du solide', priorite: 1 };
      });
    },
    dessiner: function (svg, d) { MEP.dessinerSolide(svg, MEP.solide(d.solide[0], d.solide[1]), { vue: d.vue, points: d.points, segments: d.segments, droits: d.droits, cadre: CADRE }); },
    saisie: function (d) { return { type: 'zones', nombre: 1, dessin: false, largeur: 720, hauteur: 420, fond: function (svg) { E.dessiner(svg, d); }, zones: E.zones(d) }; },
    presents: function (d) { const z = E.zones(d).map(function (x) { return x.id; }); return d.elements.filter(function (e) { return z.indexOf(e.id) >= 0; }); },
    bons: function (d, demande) { return E.presents(d).filter(function (e) { return e.sorte === demande; }).map(function (e) { return e.id; }); },
    choisi: function (d, r) { return d.elements.filter(function (e) { return r && e.id === r.zones; })[0]; },
    verifier: function (d, demande, r) { const e = E.choisi(d, r); return !e ? 'vide' : e.sorte === demande ? 'juste' : e.sorte; },
    solution: function (d, demande) { return { zones: E.bons(d, demande)[0] }; },
    autresJustes: function (d, demande) { return E.bons(d, demande).slice(1).map(function (z) { return { zones: z }; }); },
    exemples: function (d, demande) { return E.presents(d).filter(function (e) { return e.sorte !== demande; }).map(function (e) { return [{ zones: e.id }, e.sorte]; }); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
