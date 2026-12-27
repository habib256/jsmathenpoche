/*
 * exercices/communs/6G6axes.js — figures planes, leurs axes de symétrie, droites et figures à toucher
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g6 = MEP.g6 = MEP.g6 || {};

  /* ---------- Géométrie : une figure est une liste de polygones [[x, y], …], centrée en (0, 0) ---------- */

  const RAD = Math.PI / 180;
  const tourner = g6.tourner = function (figure, degres) {
    const c = Math.cos(degres * RAD), s = Math.sin(degres * RAD);
    return figure.map(function (l) { return l.map(function (p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }); });
  };
  // Symétrique d'un point par rapport à la droite qui passe par le point o, de direction « cap » (degrés).
  const refleter = function (p, o, cap) {
    const c = Math.cos(2 * cap * RAD), s = Math.sin(2 * cap * RAD), x = p[0] - o[0], y = p[1] - o[1];
    return [o[0] + x * c + y * s, o[1] + x * s - y * c];
  };
  const centre = function (figure) {
    const l = [].concat.apply([], figure);
    return [0, 1].map(function (i) { return l.reduce(function (s, p) { return s + p[i]; }, 0) / l.length; });
  };
  g6.milieuDe = centre;
  const proches = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6; };
  // Même contour : mêmes sommets dans le même ordre, à un décalage et un sens près.
  const memeContour = function (a, b) {
    const n = a.length;
    if (n !== b.length) return false;
    for (let d = 0; d < n; d++) for (let s = -1; s < 2; s += 2) if (a.every(function (p, i) { return proches(p, b[((d + s * i) % n + n) % n]); })) return true;
    return false;
  };
  g6.estAxe = function (figure, cap, point) { // droite de direction « cap » qui passe par le point, ou à défaut par le centre des sommets
    const o = point || centre(figure);
    return figure.every(function (l) {
      const image = l.map(function (p) { return refleter(p, o, cap); });
      return figure.some(function (m) { return memeContour(image, m); });
    });
  };
  // Tous les axes : une symétrie envoie un sommet donné sur un sommet, ce qui ne laisse que quelques droites à essayer.
  g6.axesDe = function (figure) {
    const o = centre(figure), tous = [].concat.apply([], figure), angle = function (p) { return Math.atan2(p[1] - o[1], p[0] - o[0]) / RAD; };
    const v = tous.filter(function (p) { return !proches(p, o); })[0], l = [];
    tous.forEach(function (p) {
      if (Math.abs(Math.hypot(p[0] - o[0], p[1] - o[1]) - Math.hypot(v[0] - o[0], v[1] - o[1])) > 1e-6) return;
      const cap = ((angle(v) + angle(p)) / 2 % 180 + 180) % 180;
      if (g6.estAxe(figure, cap) && !l.some(function (c) { const e = Math.abs(c - cap); return Math.min(e, 180 - e) < 1e-6; })) l.push(cap);
    });
    return l.sort(function (a, b) { return a - b; });
  };

  /* ---------- Figures ---------- */

  const rectangle = g6.rectangle = function (a, b) { return [[-a, -b], [a, -b], [a, b], [-a, b]]; };
  const losange = g6.losange = function (a, b) { return [[a, 0], [0, b], [-a, 0], [0, -b]]; };
  g6.etoile = function (n, grand, petit) {
    const l = [];
    for (let i = 0; i < 2 * n; i++) { const r = i % 2 ? petit : grand, a = (180 * i / n - 90) * RAD; l.push([r * Math.cos(a), r * Math.sin(a)]); }
    return l;
  };
  g6.regulier = function (n, r) { return g6.etoile(n, r, r).filter(function (p, i) { return i % 2 === 0; }); };
  const croix = g6.croix = function (a, b) { return [[b, -b], [a, -b], [a, b], [b, b], [b, a], [-b, a], [-b, b], [-a, b], [-a, -b], [-b, -b], [-b, -a], [b, -a]]; };
  const bague = [[27, -44], [64, 0], [27, 44], [27, 94], [-27, 94], [-27, 44], [-64, 0], [-27, -44], [-27, -94], [27, -94]];
  const fanion = [[0, -84], [82, 84], [-82, 84]];
  // Barre de x1 à x2, avec des créneaux au-dessus et au-dessous : listes de [gauche, droite].
  const barre = function (x1, x2, dessus, dessous) {
    const l = [[x1, -31]];
    dessus.forEach(function (c) { l.push([c[0], -31], [c[0], -92], [c[1], -92], [c[1], -31]); });
    l.push([x2, -31], [x2, 31]);
    dessous.slice().reverse().forEach(function (c) { l.push([c[1], 31], [c[1], 92], [c[0], 92], [c[0], 31]); });
    return l.concat([[x1, 31]]);
  };
  const deux = [[-75, -25], [25, 75]];
  // Numéros du programme d'origine (6G6s1ex1). La 23 y répétait la 17 : elle est remplacée par une croix droite.
  g6.FIGURES = {
    14: [bague], 15: tourner([bague], 45), 16: tourner([bague], -45), 17: tourner([bague], 45).concat(tourner([bague], -45)),
    18: tourner([losange(60, 108)], 45).concat(tourner([losange(60, 108)], -45)),
    19: tourner([fanion], 90).concat(tourner([fanion], 180)),
    20: [barre(-214, 214, deux, deux)], 21: [barre(-214, 214, deux, [[-25, 25]])], 22: [barre(-177, 177, [[-37, 13], [63, 113]], [[-37, 13], [63, 113]])],
    23: [croix(92, 40)]
  };

  /* ---------- Dessin ---------- */

  const chemin = function (l) { return 'M' + l.map(function (p) { return (Math.round(p[0] * 100) / 100) + ' ' + (Math.round(p[1] * 100) / 100); }).join('L') + 'Z'; };
  // Le contour d'abord, l'intérieur ensuite : les polygones qui se recouvrent forment une seule figure.
  g6.dessinerFigure = function (parent, figure) {
    figure.forEach(function (l) { MEP.svg('path', { d: chemin(l), fill: 'none', stroke: '#1f4e79', 'stroke-width': 5, 'stroke-linejoin': 'round' }, parent); });
    figure.forEach(function (l) { MEP.svg('path', { d: chemin(l), fill: '#dce9f5' }, parent); });
  };

  /* ---------- Droites proposées, à toucher ---------- */

  const L = 660, H = 400, C = [L / 2, H / 2];
  const bout = function (cap, sens, retrait) { // extrémité de la droite, près du bord de la feuille
    const c = Math.cos(cap * RAD), s = Math.sin(cap * RAD), t = Math.min(300 / Math.abs(c || 1e-9), 176 / Math.abs(s || 1e-9)) - (retrait || 0);
    return [C[0] + sens * t * c, C[1] + sens * t * s];
  };
  g6.boutAxe = bout;
  g6.nomAxe = function (n) { return '(d' + n + ')'; };
  g6.enListe = function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; };

  // o : { figure, echelle, droites: [cap de (d1), cap de (d2), …], solution: '12' }. Réponse : les numéros choisis, dans l'ordre : '13'.
  g6.choisirDroites = function (zone, o) {
    let choix = [], bloque = false, corrige = false;
    const h = MEP.html, etat = h('p', { 'class': 'mode', role: 'status', style: 'margin:4px 8px;min-height:1.35em' }, '');
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + L + ' ' + H, role: 'group', 'aria-label': 'Une figure et quatre droites qui passent par son centre', style: 'cursor:pointer' }, zone);
    const e = o.echelle || 1;
    g6.dessinerFigure(MEP.svg('g', { transform: 'translate(' + C.join(' ') + ')' }, svg), o.figure.map(function (l) { return l.map(function (p) { return [p[0] * e, p[1] * e]; }); }));
    const dessin = MEP.svg('g', {}, svg);
    const basculer = function (n) {
      if (bloque) return;
      choix = choix.indexOf(n) >= 0 ? choix.filter(function (x) { return x !== n; }) : choix.concat(n).sort();
      afficher();
    };
    const boutons = o.droites.map(function (cap, i) {
      return h('button', { type: 'button', 'class': 'touche', 'aria-pressed': 'false', 'data-axe': i + 1, clic: function () { basculer(i + 1); } }, g6.nomAxe(i + 1));
    });
    const rangee = h('div', { 'class': 'commandes', role: 'group', 'aria-label': 'Droites' }, boutons);
    zone.append(etat, rangee);
    svg.addEventListener('click', function (ev) {
      const m = svg.getScreenCTM(), p = [(ev.clientX - m.e) / m.a - C[0], (ev.clientY - m.f) / m.d - C[1]];
      if (Math.hypot(p[0], p[1]) < 45) return; // trop près du centre pour savoir quelle droite est visée
      let n = 0, mieux = 34;
      o.droites.forEach(function (cap, i) { const d = Math.abs(p[0] * Math.sin(cap * RAD) - p[1] * Math.cos(cap * RAD)); if (d < mieux) { mieux = d; n = i + 1; } });
      if (n) basculer(n);
    });
    const afficher = function () {
      MEP.vider(dessin);
      o.droites.forEach(function (cap, i) {
        const n = i + 1, a = bout(cap, -1), b = bout(cap, 1), pris = choix.indexOf(n) >= 0, bon = o.solution.indexOf(n) >= 0;
        const trait = function (style) { MEP.svg('path', { d: 'M' + a.join(' ') + 'L' + b.join(' '), fill: 'none', style: style }, dessin); };
        const plein = corrige ? bon : pris, couleur = corrige ? (bon ? '#1d6b32' : pris ? '#7f0a0d' : '#1c2733') : pris ? '#0b4f9e' : '#1c2733';
        if (plein) { trait('stroke:#fff;stroke-width:12'); trait('stroke:' + couleur + ';stroke-width:7'); }
        else trait('stroke:' + couleur + ';stroke-width:2.5;stroke-dasharray:' + (corrige && pris ? '4 7' : '14 5 3 5'));
        // Nom de la droite, près de son extrémité du haut (à gauche si elle est horizontale), à côté du trait.
        const p = bout(cap, -1, 22), q = cap === 0 ? [p[0] + 8, p[1] - 22] : cap === 90 ? [p[0] + 34, p[1] - 4] : [p[0] + (cap < 90 ? 32 : -32), p[1] - 12];
        if (plein) MEP.svg('rect', { x: q[0] - 25, y: q[1] - 15, width: 50, height: 30, rx: 8, fill: couleur }, dessin);
        MEP.svg('text', { 'class': 'lettre', x: q[0], y: q[1], dy: '.35em', style: 'fill:' + (plein ? '#fff' : couleur) }, dessin, g6.nomAxe(n));
        boutons[i].setAttribute('aria-pressed', String(pris));
      });
      const noms = choix.map(g6.nomAxe);
      etat.textContent = corrige ? 'En trait plein : les axes de symétrie.' : !noms.length ? 'Touche une droite pour la choisir. Touche-la encore pour l’enlever.' : (noms.length > 1 ? 'Droites choisies : ' : 'Droite choisie : ') + g6.enListe(noms) + '.';
      svg.setAttribute('data-choix', choix.join(''));
    };
    afficher();
    return {
      lire: function () { return choix.join(''); },
      corriger: function () { corrige = true; afficher(); },
      bloquer: function () { bloque = true; svg.style.cursor = 'default'; rangee.hidden = true; }
    };
  };

  // Exercices « Clique sur tous les axes » : comparaison de l'original.
  g6.comparerAxes = function (r, s) {
    if (!r) return 'vide';
    if (r === s) return 'juste';
    const dans = function (a, b) { return a.split('').filter(function (c) { return b.indexOf(c) < 0; }).length; };
    if (!dans(r, s)) return 'incomplet';
    return 'erreur' + (r.length >= s.length ? dans(r, s) : dans(s, r));
  };
  g6.exerciceAxes = function (exo) {
    return Object.assign({
      essais: 2,
      modules: ['figures', 'exercices/communs/6G6axes'],
      saisie: [],
      remarques: { vide: 'Il faut choisir au moins une droite !' },
      messages: { incomplet: 'Oui, mais ta réponse est incomplète !', erreur1: 'Une erreur !', erreur2: 'Deux erreurs !', erreur3: 'Trois erreurs !' },
      verifier: function (q, r) { return g6.comparerAxes(r, exo.solution(q)); },
      reponseJuste: function (q) { return exo.solution(q); },
      solution: function (q) { const f = exo.modele(q); return f.droites.map(function (cap, i) { return g6.estAxe(f.figure, cap, [0, 0]) ? i + 1 : ''; }).join(''); },
      consigne: function () { return 'Touche tous les axes de symétrie de la figure, parmi les droites (d1), (d2), (d3) et (d4).'; },
      exemples: function (q) {
        const s = exo.solution(q), autres = '1234'.split('').filter(function (c) { return s.indexOf(c) < 0; }), l = [];
        if (s.length > 1) l.push([s.slice(1), 'incomplet']);
        if (autres.length) { l.push(['1234', 'erreur' + autres.length]); l.push([autres.join(''), 'erreur' + Math.max(autres.length, s.length)]); l.push([s.slice(1).concat(autres[0]).split('').sort().join(''), 'erreur1']); }
        return l;
      },
      figure: function (q, zone) { return g6.choisirDroites(zone, Object.assign({ solution: exo.solution(q).split('').map(Number) }, exo.modele(q))); }
    }, exo);
  };
  // Cartes à toucher, une seule choisie. o : { cartes: [{ dessiner(svg), texte }], solution: '2', cote: [demi-largeur, demi-hauteur] }. Réponse : '1', '2', …
  g6.choisirCarte = function (zone, o) {
    const h = MEP.html;
    let choix = '', bloque = false;
    const cartes = o.cartes.map(function (c, i) {
      const svg = MEP.svg('svg', { viewBox: [-o.cote[0], -o.cote[1], 2 * o.cote[0], 2 * o.cote[1]].join(' '), 'aria-hidden': 'true', style: 'display:block;width:100%' });
      const calque = MEP.svg('g', {}, svg);
      c.dessiner(calque, false);
      const nom = h('span', { style: 'display:block;padding:2px;font-weight:bold' }, ''), texte = h('span', { style: 'display:block;padding:2px;min-height:4em;font-size:16px' }, '');
      const b = h('button', { type: 'button', 'class': 'touche', 'data-carte': i + 1, 'aria-pressed': 'false', clic: function () { if (!bloque) { choix = String(i + 1); afficher(); } } }, [svg, nom, texte]);
      texte.hidden = true;
      return { b: b, nom: nom, texte: texte, calque: calque };
    });
    const grille = h('div', { role: 'group', 'aria-label': 'Figures', style: 'display:grid;grid-template-columns:repeat(' + o.cartes.length + ',minmax(0,1fr));grid-gap:8px;padding:4px' }, cartes.map(function (c) { return c.b; }));
    zone.append(grille);
    const afficher = function (corrige) {
      cartes.forEach(function (c, i) {
        const pris = choix === String(i + 1), bon = corrige && o.solution === String(i + 1);
        c.b.setAttribute('aria-pressed', String(pris));
        c.b.setAttribute('style', 'padding:4px;background:#fff;color:#1c2733;border:' + (bon ? '6px double #1d6b32' : pris ? (corrige ? '6px dashed #7f0a0d' : '6px solid #0b4f9e') : '2px solid #5d7389;margin:4px'));
        c.nom.textContent = 'Figure ' + (i + 1) + (pris ? ' : ton choix' : '') + (bon ? ' ✓' : '');
        if (corrige) { MEP.vider(c.calque); o.cartes[i].dessiner(c.calque, true); c.texte.hidden = false; c.texte.textContent = o.cartes[i].texte; }
      });
      grille.setAttribute('data-choix', choix);
    };
    afficher();
    return { lire: function () { return choix; }, corriger: function () { afficher(true); }, bloquer: function () { bloque = true; afficher(true); } };
  };

  // Aide : une figure (en bleu) et son image par pliage (en pointillés).
  g6.schemaPliage = function (zone, cas) { // cas : [{ figure, cap, texte }]
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + 260 * cas.length + ' 190', 'class': 'schema', role: 'img', 'aria-label': cas.map(function (c) { return c.texte; }).join(' ; ') }, zone);
    cas.forEach(function (c, i) {
      const g = MEP.svg('g', { transform: 'translate(' + (260 * i + 130) + ' 80)' }, svg), a = [90 * Math.cos(c.cap * RAD), 90 * Math.sin(c.cap * RAD)].map(function (v) { return v * (Math.abs(Math.sin(c.cap * RAD)) > .9 ? .85 : 1.2); });
      g6.dessinerFigure(g, c.figure);
      if (!g6.estAxe(c.figure, c.cap, [0, 0])) c.figure.forEach(function (l) { MEP.svg('path', { d: chemin(l.map(function (p) { return refleter(p, [0, 0], c.cap); })), fill: 'none', stroke: '#a81414', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, g); });
      MEP.svg('path', { 'class': 'axe', d: 'M' + -a[0] + ' ' + -a[1] + 'L' + a.join(' ') }, g);
      MEP.svg('text', { x: 260 * i + 130, y: 180, 'font-size': 17, 'font-weight': 'bold' }, svg, c.texte);
    });
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
