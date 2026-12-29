/*
 * tests/demos/demo112.js — colorier par groupes, ou une zone par couleur
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: 'demo112',
    titre: 'Colorier des éléments',
    questions: 6,
    essais: 2,
    modules: ['zones'],
    remarques: { vide: 'Il faut colorier !', manque: 'Il faut tout colorier !' },
    tirer: function (numero, alea) { const d = alea.entier(60, 130), h = alea.entier(180, 240), y = alea.entier(80, 120); return { cone: numero % 2 === 0, p: [[150 + d, y], [500 + d, y], [500, y + h], [150, y + h]], n: alea.lettres(4), s: alea.entier(280, 440) }; },
    consigne: function (q) { return q.cone ? 'Colorie une génératrice du cône et un rayon de sa base.' : 'Colorie de la même couleur les angles égaux de ce parallélogramme.'; },
    saisie: function (q) {
      const p = q.p, n = q.n;
      if (!q.cone) return { type: 'zones', nombre: 'libre', couleurs: ['', ''], zones: n.map(function (l, k) { return { id: l, forme: ['angle', p[(k + 3) % 4], p[k], p[(k + 1) % 4]], etiquette: 'angle de sommet ' + l, rayon: 60 }; }),
        fond: function (svg) { MEP.svg('path', { 'class': 'trait', d: 'M' + p.map(function (x) { return x.join(' '); }).join('L') + 'Z' }, svg); } };
      const S = [q.s, 50], O = [360, 330], D = [540, 330], M = [270, 330 + 50 * Math.sqrt(3) / 2];
      return { type: 'zones', nombre: 1, couleurs: [['g', 'génératrice'], ['r', 'rayon']], zones: [
        { id: 'hauteur', forme: ['segment', S, O], etiquette: 'segment du sommet au centre', dessin: false }, { id: 'SD', forme: ['segment', S, D], etiquette: 'segment du sommet au bord droit' },
        { id: 'OM', forme: ['segment', O, M], etiquette: 'segment du centre au bord avant' }, { id: 'SM', forme: ['segment', S, M], etiquette: 'segment du sommet au bord avant' },
        { id: 'base', forme: ['ellipse', O, 180, 50], etiquette: 'contour de la base', coche: [420, 377] }],
      fond: function (svg) { MEP.svg('path', { 'class': 'trait zone-tirets', d: 'M' + S.join(' ') + 'L' + O.join(' ') }, svg); MEP.trait(S, [180, 330], svg); } };
    },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    verifier: function (q, r) {
      if (!q.cone) return MEP.comparerGroupes(r, [[q.n[0], q.n[2]], [q.n[1], q.n[3]]]);
      return MEP.comparerZones(r, [['SD:g', 'OM:r'], ['SM:g', 'OM:r']]);
    },
    solution: function (q) { return { zones: q.cone ? 'SD:g OM:r' : q.n.map(function (l, k) { return l + ':' + (1 + k % 2); }).join(' ') }; },
    autresJustes: function (q) { return [{ zones: q.cone ? 'OM:r SM:g' : q.n.map(function (l, k) { return l + ':' + (2 - k % 2); }).join(' ') }]; },
    explication: function (q) { return q.cone ? 'Une génératrice joint le sommet à un point du cercle ; un rayon joint le centre à un point du cercle.' : 'Les angles opposés d’un parallélogramme sont égaux.'; },
    exemples: function (q) { return q.cone ? [[{ zones: 'SD:g' }, 'manque'], [{ zones: 'SD:r OM:g' }, 'faux']] : [[{ zones: q.n[0] + ':1' }, 'manque'], [{ zones: q.n.map(function (l) { return l + ':1'; }).join(' ') }, 'faux']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Choisis une couleur, puis touche la figure. Touche encore pour effacer.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
