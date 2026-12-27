/*
 * exercices/communs/6G5placer.js — symétrie axiale : trouver ou placer un symétrique sur une feuille blanche
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g5 = MEP.g5;

  const L = 720, H = 420;
  // Axes qui se coupent en un même point ; capAxe : direction de l'axe demandé (90 : vertical) ; leurres : nombre d'axes en trop.
  // q : { noms, A, S, axes, cible }. ecart : distance minimale entre S et l'image de A par un axe en trop.
  g5.tirerPlacer = function (alea, capAxe, leurres, ecart) {
    for (;;) {
      const m = [alea.entier(280, 440), alea.entier(170, 250)], caps = [capAxe], q = { axes: [], cible: leurres };
      while (caps.length <= leurres) { const c = alea.entier(0, 179); if (caps.every(function (k) { const d = Math.abs(k - c) % 180; return Math.min(d, 180 - d) >= 30; })) caps.unshift(c); }
      caps.forEach(function (c, i) { q.axes.push({ a: m, b: g5.arrondi(MEP.polaire(m[0], m[1], 100, c)), nom: g5.AXES[i] }); });
      const axe = q.axes[q.cible];
      q.A = [alea.entier(60, L - 60), alea.entier(60, H - 60)];
      q.S = g5.arrondi(g5.sym(q.A, axe));
      const d = g5.loin(q.A, axe);
      if (d < 60 || d > 190 || !g5.dedans(q.S, 60, L, H)) continue;
      if (!q.axes.every(function (l) { return g5.loin(q.A, l) >= 28 && g5.loin(q.S, l) >= 28 && (l === axe || g5.dist(q.S, g5.sym(q.A, l)) >= ecart); })) continue;
      return q;
    }
  };
  g5.aidePlacer = function (zone, plusieurs) {
    const svg = MEP.svg('svg', { viewBox: '0 0 440 230', 'class': 'schema', role: 'img', 'aria-label': 'E et F sont symétriques par rapport à la droite (m)' }, zone);
    const axe = { a: [210, 115], b: g5.arrondi(MEP.polaire(210, 115, 100, 70)), nom: '(m)' }, E = [100, 80], F = g5.arrondi(g5.sym(E, axe));
    g5.dessinerFeuille(svg, 440, 230, [axe], [{ p: E, nom: 'E' }, { p: F, nom: 'F' }], [[E, F]]);
    g5.coderSym(svg, E, F, axe, 1);
    g5.puces(zone, ['Imagine que tu plies la feuille le long de l’axe : le point et son symétrique se superposent.', 'Pars du point et va vers l’axe, perpendiculairement à lui.', 'Continue tout droit de l’autre côté, sur la même distance. Ici, F est le symétrique de E par rapport à (m).']
      .concat(plusieurs ? ['S’il y a plusieurs droites, relis bien le nom de celle qui est demandée.'] : []));
  };

  /* ---------- Dessin ---------- */

  g5.feuille = function (zone, l, h, titre) { return MEP.svg('svg', { viewBox: '0 0 ' + l + ' ' + h, 'class': 'figure', style: 'width:100%;display:block', role: 'img', 'aria-label': titre }, zone); };
  // Axes, points et leurs noms ; traits : segments à tracer.
  g5.dessinerFeuille = function (svg, l, h, axes, points, traits, o) {
    const n = g5.noms(Object.assign({ L: l, H: h, points: points, droites: axes, traits: traits || [] }, o));
    axes.forEach(function (d, i) {
      const b = g5.bouts(d, l, h);
      MEP.trait(b[0], b[1], svg).setAttribute('style', 'stroke-dasharray:18 5 4 5');
      MEP.lettre(n.droites[i][0], n.droites[i][1], d.nom, svg);
    });
    (traits || []).forEach(function (t) { MEP.trait(t[0], t[1], svg).setAttribute('style', 'stroke-width:1.6'); });
    points.forEach(function (p, i) { MEP.croix(p.p[0], p.p[1], svg); MEP.lettre(n.points[i][0], n.points[i][1], p.nom, svg); });
  };
  // Marque au point p, sur un trait de direction d (degrés). genre : 1, 2 ou 3 traits, ou 'o' (rond)
  g5.marque = function (svg, p, d, genre) {
    const g = MEP.svg('g', { 'class': 'marque', transform: 'translate(' + p[0] + ' ' + p[1] + ') rotate(' + d + ')' }, svg), A = { fill: 'none', stroke: '#1c2733', 'stroke-width': 2.4 };
    if (genre === 'o') { MEP.svg('circle', Object.assign({ r: 6 }, A, { fill: '#fff' }), g); return; }
    for (let i = 0; i < genre; i++) { const x = (i - (genre - 1) / 2) * 6; MEP.svg('path', Object.assign({ d: 'M' + (x - 3) + ' 9L' + (x + 3) + ' -9' }, A), g); }
  };
  g5.angleDroit = function (svg, p, d) { MEP.svg('path', { d: 'M13 0V-13H0', transform: 'translate(' + p[0] + ' ' + p[1] + ') rotate(' + d + ')', fill: 'none', stroke: '#1c2733', 'stroke-width': 2.2 }, svg); };
  // Codage complet : angle droit au pied, deux moitiés égales.
  g5.coderSym = function (svg, A, S, axe, genre) {
    const h = g5.pied(A, axe), d = MEP.direction(A, S), m = function (p) { return [(p[0] + h[0]) / 2, (p[1] + h[1]) / 2]; };
    g5.angleDroit(svg, h, d);
    [A, S].forEach(function (p) { g5.marque(svg, m(p), d, genre || 1); });
  };
  g5.montrerSym = function (svg, q) {
    MEP.trait(q.A, q.S, svg).setAttribute('style', 'stroke-width:1.8;stroke-dasharray:6 4');
    g5.coderSym(svg, q.A, q.S, q.axes[q.cible]);
  };
  g5.angleAxe = function (alea) { return alea.un([1, -1]) * alea.entier(25, 65); };

  /* ---------- Point à placer au mieux, avec une tolérance (crayon) ---------- */

  // rayon(q) : rayon de la cible à dessiner autour du point, ou rien.
  g5.placerLibre = function (exo, tolerance, rayon) {
    const moi = Object.assign({
      essais: 2, modules: ['instruments', 'exercices/communs/6G5', 'exercices/communs/6G5placer'], styles: ['instruments'], saisie: [],
      remarques: { vide: rayon ? 'Pose la cible sur la feuille !' : 'Place le point sur la feuille !' },
      dernier: function (plan) { const l = plan && plan.objets ? plan.objets.filter(function (o) { return o.type === 'point'; }) : []; return l.length ? l[l.length - 1].p : null; },
      verifier: function (q, plan) {
        const p = moi.dernier(plan), d = p && g5.dist(p, q.S), t = tolerance(q);
        if (!p) return 'vide';
        if (rayon ? d < t : d <= t) return 'juste';
        const e = g5.erreur(p, q, Math.min(t, 15));
        return e === 'faux' || e === 'perp' || e === 'distance' ? (d <= t + 30 ? 'presque' : e) : e;
      },
      solution: function () { return ''; },
      etapes: function (q) {
        const n = q.noms;
        return [{ texte: 'La droite perpendiculaire à ' + q.axes[q.cible].nom + ' qui passe par ' + n[0] + ' passe aussi par ' + n[1] + '. L’axe coupe le segment [' + n[0] + n[1] + '] en son milieu.', objets: [{ type: 'segment', a: q.A, b: q.S }, { type: 'point', p: q.S, nom: n[1] }] }];
      },
      explication: function (q) { return g5.expliquer(q); },
      figure: function (q, zone) {
        const n = g5.noms({ L: L, H: H, points: [{ p: q.A, nom: q.noms[0] }], droites: q.axes }), vers = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; };
        const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme'], modes: ['point'], noms: rayon ? [] : [q.noms[1]], actif: 'crayon', changement: function (p) { cercles(p); },
          objets: q.axes.map(function (d, i) { return { type: 'droite', a: d.a, b: d.b, nom: d.nom, lettre: vers(n.droites[i], MEP.geo.milieu(d.a, d.b)) }; }).concat([{ type: 'point', p: q.A, nom: q.noms[0], lettre: vers(n.points[0], q.A) }]) });
        const loupe = zone.querySelector('.plan-loupe'), couche = rayon ? MEP.svg('g', { 'pointer-events': 'none' }) : null;
        if (couche) loupe.parentNode.insertBefore(couche, loupe);
        // La dernière cible posée compte ; les précédentes restent visibles, en pointillés.
        const cercles = function (p) {
          if (!couche) return;
          while (couche.firstChild) couche.removeChild(couche.firstChild);
          const l = p.objets.filter(function (o) { return o.type === 'point'; });
          l.forEach(function (o, i) { MEP.svg('circle', { cx: o.p[0], cy: o.p[1], r: rayon(q), fill: 'none', stroke: i === l.length - 1 ? '#a3262a' : '#5b6673', 'stroke-width': i === l.length - 1 ? 3 : 1.5, 'stroke-dasharray': i === l.length - 1 ? 'none' : '4 4' }, couche); });
        };
        return { lire: function () { return plan.lire(); }, corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer };
      },
      aide: function (zone) { g5.aidePlacer(zone, true); }
    }, exo);
    return moi;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
