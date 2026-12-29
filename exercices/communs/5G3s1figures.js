/*
 * exercices/communs/5G3s1figures.js — quadrilatères convexes, non convexes ou croisés, et leurs noms
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const Q = MEP.g5q = MEP.g5q || {};
  // Neuf points sur trois colonnes, numérotés de haut en bas puis de gauche à droite ; chaque mot donne l'ordre des sommets.
  const FORMES = {
    convexe: ['1397', '4268', '1684', '5697'],
    rentrant: ['4359', '2957', '1835', '1675'],
    croise: ['1937', '1379', '2468', '2648']
  };
  Q.FORMES = FORMES;

  // Direction de la lettre : du côté où il y a le plus de place autour du sommet.
  const placer = function (p, a, b) {
    const u = [a, b].map(function (s) { const d = MEP.g3.distance(p, s); return [(s[0] - p[0]) / d, (s[1] - p[1]) / d]; });
    const s = [u[0][0] + u[1][0], u[0][1] + u[1][1]], n = Math.sqrt(s[0] * s[0] + s[1] * s[1]);
    return n < 0.05 ? [-u[0][1] * 22, u[0][0] * 22] : [-s[0] / n * 22, -s[1] / n * 22];
  };
  // Distance d'un point à un segment.
  Q.ecart = function (p, a, b) {
    const l = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * l[0] + (p[1] - a[1]) * l[1]) / (l[0] * l[0] + l[1] * l[1])));
    return MEP.g3.distance(p, [a[0] + t * l[0], a[1] + t * l[1]]);
  };
  const lisible = function (pts, lettres) {
    const n = pts.length;
    return MEP.g3.lisible(pts, 0.92, -0.94) && pts.every(function (p, i) {
      const l = [p[0] + lettres[i][0], p[1] + lettres[i][1]];
      return pts.every(function (a, j) {
        const k = (j + 1) % n;
        return (j === i || k === i || Q.ecart(p, a, pts[k]) > 28) && Q.ecart(l, a, pts[k]) > 13;
      });
    });
  };

  // Renvoie { nom, points { A: [x, y] }, lettres { A: [dx, dy] } }, les sommets dans l'ordre du contour.
  Q.tirer = function (alea, genre) {
    const colonnes = [[60, 170], [290, 430], [550, 660]], lignes = [[45, 85], [145, 190], [255, 295]];
    for (;;) {
      const p = [];
      colonnes.forEach(function (c) { lignes.forEach(function (l) { p.push([alea.entier(c[0], c[1]), alea.entier(l[0], l[1])]); }); });
      p[4] = [360, 167];
      const forme = alea.un(FORMES[genre]).split(''), pts = forme.map(function (n) { return p[Number(n) - 1]; });
      if (genre === 'rentrant') { // le point 5, le sommet rentrant, s'éloigne du sommet opposé : les angles restent bien ouverts
        const k = forme.indexOf('5'), m = MEP.g3.milieu(pts[(k + 1) % 4], pts[(k + 3) % 4]);
        pts[k] = [0, 1].map(function (i) { return Math.round(pts[k][i] + 0.4 * (m[i] - pts[k][i])); });
      }
      const ou = pts.map(function (s, i) { return placer(s, pts[(i + 3) % 4], pts[(i + 1) % 4]); });
      if (!lisible(pts, ou)) continue;
      const nom = MEP.g3.lettres(alea, 4, 4).join(''), points = {}, lettres = {};
      nom.split('').forEach(function (n, i) { points[n] = pts[i]; lettres[n] = ou[i].map(function (v) { return Math.round(v); }); });
      return { nom: nom, points: points, lettres: lettres };
    }
  };
  Q.dessiner = function (zone, q) {
    MEP.g3.dessiner(MEP.g3.feuille(zone, [20, 5, 680, 330], 'Un quadrilatère dont les sommets sont nommés'), { points: q.points, polygones: [q.nom], lettres: q.lettres });
  };
  // Les huit noms d'un quadrilatère, et les seize autres façons de ranger ses quatre lettres.
  Q.noms = function (nom) {
    const l = [], retour = MEP.g3.retourne(nom);
    for (let i = 0; i < 4; i += 1) l.push(nom.slice(i) + nom.slice(0, i), retour.slice(i) + retour.slice(0, i));
    return l;
  };
  Q.autres = function (nom) {
    const l = [], n = nom.split('');
    n.forEach(function (a) { n.forEach(function (b) { n.forEach(function (c) { n.forEach(function (d) {
      const m = a + b + c + d;
      if (MEP.g3.memesLettres(m, nom) && !MEP.g3.memePolygone(nom, m)) l.push(m);
    }); }); }); });
    return l;
  };
  Q.cotes = function (nom) { return nom.split('').map(function (a, i) { return '[' + a + nom[(i + 1) % 4] + ']'; }); };
  Q.expliquer = function (nom) {
    const c = Q.cotes(nom);
    return 'On suit les côtés sans lever le crayon : ' + c.slice(0, 3).join(', ') + ' et ' + c[3] + '. On peut partir de n’importe quel sommet et tourner dans les deux sens : le quadrilatère a huit noms, dont ' + nom + ' et ' + MEP.g3.retourne(nom) + '.';
  };
  Q.aide = function (zone) {
    const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 600, 185], 'Trois quadrilatères : FGHI, FGHI non convexe et FGHI croisé', 'schema');
    MEP.g3.dessiner(svg, { points: { F: [40, 35], G: [30, 145], H: [170, 155], I: [155, 45] }, polygones: ['FGHI'] });
    MEP.g3.dessiner(svg, { points: { F: [250, 30], G: [235, 155], H: [285, 100], I: [385, 135] }, polygones: ['FGHI'], lettres: { F: [-4, -18], G: [-14, 14], H: [14, 20], I: [18, 8] } });
    MEP.g3.dessiner(svg, { points: { F: [445, 40], G: [570, 150], H: [570, 40], I: [445, 150] }, polygones: ['FGHI'] });
    zone.append(h('p', {}, 'Pour nommer un quadrilatère, pars d’un sommet et suis les côtés, comme si tu marchais dessus, jusqu’à revenir au départ. Écris les sommets dans l’ordre où tu les rencontres.'),
      h('p', {}, 'Ces trois quadrilatères s’appellent FGHI : on va de F à G, de G à H, de H à I, puis de I à F.'),
      h('p', {}, 'Tu peux partir d’un autre sommet, ou tourner dans l’autre sens : GHIF et IHGF conviennent aussi. FHGI ne convient pas, car [FH] n’est pas un côté.'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
