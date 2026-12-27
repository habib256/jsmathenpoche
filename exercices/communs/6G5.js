/*
 * exercices/communs/6G5.js — symétrie axiale : tirages, noms sur les figures, vérification, aides
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g5 = MEP.g5 = {};

  /* ---------- Calculs. Une droite : { a, b } (deux points), y vers le bas ---------- */

  const dist = g5.dist = function (p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); };
  const arrondi = g5.arrondi = function (p) { return [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]; };
  g5.pied = function (p, l) {
    const u = [l.b[0] - l.a[0], l.b[1] - l.a[1]], t = ((p[0] - l.a[0]) * u[0] + (p[1] - l.a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]);
    return [l.a[0] + t * u[0], l.a[1] + t * u[1]];
  };
  g5.sym = function (p, l) { const h = g5.pied(p, l); return [2 * h[0] - p[0], 2 * h[1] - p[1]]; };
  g5.loin = function (p, l) { return dist(p, g5.pied(p, l)); };
  g5.angle = function (a, s, b) { const d = Math.abs(MEP.direction(s, a) - MEP.direction(s, b)) % 360; return d > 180 ? 360 - d : d; };
  const versSegment = g5.versSegment = function (p, a, b) { // distance d'un point à un segment
    const u = [b[0] - a[0], b[1] - a[1]], n = u[0] * u[0] + u[1] * u[1], t = n ? Math.max(0, Math.min(1, ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / n)) : 0;
    return dist(p, [a[0] + t * u[0], a[1] + t * u[1]]);
  };
  // Partie visible d'une droite dans une feuille L sur H : ses deux bouts.
  g5.bouts = function (l, L, H) {
    const u = [l.b[0] - l.a[0], l.b[1] - l.a[1]], r = [];
    const garder = function (t) {
      const p = [l.a[0] + t * u[0], l.a[1] + t * u[1]];
      if (p[0] > -1e-6 && p[1] > -1e-6 && p[0] < L + 1e-6 && p[1] < H + 1e-6 && !r.some(function (q) { return dist(p, q) < 1e-6; })) r.push(p);
    };
    if (u[0]) { garder(-l.a[0] / u[0]); garder((L - l.a[0]) / u[0]); }
    if (u[1]) { garder(-l.a[1] / u[1]); garder((H - l.a[1]) / u[1]); }
    return r.slice(0, 2);
  };
  g5.dedans = function (p, marge, L, H) { return p[0] >= marge && p[0] <= (L || 720) - marge && p[1] >= marge && p[1] <= (H || 420) - marge; };
  // Triangle bien ouvert : sa plus petite hauteur.
  g5.hauteur = function (t) {
    const aire = Math.abs((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[2][0] - t[0][0]) * (t[1][1] - t[0][1]));
    return aire / Math.max(dist(t[0], t[1]), dist(t[1], t[2]), dist(t[0], t[2]));
  };
  g5.ecartes = function (points, mini) { return points.every(function (p, i) { return points.slice(i + 1).every(function (q) { return dist(p, q) >= mini; }); }); };

  /* ---------- Place des noms ---------- */

  // o : { L, H, points: [{ p, nom }], droites: [{ a, b, nom }], traits: [[a, b]], reserves: [[x, y]] }
  // Renvoie { points: [place de chaque nom], droites: [place de chaque nom] } : à l'écart des traits, des points et des autres noms.
  g5.noms = function (o) {
    const L = o.L || 720, H = o.H || 420, traits = (o.traits || []).concat(o.droites.map(function (d) { return g5.bouts(d, L, H); })), mis = [];
    const rayon = function (nom) { return 9 + 3 * nom.length; };
    const note = function (q, r) {
      let n = Math.min(q[0], L - q[0], q[1], H - q[1]) - r;
      traits.forEach(function (t) { if (t.length === 2) n = Math.min(n, versSegment(q, t[0], t[1]) - r + 2); });
      o.points.forEach(function (p) { n = Math.min(n, dist(q, p.p) - r - 5); });
      (o.reserves || []).forEach(function (p) { n = Math.min(n, dist(q, p) - r - 9); });
      (o.boites || []).forEach(function (b) { n = Math.min(n, dist(q, [Math.max(b[0], Math.min(b[2], q[0])), Math.max(b[1], Math.min(b[3], q[1]))]) - r); });
      mis.forEach(function (m) { n = Math.min(n, dist(q, m[0]) - r - m[1]); });
      return Math.min(n, 6);
    };
    const meilleur = function (candidats, r) {
      let mieux = null, haut = -1e9;
      candidats.forEach(function (q) { const n = note(q, r); if (n > haut + 0.01) { haut = n; mieux = q; } });
      mis.push([mieux, r]);
      return arrondi(mieux);
    };
    const points = o.points.map(function (p) {
      const r = rayon(p.nom), l = [];
      [r + 10, r + 16, r + 28].forEach(function (d) { [-45, -135, 45, 135, -90, 0, 180, 90, -67, -112, 67, 112, -22, -158, 22, 158].forEach(function (a) { l.push(MEP.polaire(p.p[0], p.p[1], d, a)); }); });
      return meilleur(l, r);
    });
    const droites = o.droites.map(function (d) {
      const r = rayon(d.nom) - 1, e = g5.bouts(d, L, H), long = dist(e[0], e[1]), u = [(e[1][0] - e[0][0]) / long, (e[1][1] - e[0][1]) / long], l = [];
      for (let t = 18; t < Math.min(170, long / 2); t += 8) [t, long - t].forEach(function (k) {
        [r + 4, -r - 4].forEach(function (c) { l.push([e[0][0] + k * u[0] - c * u[1], e[0][1] + k * u[1] + c * u[0]]); });
      });
      return meilleur(l, r);
    });
    return { points: points, droites: droites };
  };
  g5.AXES = ['(d)', '(d’)', '(d’’)'];
  g5.liste = function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; };

  /* ---------- Sur le quadrillage (nœuds) ---------- */

  g5.COLONNES = 16; g5.LIGNES = 10;
  const PAS = 40;
  // Ce qui est imprimé : axes, points, triangle. reserves : nœuds où viendra une réponse.
  g5.fondGrille = function (axes, points, triangle, reserves, o) {
    const opt = o || {}, C = opt.colonnes || g5.COLONNES, R = opt.lignes || g5.LIGNES, traits = opt.traits || [];
    const grand = function (p) { return [p[0] * PAS, p[1] * PAS]; }, petit = function (p) { return [p[0] / PAS, p[1] / PAS]; }, L = C * PAS, H = R * PAS;
    const t = triangle ? [[0, 1], [1, 2], [2, 0]].map(function (c) { return [grand(points[c[0]].p), grand(points[c[1]].p)]; }) : traits.map(function (s) { return s.map(grand); });
    const n = g5.noms({ L: L, H: H, points: points.map(function (p) { return { p: grand(p.p), nom: p.nom }; }), droites: axes.map(function (d) { return { a: grand(d.a), b: grand(d.b), nom: d.nom }; }), traits: t,
      reserves: reserves.reduce(function (l, p) { const g = grand(p); return l.concat([g, [g[0] + 18, g[1] - 16]]); }, []) });
    return MEP.formes((triangle ? [['polygone', points.slice(0, 3).map(function (p) { return p.p; })]] : traits.map(function (s) { return ['segment', s[0], s[1]]; }))
      .concat(axes.map(function (d) { const e = g5.bouts({ a: grand(d.a), b: grand(d.b) }, L, H); return ['axe', petit(e[0]), petit(e[1])]; }),
        axes.map(function (d, i) { return ['texte', petit(n.droites[i]), d.nom]; }),
        points.map(function (p) { return ['point', p.p]; }), points.map(function (p, i) { return ['texte', petit(n.points[i]), p.nom]; })));
  };
  // Un point à placer sur un nœud. q : { A, S, noms: [l1, l2], axes, cible }
  g5.pointGrille = function (exo) {
    const moi = Object.assign({
      essais: 2,
      modules: ['quadrillage', 'exercices/communs/6G5'],
      remarques: { vide: 'Place le point sur le quadrillage !' },
      messages: g5.MESSAGES,
      verifier: function (q, r) {
        if (!r.point) return 'vide';
        const p = MEP.lirePoints(r.point)[0];
        return dist(p, q.S) < 1e-6 ? 'juste' : g5.erreur(p, q, 0.01);
      },
      solution: function (q) { return { point: MEP.ecrirePoints([q.S]) }; },
      explication: function (q) { return g5.expliquer(q); },
      saisie: function (q) {
        return { type: 'quadrillage', colonnes: g5.COLONNES, lignes: g5.LIGNES, champs: { point: { genre: 'point', etiquette: q.noms[1] } }, fond: g5.fondGrille(q.axes, [{ p: q.A, nom: q.noms[0] }], false, [q.S]) };
      },
      figure: function (q, zone, champ) { zone.append(champ('quadrillage')); }
    }, exo);
    return moi;
  };
  g5.dessinAide = function (zone, colonnes, lignes, titre, axes, points, traits) {
    const d = MEP.html('div', { style: 'max-width:440px;margin:0 auto' });
    zone.append(d);
    MEP.dessinerQuadrillage(d, { colonnes: colonnes, lignes: lignes, titre: titre,
      fond: g5.fondGrille(axes, points, false, [], { colonnes: colonnes, lignes: lignes, traits: traits }) });
  };
  g5.puces = function (zone, textes, balise) { zone.append(MEP.html(balise || 'ul', {}, textes.map(function (t) { return MEP.html('li', {}, t); }))); };

  /* ---------- Erreurs reconnues, pour un point ---------- */

  g5.MESSAGES = {
    autreaxe: function (q) { return 'Attention à l’axe : on demande la symétrie par rapport à ' + q.axes[q.cible].nom + ' !'; },
    cote: 'Le symétrique d’un point doit être de l’autre côté de l’axe !',
    distance: 'Ton point est sur la perpendiculaire à l’axe, mais pas à la bonne distance !',
    perp: 'Ton point est à la bonne distance de l’axe, mais pas sur la perpendiculaire à l’axe !',
    faux: 'Faux !'
  };
  g5.erreur = function (p, q, tol) {
    const axe = q.axes[q.cible];
    if (q.axes.some(function (d, i) { return i !== q.cible && dist(p, g5.sym(q.A, d)) <= tol; })) return 'autreaxe';
    if (g5.memeCote(p, q.A, axe) && g5.loin(p, axe) > tol) return 'cote';
    if (g5.loin(p, { a: q.A, b: q.S }) <= tol) return 'distance';
    if (Math.abs(g5.loin(p, axe) - g5.loin(q.A, axe)) <= tol && g5.memeCote(p, q.S, axe)) return 'perp';
    return 'faux';
  };
  // Trois sommets placés (p) ; presque : tolérance d'un placement peu précis.
  g5.jugerTriangle = function (p, q, tol, presque) {
    const ecarts = p.map(function (x, i) { return dist(x, q.images[i]); }), bons = ecarts.filter(function (e) { return e <= tol; }).length;
    if (bons === 3) return 'juste';
    if (Math.max.apply(null, ecarts) <= presque) return 'precision';
    if (q.images.every(function (s) { return p.some(function (x) { return dist(x, s) <= presque; }); })) return 'inverse';
    if (bons) return bons === 2 ? 'un' : 'deux';
    const axe = q.axes[q.cible];
    if (q.axes.some(function (d) { return d !== axe && p.every(function (x, i) { return dist(x, g5.sym(q.points[i], d)) <= tol; }); })) return 'autreaxe';
    return p.every(function (x, i) { return g5.memeCote(x, q.points[i], axe); }) ? 'cote' : 'faux';
  };
  g5.MESSAGES_TRIANGLE = {
    autreaxe: g5.MESSAGES.autreaxe, cote: g5.MESSAGES.cote, faux: 'Faux !', inverse: 'Oui, mais tu as inversé les sommets !',
    un: 'Un des trois points est mal placé !', deux: 'Deux des trois points sont mal placés !'
  };
  g5.expliquerTriangle = function (q) {
    const s = q.noms.map(function (n, i) { return '[' + n + q.nomsImages[i] + ']'; });
    return 'L’axe ' + q.axes[q.cible].nom + ' est perpendiculaire aux segments ' + g5.liste(s) + ', et les coupe en leur milieu.';
  };
  g5.cote = function (p, l) { return (l.b[0] - l.a[0]) * (p[1] - l.a[1]) - (l.b[1] - l.a[1]) * (p[0] - l.a[0]); };
  g5.memeCote = function (p, s, l) { return g5.cote(p, l) * g5.cote(s, l) > 0; };
  g5.expliquer = function (q) {
    const n = q.noms, d = q.axes[q.cible].nom;
    return 'L’axe ' + d + ' est perpendiculaire à la droite (' + n[0] + n[1] + ') et passe par le milieu du segment [' + n[0] + n[1] + '].';
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
