/*
 * zones.js — toucher les éléments d’une figure ; régions à griser ; comparaison des réponses
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation : guide-composants/zones.md. Expressions, facteurs à barrer, listes, tableaux : zones-ecrits.js. Échelle verticale : zones-echelle.js.
//   { type: 'zones', zones: [{ id, forme, etiquette, dessin, rayon, coche, priorite }], nombre: 1 | n | 'libre', couleurs, fond, dessus, suivre }   -> { zones: 'AB CD' }
//   { type: 'zones:regions', droites, cercles, segments, largeur, hauteur }                                                              -> { regions: 'r2 r5' }
//   MEP.comparerZones(r, attendues)   MEP.comparerGroupes(r, groupes)   MEP.regions(options)   MEP.regionsOu(options, condition)   MEP.zoneTouchee(zones, point, echelle)
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  MEP.declarer('zones', { requiert: ['surface', 'formules', 'champs', 'zones-ecrits', 'zones-echelle'], styles: ['zones'] });

  /* ---------- Réponses ---------- */

  const mots = function (t) { return String(t || '').split(' ').filter(function (m) { return m; }); };
  const texteDe = function (r) { return r && typeof r === 'object' && !Array.isArray(r) ? 'zones' in r ? r.zones : r.regions : r; };
  MEP.nombreZones = function (r) { return mots(texteDe(r)).length; };

  // attendues : 'AB CD', ['AB', 'CD'], ou plusieurs réponses possibles [['AB', 'CD'], ['BC', 'AD']].
  // juste ; vide ; manque : tout est bon mais il en manque ; trop : toutes les bonnes et d'autres ; faux.
  MEP.comparerZones = function (r, attendues) {
    const donnees = mots(texteDe(r));
    if (!donnees.length) return 'vide';
    const possibles = Array.isArray(attendues) && Array.isArray(attendues[0]) ? attendues : [Array.isArray(attendues) ? attendues : mots(attendues)];
    const codes = possibles.map(function (l) {
      const bonnes = donnees.filter(function (d) { return l.indexOf(d) >= 0; }).length;
      if (bonnes === l.length) return donnees.length === l.length ? 'juste' : 'trop';
      return bonnes === donnees.length ? 'manque' : 'faux';
    });
    return ['juste', 'manque', 'trop', 'faux'].filter(function (c) { return codes.indexOf(c) >= 0; })[0];
  };

  // Zones à colorier par groupes : la couleur prise n'importe pas, un groupe a une seule couleur et deux groupes n'ont pas la même.
  MEP.comparerGroupes = function (r, groupes) {
    const couleur = {}, vues = [];
    mots(texteDe(r)).forEach(function (m) { const p = m.split(':'); couleur[p[0]] = p[1]; });
    const noms = Object.keys(couleur), tous = groupes.reduce(function (l, g) { return l.concat(g); }, []);
    if (!noms.length) return 'vide';
    const accord = groupes.every(function (g) { // ce qui est déjà colorié s'accorde-t-il ?
      const mis = g.filter(function (n) { return n in couleur; }), c = couleur[mis[0]];
      if (!mis.length) return true;
      if (vues.indexOf(c) >= 0) return false;
      vues.push(c);
      return mis.every(function (n) { return couleur[n] === c; });
    }), poses = tous.filter(function (n) { return n in couleur; }).length;
    if (!accord) return 'faux';
    if (poses < tous.length) return poses === noms.length ? 'manque' : 'faux';
    return noms.length > poses ? 'trop' : 'juste';
  };

  /* ---------- Formes ---------- */

  // Toute forme devient { points, lignes: [[p, …]], aires: [[contour, trou, …]] } : assez pour mesurer, viser et dessiner.
  const dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const arc = function (c, rx, ry, de, balayage) {
    const n = Math.max(2, Math.ceil(Math.abs(balayage) / 4)), l = [];
    for (let i = 0; i <= n; i++) { const a = (de + balayage * i / n) * Math.PI / 180; l.push([c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)]); }
    return l;
  };
  // Partie de la droite (ab) dans le cadre [x0, y0, x1, y1] ; demi : à partir de a.
  const couper = function (a, b, cadre, demi) {
    let t0 = demi ? 0 : -Infinity, t1 = Infinity;
    for (let i = 0; i < 2; i++) {
      const d = b[i] - a[i];
      if (Math.abs(d) < 1e-9) { if (a[i] < cadre[i] || a[i] > cadre[i + 2]) return null; continue; }
      const u = (cadre[i] - a[i]) / d, v = (cadre[i + 2] - a[i]) / d;
      t0 = Math.max(t0, Math.min(u, v));
      t1 = Math.min(t1, Math.max(u, v));
    }
    if (t0 >= t1) return null;
    const p = function (t) { return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
    return [p(t0), p(t1)];
  };
  const geometrie = function (forme, zone, cadre) {
    const f = forme, r = { points: [], lignes: [], aires: [] };
    if (f[0] === 'point') r.points.push(f[1]);
    else if (f[0] === 'segment') r.lignes.push([f[1], f[2]]);
    else if (f[0] === 'droite' || f[0] === 'demi-droite') { const l = couper(f[1], f[2], cadre, f[0] !== 'droite'); if (l) r.lignes.push(l); }
    else if (f[0] === 'ligne') r.lignes.push(f[1]);
    else if (f[0] === 'polygone') r.aires.push([f[1]]);
    else if (f[0] === 'anneau') r.aires.push([f[1]].concat(f[2] || []));
    else if (f[0] === 'cercle' || f[0] === 'ellipse') r.lignes.push(arc(f[1], f[2], f[3] || f[2], 0, 360));
    else if (f[0] === 'disque') r.aires.push([arc(f[1], f[2], f[3] || f[2], 0, 360)]);
    else if (f[0] === 'angle') {
      const de = MEP.direction(f[2], f[1]), tour = ((MEP.direction(f[2], f[3]) - de) % 360 + 540) % 360 - 180; // de -180 à 180
      const balayage = zone.rentrant ? tour - 360 * Math.sign(tour) : tour, rayon = zone.rayon || 46;
      r.aires.push([[f[2]].concat(arc(f[2], rayon, rayon, de, balayage))]);
      const m = (de + balayage / 2) * Math.PI / 180;
      r.coche = [f[2][0] + (rayon + 13) * Math.cos(m), f[2][1] + (rayon + 13) * Math.sin(m)];
    } else if (f[0] === 'chemin') { // un contour fermé (Z) est une surface, un trait ouvert une ligne ; commencer chaque partie par un M majuscule
      const fermes = [];
      f[1].split(/(?=M)/).forEach(function (d) {
        const p = MEP.svg('path', { d: d }), long = p.getTotalLength(), n = Math.max(2, Math.ceil(long / 5)), l = [];
        for (let i = 0; i <= n; i++) { const q = p.getPointAtLength(long * i / n); l.push([q.x, q.y]); }
        if (/z\s*$/i.test(d)) fermes.push(l); else r.lignes.push(l);
      });
      if (fermes.length) r.aires.push(fermes);
      r.d = f[1];
    } else if (f[0] === 'groupe') f[1].forEach(function (g) {
      const s = geometrie(g, zone, cadre);
      ['points', 'lignes', 'aires'].forEach(function (n) { r[n] = r[n].concat(s[n]); });
    });
    else throw new Error('Forme de zone inconnue : ' + f[0]);
    return r;
  };

  const versSegment = function (p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], n = dx * dx + dy * dy, t = n ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / n)) : 0;
    return Math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1]);
  };
  const versLigne = function (p, l, fermee, assez) { // assez : inutile de chercher mieux que cette distance
    let d = Infinity;
    for (let i = fermee ? 0 : 1; i < l.length && !(d <= assez); i++) d = Math.min(d, versSegment(p, l[i ? i - 1 : l.length - 1], l[i]));
    return d;
  };
  const dedans = function (p, contours) { // règle « pair, impair » : un trou n'est pas dedans
    let oui = false;
    contours.forEach(function (l) {
      for (let i = 0, j = l.length - 1; i < l.length; j = i++) {
        if (l[i][1] > p[1] !== l[j][1] > p[1] && p[0] < (l[j][0] - l[i][0]) * (p[1] - l[i][1]) / (l[j][1] - l[i][1]) + l[i][0]) oui = !oui;
      }
    });
    return oui;
  };
  const versBord = function (p, contours, assez) { return Math.min.apply(null, contours.map(function (l) { return versLigne(p, l, true, assez); })); };
  const aire = function (l) { let s = 0; for (let i = 0, j = l.length - 1; i < l.length; j = i++) s += l[j][0] * l[i][1] - l[i][0] * l[j][1]; return s / 2; };
  // Le point le plus loin des bords, même si la surface est en L ou percée : [x, y, distance au bord].
  const coeur = function (contours) {
    const x = contours[0].map(function (p) { return p[0]; }), y = contours[0].map(function (p) { return p[1]; });
    let x0 = Math.min.apply(null, x), x1 = Math.max.apply(null, x), y0 = Math.min.apply(null, y), y1 = Math.max.apply(null, y), mieux = [(x0 + x1) / 2, (y0 + y1) / 2, -1];
    for (let j = 1; j < 24; j++) { // surface très mince, que la grille manquerait : milieu de chaque traversée horizontale
      const h = y0 + (y1 - y0) * (j + .37) / 24.7, t = [];
      contours.forEach(function (l) { for (let i = 0, k = l.length - 1; i < l.length; k = i++) if (l[i][1] > h !== l[k][1] > h) t.push((l[k][0] - l[i][0]) * (h - l[i][1]) / (l[k][1] - l[i][1]) + l[i][0]); });
      t.sort(function (a, b) { return a - b; });
      for (let i = 1; i < t.length; i += 2) { const p = [(t[i - 1] + t[i]) / 2, h], d = versBord(p, contours); if (d > mieux[2]) mieux = p.concat(d); }
    }
    for (let tour = 0; tour < 4; tour++) {
      const n = tour ? 8 : 22, px = (x1 - x0) / n, py = (y1 - y0) / n;
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
        const p = [x0 + i * px, y0 + j * py];
        const d = versBord(p, contours, mieux[2]);
        if (d <= mieux[2] || !dedans(p, contours)) continue;
        if (d > mieux[2] + 1e-9) mieux = p.concat(d);
      }
      x0 = mieux[0] - px; x1 = mieux[0] + px; y0 = mieux[1] - py; y1 = mieux[1] + py;
    }
    return mieux;
  };
  const surLigne = function (l, part) { // point à une part donnée de la longueur
    let reste = part * l.reduce(function (s, p, i) { return i ? s + dist(p, l[i - 1]) : 0; }, 0);
    for (let i = 1; i < l.length; i++) {
      const d = dist(l[i], l[i - 1]);
      if (d >= reste && d) return [l[i - 1][0] + (l[i][0] - l[i - 1][0]) * reste / d, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * reste / d];
      reste -= d;
    }
    return l[l.length - 1];
  };
  const milieu = function (g) { return g.points[0] || (g.aires.length ? coeur(g.aires[0]).slice(0, 2) : surLigne(g.lignes[0], .5)); };

  /* ---------- Viser ---------- */

  // Le doigt couvre 26 px autour de lui. Un point l'emporte sur les traits qui y passent, un trait sur la surface qu'il borde
  // (jusqu'à 20 px si la surface est grande, 8 px si elle est étroite), la plus petite surface sur celle qui la contient ; sinon, le plus proche gagne.
  const PORTEE = 26;
  const large = function (g, c, i, k) { // la surface cède ses bords aux traits, jamais son milieu
    g.larges = g.larges || [];
    if (g.larges[i] === undefined) g.larges[i] = coeur(c)[2];
    return Math.max(8, Math.min(20, g.larges[i] * k / 2));
  };
  const ecart = function (g, p, k) {
    let e = Infinity;
    g.points.forEach(function (q) { const d = dist(p, q) * k; if (d <= PORTEE) e = Math.min(e, d - 12); });
    g.lignes.forEach(function (l) { const d = versLigne(p, l) * k; if (d <= PORTEE) e = Math.min(e, d); });
    g.aires.forEach(function (c, i) {
      if (!dedans(p, c)) { const d = versBord(p, c) * k; if (d <= PORTEE) e = Math.min(e, 22 + d); }
    });
    return e;
  };
  const viser = function (liste, p, k) {
    let mieux = null, moins = Infinity, petite = Infinity, rang = -Infinity;
    liste.forEach(function (z) { z.geo.aires.forEach(function (c, i) { // d'abord la plus petite surface où est le doigt
      const s = dedans(p, c) ? Math.abs(aire(c[0])) : Infinity;
      const r = z.priorite || 0;
      if (s < Infinity && (r > rang || r === rang && s < petite)) { rang = r; petite = s; mieux = z; moins = large(z.geo, c, i, k); }
    }); });
    liste.forEach(function (z) { const e = ecart(z.geo, p, k); if (e < moins) { moins = e; mieux = z; } });
    return mieux;
  };
  // zones : la liste de la saisie ; point : dans l'unité du dessin ; echelle : pixels par unité. Renvoie le nom de la zone, ou ''.
  MEP.zoneTouchee = function (zones, point, echelle, cadre) {
    const z = viser(zones.map(function (z) { return { id: z.id, priorite: z.priorite, geo: geometrie(z.forme, z, cadre || [0, 0, 720, 420]) }; }), point, echelle || 1);
    return z ? z.id : '';
  };

  /* ---------- Régions découpées par des droites, des segments et des cercles ---------- */

  const cadreDe = function (o) { return o.cadre || [0, 0, o.largeur || 720, o.hauteur || 420]; };
  // [{ id: 'r1', centre, rayon, aire, contour, trous }] ; centre : point le plus loin des bords, rayon : cette distance.
  // Numérotées de haut en bas puis de gauche à droite.
  MEP.regions = function (o) {
    const c = cadreDe(o), courbes = [], sommets = [], EPS = 1e-6;
    const coins = [[c[0], c[1]], [c[2], c[1]], [c[2], c[3]], [c[0], c[3]]];
    coins.forEach(function (p, i) { courbes.push({ a: p, b: coins[(i + 1) % 4] }); });
    (o.droites || []).forEach(function (d) { const l = couper(d[0], d[1], c); if (l) courbes.push({ a: l[0], b: l[1] }); });
    (o.segments || []).forEach(function (d) { courbes.push({ a: d[0], b: d[1] }); });
    (o.cercles || []).forEach(function (d) { courbes.push({ c: d[0], r: d[1] }); });
    courbes.forEach(function (u) { u.t = u.c ? [] : [0, 1]; });
    const place = function (u, p) { // rang du point p sur la courbe : de 0 à 1, ou un angle en degrés
      if (u.c) return (Math.atan2(p[1] - u.c[1], p[0] - u.c[0]) * 180 / Math.PI + 360) % 360;
      const dx = u.b[0] - u.a[0], dy = u.b[1] - u.a[1];
      return ((p[0] - u.a[0]) * dx + (p[1] - u.a[1]) * dy) / (dx * dx + dy * dy);
    };
    const noter = function (u, v, p) {
      const s = place(u, p), t = place(v, p);
      if (!u.c && (s < -EPS || s > 1 + EPS) || !v.c && (t < -EPS || t > 1 + EPS)) return;
      u.t.push(s); v.t.push(t);
    };
    const croiser = function (u, v) {
      if (u.c && !v.c) { croiser(v, u); return; }
      if (!u.c && !v.c) {
        const x = u.b[0] - u.a[0], y = u.b[1] - u.a[1], z = v.b[0] - v.a[0], w = v.b[1] - v.a[1], det = x * w - y * z;
        if (Math.abs(det) < 1e-9 * (Math.hypot(x, y) * Math.hypot(z, w) || 1)) return;
        const s = ((v.a[0] - u.a[0]) * w - (v.a[1] - u.a[1]) * z) / det;
        noter(u, v, [u.a[0] + s * x, u.a[1] + s * y]);
      } else if (!u.c) {
        const x = u.b[0] - u.a[0], y = u.b[1] - u.a[1], n = Math.hypot(x, y), s = ((v.c[0] - u.a[0]) * x + (v.c[1] - u.a[1]) * y) / n;
        const h = Math.abs((v.c[0] - u.a[0]) * y - (v.c[1] - u.a[1]) * x) / n;
        if (h > v.r + EPS) return;
        const e = h < v.r - EPS ? Math.sqrt(v.r * v.r - h * h) : 0; // tangente : un seul point, qui peut séparer deux régions
        (e ? [s - e, s + e] : [s]).forEach(function (d) { noter(u, v, [u.a[0] + d * x / n, u.a[1] + d * y / n]); });
      } else {
        const d = dist(u.c, v.c);
        if (d < EPS || d > u.r + v.r + EPS || d < Math.abs(u.r - v.r) - EPS) return;
        const secants = d < u.r + v.r - EPS && d > Math.abs(u.r - v.r) + EPS;
        const s = (d * d + u.r * u.r - v.r * v.r) / (2 * d), e = secants ? Math.sqrt(u.r * u.r - s * s) : 0, x = (v.c[0] - u.c[0]) / d, y = (v.c[1] - u.c[1]) / d;
        (secants ? [e, -e] : [0]).forEach(function (g) { noter(u, v, [u.c[0] + s * x - g * y, u.c[1] + s * y + g * x]); });
      }
    };
    courbes.forEach(function (u, i) { courbes.slice(i + 1).forEach(function (v) { croiser(u, v); }); });
    const sommet = function (p) {
      for (let i = 0; i < sommets.length; i++) if (dist(sommets[i].p, p) < 1e-3) return i;
      sommets.push({ p: p, sorties: [], ile: sommets.length });
      return sommets.length - 1;
    };
    const ile = function (i) { while (sommets[i].ile !== i) i = sommets[i].ile; return i; };
    const demis = [], faits = {}; // un arc ou un segment entre deux sommets donne deux demi-arêtes, une par sens
    const ajouter = function (pts, capA, capB) {
      const m = pts[Math.floor(pts.length / 2)], q = pts.length > 2 ? m : [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2];
      if (q[0] < c[0] - EPS || q[1] < c[1] - EPS || q[0] > c[2] + EPS || q[1] > c[3] + EPS) return;
      const u = sommet(pts[0]), v = sommet(pts[pts.length - 1]), cle = Math.min(u, v) + '_' + Math.max(u, v) + '_' + q.map(function (x) { return x.toFixed(2); }).join('_');
      if (u === v && pts.length === 2 || faits[cle]) return;
      faits[cle] = true;
      const i = demis.length;
      demis.push({ de: u, vers: v, cap: capA, pts: pts }, { de: v, vers: u, cap: capB, pts: pts.slice().reverse() });
      sommets[u].sorties.push(i); sommets[v].sorties.push(i + 1);
      sommets[ile(u)].ile = ile(v);
    };
    courbes.forEach(function (u) {
      const t = u.t.sort(function (x, y) { return x - y; }).filter(function (x, i, l) { return !i || x - l[i - 1] > (u.c ? 1e-4 : 1e-7); });
      if (u.c && t.length > 1 && t[0] + 360 - t[t.length - 1] < 1e-4) t.pop(); // 360° et 0° : le même point
      if (!u.c) {
        const p = function (s) { return [u.a[0] + s * (u.b[0] - u.a[0]), u.a[1] + s * (u.b[1] - u.a[1])]; }, cap = MEP.direction(u.a, u.b);
        for (let i = 1; i < t.length; i++) ajouter([p(t[i - 1]), p(t[i])], cap, cap + 180);
      } else {
        if (!t.length) t.push(0);
        if (t.length < 2) t.push(t[0] + 180);
        const courbure = .1 / u.r; // des traits tangents partent dans la même direction : la courbure les départage
        t.forEach(function (a, i) { const b = i + 1 < t.length ? t[i + 1] : t[0] + 360; ajouter(arc(u.c, u.r, u.r, a, b - a), a + 90 + courbure, b - 90 - courbure); });
      }
    });
    sommets.forEach(function (s) {
      s.sorties.forEach(function (i) { demis[i].cap = (demis[i].cap % 360 + 360) % 360; });
      s.sorties.sort(function (i, j) { return demis[i].cap - demis[j].cap; });
    });
    // On suit chaque bord en gardant la région du même côté.
    const pleins = [], creux = [];
    demis.forEach(function (d, depart) {
      if (d.vu) return;
      const contour = [];
      let i = depart;
      do {
        demis[i].vu = true;
        Array.prototype.push.apply(contour, demis[i].pts.slice(0, -1));
        const l = sommets[demis[i].vers].sorties, k = l.indexOf(i % 2 ? i - 1 : i + 1);
        i = l[(k + l.length - 1) % l.length];
      } while (i !== depart);
      const a = aire(contour);
      if (Math.abs(a) > 1e-3) (a > 0 ? pleins : creux).push({ contour: contour, aire: a, ile: ile(d.de), trous: [] });
    });
    const bord = ile(sommet(coins[0]));
    creux.filter(function (f) { return f.ile !== bord; }).forEach(function (f) { // une figure entière à l'intérieur d'une région : un trou
      const autour = pleins.filter(function (g) { return g.ile !== f.ile && dedans(f.contour[0], [g.contour]); }).sort(function (g, h) { return g.aire - h.aire; })[0];
      if (autour) autour.trous.push(f.contour);
    });
    return pleins.map(function (f) {
      const m = coeur([f.contour].concat(f.trous));
      return { centre: m.slice(0, 2), rayon: m[2], aire: f.aire - f.trous.reduce(function (s, t) { return s + Math.abs(aire(t)); }, 0), contour: f.contour, trous: f.trous };
    }).sort(function (f, g) { return Math.round(f.centre[1] / 60) - Math.round(g.centre[1] / 60) || f.centre[0] - g.centre[0]; })
      .map(function (f, i) { return Object.assign({ id: 'r' + (i + 1) }, f); });
  };
  // Les régions dont le centre vérifie la condition : 'r2 r5'. o : les options de la saisie, ou la liste rendue par MEP.regions.
  MEP.regionsOu = function (o, condition) {
    return (Array.isArray(o) ? o : MEP.regions(o)).filter(function (r) { return condition(r.centre, r); }).map(function (r) { return r.id; }).join(' ');
  };

  /* ---------- Figure à toucher ---------- */

  let figures = 0;
  const tracer = function (g, fermer) { // écriture SVG d'une forme
    if (g.d) return g.d;
    const suite = function (l, z) { return 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + (z ? 'Z' : ''); };
    return g.lignes.map(function (l) { return suite(l); }).concat(g.aires.map(function (c) { return c.map(function (l) { return suite(l, true); }).join(''); }),
      g.points.map(function (p) { return 'M' + (p[0] - 5) + ' ' + (p[1] - 5) + 'l10 10m0-10l-10 10'; })).join('');
  };
  const TEINTES = ['choix', 'bon', 'refus', '1', '2', '3', '4'];

  const creerFigure = function (options, liste, changer, o) {
    const type = options.type, nom = o.nom, cadre = cadreDe(options), unique = options.nombre === 1 || options.nombre === undefined && !o.libre;
    const couleurs = options.couleurs ? options.couleurs.map(function (c, i) { return Array.isArray(c) ? c : [String(i + 1), c]; }) : null;
    const s = MEP.surface(nom, type, options.largeur || 720, options.hauteur || 420, options.etiquette || 'Figure : touche ce qui est demandé'), svg = s.svg, no = ++figures;
    const h = MEP.html;
    s.noeud.classList.add('zones');
    // Hachures : un motif par état, jamais la couleur seule.
    const defs = MEP.svg('defs', {}, svg);
    TEINTES.forEach(function (t, i) {
      const pas = i > 3 ? 7 + 3 * (i - 3) : 9, m = MEP.svg('pattern', { id: 'zone-' + no + '-' + t, width: pas, height: pas, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(' + [45, 45, -45, 45, -45, 0, 90][i] + ')' }, defs);
      MEP.svg('path', { d: 'M0 0V' + pas, 'class': 'zone-motif zone-t' + t }, m);
    });
    if (options.fond) options.fond(svg);
    const suivi = MEP.svg('g', { 'class': 'zone-suivi' }, svg), calque = MEP.svg('g', {}, svg);
    if (o.avant) o.avant(svg);
    if (options.dessus) { const g = MEP.svg('g', { 'class': 'zone-dessus' }, svg); options.dessus(g); }
    const coches = MEP.svg('g', { 'class': 'zone-coches', 'aria-hidden': 'true' }, svg);
    const zones = liste.map(function (z) {
      if (!z.etiquette) throw new Error('Zone sans étiquette : ' + z.id);
      if (!z.id || /[\s:]/.test(z.id)) throw new Error('Nom de zone avec une espace ou « : » : ' + z.id);
      const geo = geometrie(z.forme, z, cadre);
      return { id: z.id, etiquette: z.etiquette, priorite: z.priorite, geo: geo, dessin: z.dessin === undefined ? options.dessin !== false : z.dessin, voulue: z.coche, valeur: '' };
    });
    const genre = function (z) { return z.geo.points.length ? 'point' : z.geo.lignes.length ? 'ligne' : 'surface'; };
    ['surface', 'ligne', 'point'].forEach(function (f) { // les surfaces dessous, les points dessus
      zones.filter(function (z) { return genre(z) === f; }).forEach(function (z) {
        const d = tracer(z.geo), g = z.g = MEP.svg('g', { 'class': 'zone zone-' + f, 'data-zone': z.id, tabindex: '-1', role: unique && !couleurs ? 'radio' : 'checkbox', 'aria-label': z.etiquette }, calque);
        if (f === 'surface') { z.motif = MEP.svg('path', { 'class': 'zone-hachures', d: d, 'fill-rule': 'evenodd' }, g); }
        MEP.svg('path', { 'class': 'zone-halo', d: d }, g);
        if (z.dessin) MEP.svg('path', { 'class': 'zone-base', d: d, 'fill-rule': 'evenodd' }, g);
        MEP.svg('path', { 'class': 'zone-marque', d: d }, g);
        if (f === 'point') MEP.svg('circle', { 'class': 'zone-anneau', cx: z.geo.points[0][0], cy: z.geo.points[0][1], r: 15 }, g);
        const m = z.voulue || z.geo.coche || (f === 'point' ? [z.geo.points[0][0] + 16, z.geo.points[0][1] - 16] : milieu(z.geo));
        z.c = MEP.svg('g', { 'class': 'zone-coche' }, coches);
        z.lieu = 'translate(' + m[0].toFixed(1) + ' ' + m[1].toFixed(1) + ')';
        z.c.setAttribute('transform', z.lieu);
        MEP.svg('circle', { r: 11 }, z.c);
        z.signe = MEP.svg('text', { dy: '.36em' }, z.c, '✓');
      });
    });
    let echelle = 1, vise = null, pinceau = couleurs ? couleurs[0][0] : '1', corrige = false;
    s.taille(function (k) {
      echelle = k;
      zones.forEach(function (z) { z.c.setAttribute('transform', z.lieu + ' scale(' + Math.max(1, .85 / k).toFixed(2) + ')'); });
    });
    const dit = h('span', { 'class': 'mode', role: 'status' });
    s.bas.append(dit);
    const choisies = function () { return zones.filter(function (z) { return z.valeur; }); };
    const lireTexte = function () { return choisies().map(function (z) { return couleurs ? z.id + ':' + z.valeur : z.id; }).join(' '); };
    const rang = function (v) { return couleurs ? couleurs.map(function (c) { return c[0]; }).indexOf(v) + 1 : 0; };
    const poserClasse = function (z, classe) {
      ['choisi', 'vise', 'bon', 'corrige', 'refuse', 'zone-c1', 'zone-c2', 'zone-c3', 'zone-c4'].forEach(function (c) { z.g.classList.remove(c); z.c.classList.remove(c); });
      classe.split(' ').forEach(function (c) { if (c) { z.g.classList.add(c); z.c.classList.add(c); } });
    };
    const montrer = function () {
      const l = choisies();
      s.noeud.setAttribute('data-valeur', lireTexte());
      if (options.suivre) { MEP.vider(suivi); options.suivre(l.map(function (z) { return z.id; }), suivi); }
      zones.forEach(function (z) {
        z.g.setAttribute('aria-checked', z.valeur ? 'true' : 'false');
        if (corrige) return;
        const c = rang(z.valeur);
        poserClasse(z, (z.valeur ? 'choisi' : '') + (z === vise ? ' vise' : '') + (z.valeur && c ? ' zone-c' + c : ''));
        if (z.motif) z.motif.setAttribute('style', z.valeur ? 'fill:url(#zone-' + no + '-' + (c || 'choix') + ')' : '');
        z.signe.textContent = c || '✓';
      });
      if (corrige) return;
      const noms = l.map(function (z) { return z.etiquette; }), n = options.nombre;
      dit.textContent = MEP.typographie(!l.length ? 'Rien de choisi.' : couleurs ? 'Colorié : ' + l.length + '.' : typeof n === 'number' && n > 1 ? l.length + (l.length > 1 ? ' choisis' : ' choisi') + ' sur ' + n + '.'
        : options.annonce === false || o.muet ? (l.length > 1 ? l.length + ' choisies.' : 'Un seul choix fait.') : 'Choisi : ' + noms.join(', ') + '.');
    };
    const basculer = function (z) {
      if (s.bloquee || !z) return;
      const v = couleurs ? pinceau : '1', nouveau = z.valeur === v ? '' : v;
      if (unique && nouveau) zones.forEach(function (y) { if (y.valeur === v) y.valeur = ''; }); // une seule zone, ou une seule par couleur
      z.valeur = nouveau;
      montrer();
      changer();
    };
    // Le doigt appuyé montre la zone visée ; elle est prise quand il se lève.
    s.glisser(svg, function (p) {
      const suivre = function (q) { const z = viser(zones, q, echelle); if (z !== vise) { vise = z; montrer(); } };
      suivre(p);
      return suivre;
    }, function (p, appui, annule) { const z = vise; vise = null; if (annule || !z) montrer(); else basculer(z); });

    /* Clavier : une zone reçoit le focus, les flèches passent à la suivante, Espace choisit. */
    const aller = function (z) { zones.forEach(function (y) { y.g.setAttribute('tabindex', y === z ? '0' : '-1'); }); z.g.focus(); };
    if (zones.length) zones[0].g.setAttribute('tabindex', '0');
    const touche = function (cle) {
      const ici = zones.filter(function (z) { return z.g === document.activeElement; })[0], i = zones.indexOf(ici);
      if (/^Arrow/.test(cle)) { aller(ici ? zones[(i + (/Left|Up/.test(cle) ? zones.length - 1 : 1)) % zones.length] : zones[0]); return true; }
      if (cle === ' ' && ici) { basculer(ici); return true; }
      return false;
    };
    s.noeud.addEventListener('keydown', function (e) {
      if (s.bloquee || e.target.tagName === 'BUTTON') return;
      if (touche(e.key)) { e.preventDefault(); e.stopPropagation(); }
    });
    if (couleurs) {
      const boutons = couleurs.map(function (c, i) {
        const b = s.bouton('', 'Couleur ' + (i + 1) + (c[1] ? ' : ' + c[1] : ''), function () { pinceau = c[0]; armer(); });
        b.classList.add('zone-pinceau', 'zone-c' + (i + 1));
        b.append(h('span', { 'class': 'zone-pastille' }, String(i + 1)), ' ' + (c[1] || ''));
        return b;
      });
      const armer = function () { boutons.forEach(function (b, i) { b.setAttribute('aria-pressed', couleurs[i][0] === pinceau ? 'true' : 'false'); }); };
      armer();
    }
    if (!unique || couleurs) s.bouton('Tout effacer', '', function () { zones.forEach(function (z) { z.valeur = ''; }); montrer(); changer(); });
    // Pour les tests : un endroit de l'écran où le doigt prend cette zone.
    s.noeud.position = function (id) {
      const z = zones.filter(function (y) { return y.id === id; })[0], g = z.geo, l = [milieu(g)];
      g.lignes.forEach(function (t) { [.5, .35, .65, .2, .8, .1, .9].forEach(function (f) { l.push(surLigne(t, f)); }); });
      g.aires.forEach(function (c) { l.push(coeur(c).slice(0, 2)); });
      const prise = function (q) { return viser(zones, q, echelle) === z; };
      let p = l.filter(prise)[0];
      if (!p) g.aires.forEach(function (c) { // surface en partie couverte par d'autres : le point libre le plus loin de son bord
        const x = c[0].map(function (q) { return q[0]; }), y = c[0].map(function (q) { return q[1]; }), x0 = Math.min.apply(null, x), y0 = Math.min.apply(null, y);
        let loin = 0;
        for (let i = 1; i < 24; i++) for (let j = 1; j < 24; j++) {
          const q = [x0 + (Math.max.apply(null, x) - x0) * i / 24, y0 + (Math.max.apply(null, y) - y0) * j / 24], d = dedans(q, c) ? versBord(q, c) : 0;
          if (d > loin && prise(q)) { loin = d; p = q; }
        }
      });
      if (!p) throw new Error('zone impossible à toucher : ' + id + ' (couverte par d’autres : lui donner priorite: 1)');
      return s.ecran(p[0], p[1]);
    };
    montrer();
    const elements = {};
    elements[nom] = s.noeud;
    const poser = function (texte) {
      const v = {};
      mots(texte).forEach(function (m) { const p = m.split(':'); v[p[0]] = couleurs ? p[1] : '1'; });
      return v;
    };
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = lireTexte(); return r; },
      clavier: function (e) { // rien n'a le focus : les flèches mènent à la première zone, sauf si l'on écrit dans un champ
        if (s.bloquee || s.noeud.contains(document.activeElement) || !/^Arrow/.test(e.key) || document.querySelector('.champ.actif')) return false;
        return touche(e.key);
      },
      marquer: function (fautes) {
        zones.forEach(function (z) { if (z.valeur && (fautes.indexOf(nom) >= 0 || fautes.indexOf(nom + ':' + z.id) >= 0)) { poserClasse(z, 'refuse'); z.signe.textContent = '✗'; } });
      },
      remplir: function (valeurs) { if (!(nom in valeurs)) return; const v = poser(valeurs[nom]); zones.forEach(function (z) { z.valeur = v[z.id] || ''; }); montrer(); },
      corriger: function (bonnes) {
        if (!(nom in bonnes)) return;
        const v = poser(bonnes[nom]), nommer = function (l) { return l.map(function (z) { return z.etiquette; }).join(', '); };
        const avant = choisies(), bonnesZones = zones.filter(function (z) { return v[z.id]; });
        corrige = true;
        zones.forEach(function (z) {
          const bon = v[z.id] || '', c = rang(bon);
          poserClasse(z, bon ? (bon === z.valeur ? 'bon' : 'corrige') + (c ? ' zone-c' + c : '') : z.valeur ? 'refuse' : '');
          if (z.motif) z.motif.setAttribute('style', bon ? 'fill:url(#zone-' + no + '-' + (c || 'bon') + ')' : z.valeur ? 'fill:url(#zone-' + no + '-refus)' : '');
          z.signe.textContent = bon ? c || '✓' : '✗';
          z.valeur = bon;
        });
        montrer();
        if (couleurs || o.muet) return;
        s.noeud.append(h('p', { 'class': 'zone-bilan' }, 'Bonne réponse : ' + nommer(bonnesZones) + '.' + (avant.some(function (z) { return !v[z.id]; }) ? ' Tu avais choisi : ' + nommer(avant) + '.' : '')));
      },
      bloquer: function () { s.bloquer(); zones.forEach(function (z) { z.g.setAttribute('tabindex', '-1'); }); }
    };
  };

  const valeurDe = function (v, q) { return typeof v === 'function' ? v(q) : v; };
  MEP.saisies.zones = function (options, q, changer) {
    return creerFigure(options, valeurDe(options.zones, q), changer, { nom: options.nom || 'zones' });
  };
  MEP.saisies['zones:regions'] = function (options, q, changer) {
    const liste = MEP.regions(options).map(function (r, i) {
      return { id: r.id, forme: ['anneau', r.contour, r.trous], etiquette: options.nommer ? options.nommer(r) : 'région ' + (i + 1), dessin: false };
    });
    const cadre = cadreDe(options);
    return creerFigure(options, liste, changer, { nom: options.nom || 'regions', libre: true, muet: !options.nommer, avant: function (svg) {
      const g = MEP.svg('g', { 'class': 'zone-lignes' }, svg), trait = function (l, style) { if (l) MEP.svg('path', { 'class': 'trait' + (style ? ' zone-' + style : ''), d: 'M' + l[0].join(' ') + 'L' + l[1].join(' ') }, g); };
      (options.droites || []).forEach(function (d) { trait(couper(d[0], d[1], cadre), d[2]); });
      (options.segments || []).forEach(function (d) { trait(d, d[2]); });
      (options.cercles || []).forEach(function (d) { MEP.svg('circle', { 'class': 'trait' + (d[2] ? ' zone-' + d[2] : ''), cx: d[0][0], cy: d[0][1], r: d[1] }, g); });
    } });
  };
  MEP.saisies.zones.gestes = MEP.saisies['zones:regions'].gestes = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
