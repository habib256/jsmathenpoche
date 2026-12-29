/*
 * 5G6patrons.js — associer un prisme ou un cylindre et son patron, avec la règle (5G6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « instruments » et « solides ». Longueurs en centimètres ; 30 unités de la feuille pour 1 cm.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const U = 30;
  const dist = function (a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); };
  const cm = function (n) { return String(Math.round(n * 10) / 10).replace('.', ',') + ' cm'; };
  const plusBas = function (l, f) { return l.reduce(function (m, p) { return Math.min(m, f(p)); }, Infinity); };

  const Q = MEP.patrons5 = {
    cm: cm,
    // base : contour dans le sens inverse des aiguilles d'une montre, premier côté horizontal ; ou rayon.
    // fausse : une base qui ne convient pas ; large : [rang d'un côté, largeur fausse].
    SOLIDES: [
      { nom: 'prisme', base: [[0, 0], [3, 0], [1.5, 2]], h: 3, fausse: [[0, 0], [3, 0], [1.5, 3]], large: [2, 1.5], autreH: 4 },
      { nom: 'prisme', base: [[0, 0], [3, 0], [0, 2]], h: 4, fausse: [[0, 0], [3, 0], [0, 3.2]], large: [2, 3], autreH: 3 },
      { nom: 'cylindre', rayon: 1, h: 4, fausse: 1.5, longueur: 4.5, autreH: 3 },
      { nom: 'cylindre', rayon: 1.25, h: 2.5, fausse: .75, longueur: 5, autreH: 3.5 },
      { nom: 'pavé droit', base: [[0, 0], [3, 0], [3, 1.5], [0, 1.5]], h: 4, fausse: [[0, 0], [3, 0], [3, 2.5], [0, 2.5]], large: [2, 2], autreH: 3 },
      { nom: 'pavé droit', base: [[0, 0], [2, 0], [2, 2.5], [0, 2.5]], h: 3, fausse: [[0, 0], [2, 0], [2, 1.5], [0, 1.5]], large: [3, 1.5], autreH: 4 },
      { nom: 'prisme', base: [[0, 0], [3, 0], [2, 1.5], [1, 1.5]], h: 3, fausse: [[0, 0], [3, 0], [2, 2.5], [1, 2.5]], large: [2, 2], autreH: 4 },
      { nom: 'prisme', base: [[0, 0], [2, 0], [2, 1.5], [1, 2.5], [0, 1.5]], h: 4, fausse: [[0, 0], [2, 0], [2, .5], [1, 1.5], [0, .5]], large: [4, .7], autreH: 3 }
    ],
    cotes: function (base) { return base.map(function (p, i) { return dist(p, base[(i + 1) % base.length]); }); },

    /* ---------- Patron : liste de contours, y vers le bas, en centimètres ---------- */

    // k : disposition (0, 1, 2). defaut : '', 'base', 'largeur', 'hauteur' ou 'cote' (les deux bases du même côté).
    patron: function (s, k, defaut) {
      const h = defaut === 'hauteur' ? s.autreH : s.h, pieces = [];
      const rect = function (x, y, l, t) { return [[x, y], [x + l, y], [x + l, y + t], [x, y + t]]; };
      let repere;
      if (s.rayon) {
        const L = defaut === 'largeur' ? s.longueur : 2 * Math.PI * s.rayon, r = defaut === 'base' ? s.fausse : s.rayon, c = [[L / 2, L / 2], [L / 4, L * .7], [r + .2, L - r - .2]][k];
        const disque = function (x, y) { const l = []; for (let a = 0; a < 360; a += 5) l.push([x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)]); l.disque = [x, y, r]; return l; };
        pieces.push(rect(0, 0, L, h), defaut === 'cote' ? disque(r + .2, h + r) : disque(c[0], -r), disque(defaut === 'cote' ? L - r - .2 : c[1], h + r));
        repere = { base: [[c[0] - r, -r], [c[0] + r, -r]], hauteur: [[0, 0], [0, h]], tour: [[0, h], [L, h]] };
      } else {
        const n = s.base.length, w = Q.cotes(s.base), base = defaut === 'base' ? s.fausse : s.base, x = [0];
        if (defaut === 'largeur') w[s.large[0]] = s.large[1];
        w.forEach(function (l, i) { x.push(x[i] + l); });
        // La base posée sur son côté i, au-dessus (sens -1) ou au-dessous (sens 1) de la bande.
        const poser = function (i, sens) {
          const a = base[i], b = base[(i + 1) % n], l = dist(a, b), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], y = sens < 0 ? 0 : h;
          return base.map(function (p) { const d = [p[0] - a[0], p[1] - a[1]]; return [x[i] + d[0] * u[0] + d[1] * u[1], y + sens * (d[1] * u[0] - d[0] * u[1])]; });
        };
        const haut = defaut === 'cote' ? poser(n === 5 ? 4 : 2, 1) : poser(0, -1), bas = poser(k === 1 && defaut !== 'cote' ? 1 : 0, 1), garder = k === 2 && defaut !== 'largeur' && defaut !== 'cote' ? n - 1 : n;
        for (let i = 0; i < garder; i++) pieces.push(rect(x[i], 0, w[i], h));
        if (garder < n) { // la dernière face latérale est portée par la base du haut
          const a = haut[n - 1], b = haut[0], l = dist(a, b), v = [(b[1] - a[1]) / l * h, -(b[0] - a[0]) / l * h], m = haut.reduce(function (t, p) { return [t[0] + p[0] / n, t[1] + p[1] / n]; }, [0, 0]);
          const sens = (a[0] - m[0]) * v[0] + (a[1] - m[1]) * v[1] > 0 ? 1 : -1;
          pieces.push([a, b, [b[0] + sens * v[0], b[1] + sens * v[1]], [a[0] + sens * v[0], a[1] + sens * v[1]]]);
        }
        pieces.push(haut, bas);
        repere = { base: [[0, 0], [w[0], 0]], hauteur: [[0, 0], [0, h]] };
      }
      return { pieces: pieces, repere: repere };
    },
    // Tourne d'un quart de tour (facultatif) et centre dans le cadre [x, y, largeur, hauteur] de la feuille.
    placer: function (p, cadre, quart) {
      const t = function (q) { return quart ? [-q[1], q[0]] : q; }, l = p.pieces.map(function (c) { return c.map(t); }), tous = [].concat.apply([], l);
      const b = [plusBas(tous, function (q) { return q[0]; }), plusBas(tous, function (q) { return q[1]; }), -plusBas(tous, function (q) { return -q[0]; }), -plusBas(tous, function (q) { return -q[1]; })];
      const x = cadre[0] + (cadre[2] - U * (b[2] - b[0])) / 2 - U * b[0], y = cadre[1] + (cadre[3] - U * (b[3] - b[1])) / 2 - U * b[1], e = function (q) { return [x + U * q[0], y + U * q[1]]; };
      const r = {};
      Object.keys(p.repere).forEach(function (k) { r[k] = p.repere[k].map(function (q) { return e(t(q)); }); });
      return { pieces: l.map(function (c) { return c.map(e); }), repere: r, taille: [U * (b[2] - b[0]), U * (b[3] - b[1])] };
    },
    dessinerPatron: function (g, p) {
      p.pieces.forEach(function (c) { MEP.svg('path', { d: 'M' + c.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + 'Z', style: 'fill:#eaf2fa;stroke:#1c2733;stroke-width:2.2;stroke-linejoin:round' }, g); });
    },

    /* ---------- Solide : la base est devant, en vraie grandeur ; les fuyantes sont deux fois plus courtes ---------- */

    // Place les points sans dessiner : { base: [a, b], fuyante: [a, b] } à l'écran.
    // Les fuyantes montent vers la droite (angle 45 ou 30) ou vers la gauche (135).
    geometrie: function (s, cadre, angle) {
      const a = (angle || 45) * Math.PI / 180, f = [s.h / 2 * Math.cos(a), s.h / 2 * Math.sin(a)], r = s.rayon, base = r ? [[-r, -r], [r, -r], [r, r], [-r, r]] : s.base;
      const tous = base.concat(base.map(function (p) { return [p[0] + f[0], p[1] + f[1]]; }));
      const x0 = plusBas(tous, function (p) { return p[0]; }), x1 = -plusBas(tous, function (p) { return -p[0]; }), y0 = plusBas(tous, function (p) { return p[1]; }), y1 = -plusBas(tous, function (p) { return -p[1]; });
      const e = function (p) { return [cadre[0] + cadre[2] / 2 + U * (p[0] - (x0 + x1) / 2), cadre[1] + cadre[3] / 2 - U * (p[1] - (y0 + y1) / 2)]; };
      const d = r ? [r * Math.cos(a - Math.PI / 2), r * Math.sin(a - Math.PI / 2)] : f[0] > 0 ? s.base[1] : s.base[0]; // départ d'une fuyante au bord du dessin
      return { ecran: e, f: f, base: (r ? [[-r, 0], [r, 0]] : [s.base[0], s.base[1]]).map(e), fuyante: [d, [d[0] + f[0], d[1] + f[1]]].map(e) };
    },
    dessinerSolide: function (g, s, cadre, angle) {
      const G = Q.geometrie(s, cadre, angle), e = G.ecran, f = G.f;
      const t = function (l, cache, ferme) { MEP.svg('path', { d: 'M' + l.map(function (p) { const q = e(p); return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + (ferme ? 'Z' : ''), style: 'fill:none;stroke:#1c2733;stroke-linejoin:round;stroke-width:' + (cache ? '1.8;stroke-dasharray:7 5' : '2.4') }, g); };
      const plein = function (l) { MEP.svg('path', { d: 'M' + l.map(function (p) { return e(p).map(function (v) { return v.toFixed(1); }).join(' '); }).join('L') + 'Z', style: 'fill:#eaf2fa;stroke:#eaf2fa;stroke-width:1' }, g); };
      const loin = function (p) { return [p[0] + f[0], p[1] + f[1]]; };
      if (s.rayon) {
        const r = s.rayon, a = Math.atan2(f[1], f[0]) * 180 / Math.PI, arc = function (de, vers) { const l = []; for (let k = 0; k <= 60; k++) { const b = (de + (vers - de) * k / 60) * Math.PI / 180; l.push([r * Math.cos(b), r * Math.sin(b)]); } return l; };
        const dehors = arc(a - 90, a + 90).map(loin);
        plein(arc(a + 90, a + 270).concat(dehors));
        t(arc(0, 360)); t(dehors); t(arc(a + 90, a + 270).map(loin), true);
        [a - 90, a + 90].forEach(function (b) { const p = arc(b, b)[0]; t([p, loin(p)]); });
        return G;
      }
      const n = s.base.length, visible = s.base.map(function (p, i) { const q = s.base[(i + 1) % n]; return (q[1] - p[1]) * f[0] - (q[0] - p[0]) * f[1] > 1e-9; }); // face latérale vue
      s.base.forEach(function (p, i) { if (visible[i]) plein([p, s.base[(i + 1) % n], loin(s.base[(i + 1) % n]), loin(p)]); });
      plein(s.base);
      s.base.forEach(function (p, i) { const q = s.base[(i + 1) % n]; if (!visible[i]) t([p, q].map(loin), true); if (!visible[i] && !visible[(i + n - 1) % n]) t([p, loin(p)], true); });
      s.base.forEach(function (p, i) { const q = s.base[(i + 1) % n]; if (visible[i]) t([p, q].map(loin)); if (visible[i] || visible[(i + n - 1) % n]) t([p, loin(p)]); });
      t(s.base, false, true);
      return G;
    },
    // Un solide voisin, qui n'a pas le même patron.
    autre: function (s, v) { // v : 0 plus court, 1 plus long, 2 base plus grande, 3 base plus grande et plus court
      const k = v > 1 ? 1.3 : 1, h = v === 0 || v === 3 ? s.h - 1 : v === 1 ? s.h + 1.5 : s.h;
      return s.rayon ? { nom: s.nom, rayon: s.rayon * k, h: h } : { nom: s.nom, base: s.base.map(function (p) { return [p[0] * k, p[1] * k]; }), h: h };
    },

    /* ---------- Textes ---------- */

    note: 'Tu peux mesurer avec la règle. La base dessinée devant est en vraie grandeur ; les arêtes fuyantes, penchées, sont dessinées deux fois plus courtes.',
    noteCylindre: 'Tu peux mesurer avec la règle. Le disque dessiné devant est en vraie grandeur ; la hauteur, penchée, est dessinée deux fois plus courte.',
    explication: function (s) {
      const h = 'la hauteur, ' + cm(s.h);
      return s.rayon ? 'Sur le patron de ce cylindre, les deux disques ont pour diamètre ' + cm(2 * s.rayon) + '. Le rectangle a pour côtés ' + h + ', et le périmètre du disque, 2 × π × r, environ ' + cm(2 * Math.PI * s.rayon) + '.'
        : 'Sur le patron de ce ' + s.nom + ', les deux bases ont les mêmes mesures que la base dessinée devant. Les faces latérales sont des rectangles : un côté mesure ' + h + ', et l’autre est égal au côté de la base qu’il touche.';
    },
    pourquoi: function (s, defaut) {
      if (defaut === 'cote') return 'Sur l’autre dessin, les deux bases sont du même côté : une fois plié, le solide reste ouvert en face.';
      if (defaut === 'hauteur') return 'Sur l’autre dessin, la hauteur mesure ' + cm(s.autreH) + ' : elle ne convient pas.';
      if (s.rayon) return defaut === 'base' ? 'Sur l’autre dessin, les disques ont pour diamètre ' + cm(2 * s.fausse) + ' : ils ne conviennent pas.' : 'Sur l’autre dessin, le rectangle est long de ' + cm(s.longueur) + ' : il ne fait pas le tour du disque.';
      return defaut === 'base' ? 'Sur l’autre dessin, les bases n’ont pas les bonnes mesures : des côtés qui doivent se toucher n’ont pas la même longueur.' : 'Sur l’autre dessin, une face latérale est large de ' + cm(s.large[1]) + ' au lieu de ' + cm(Q.cotes(s.base)[s.large[0]]) + '.';
    },
    pose: function (s) { return { regle: { x: s[0][0], y: s[0][1], rotation: MEP.geo.cap(s[0], s[1]) } }; },
    etapes: function (s, G, p) {
      const b = dist(G.base[0], G.base[1]) / U, l = [
        { texte: 'La base dessinée devant est en vraie grandeur : on mesure ' + cm(b) + (s.rayon ? ' pour son diamètre.' : ' pour ce côté.'), instruments: Q.pose(G.base) },
        { texte: 'Sur une fuyante, on mesure ' + cm(s.h / 2) + ' : la hauteur est en réalité le double, ' + cm(s.h) + '.', instruments: Q.pose(G.fuyante) },
        { texte: 'Sur le patron, on retrouve ' + cm(b) + (s.rayon ? ' pour le diamètre des disques.' : ' pour ce côté.'), instruments: Q.pose(p.repere.base) },
        { texte: 'On retrouve aussi la hauteur, ' + cm(s.h) + '.', instruments: Q.pose(p.repere.hauteur) }
      ];
      if (s.rayon) l.push({ texte: 'L’autre côté du rectangle mesure environ ' + cm(2 * Math.PI * s.rayon) + ' : c’est le périmètre du disque.', instruments: Q.pose(p.repere.tour) });
      return l;
    },
    plan: function (zone, largeur, hauteur, dessiner, etapes) {
      const plan = MEP.creerPlan(zone, { outils: ['regle'], modes: [], largeur: largeur, hauteur: hauteur, objets: [] });
      dessiner(MEP.svg('g', {}, zone.querySelector('.calque-donnees')));
      return { lire: function (choix) { return { choix: choix, plan: plan.lire() }; }, corriger: function () { plan.animer(etapes()); }, bloquer: plan.bloquer };
    },
    nommer: function (g, x, y, nom) { MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em' }, g, nom); },
    aide: function (zone, fin) {
      const svg = MEP.svg('svg', { viewBox: '0 0 460 270', 'class': 'schema', role: 'img', 'aria-label': 'Un prisme droit à base en trapèze rectangle, puis son patron' }), s = { nom: 'prisme', base: [[0, 0], [2.5, 0], [1.5, 1.5], [0, 1.5]], h: 3 };
      zone.append(svg);
      Q.dessinerSolide(svg, s, [5, 40, 130, 190]);
      Q.dessinerPatron(svg, Q.placer(Q.patron(s, 0, ''), [150, 10, 300, 250]));
      zone.append(MEP.html('ul', {}, ['Le patron d’un prisme droit est formé de deux bases superposables et d’un rectangle pour chaque côté de la base.', 'Tous les rectangles ont un côté égal à la hauteur du prisme. L’autre côté est égal au côté de la base qu’il touche une fois plié.',
        'Le patron d’un cylindre est formé de deux disques et d’un rectangle. Un côté du rectangle est la hauteur ; l’autre est le périmètre du disque, 2 × π × r (un peu plus de 3 fois le diamètre).', 'La base dessinée devant est en vraie grandeur. Sur une arête fuyante, prends le double de ce que tu mesures.', fin].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
