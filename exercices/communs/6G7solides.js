/*
 * 6G7solides.js — solides en perspective cavalière, cubes empilés, segments à choisir (6G7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « figures ». Repère d'un solide : x vers la droite, y vers le fond, z vers le haut.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const EPS = 1e-6;
  const milieu = function (a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); };
  const croise = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  const scalaire = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  const moins = function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
  const dansPolygone = function (p, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  };
  const distance = MEP.distanceSegment = function (p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  };

  const S = MEP.solides = {
    /* ---------- Solides : { sommets: [[x, y, z], …], faces: [[rangs dans l'ordre], …] } ---------- */

    // Pavé : 0 1 2 3 devant (haut gauche, haut droite, bas droite, bas gauche), 4 5 6 7 derrière.
    pave: function (l, p, h) {
      return { sommets: [[0, 0, h], [l, 0, h], [l, 0, 0], [0, 0, 0], [0, p, h], [l, p, h], [l, p, 0], [0, p, 0]],
        faces: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
    },
    // Prisme : base = liste de points [u, v] ; debout, la base est horizontale ; sinon elle est de face.
    // decalage : déplace la seconde base (solide penché). Rangs : 0 à n-1 pour une base, n à 2n-1 pour l'autre.
    prisme: function (base, hauteur, debout, decalage) {
      const n = base.length, d = decalage || [0, 0], s = [], f = [[], []], place = function (u, v, h) { return debout ? [u, v, h] : [u, h, v]; };
      [debout ? hauteur : 0, debout ? 0 : hauteur].forEach(function (h, k) { base.forEach(function (p) { s.push(place(p[0] + (k ? d[0] : 0), p[1] + (k ? d[1] : 0), h)); }); });
      base.forEach(function (p, i) { const j = (i + 1) % n; f[0].push(i); f[1].push(n + i); f.push([i, j, n + j, n + i]); });
      return { sommets: s, faces: f };
    },
    // Pyramide : base horizontale, rangs 0 à n-1 ; sommet : rang n.
    pyramide: function (base, sommet) {
      const n = base.length, f = [base.map(function (p, i) { return i; })];
      base.forEach(function (p, i) { f.push([i, (i + 1) % n, n]); });
      return { sommets: base.map(function (p) { return [p[0], p[1], 0]; }).concat([sommet]), faces: f };
    },
    aretes: function (solide) {
      const vues = {}, r = [];
      solide.faces.forEach(function (f) {
        f.forEach(function (a, i) { const b = f[(i + 1) % f.length], cle = Math.min(a, b) + '-' + Math.max(a, b); if (!vues[cle]) { vues[cle] = true; r.push([a, b]); } });
      });
      return r;
    },

    /* ---------- Perspective cavalière ---------- */

    // vue : { e: échelle, k: rapport des fuyantes, a: leur angle, x, y: place de l'origine }
    vue: function (v) { return Object.assign({ e: 1, k: .5, a: 45, x: 0, y: 0 }, v); },
    // v.iso : vue par un coin, x vers la droite et l'avant, y vers la droite et le fond.
    projeter: function (p, v) {
      if (v.iso) return [v.x + v.e * .866 * (p[0] + p[1]), v.y - v.e * (p[2] + (p[1] - p[0]) / 2)];
      const r = v.a * Math.PI / 180;
      return [v.x + v.e * (p[0] + v.k * Math.cos(r) * p[1]), v.y - v.e * (p[2] + v.k * Math.sin(r) * p[1])];
    },
    versOeil: function (v) { const r = v.a * Math.PI / 180; return [v.k * Math.cos(r), -1, v.k * Math.sin(r)]; },
    // Vue qui fait tenir le solide dans le cadre [x, y, largeur, hauteur].
    cadrer: function (solide, cadre, v) {
      const base = S.vue(Object.assign({}, v, { e: 1, x: 0, y: 0 })), p = solide.sommets.map(function (s) { return S.projeter(s, base); });
      const bornes = [0, 1].map(function (i) { const l = p.map(function (q) { return q[i]; }); return [Math.min.apply(null, l), Math.max.apply(null, l)]; });
      const e = Math.min(cadre[2] / (bornes[0][1] - bornes[0][0]), cadre[3] / (bornes[1][1] - bornes[1][0]), (v || {}).max || Infinity);
      return Object.assign(base, { e: e, x: cadre[0] + cadre[2] / 2 - e * (bornes[0][0] + bornes[0][1]) / 2, y: cadre[1] + cadre[3] / 2 - e * (bornes[1][0] + bornes[1][1]) / 2 });
    },
    // Morceaux d'un segment de l'espace : [{ a, b, cache }], a et b à l'écran.
    morceaux: function (solide, v, A, B) {
      const oeil = S.versOeil(v), a = S.projeter(A, v), b = S.projeter(B, v), t = [0, 1];
      const faces = solide.faces.map(function (f) {
        const p = f.map(function (i) { return solide.sommets[i]; });
        let n = [0, 0, 0];
        p.forEach(function (q, i) { const r = croise(q, p[(i + 1) % p.length]); n = n.map(function (x, k) { return x + r[k]; }); });
        return { p: p[0], n: n, plat: p.map(function (q) { return S.projeter(q, v); }) };
      });
      const dx = b[0] - a[0], dy = b[1] - a[1];
      faces.forEach(function (f) {
        f.plat.forEach(function (c, i) {
          const d = f.plat[(i + 1) % f.plat.length], ex = d[0] - c[0], ey = d[1] - c[1], det = dx * ey - dy * ex;
          if (Math.abs(det) < EPS) return;
          const u = ((c[0] - a[0]) * ey - (c[1] - a[1]) * ex) / det, w = ((c[0] - a[0]) * dy - (c[1] - a[1]) * dx) / det;
          if (u > EPS && u < 1 - EPS && w > -EPS && w < 1 + EPS) t.push(u);
        });
      });
      t.sort(function (x, y) { return x - y; });
      const r = [];
      for (let i = 1; i < t.length; i++) {
        if (t[i] - t[i - 1] < 1e-4) continue;
        const M = milieu(A, B, (t[i] + t[i - 1]) / 2), m = S.projeter(M, v);
        const cache = faces.some(function (f) {
          const q = scalaire(f.n, oeil);
          if (Math.abs(q) < EPS) return false;
          return scalaire(f.n, moins(f.p, M)) / q > 1e-4 && dansPolygone(m, f.plat);
        });
        const dernier = r[r.length - 1];
        if (dernier && dernier.cache === cache) dernier.b = milieu(a, b, t[i]); else r.push({ a: milieu(a, b, t[i - 1]), b: milieu(a, b, t[i]), cache: cache });
      }
      return r;
    },
    trait: function (parent, a, b, cache, style) {
      return MEP.svg('path', { d: 'M' + a.map(S.arrondi).join(' ') + 'L' + b.map(S.arrondi).join(' '), style: 'fill:none;stroke:#1c2733;stroke-linecap:round;stroke-width:' + (cache ? '1.8;stroke-dasharray:7 6' : '2.4') + (style ? ';' + style : '') }, parent);
    },
    arrondi: function (v) { return Math.round(v * 100) / 100; },
    // Dessine le solide. options : lettres (noms des sommets), segments (en plus des arêtes, [[i, j], …]), face, arete, aretes, sommet (mis en évidence).
    // Renvoie les points à l'écran.
    dessiner: function (svg, solide, v, options) {
      const o = options || {}, points = solide.sommets.map(function (s) { return S.projeter(s, v); });
      const segments = S.aretes(solide).concat(o.segments || []), g = MEP.svg('g', {}, svg);
      const forme = function (f, style) { return MEP.svg('path', { d: 'M' + f.map(function (i) { return points[i].map(S.arrondi).join(' '); }).join('L') + 'Z', style: style }, g); };
      solide.faces.forEach(function (f) { forme(f, 'fill:#eaf2fa;stroke:none'); });
      if (o.face) forme(o.face, 'fill:#f3b84b;fill-opacity:.6;stroke:none');
      // En évidence : trait épais, en pointillés là où l'arête est cachée.
      const epais = function (s) { S.morceaux(solide, v, solide.sommets[s[0]], solide.sommets[s[1]]).forEach(function (m) { S.trait(g, m.a, m.b, m.cache, 'stroke:#7f0a0d;stroke-width:6' + (m.cache ? ';stroke-dasharray:9 10' : '')); }); };
      segments.forEach(function (s) { S.morceaux(solide, v, solide.sommets[s[0]], solide.sommets[s[1]]).forEach(function (m) { S.trait(g, m.a, m.b, m.cache); }); });
      if (o.face) o.face.forEach(function (a, i) { epais([a, o.face[(i + 1) % o.face.length]]); });
      (o.aretes || (o.arete ? [o.arete] : [])).forEach(epais);
      if (o.sommet !== undefined) MEP.svg('circle', { cx: points[o.sommet][0], cy: points[o.sommet][1], r: 8, style: 'fill:#7f0a0d' }, g);
      if (o.lettres) S.nommer(g, points, segments, o.lettres);
      return points;
    },
    // Place chaque lettre là où elle est le plus loin des traits et des autres lettres.
    nommer: function (g, points, segments, lettres) {
      const posees = [];
      points.forEach(function (p, i) {
        let mieux = -1, choix = null;
        for (let r = 17; r <= 21; r += 4) for (let d = 0; d < 360; d += 15) {
          const q = MEP.polaire(p[0], p[1], r, d);
          const libre = Math.min.apply(null, segments.map(function (s) { return distance(q, points[s[0]], points[s[1]]); })
            .concat(posees.map(function (l) { return Math.hypot(l[0] - q[0], l[1] - q[1]) - 12; }), points.map(function (z, k) { return k === i ? 99 : Math.hypot(z[0] - q[0], z[1] - q[1]) - 4; })));
          if (libre > mieux + .5) { mieux = libre; choix = q; }
        }
        posees.push(choix);
        const t = MEP.svg('text', { 'class': 'lettre', x: S.arrondi(choix[0]), y: S.arrondi(choix[1]), dy: '.35em', style: 'stroke:#fff;stroke-width:4;paint-order:stroke;font-size:21px' }, g, lettres[i]);
        t.setAttribute('data-sommet', lettres[i]);
      });
    },

    /* ---------- Noms ---------- */

    // Toutes les façons de lire une face : on part de n'importe quel sommet, dans les deux sens.
    nomsFace: function (lettres) {
      const l = typeof lettres === 'string' ? lettres.split('') : lettres, r = [];
      [l, l.slice().reverse()].forEach(function (s) { s.forEach(function (x, i) { r.push(s.slice(i).concat(s.slice(0, i)).join('')); }); });
      return r;
    },
    nomArete: function (a, b) { return a < b ? '[' + a + b + ']' : '[' + b + a + ']'; },
    nomsArete: function (nom) { return [nom, '[' + nom[2] + nom[1] + ']']; },

    /* ---------- Cubes empilés ---------- */

    // Trois faces visibles d'un pavé posé en [x, y, z], de taille [l, p, h].
    boite: function (g, v, place, taille) {
      const p = function (i, j, k) { return S.projeter([place[0] + i * taille[0], place[1] + j * taille[1], place[2] + k * taille[2]], v).map(S.arrondi).join(' '); };
      const c = !v.iso && Math.cos(v.a * Math.PI / 180) < 0 ? 0 : 1; // face de côté visible : à gauche ou à droite
      [[[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1], '#ffffff'], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1], '#dce9f5'], [[c, 0, 0], [c, 1, 0], [c, 1, 1], [c, 0, 1], '#9dbad6']].forEach(function (f) {
        MEP.svg('path', { d: 'M' + f.slice(0, 4).map(function (q) { return p(q[0], q[1], q[2]); }).join('L') + 'Z', style: 'fill:' + f[4] + ';stroke:#1c2733;stroke-width:1.6;stroke-linejoin:round' }, g);
      });
    },
    // boites : [[place, taille], …], dessinées du fond vers l'avant, de bas en haut, et vers le côté visible.
    empiler: function (g, v, boites) {
      const sens = !v.iso && Math.cos(v.a * Math.PI / 180) < 0 ? -1 : 1;
      boites.slice().sort(function (a, b) { return b[0][1] - a[0][1] || a[0][2] - b[0][2] || sens * (a[0][0] - b[0][0]); }).forEach(function (b) { S.boite(g, v, b[0], b[1]); });
    },
    // Cube unité et son nom ; (x, y) : coin en bas à gauche.
    unite: function (g, x, y, e) {
      S.boite(g, S.vue({ e: e, x: x, y: y }), [0, 0, 0], [1, 1, 1]);
      MEP.svg('text', { x: x + e * .7, y: y - e * 1.36 - 14, style: 'font-size:18px' }, g, '1 u.v.');
    },
    // Piles de cubes : hauteurs[rangée, de l'avant vers le fond][colonne, de gauche à droite].
    cubes: function (hauteurs) {
      const r = [];
      hauteurs.forEach(function (l, y) { l.forEach(function (h, x) { for (let z = 0; z < h; z++) r.push([[x, y, z], [1, 1, 1]]); }); });
      return r;
    },

    /* ---------- Segments à choisir : sur le dessin, ou dans la liste de cases ---------- */

    // Segment épaissi et codé : deux petits traits, ou une croix. place : de 0 à 1 le long du segment.
    marquer: function (g, s, style, place, code) {
      const a = s[0], b = s[1];
      S.trait(g, a, b, false, style);
      const m = milieu(a, b, place || .5), t = code === 'croix' ? 'M-6 -6L6 6M6 -6L-6 6' : 'M-3 -8L-3 8M3 -8L3 8';
      MEP.svg('path', { d: t, transform: 'translate(' + m.map(S.arrondi).join(' ') + ') rotate(' + S.arrondi(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI) + ')', style: 'fill:none;stroke:' + (code === 'croix' ? '#7f0a0d' : '#1c2733') + ';stroke-width:2.4' }, g);
    },
    // segments : { nom: [a, b] } à l'écran ; cases : élément du composant « cases », dont les valeurs sont ces noms.
    choisir: function (svg, segments, cases, options) {
      const o = options || {}, calque = MEP.svg('g', { style: 'pointer-events:none' }, svg);
      const entrees = function () { return [].slice.call(cases.querySelectorAll('input')); };
      const marque = function (s, style, code) { S.marquer(calque, s, style, o.code, code); };
      const montrer = function () {
        MEP.vider(calque);
        entrees().forEach(function (e) { if (e.checked) marque(segments[e.value], 'stroke:#d98200;stroke-width:6'); });
      };
      cases.addEventListener('change', montrer);
      let bloque = false;
      svg.segments = segments; // lu par les tests, qui touchent la figure
      svg.style.cursor = 'pointer';
      svg.addEventListener('click', function (e) {
        if (bloque) return;
        const m = svg.getScreenCTM(), p = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d];
        let mieux = 26 / Math.min(1, m.a), choix = null;
        Object.keys(segments).forEach(function (n) { const d = distance(p, segments[n][0], segments[n][1]); if (d < mieux) { mieux = d; choix = n; } });
        entrees().forEach(function (c) { if (c.value === choix) { c.checked = !c.checked; c.dispatchEvent(new Event('change', { bubbles: true })); } });
      });
      return {
        corriger: function (bonnes) {
          MEP.vider(calque);
          entrees().forEach(function (e) {
            if (bonnes.indexOf(e.value) >= 0) marque(segments[e.value], 'stroke:#1d6b32;stroke-width:6');
            else if (e.checked) marque(segments[e.value], 'stroke:#7f0a0d;stroke-width:4;stroke-dasharray:3 7', 'croix');
          });
        },
        bloquer: function () { bloque = true; svg.style.cursor = ''; }
      };
    },
    // Liste de cases, dans l'ordre alphabétique des noms.
    listeCases: function (noms, colonnes) { return { type: 'cases', colonnes: colonnes || 4, choix: noms.map(function (n) { return [n, n]; }) }; },
    // Compare une sélection aux segments attendus : { bonnes, fausses, manque }.
    compter: function (choisis, attendus) {
      const bonnes = choisis.filter(function (n) { return attendus.indexOf(n) >= 0; }).length;
      return { bonnes: bonnes, fausses: choisis.length - bonnes, manque: attendus.length - bonnes };
    },
    nombre: function (n) { return ['Aucun', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze'][n] || String(n); },
    // Dessin vide, prêt à recevoir une figure.
    feuille: function (zone, l, h, titre, classe) { return MEP.svg('svg', Object.assign({ viewBox: '0 0 ' + l + ' ' + h, role: 'img', 'aria-label': titre }, classe ? { 'class': classe } : {}), zone); },
    puces: function (zone, liste) { zone.append(MEP.html('ul', {}, liste.map(function (t) { return MEP.html('li', {}, t); }))); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
