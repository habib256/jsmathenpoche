/*
 * exercices/communs/6G3points.js — feuille de points nommés à toucher, dans l’ordre, pour tracer un polygone
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g3 = MEP.g3 || {};
  const LARGE = 720, HAUT = 420, ECART = 84; // au moins 44 px entre deux points sur la tablette

  // Complète une liste de points par d'autres, assez loin les uns des autres. zones : [x1, x2, y1, y2] des premiers.
  G.tirerPoints = function (alea, zones, total, permis) {
    for (;;) {
      const p = [];
      for (let essais = 0; p.length < total && essais < 400; essais++) {
        const z = zones[p.length] || [50, LARGE - 50, 45, HAUT - 45], n = [alea.entier(z[0], z[1]), alea.entier(z[2], z[3])];
        if (p.every(function (a) { return G.distance(a, n) >= ECART; })) p.push(n);
      }
      if (p.length === total && permis(p)) return p;
    }
  };

  // points { A: [x, y] } ; n : nombre de sommets. Se lit comme le mot formé par les points touchés.
  G.feuillePoints = function (zone, points, n) {
    const h = MEP.html, svg = G.feuille(zone, [0, 0, LARGE, HAUT], 'Points à relier', 'mobile'), traces = MEP.svg('g', {}, svg), corrige = MEP.svg('g', {}, svg);
    let choisis = [], bloque = false;
    const etat = h('p', { 'class': 'mode', role: 'status' });
    const chemin = function (mot, ferme) { return 'M' + mot.map(function (l) { return points[l].join(' '); }).join('L') + (ferme ? 'Z' : ''); };
    const afficher = function () {
      MEP.vider(traces);
      if (choisis.length > 1) MEP.svg('path', { 'class': 'marque', d: chemin(choisis, choisis.length === n) }, traces);
      choisis.forEach(function (l) { MEP.svg('circle', { 'class': 'rond', cx: points[l][0], cy: points[l][1], r: 13 }, traces); });
      Object.keys(points).forEach(function (l) { svg.querySelector('[data-point="' + l + '"]').setAttribute('aria-pressed', String(choisis.indexOf(l) >= 0)); });
      etat.textContent = !choisis.length ? 'Touche les sommets l’un après l’autre.' : choisis.length < n ? 'Sommets touchés : ' + choisis.join(', ') + '. Touche encore le dernier pour l’enlever.' : 'Figure tracée : ' + choisis.join('') + '. « Effacer » permet de recommencer.';
    };
    const toucher = function (l) {
      if (bloque) return;
      if (choisis[choisis.length - 1] === l) choisis.pop();
      else if (choisis.length < n && choisis.indexOf(l) < 0) choisis.push(l);
      afficher();
    };
    Object.keys(points).forEach(function (l) {
      const p = points[l];
      MEP.croix(p[0], p[1], svg);
      G.ecrire([p[0] + 17, p[1] - 17], l, svg, 'lettre');
      const c = MEP.svg('circle', { 'class': 'toucher', cx: p[0], cy: p[1], r: 36, role: 'button', tabindex: 0, 'data-point': l, 'aria-label': 'Point ' + l, style: 'cursor:pointer' }, svg);
      c.addEventListener('click', function () { toucher(l); });
      c.addEventListener('keydown', function (e) { if (e.key === ' ') { // Entrée valide la réponse
        e.preventDefault(); e.stopPropagation(); toucher(l); } });
    });
    const effacer = h('button', { type: 'button', 'class': 'secondaire', clic: function () { if (!bloque) { choisis = []; afficher(); } } }, 'Effacer');
    zone.append(etat, effacer);
    afficher();
    return {
      lire: function () { return choisis.join(''); },
      corriger: function (mot) {
        MEP.vider(traces);
        if (choisis.length > 1) MEP.svg('path', { 'class': 'marque' , d: chemin(choisis, choisis.length === n) }, MEP.svg('g', { 'class': 'reponse-svg refuse' }, corrige));
        MEP.svg('path', { 'class': 'marque', d: chemin(mot.split(''), true) }, MEP.svg('g', { 'class': 'reponse-svg corrige' }, corrige));
        etat.textContent = 'En trait plein : la bonne figure. En pointillés : la tienne.';
      },
      bloquer: function () { bloque = true; effacer.hidden = true; }
    };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
