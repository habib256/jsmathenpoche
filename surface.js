/*
 * surface.js — dessin à manipuler au doigt, commun aux composants
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Sert à droite-graduee.js, quadrillage.js, graphiques.js et operations-posees.js ; un exercice ne l'appelle pas directement.
//   const s = MEP.surface('droite', 'droite', 720, 190, 'Droite graduée');
//   s.noeud   élément à placer dans la page     s.svg     dessin     s.bas   rangée de boutons
//   s.glisser(element, debut, fin)              debut(point) renvoie la fonction appelée à chaque mouvement ;
//                                               fin(point, appui) ; appui : le doigt n'a presque pas bougé
//   s.ecran(x, y)  point du dessin -> écran     s.taille(f)   f(échelle), au départ et quand la taille change
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const SEUIL = 8; // déplacement, en pixels, qui distingue un glissé d'un appui

  MEP.surface = function (nom, genre, largeur, hauteur, etiquette) {
    const h = MEP.html;
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + largeur + ' ' + hauteur, role: 'group', 'aria-label': etiquette || 'Figure à compléter' });
    const bas = h('div', { 'class': 'commandes' });
    const noeud = h('div', { 'class': 'surface', 'data-champ': nom, 'data-manipuler': genre }, [svg, bas]);
    const suivis = [];
    let doigt = null;
    const s = { noeud: noeud, svg: svg, bas: bas, bloquee: false, largeur: largeur, hauteur: hauteur };
    s.point = function (e) {
      const p = svg.createSVGPoint();
      p.x = e.clientX; p.y = e.clientY;
      const q = p.matrixTransform(svg.getScreenCTM().inverse());
      return [q.x, q.y];
    };
    s.ecran = function (x, y) { const m = svg.getScreenCTM(); return [m.a * x + m.e, m.d * y + m.f]; };
    s.glisser = function (element, debut, fin) { // un seul doigt à la fois
      let bouger = null, depart = null, loin = false, dernier = null;
      element.addEventListener('pointerdown', function (e) {
        if (s.bloquee || doigt !== null || e.button) return;
        e.stopPropagation();
        doigt = e.pointerId;
        depart = [e.clientX, e.clientY];
        loin = false;
        dernier = s.point(e);
        element.setPointerCapture(doigt);
        bouger = debut(dernier) || function () {};
      });
      element.addEventListener('pointermove', function (e) {
        if (!bouger || e.pointerId !== doigt) return;
        if (!loin && Math.hypot(e.clientX - depart[0], e.clientY - depart[1]) <= SEUIL) return;
        loin = true;
        dernier = s.point(e);
        bouger(dernier);
      });
      const lacher = function (annule) {
        return function (e) {
          if (!bouger || e.pointerId !== doigt) return;
          doigt = null;
          bouger = null;
          if (fin) fin(dernier, !loin, annule);
        };
      };
      element.addEventListener('pointerup', lacher(false));
      element.addEventListener('pointercancel', lacher(true));
    };
    const mesurer = function () { const m = svg.getScreenCTM(); if (m && m.a) suivis.forEach(function (f) { f(m.a); }); };
    s.taille = function (f) { suivis.push(f); setTimeout(mesurer, 0); };
    if (window.ResizeObserver) new ResizeObserver(mesurer).observe(noeud); else window.addEventListener('resize', mesurer);
    s.bouton = function (texte, etiquetteBouton, clic) {
      const b = h('button', { type: 'button', 'class': 'touche', clic: function () { if (!s.bloquee) clic(b); } }, texte);
      if (etiquetteBouton) b.setAttribute('aria-label', etiquetteBouton);
      bas.append(b);
      return b;
    };
    s.bloquer = function () { s.bloquee = true; bas.hidden = true; noeud.classList.add('bloquee'); };
    return s;
  };

  // Étiquette dans un dessin : un texte, ou une fraction ['3', '4'].
  MEP.texteSvg = function (parent, x, y, contenu, classe) {
    if (!Array.isArray(contenu)) return MEP.svg('text', { 'class': classe || 'legende', x: x, y: y, dy: '.35em' }, parent, String(contenu));
    const g = MEP.svg('g', { 'class': classe || 'legende' }, parent), demi = Math.max(String(contenu[0]).length, String(contenu[1]).length) * 6 + 3;
    MEP.svg('text', { x: x, y: y - 12, dy: '.35em' }, g, String(contenu[0]));
    MEP.svg('path', { 'class': 'trait', d: 'M' + (x - demi) + ' ' + y + 'h' + 2 * demi }, g);
    MEP.svg('text', { x: x, y: y + 13, dy: '.35em' }, g, String(contenu[1]));
    return g;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
