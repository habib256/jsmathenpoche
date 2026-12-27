/*
 * rapporteur.js — rapporteur à déplacer et à tourner, avec loupe
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const R = 200;            // rayon, en unités de la figure (196 dans l'original)
  const AIMANT = 10;        // distance d'aimantation de l'original
  const POIGNEE = 100;      // distance de la poignée au centre
  const LOUPE = 55, ZOOM = 2.5;

  MEP.normaliser = function (d) { return ((d % 360) + 360) % 360; };
  MEP.aimanter = function (position, cible) {
    return Math.abs(position[0] - cible[0]) < AIMANT && Math.abs(position[1] - cible[1]) < AIMANT ? cible.slice() : position;
  };

  // Dessin seul, centre en (0, 0) ; sert aussi au schéma de l'aide.
  MEP.dessinerRapporteur = function (parent) {
    const svg = MEP.svg;
    svg('path', { 'class': 'corps', d: 'M' + -R + ' 14V0A' + R + ' ' + R + ' 0 0 1 ' + R + ' 0V14Z' }, parent);
    let fins = '', gros = '';
    for (let d = 0; d <= 180; d++) {
      const long = d % 10 === 0 ? 17 : d % 5 === 0 ? 12 : 8;
      const a = MEP.polaire(0, 0, R, -d), b = MEP.polaire(0, 0, R - long, -d);
      const t = 'M' + a[0].toFixed(3) + ' ' + a[1].toFixed(3) + 'L' + b[0].toFixed(3) + ' ' + b[1].toFixed(3);
      if (d % 5) fins += t; else gros += t;
      if (d % 10) continue;
      // Deux lignes de graduation, de 0 à 180 dans les deux sens.
      [[174, 180 - d, 'exterieure'], [157, d, 'interieure']].forEach(function (g) {
        const p = MEP.polaire(0, 0, g[0], -d);
        svg('text', { 'class': g[2], transform: 'translate(' + p[0].toFixed(2) + ' ' + p[1].toFixed(2) + ') rotate(' + (90 - d) + ')', dy: '.35em' }, parent, String(g[1]));
      });
    }
    svg('path', { 'class': 'fin', d: fins }, parent);
    svg('path', { 'class': 'gros', d: gros + 'M' + -R + ' 0H' + R + 'M0 8V-20' }, parent);
    svg('circle', { 'class': 'centre', r: 4 }, parent);
  };

  // racineSvg : l'image ; scene : groupe (avec un id) que la loupe agrandit ;
  // options : largeur, hauteur, position [x, y] de départ, cible [x, y] ; outils : place des boutons.
  MEP.creerRapporteur = function (racineSvg, scene, options, outils) {
    const svg = MEP.svg, h = MEP.html;
    let position = options.position.slice(), rotation = 0, bloque = false;
    const g = svg('g', { 'class': 'rapporteur', tabindex: 0, role: 'group',
      'aria-label': 'Rapporteur. Flèches : déplacer. Plus et moins : tourner de 1 degré. Page haut et page bas : tourner de 10 degrés.' }, scene);
    MEP.dessinerRapporteur(g);
    // Deux poignées : quand le sommet est près d'un bord, l'une des deux reste visible.
    const poignees = [-65, 65].map(function (d) {
      const p = svg('g', { 'class': 'poignee', transform: 'rotate(' + d + ') translate(0 ' + -POIGNEE + ')' }, g);
      svg('circle', { 'class': 'prise' }, p);
      svg('circle', { 'class': 'rond', r: 17 }, p);
      svg('path', { 'class': 'fleche', d: 'M-9 4A10 10 0 0 1 9 4M-13 -1L-9 5L-3 1M13 -1L9 5L3 1' }, p);
      return p;
    });

    const placer = function () { g.setAttribute('transform', 'translate(' + position.join(' ') + ') rotate(' + rotation + ')'); };
    const borner = function (v, max) { return Math.max(0, Math.min(max, v)); };
    const deplacer = function (x, y) { position = [borner(x, options.largeur), borner(y, options.hauteur)]; placer(); };
    const tourner = function (d) { if (!bloque) { rotation = MEP.normaliser(Math.round(rotation + d)); placer(); } };
    const accrocher = function () { position = MEP.aimanter(position, options.cible); placer(); };
    const point = function (e) {
      const p = racineSvg.createSVGPoint();
      p.x = e.clientX; p.y = e.clientY;
      const q = p.matrixTransform(racineSvg.getScreenCTM().inverse());
      return [q.x, q.y];
    };

    /* Loupe : la scène est redessinée plus grande dans un disque. */
    const decoupe = svg('circle', { r: LOUPE }, svg('clipPath', { id: 'decoupe' }, racineSvg));
    const loupe = svg('g', { 'class': 'loupe', visibility: 'hidden' }, racineSvg);
    const vue = svg('g', { 'clip-path': 'url(#decoupe)' }, loupe);
    svg('rect', { width: '100%', height: '100%', 'class': 'fond' }, vue);
    const copie = svg('use', { href: '#' + scene.id }, vue);
    const bord = svg('circle', { r: LOUPE, 'class': 'bord' }, loupe);
    const manche = svg('circle', { r: 16, 'class': 'manche' }, loupe);
    let oeil;
    const placerLoupe = function (x, y) {
      oeil = [borner(x, options.largeur), borner(y, options.hauteur)];
      const cote = oeil[1] > options.hauteur / 2 ? -1 : 1; // le doigt, sur le manche, ne cache pas la vue
      // Près d'un bord, le disque s'arrête pour rester entier ; le point visé reste au centre du disque.
      const disque = [options.largeur, options.hauteur].map(function (max, i) { return Math.max(LOUPE + 3, Math.min(max - LOUPE - 3, oeil[i])); });
      [decoupe, bord, manche].forEach(function (c) { c.setAttribute('cx', disque[0]); c.setAttribute('cy', disque[1]); });
      manche.setAttribute('cy', disque[1] + cote * (LOUPE + 16));
      copie.setAttribute('transform', 'translate(' + (disque[0] - oeil[0] * ZOOM) + ' ' + (disque[1] - oeil[1] * ZOOM) + ') scale(' + ZOOM + ')');
    };
    placerLoupe(options.largeur / 2, options.hauteur / 2);

    // Glisser au doigt ou à la souris : debut(point) renvoie la fonction appelée à chaque mouvement.
    const glisser = function (element, debut, fin) {
      let bouger = null, doigt = null;
      element.addEventListener('pointerdown', function (e) {
        if (bloque && element !== loupe || doigt !== null || e.button) return;
        e.stopPropagation();
        doigt = e.pointerId;
        element.setPointerCapture(doigt);
        bouger = debut(point(e));
      });
      element.addEventListener('pointermove', function (e) { if (e.pointerId === doigt) bouger(point(e)); });
      const lacher = function (e) { if (e.pointerId === doigt) { doigt = null; if (fin) fin(); } };
      element.addEventListener('pointerup', lacher);
      element.addEventListener('pointercancel', lacher);
    };
    const suivre = function (lire, ecrire) {
      return function (p) {
        const depart = lire();
        return function (q) { ecrire(depart[0] + q[0] - p[0], depart[1] + q[1] - p[1]); };
      };
    };
    glisser(g, suivre(function () { return position; }, deplacer), accrocher);
    glisser(loupe, suivre(function () { return oeil; }, placerLoupe));
    poignees.forEach(function (poignee) {
      glisser(poignee, function (p) {
        const depart = rotation, a = MEP.direction(position, p);
        return function (q) { rotation = MEP.normaliser(Math.round(depart + MEP.direction(position, q) - a)); placer(); };
      });
    });

    g.addEventListener('keydown', function (e) {
      const pas = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
      const tour = { '+': 1, '-': -1, PageUp: -10, PageDown: 10 }[e.key];
      if (bloque || !pas && !tour) return;
      e.preventDefault();
      e.stopPropagation();
      if (tour) tourner(tour);
      else { deplacer(position[0] + pas[0], position[1] + pas[1]); accrocher(); }
    });

    const ajuster = function () { // prise d'au moins 48 px quelle que soit l'échelle
      const m = racineSvg.getScreenCTM();
      if (m) poignees.forEach(function (p) { p.firstChild.setAttribute('r', Math.max(17, 24 / m.a)); });
    };
    window.addEventListener('resize', ajuster);
    [['↺ 10°', -10, 'à gauche de 10 degrés'], ['↺ 1°', -1, 'à gauche de 1 degré'], ['↻ 1°', 1, 'à droite de 1 degré'], ['↻ 10°', 10, 'à droite de 10 degrés']].forEach(function (b) {
      outils.append(h('button', { type: 'button', 'class': 'touche', 'aria-label': 'Tourner ' + b[2], clic: function () { tourner(b[1]); } }, b[0]));
    });
    const boutonLoupe = h('button', { type: 'button', 'class': 'touche', 'aria-pressed': 'false', clic: function () {
      const montrer = loupe.getAttribute('visibility') === 'hidden';
      loupe.setAttribute('visibility', montrer ? 'visible' : 'hidden');
      boutonLoupe.setAttribute('aria-pressed', String(montrer));
    } }, 'Loupe');
    outils.append(boutonLoupe);
    placer();
    ajuster();
    return {
      etat: function () { return { position: position.slice(), rotation: rotation }; },
      bloquer: function () { bloque = true; },
      poser: function (p, d) { position = p.slice(); rotation = MEP.normaliser(d); placer(); }
    };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
