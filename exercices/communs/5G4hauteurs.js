/*
 * 5G4hauteurs.js — toucher une hauteur ou une base : ce que partagent 5G4s1ex3 et 5G4s1ex4
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Feuille de 720 × 420, y vers le bas. Les droites (d1), (d2)… portent les hauteurs ; les zones ont des noms fixes (A, B, C, D), les lettres affichées sont tirées.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const BAS = 392; // les noms des droites sont écrits sur cette ligne
  const dist = function (a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); };

  const H = MEP.hauteurs5 = {
    BAS: BAS,
    pied: function (s, u, v) { const x = v[0] - u[0], y = v[1] - u[1], t = ((s[0] - u[0]) * x + (s[1] - u[1]) * y) / (x * x + y * y); return [u[0] + t * x, u[1] + t * y]; },
    dans: function (p) { return p[0] >= 25 && p[0] <= 695 && p[1] >= 25 && p[1] <= 370; },
    // Point d'une droite sur la ligne du bas ; null si la droite est horizontale.
    enBas: function (a, b) { return Math.abs(b[1] - a[1]) < 1 ? null : a[0] + (BAS - a[1]) * (b[0] - a[0]) / (b[1] - a[1]); },
    // Place d'une lettre près de p : la plus éloignée des traits [a, b] et des points à éviter (codages d'angle droit).
    placer: function (p, traits, points) {
      const loin = function (c, a, b) { const x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((c[0] - a[0]) * x + (c[1] - a[1]) * y) / (x * x + y * y))); return dist(c, [a[0] + t * x, a[1] + t * y]); };
      let mieux = -Infinity, choix = p;
      [22, 26, 30].forEach(function (r) {
        for (let d = 0; d < 360; d += 10) {
          const c = [p[0] + r * Math.cos(d * Math.PI / 180), p[1] + r * Math.sin(d * Math.PI / 180)];
          const note = Math.min.apply(null, [20].concat(traits.map(function (t) { return loin(c, t[0], t[1]); }), points.map(function (q) { return dist(c, q) - 12; }))) - r / 20;
          if (note > mieux + .01) { mieux = note; choix = c; }
        }
      });
      return choix;
    },
    // o : { points: {A: p}, noms: {A: 'K'}, cotes: ['AB'], droites: [{ id, s, p, base: [u, v], nom, segment }] } ; base : la hauteur [sp] est relative au côté [uv].
    saisie: function (o) {
      const P = o.points, zones = [];
      o.droites.forEach(function (d) { zones.push({ id: d.id, forme: [d.segment ? 'segment' : 'droite', d.s, d.p], etiquette: d.dire, dessin: false }); });
      o.cotes.forEach(function (c) { zones.push({ id: c, forme: ['segment', P[c[0]], P[c[1]]], etiquette: 'segment ' + H.segment(o, c) }); });
      return { type: 'zones', nombre: 1, largeur: 720, hauteur: 420, zones: zones, fond: function (svg) { H.fond(svg, o); }, dessus: function (g) { H.dessus(g, o); } };
    },
    segment: function (o, c) { return '[' + o.noms[c[0]] + o.noms[c[1]] + ']'; },
    fond: function (svg, o) {
      const g = MEP.svg('g', {}, svg), trait = function (a, b, style) { MEP.svg('path', { 'class': 'trait', style: style, d: 'M' + a.map(function (n) { return n.toFixed(1); }).join(' ') + 'L' + b.map(function (n) { return n.toFixed(1); }).join(' ') }, g); };
      o.droites.forEach(function (d) {
        const l = dist(d.s, d.p), u = [(d.p[0] - d.s[0]) / l, (d.p[1] - d.s[1]) / l], long = d.segment ? 0 : 900;
        trait([d.s[0] - long * u[0], d.s[1] - long * u[1]], [d.p[0] + long * u[0], d.p[1] + long * u[1]], 'stroke:#0b4f9e;stroke-width:2.2' + (d.segment ? '' : ';stroke-dasharray:9 5'));
        if (!d.base) return;
        const a = d.base[0], b = d.base[1];
        if (dist(d.p, a) + dist(d.p, b) > dist(a, b) + 1) trait(dist(d.p, a) < dist(d.p, b) ? a : b, d.p, 'stroke-width:1.6;stroke-dasharray:3 5');
        MEP.aires.droit(g, d.p, d.s, dist(d.p, a) > dist(d.p, b) ? a : b, 13);
      });
      (o.droits || []).forEach(function (a) { MEP.aires.droit(g, a[0], a[1], a[2], 13); });
    },
    dessus: function (g, o) {
      const traits = o.cotes.map(function (c) { return [o.points[c[0]], o.points[c[1]]]; }), codages = [];
      o.droites.forEach(function (d) {
        const l = dist(d.s, d.p), u = [(d.p[0] - d.s[0]) / l, (d.p[1] - d.s[1]) / l], long = d.segment ? 0 : 900;
        traits.push([[d.s[0] - long * u[0], d.s[1] - long * u[1]], [d.p[0] + long * u[0], d.p[1] + long * u[1]]]);
        if (!d.base) return;
        const a = d.base[0], b = d.base[1], loin = dist(d.p, a) > dist(d.p, b) ? a : b, k = dist(d.p, loin);
        if (dist(d.p, a) + dist(d.p, b) > dist(a, b) + 1) traits.push([loin === a ? b : a, d.p]);
        codages.push([d.p[0] + 7 * ((loin[0] - d.p[0]) / k - u[0]), d.p[1] + 7 * ((loin[1] - d.p[1]) / k - u[1])]);
      });
      Object.keys(o.points).forEach(function (n) {
        const q = H.placer(o.points[n], traits, codages);
        MEP.lettre(q[0], q[1], o.noms[n], g);
      });
      o.droites.forEach(function (d) {
        if (!d.nom) return;
        MEP.svg('text', { 'class': 'halo-blanc', x: H.enBas(d.s, d.p), y: BAS, dy: '.35em', style: 'font-size:20px;font-weight:bold;fill:#0b4f9e' }, g, '(' + d.nom + ')');
      });
    },
    // bonnes : zones acceptées. Un côté à la place d'une hauteur, ou l'inverse, a son message.
    verifier: function (r, bonnes) {
      const code = MEP.comparerZones(r, bonnes.map(function (b) { return [b]; }));
      if (code !== 'faux') return code;
      const droite = function (z) { return /^[a-z]/.test(z); };
      return droite(r.zones) === droite(bonnes[0]) ? 'faux' : droite(r.zones) ? 'droite' : 'cote';
    },
    remarques: { vide: 'Il faut toucher un élément de la figure !' },
    messages: { cote: 'Tu as touché un côté alors que l’on demande une hauteur !', droite: 'Tu as touché une hauteur alors que l’on demande un côté !' }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
