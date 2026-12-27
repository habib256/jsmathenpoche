/*
 * 6G8aires.js — aires et périmètres : ce que partagent les exercices du chapitre 6G8
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « exercices/communs/numeration » et « exercices/communs/6N1decimaux ».
// Les figures sur quadrillage ont aussi besoin de « quadrillage » ; les figures à mesurer, d'« instruments » (30 unités = 1 cm).
(function (racine) {
  'use strict';
  const MEP = racine.MEP, D = MEP.decimaux;
  const BLANC = String.fromCharCode(160);
  const N = function (n) { return MEP.nb(n); };

  const A = MEP.aires = {
    MODULES: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    TOUCHES: '1234567890, '.split(''),
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    texte: function (n) { return N(n).texte(); },
    p: function (contenu, classe) { return MEP.html('p', classe ? { 'class': classe } : {}, contenu); },
    liste: function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, t); })); },
    // Code de lecture ('vide', 'ecriture', 'zeros'), ou 'juste', ou le nom du piège reconnu, ou 'faux'. pieges : [[valeur, code], …]
    verifier: function (reponse, attendu, pieges) {
      const lu = D.lire(reponse);
      if (lu.code) return lu.code;
      if (lu.valeur.egale(attendu)) return 'juste';
      const p = (pieges || []).filter(function (x) { return lu.valeur.egale(x[0]); })[0];
      return p ? p[1] : 'faux';
    },
    // Cas de test communs : écritures refusées, pièges qui ne donnent pas la bonne réponse, et une valeur fausse.
    exemples: function (attendu, pieges) {
      const vus = [N(attendu)], l = D.malEcrits(attendu);
      (pieges || []).forEach(function (p) {
        if (!vus.some(function (v) { return v.egale(p[0]); })) l.push([MEP.saisi(p[0]), p[1]]);
        vus.push(N(p[0]));
      });
      return l.concat([[MEP.saisi(N(attendu).plus(1000)), 'faux']]);
    },

    /* ---------- Figures faites de carreaux ---------- */

    // n carreaux qui se touchent par un côté, sans trou, dans large × haut cases. Chaque carreau est tiré, comme dans
    // l'original, parmi tous ceux qui touchent la figure. Le coin en haut à gauche est ramené en (0, 0).
    polyomino: function (alea, n, large, haut) {
      const domaine = large > 9 ? 21 : large;
      for (;;) {
        const pris = {}, bord = {}, l = [];
        const ajouter = function (x, y) {
          pris[x + ';' + y] = true; l.push([x, y]); delete bord[x + ';' + y];
          [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].forEach(function (c) { if (c[0] >= 0 && c[1] >= 0 && c[0] < domaine && c[1] < haut && !pris[c.join(';')]) bord[c.join(';')] = c; });
        };
        ajouter(alea.entier(0, domaine - 1), alea.entier(0, haut - 1));
        while (l.length < n) ajouter.apply(null, bord[alea.un(Object.keys(bord))]);
        const x0 = Math.min.apply(null, l.map(function (c) { return c[0]; })), y0 = Math.min.apply(null, l.map(function (c) { return c[1]; }));
        const r = l.map(function (c) { return [c[0] - x0, c[1] - y0]; }).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; });
        if (A.taille(r)[0] <= large && A.contours(r).length === 1 && A.sansTrou(r)) return r;
      }
    },
    taille: function (cases) { return [0, 1].map(function (i) { return Math.max.apply(null, cases.map(function (c) { return c[i]; })) + 1; }); },
    sansTrou: function (cases) { // on peut aller partout autour de la figure sans la traverser
      const t = A.taille(cases), vus = {}, file = [[-1, -1]];
      cases.forEach(function (c) { vus[c.join(';')] = true; });
      vus['-1;-1'] = true;
      let dehors = 0;
      while (file.length) {
        const c = file.pop();
        dehors++;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
          const v = [c[0] + d[0], c[1] + d[1]], k = v.join(';');
          if (v[0] < -1 || v[1] < -1 || v[0] > t[0] || v[1] > t[1] || vus[k]) return;
          vus[k] = true;
          file.push(v);
        });
      }
      return dehors === (t[0] + 2) * (t[1] + 2) - cases.length;
    },
    // Contours : listes de nœuds, d'une unité en une unité, dans le sens des aiguilles d'une montre.
    contours: function (cases) {
      const pris = {}, suite = {}, r = [];
      cases.forEach(function (c) { pris[c.join(';')] = true; });
      cases.forEach(function (c) {
        const x = c[0], y = c[1], s = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], v = [[x, y - 1], [x + 1, y], [x, y + 1], [x - 1, y]];
        v.forEach(function (w, i) { if (!pris[w.join(';')]) (suite[s[i].join(';')] = suite[s[i].join(';')] || []).push(s[(i + 1) % 4]); });
      });
      Object.keys(suite).forEach(function (k) {
        while (suite[k].length) {
          const boucle = [];
          for (let c = k; suite[c] && suite[c].length;) { const q = suite[c].pop(); boucle.push(c.split(';').map(Number)); c = q.join(';'); }
          r.push(boucle);
        }
      });
      return r;
    },
    perimetre: function (cases) { return A.contours(cases).reduce(function (s, b) { return s + b.length; }, 0); },
    // Côtés horizontaux et côtés verticaux du contour.
    cotes: function (cases) {
      const b = A.contours(cases)[0], h = b.filter(function (p, i) { return p[1] === b[(i + 1) % b.length][1]; }).length;
      return [h, b.length - h];
    },
    rangees: function (cases) { // nombre de carreaux par rangée, de haut en bas
      const r = [];
      cases.forEach(function (c) { r[c[1]] = (r[c[1]] || 0) + 1; });
      return r;
    },
    parRangees: function (cases) { // « 3 + 4 + 2 = 9 »
      const r = A.rangees(cases);
      return r.join(' + ') + (r.length > 1 ? ' = ' + cases.length : '');
    },
    rectangle: function (large, haut) {
      const l = [];
      for (let y = 0; y < haut; y++) for (let x = 0; x < large; x++) l.push([x, y]);
      return l;
    },

    /* ---------- Dessin sur quadrillage ---------- */

    // o : { colonnes, lignes, pasX, pasY, formes: [points] ou cases, trous: [points], gauche: colonnes réservées à l'unité, titre, unites(groupe, place) }
    // Une forme est une liste de nœuds. Les formes gardent leurs positions relatives ; l'ensemble est centré.
    quadriller: function (zone, o) {
      const formes = o.formes || A.contours(o.cases), tous = [].concat.apply([], formes), g = o.gauche === undefined ? 3 : o.gauche;
      const borne = function (f, i) { return f.apply(null, tous.map(function (p) { return p[i]; })); };
      const x0 = Math.floor(borne(Math.min, 0)), y0 = Math.floor(borne(Math.min, 1)), w = Math.ceil(borne(Math.max, 0)) - x0, h = Math.ceil(borne(Math.max, 1)) - y0;
      const dx = g + Math.floor((o.colonnes - g - w) / 2) - x0, dy = Math.floor((o.lignes - h) / 2) - y0;
      let groupe;
      const d = MEP.dessinerQuadrillage(zone, { colonnes: o.colonnes, lignes: o.lignes, pasX: o.pasX, pasY: o.pasY, titre: o.titre, fond: function (parent, place) {
        const ici = function (p) { return place(p[0] + dx, p[1] + dy).join(' '); };
        const trous = (o.trous || []).map(function (f) { return 'M' + f.map(ici).join('L') + 'Z'; }).join('');
        formes.forEach(function (f) {
          MEP.svg('path', { 'class': 'coloriee', 'fill-rule': 'evenodd', style: 'fill-opacity:.6;stroke:#1c2733;stroke-width:3;stroke-linejoin:round', d: 'M' + f.map(ici).join('L') + 'Z' + trous }, parent);
        });
        if (o.unites) o.unites(parent, place);
        groupe = parent;
      } });
      return { svg: d.svg, groupe: groupe, place: function (x, y) { return d.place(x + dx, y + dy); } };
    },
    cartouche: function (parent, x, y, texte) { // texte lisible par-dessus les carreaux
      const l = texte.length * 9 + 14;
      MEP.svg('rect', { 'class': 'cartouche', x: x - l / 2, y: y - 13, width: l, height: 26, rx: 5 }, parent);
      MEP.texteSvg(parent, x, y, texte);
    },
    // Unité d'aire : un rectangle de large × haut carreaux, posé en (x, y).
    uniteAire: function (parent, place, x, y, large, haut) {
      const a = place(x, y), b = place(x + large, y + haut);
      MEP.svg('rect', { x: a[0], y: a[1], width: b[0] - a[0], height: b[1] - a[1], style: 'fill:#9cc3ea;stroke:#0b4f9e;stroke-width:3' }, parent);
      A.cartouche(parent, Math.max((a[0] + b[0]) / 2, 62), b[1] + 20, '1 u.a.');
    },
    uniteLongueur: function (parent, place, x, y, long, texte) {
      const a = place(x, y), b = place(x + long, y);
      MEP.svg('path', { style: 'fill:none;stroke:#0b4f9e;stroke-width:5', d: 'M' + a.join(' ') + 'H' + b[0] + 'M' + a[0] + ' ' + (a[1] - 9) + 'v18M' + b[0] + ' ' + (b[1] - 9) + 'v18' }, parent);
      A.cartouche(parent, Math.max((a[0] + b[0]) / 2, 62), a[1] + 26, texte || '1 u.l.');
    },
    // Correction d'un périmètre : le contour, unité par unité, numéroté de cinq en cinq ; pas : longueur d'une unité, en carreaux.
    compterContour: function (dessin, cases, pas) {
      const b = A.contours(cases)[0], k = pas || 1, total = b.length / k;
      b.forEach(function (p, i) {
        if (i % k) return;
        const n = i / k || total, q = dessin.place(p[0], p[1]);
        MEP.svg('circle', { cx: q[0], cy: q[1], r: 4.5, style: 'fill:#1d6b32' }, dessin.groupe);
        if (n % 5 && n !== total) return;
        const av = b[(i - 1 + b.length) % b.length], ap = b[(i + 1) % b.length]; // vers l'extérieur : à gauche du sens de marche
        const vx = (p[1] - av[1]) + (ap[1] - p[1]), vy = (av[0] - p[0]) + (p[0] - ap[0]), l = Math.hypot(vx, vy) || 1;
        const x = q[0] + vx / l * 19, y = q[1] + vy / l * 17;
        MEP.svg('circle', { cx: x, cy: y, r: 11, style: 'fill:#fff;stroke:#1d6b32;stroke-width:1.5' }, dessin.groupe);
        MEP.svg('text', { x: x, y: y, dy: '.35em', style: 'font-size:14px;font-weight:bold' }, dessin.groupe, String(n));
      });
    },
    // Numérote les carreaux d'une petite figure (aides).
    numeroter: function (dessin, cases) { cases.forEach(function (c, i) { const q = dessin.place(c[0] + .5, c[1] + .5); MEP.svg('text', { x: q[0], y: q[1], dy: '.35em', style: 'font-size:15px;font-weight:bold' }, dessin.groupe, String(i + 1)); }); },

    // Carreaux plus petits que l'unité : 'x' (deux dans la largeur), 'y' (deux dans la hauteur) ou 'xy' (quatre).
    fraction: function (mode) {
      const x = mode !== 'y', y = mode !== 'x';
      return { pasX: x ? 26 : 52, pasY: y ? 26 : 52, colonnes: x ? 30 : 15, lignes: y ? 14 : 9, gauche: x ? 6 : 3, par: x && y ? 4 : 2,
        unites: function (g, place) { A.uniteAire(g, place, x ? 2 : 1, y ? 4 : 2, x ? 2 : 1, y ? 2 : 1); } };
    },

    /* ---------- Cinq figures, deux à désigner (6G8s1ex5 et 6G8s2ex4) ---------- */

    // q : { figures: [cases, …], px, py } ; valeur(cases) : la grandeur à comparer.
    deuxFigures: {
      remarques: { vide: 'Il faut désigner deux figures !', incomplet: 'Ta réponse est incomplète !', trop: 'Désigne seulement deux figures !' },
      verifier: function (q, r, valeur) {
        if (r.length !== 2) return !r.length ? 'vide' : r.length < 2 ? 'incomplet' : 'trop';
        return valeur(q.figures[r[0] - 1]) === valeur(q.figures[r[1] - 1]) ? 'juste' : 'faux';
      },
      paires: function (q, valeur, pareil) { // paires de figures de même grandeur (pareil : true) ou non
        const r = [];
        q.figures.forEach(function (a, i) { q.figures.forEach(function (b, j) { if (i < j && (valeur(a) === valeur(b)) === pareil) r.push([String(i + 1), String(j + 1)]); }); });
        return r;
      },
      saisie: { type: 'cases', choix: [1, 2, 3, 4, 5].map(function (i) { return [String(i), 'Figure ' + i]; }), colonnes: 2 },
      consigne: function (champ, grandeur) {
        return [A.p('Désigne deux figures qui ont ' + grandeur + '.'), A.p('Touche les deux figures, ou coche leurs noms.', 'mode'), champ('reponse')];
      },
      figure: function (q, zone, champ, valeur, unite) {
        const px = q.px, py = q.py, large = 5 * px, pas = 152, haut = 8 * py, svg = A.feuille(zone, 5 * pas, haut + 76, 'Cinq figures sur quadrillage');
        const entrees = [].slice.call(champ('reponse').querySelectorAll('input')), cadres = [], choisi = 'fill:none;stroke:#d98200;stroke-width:5', repos = 'fill:none;stroke:#9aa9b7;stroke-width:1';
        const montrer = function () { entrees.forEach(function (e, i) { cadres[i].setAttribute('style', e.checked ? choisi : repos); }); };
        q.figures.forEach(function (cases, i) {
          const x0 = i * pas + (pas - large) / 2, y0 = 40, g = MEP.svg('g', { style: 'cursor:pointer' }, svg), t = A.taille(cases), dx = Math.floor((5 - t[0]) / 2), dy = Math.floor((8 - t[1]) / 2);
          cadres.push(MEP.svg('rect', { x: i * pas + 4, y: 4, width: pas - 8, height: haut + 68, rx: 8, style: repos }, g));
          let d = '';
          for (let k = 0; k <= 5; k++) d += 'M' + (x0 + k * px) + ' ' + y0 + 'v' + haut;
          for (let k = 0; k <= 8; k++) d += 'M' + x0 + ' ' + (y0 + k * py) + 'h' + large;
          MEP.svg('path', { 'class': 'carreaux', d: d }, g);
          MEP.svg('path', { 'class': 'coloriee', style: 'fill-opacity:.6;stroke:#1c2733;stroke-width:2.5;stroke-linejoin:round', d: 'M' + A.contours(cases)[0].map(function (p) { return (x0 + (p[0] + dx) * px) + ' ' + (y0 + (p[1] + dy) * py); }).join('L') + 'Z' }, g);
          MEP.svg('text', { 'class': 'legende', x: (i + .5) * pas, y: 22, dy: '.35em', style: 'font-weight:bold' }, g, 'Figure ' + (i + 1));
          const zoneDoigt = MEP.svg('rect', { 'class': 'toucher', x: i * pas, y: 0, width: pas, height: haut + 76 }, g);
          zoneDoigt.addEventListener('click', function () { if (!entrees[i].disabled) entrees[i].click(); });
          entrees[i].addEventListener('change', montrer);
        });
        return { corriger: function () { q.figures.forEach(function (c, i) { MEP.svg('text', { 'class': 'legende', x: (i + .5) * pas, y: haut + 56, dy: '.35em', style: 'font-weight:bold' }, svg, valeur(c) + BLANC + unite); }); } };
      },
      tirer: function (alea, nombres) { // cinq figures différentes, dans 5 × 8 cases
        const l = [];
        nombres.forEach(function (n) { let c; do c = A.polyomino(alea, n, 5, 8); while (l.some(function (f) { return String(f) === String(c); })); l.push(c); });
        return l;
      }
    },

    /* ---------- Formes de 6G8s1ex4, 6G8s2ex2 et 6G8s2ex3, en carreaux ---------- */

    FORMES: {
      rectangle: function (l, h) { return [[0, 0], [l, 0], [l, h], [0, h]]; },
      losange: function (c) { return [[c, 0], [2 * c, c], [c, 2 * c], [0, c]]; },
      penche: function (c) { return [[c, 0], [3 * c, 2 * c], [2 * c, 3 * c], [0, c]]; },
      bateau: function (c) { return [[c, 0], [c + 1, 1], [2 * c, 1], [2 * c - 1, 2], [1, 2], [0, 1], [c - 1, 1]]; },
      moulin: function (c) { return [[2, 1], [2 * c + 2, 1], [2 * c + 1, 2], [2 * c + 1, 2 * c + 2], [2 * c, 2 * c + 1], [0, 2 * c + 1], [1, 2 * c], [1, 0]]; },
      fleche: function (c) { return [[2, 0], [4, 0], [3, 1], [4, 2], [4, 4], [3, 3], [2, 4], [0, 4], [2, 2]].map(function (p) { return [p[0] * c, p[1] * c]; }); },
      escalier: function (c) { // 2c briques d'un demi-carreau, décalées ; la figure commence au milieu d'un carreau
        const d = [], g = [];
        for (let k = 0; k < 2 * c; k++) { d.push([k / 2 + 1.5, k / 2 + .5], [k / 2 + 1.5, k / 2 + 1]); g.unshift([k / 2 + .5, k / 2 + 1], [k / 2 + .5, k / 2 + .5]); }
        return d.concat(g);
      },
      cle: function (sens) { return [[1, 5], [0, 4], [0, 3], [3, 0], [4, 0], [5, 1], [5, 2], [4, 3], [9, 8], [8, 9], [7, 8], [6, 9], [5, 8], [6, 7], [3, 4], [2, 5]].map(function (p) { return [sens ? 9 - p[0] : p[0], p[1]]; }); },
      trouCle: function (sens) { return [[3, 1], [4, 1], [4, 2], [2, 4], [1, 4], [1, 3]].map(function (p) { return [sens ? 9 - p[0] : p[0], p[1]]; }); },
      vague: function (c) { // chaque vague a la même forme en haut et en bas, un carreau plus bas
        const haut = [], bas = [];
        const arc = function (l, a, m, b) { for (let i = 0; i <= 12; i++) { const t = i / 12; l.push([0, 1].map(function (j) { return (1 - t) * (1 - t) * a[j] + 2 * t * (1 - t) * m[j] + t * t * b[j]; })); } };
        for (let i = 0; i < c; i++) { arc(haut, [2 * i, 1], [2 * i + .5, 0], [2 * i + 1, 1]); arc(haut, [2 * i + 1, 1], [2 * i + 1.5, 2], [2 * i + 2, 1]); }
        haut.forEach(function (p) { bas.unshift([p[0], p[1] + 1]); });
        return haut.concat(bas);
      }
    },
    // Aire d'une forme en carreaux, exacte ; ses sommets sont des nœuds ou des milieux.
    carreaux: function (points) { return MEP.nb(MEP.airePolygone(points.map(function (p) { return [2 * p[0], 2 * p[1]]; }))).divise(8); },
    // Côtés d'une forme : nombre de côtés de carreaux horizontaux, verticaux, et de diagonales.
    mesurerForme: function (points) {
      const r = [0, 0, 0];
      points.forEach(function (p, i) { const q = points[(i + 1) % points.length], x = Math.abs(p[0] - q[0]), y = Math.abs(p[1] - q[1]); if (!y) r[0] += x; else if (!x) r[1] += y; else r[2] += x; });
      return r;
    },

    /* ---------- Figures cotées ---------- */

    feuille: function (zone, large, haut, titre, classe) {
      const o = { viewBox: '0 0 ' + large + ' ' + haut, role: 'img', 'aria-label': titre };
      if (classe) o['class'] = classe;
      return MEP.svg('svg', o, zone);
    },
    polygone: function (g, points, style) { return MEP.svg('path', { 'class': 'forme', style: style || '', d: 'M' + points.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join('L') + 'Z' }, g); },
    trait: function (g, a, b, pointille) { return MEP.svg('path', { 'class': 'trait', style: pointille ? 'stroke-dasharray:7 5' : '', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, g); },
    ecrire: function (g, x, y, texte, ancre) { MEP.svg('text', { 'class': 'legende' + (ancre ? ' ' + ancre : ''), style: 'font-weight:bold;font-size:20px', x: x, y: y, dy: '.35em' }, g, texte); },
    // Codage d'un angle droit de sommet s, entre les directions de a et de b.
    droit: function (g, s, a, b, cote) {
      const v = [a, b].map(function (p) { const d = Math.hypot(p[0] - s[0], p[1] - s[1]), k = Math.min(cote || 13, d / 3.5); return [(p[0] - s[0]) / d * k, (p[1] - s[1]) / d * k]; });
      const u = v[0], w = v[1];
      MEP.svg('path', { 'class': 'trait', style: 'stroke-width:1.5', d: 'M' + [s[0] + u[0], s[1] + u[1]].join(' ') + 'L' + [s[0] + u[0] + w[0], s[1] + u[1] + w[1]].join(' ') + 'L' + [s[0] + w[0], s[1] + w[1]].join(' ') }, g);
    },
    droits: function (g, points) { points.forEach(function (p, i) { A.droit(g, p, points[(i + 1) % points.length], points[(i + points.length - 1) % points.length]); }); },
    egal: function (g, a, b) { // petit trait des segments de même longueur
      const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(a[1] - b[1]) / l * 8, (b[0] - a[0]) / l * 8];
      MEP.svg('path', { 'class': 'trait', d: 'M' + (x - n[0]) + ' ' + (y - n[1]) + 'L' + (x + n[0]) + ' ' + (y + n[1]) }, g);
    },
    // Rectangle, carré (long = larg) ou triangle rectangle, à l'échelle ; long et larg : nombres exacts en cm, larg ≤ long.
    coter: function (zone, long, larg, triangle, classe) {
      const carre = !triangle && N(long).egale(larg), nom = triangle ? 'Triangle rectangle' : carre ? 'Carré' : 'Rectangle';
      const svg = A.feuille(zone, 560, 340, nom + (carre ? ' de côté ' + A.cm(long) : ', côtés : ' + A.cm(long) + ' et ' + A.cm(larg)), classe);
      const d = function (n) { return Number(N(n).fois(100).entier); }, k = Math.min(390 / d(long), 230 / d(larg)), w = d(long) * k, h = d(larg) * k; // pour le dessin seulement
      const x = 90 + (390 - w) / 2, y = 30 + (230 - h) / 2, s = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      if (triangle) { A.polygone(svg, [s[0], s[2], s[3]]); A.droit(svg, s[3], s[0], s[2]); } else { A.polygone(svg, s); A.droits(svg, s); }
      if (carre) s.forEach(function (p, i) { A.egal(svg, p, s[(i + 1) % 4]); });
      else A.ecrire(svg, x - 12, y + h / 2, A.cm(larg), 'a-droite');
      A.ecrire(svg, x + w / 2, y + h + 28, A.cm(long));
      return svg;
    },
    cm: function (n) { return N(n).texte() + BLANC + 'cm'; },
    cm2: function (n) { return N(n).texte() + BLANC + 'cm²'; },

    // Tirage commun à l'aire et au périmètre du carré et du rectangle : entiers, puis décimaux à partir de la question 6.
    tirerRectangle: function (numero, alea) {
      const d = numero < 6 ? function () { return MEP.nb(alea.entier(1, 10)); } : function () { return MEP.decimal(alea.entier(15, 114), 1); };
      if (numero < 3 || numero === 6 || numero === 7) { const c = d().texte(); return { long: c, larg: c }; }
      return A.deux(d);
    },
    deux: function (d) { // deux nombres différents, le plus petit est la largeur
      let a, b;
      do { a = d(); b = d(); } while (a.compare(b) >= 0);
      return { larg: a.texte(), long: b.texte() };
    },
    aire: function (q) { return N(q.long).fois(q.larg); },
    tour: function (q) { return N(q.long).plus(q.larg).fois(2); },
    estCarre: function (q) { return q.long === q.larg; },
    calculAire: function (q) { return (A.estCarre(q) ? 'Aire du carré = côté × côté = ' : 'Aire du rectangle = Longueur × largeur = ') + A.texte(q.long) + ' × ' + A.texte(q.larg) + ' = ' + A.texte(A.aire(q)) + '. L’aire est ' + A.cm2(A.aire(q)) + '.'; },
    calculTour: function (q) {
      return (A.estCarre(q) ? 'Périmètre du carré = 4 × côté = 4 × ' + A.texte(q.long) : 'Périmètre du rectangle = 2 × (Longueur + largeur) = 2 × (' + A.texte(q.long) + ' + ' + A.texte(q.larg) + ')') +
        ' = ' + A.texte(A.tour(q)) + '. Le périmètre est ' + A.cm(A.tour(q)) + '.';
    },

    /* ---------- Cercle ---------- */

    PI: '3,1416', // valeur donnée dans la consigne ; au dixième, elle donne le même arrondi que π pour toutes les questions
    cercle: function (diametre) { return N(diametre).fois(A.PI).arrondi(1); },
    // rayon : vrai si l'énoncé donne le rayon (l'erreur courante est alors d'oublier de le doubler).
    verifierCercle: function (reponse, diametre, rayon) {
      const code = A.verifier(reponse, A.cercle(diametre));
      if (code !== 'faux') return code;
      if (/,\d{2}/.test(reponse)) return 'dixieme';
      if (N(reponse).egale(A.cercle(N(diametre).fois(rayon ? '0,5' : 2)))) return 'double';
      const e = N(reponse).moins(A.cercle(diametre));
      return e.compare('0,1') <= 0 && e.compare('-0,1') >= 0 ? 'arrondi' : 'faux';
    },
    exemplesCercle: function (diametre, rayon) {
      const bon = A.cercle(diametre);
      return A.exemples(bon).concat([[MEP.saisi(bon.plus('0,1')), 'arrondi'], [MEP.saisi(bon.moins('0,04')), 'dixieme'], [MEP.saisi(bon.plus('0,2')), 'faux'], [MEP.saisi(diametre), 'faux'],
        [MEP.saisi(A.cercle(N(diametre).fois(rayon ? '0,5' : 2))), 'double']]);
    },
    calculCercle: function (diametre, rayon) {
      const exact = N(diametre).fois(A.PI);
      return 'Longueur du cercle = π × diamètre' + (rayon ? ' = π × 2 × rayon = π × 2 × ' + A.texte(rayon) : ' = π × ' + A.texte(diametre)) + ' ≈ ' + A.PI + ' × ' + A.texte(diametre) + ' = ' + exact.texte() +
        '. Au millimètre le plus proche, la longueur est ≈ ' + A.cm(A.cercle(diametre)) + '.';
    },

    /* ---------- Conversions et « bonne unité » ---------- */

    UNITES: ['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'],
    // Longueurs : un rang par unité ; aires : deux rangs par unité.
    unite: function (i, aire) { return [A.UNITES[i] + (aire ? '²' : ''), (i - 3) * (aire ? 2 : 1)]; },
    // Tirage de 6G8s3ex6, 6G8s4ex4 et 6G8s4ex5 : [chiffres, puissance min, max, sauts, bornes de rang + puissance, puissance + écart].
    REGLES: [[1, -1, 1, [1], 6, -1, 9], [2, -1, 1, [1], 5, -1, 9], [2, -2, 2, [1, 2], 4, -1, 2], [2, -3, 1, [2], 5, -3, 2], [3, -2, 1, [1, 2], 4, -3, 2], [3, -3, 2, [2], 4, -3, 3],
      [3, -4, 2, [2, 3], 4, -5, 3], [4, -5, 2, [3], 4, -5, 2], [3, -5, 3, [3, 4], 4, -5, 3], [3, -5, 3, [4], 4, -5, 3]],
    tirerConversion: function (numero, alea, aire) {
      const r = A.REGLES[numero - 1], p = alea.entier(r[1], r[2]);
      let t = String(alea.entier(1, 9)), i, j; // premier et dernier chiffres non nuls
      for (let k = 2; k < r[0]; k++) t += r[0] === 4 && alea.entier(0, 1) ? '0' : alea.entier(0, 9);
      if (r[0] > 1) t += alea.entier(1, 9);
      do { i = alea.entier(1, 7); j = i + alea.un(r[3]) * alea.signe(); } while (i + p > r[4] || j < 1 || j > 7 || p + i - j < r[5] || p + i - j > r[6]);
      return { nombre: D.decaler(t, aire && numero === 1 ? 2 * p : p).texte(0, false), de: A.unite(i - 1, aire), vers: A.unite(j - 1, aire) };
    },
    aideTableau: function (zone, aire) {
      const h = MEP.html, c = aire ? '²' : '';
      zone.append(A.p(aire ? 'Une unité d’aire vaut cent fois l’unité juste plus petite : un carré de 1 dm de côté contient 10 × 10 = 100 carrés de 1 cm de côté. Dans le tableau, chaque unité a donc deux colonnes.'
        : 'Une unité de longueur vaut dix fois l’unité juste plus petite. Dans le tableau, chaque unité a une colonne.'), A.p('Exemple : convertir 20,7 dm' + c + ' en cm' + c + ', puis en m' + c + '.'));
      zone.append(aire ? MEP.volumes.tableau([[['m²', 2], ['dm²', 2], ['cm²', 2]]], ['', '', '2', '0', '7', ''], 3) : MEP.volumes.tableau([[['dam', 1], ['m', 1], ['dm', 1], ['cm', 1]]], ['', '2', '0', '7'], 2));
      zone.append(h('ol', {}, ['Place le chiffre des unités, 0, dans la colonne ' + (aire ? 'de droite de dm²' : 'dm') + ', puis les autres chiffres, un par colonne.', 'Complète avec des zéros, si besoin, jusqu’à la colonne ' + (aire ? 'de droite ' : '') + 'de l’unité demandée.', 'La virgule se place à droite de cette colonne.'].map(function (t) { return h('li', {}, t); })),
        A.p(['On lit ', h('strong', {}, aire ? '20,7 dm² = 2 070 cm²' : '20,7 dm = 207 cm'), ' et ', h('strong', {}, aire ? '20,7 dm² = 0,207 m²' : '20,7 dm = 2,07 m'), '.']));
    },
    // Exercices « La bonne unité » : une seule unité rend l'égalité vraie.
    bonneUnite: {
      saisie: function (aire) { return { type: 'choix', choix: A.UNITES.map(function (u, i) { const s = A.unite(i, aire)[0]; return [s, s]; }), colonnes: 4 }; },
      verifier: function (q, r) { return !r ? 'vide' : r === q.vers[0] ? 'juste' : 'faux'; },
      exemples: function (q) { return [[q.de[0], 'faux'], ['', 'vide']]; },
      consigne: function (q, champ) {
        return [A.p('Complète l’unité de la conversion :'), A.p(N(q.nombre).texte() + BLANC + q.de[0] + ' = ' + D.conversion.resultat(q).texte() + BLANC + '…'), champ('reponse')];
      },
      aide: function (zone, aire) {
        A.aideTableau(zone, aire);
        zone.append(A.p('Pour trouver l’unité : écris le premier nombre dans le tableau. Cherche ensuite où il faut placer la virgule pour lire le second nombre : elle est à droite de l’unité cherchée.'), A.p('Si le nombre devient plus grand, l’unité est plus petite. Si le nombre devient plus petit, l’unité est plus grande.'));
      }
    },

    /* ---------- Figures à mesurer avec la règle (30 unités = 1 cm) ---------- */

    DEPART: { x: 130, y: 350, rotation: 0 },
    tourner: function (centre, degres) { // [x, y] autour de (0, 0) -> point de la feuille
      const a = degres * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      return function (p) { return [centre[0] + p[0] * c - p[1] * s, centre[1] + p[0] * s + p[1] * c]; };
    },
    // dessiner(groupe) ; etapes : voir mesurer() ; sansRegle : longueurs écrites sur la figure, la règle reste rangée ; montrer(groupe) : ajout à la correction. La réponse devient { texte, plan } : seul le texte est noté.
    planMesure: function (zone, etapes, dessiner, sansRegle, montrer) {
      const plan = MEP.creerPlan(zone, { outils: ['regle'], modes: [], objets: [], instruments: sansRegle ? {} : { regle: A.DEPART } });
      const g = MEP.svg('g', {}, zone.querySelector('.calque-donnees'));
      dessiner(g);
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { if (montrer) montrer(g); plan.animer(etapes); }, bloquer: plan.bloquer };
    },
    // Carré, rectangle ou triangle rectangle tourné de q.angle degrés : sommets, l'angle droit du triangle est le dernier.
    sommets: function (q) {
      const u = function (n) { return Number(N(n).fois(10).entier) * 3 / 2; }, w = u(q.long), h = u(q.larg);
      const s = [[-w, -h], [w, -h], [w, h], [-w, h]].map(A.tourner([360, 170], q.angle));
      return q.forme === 'triangle' ? [s[0], s[2], s[3]] : s;
    },
    dessinerMesure: function (g, q) {
      const s = A.sommets(q);
      A.polygone(g, s);
      if (q.forme === 'triangle') A.droit(g, s[2], s[0], s[1]); else A.droits(g, s);
      if (q.forme === 'carre') s.forEach(function (p, i) { A.egal(g, p, s[(i + 1) % 4]); });
    },
    etapesCotes: function (q) {
      const s = A.sommets(q), n = s.length;
      const l = [A.mesurer(s[n - 1], s[n - 2], 'On mesure ce côté : ' + A.cm(q.long) + '.')];
      return q.forme === 'carre' ? l : l.concat(A.mesurer(s[0], s[n - 1], 'On mesure l’autre côté : ' + A.cm(q.larg) + '.'));
    },
    tirerMesure: function (alea, forme) { // côtés de 1,5 à 4,9 cm
      const d = function () { return MEP.decimal(alea.entier(15, 49), 1); }, c = forme === 'carre' ? d().texte() : '';
      return Object.assign({ forme: forme, angle: alea.entier(0, 44) }, c ? { long: c, larg: c } : A.deux(d));
    },
    // Vérifie { texte, plan }. calcul(mesures) donne la réponse ; mesures : longueurs exactes, en cm.
    // Une mesure fausse d'un millimètre est reconnue ('mesure').
    verifierMesure: function (r, mesures, calcul, pieges) {
      if (!r || !r.texte) return 'vide';
      const code = A.verifier(r.texte, calcul(mesures), pieges);
      return code === 'faux' && A.voisines(mesures).some(function (m) { return N(r.texte).egale(calcul(m)); }) ? 'mesure' : code;
    },
    voisines: function (mesures) { // toutes les mesures à un millimètre près, sauf les bonnes
      const e = ['-0,1', '0', '0,1'], l = mesures.reduce(function (s, m) { return [].concat.apply([], s.map(function (d) { return e.map(function (x) { return d.concat(N(m).plus(x).texte()); }); })); }, [[]]);
      return l.filter(function (m) { return m.join() !== mesures.join(); });
    },
    // Une étape de correction : la règle le long de [ab], zéro en a.
    mesurer: function (a, b, texte) { return { texte: texte, instruments: { regle: { x: a[0], y: a[1], rotation: MEP.geo.cap(a, b) } } }; }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
