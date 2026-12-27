/*
 * exercices/communs/6G5erreurs.js — les six dessins du jeu des cinq erreurs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g5 = MEP.g5;

  // Une figure fait 340 sur 400, axe à x = 360. La figure 2 est le symétrique calculé de la figure 1, sauf les erreurs.
  const AXE = 360, H = 400;
  // Petits dessins autour de (0, 0), d'environ 40 sur 40 : [remplissage, chemin]
  const B = 'none';
  const DESSINS = {
    drapeau: [['#f6c9d4', 'M-12 -22L16 -13L-12 -4Z'], [B, 'M-12 22V-22']],
    porte: [['#e8d3b0', 'M-14 -24H14V24H-14Z'], ['#1c2733', 'M4 0A4 4 0 1 0 12 0A4 4 0 1 0 4 0Z']],
    fenetre: [['#ffffff', 'M-18 -18H18V18H-18Z'], ['#6f9fcf', 'M-18 -18H0V0H-18Z'], [B, 'M-18 0H18M0 -18V18']],
    oiseau: [[B, 'M-22 -4Q-11 -16 0 4Q11 -16 22 -4']],
    poisson: [['#f7d9a0', 'M-20 0Q-4 -20 12 0Q-4 20 -20 0Z'], ['#f7d9a0', 'M12 0L23 -11V11Z'], ['#1c2733', 'M-12 -3A2.5 2.5 0 1 0 -7 -3A2.5 2.5 0 1 0 -12 -3Z'], [B, 'M-6 -11L2 -20L4 -8']],
    etoile: [['#f7e08a', 'M0 -21L6 -7L21 -6L9 4L13 19L0 11L-13 19L-9 4L-21 -6L-6 -7Z']],
    lune: [['#f7e08a', 'M8 -21A21 21 0 1 0 8 21A24 24 0 0 1 8 -21Z']],
    rond: [['#cfe3f7', 'M-18 0A18 18 0 1 0 18 0A18 18 0 1 0 -18 0Z']],
    croix: [['#f2b9a8', 'M-7 -20H7V-7H20V7H7V20H-7V7H-20V-7H-7Z']],
    escalier: [['#d8dde3', 'M-21 21V8H-7V-6H7V-21H21V21Z']],
    echelle: [[B, 'M-18 24L0 -24M0 24L18 -24M-13 12H5M-9 1H9M-4 -11H14']],
    fleur: [[B, 'M0 24V-4'], ['#bfe3c9', 'M0 18L17 4L14 19Z'], ['#f6c9d4', 'M-11 -12A11 11 0 1 0 11 -12A11 11 0 1 0 -11 -12Z']],
    demirond: [['#f2b9a8', 'M-20 -9H20A20 20 0 0 1 -20 -9Z']],
    ancre: [[B, 'M0 -14V20M-10 -6H10M-17 4Q-13 20 0 20Q13 20 17 4'], ['#ffffff', 'M-5 -18A5 5 0 1 0 5 -18A5 5 0 1 0 -5 -18Z']],
    nuage: [['#e6ebf0', 'M-22 12H22Q24 0 12 0Q8 -8 0 -4Q-6 -20 -16 -8Q-28 0 -22 12Z']],
    triangle: [['#cdb8e6', 'M-18 18H18V-18Z']]
  };
  // [dessin, nom, x, y, échelle, erreur, dx ou facteur, dy]. Erreurs : sens (non retourné), bas (à l'envers), decale, taille, absent
  const SCENES = [
    { nom: 'une maison', decor: ['M50 190H290V376H50Z', 'M30 190L170 66L310 190Z', 'M10 376H350'], objets: [
      ['drapeau', 'le drapeau', 182, 42, 1.1, 'sens'], ['fenetre', 'une fenêtre', 100, 240, 1.2, 'sens'], ['fenetre', 'une fenêtre', 240, 235, 1.2, 'decale', -40, 25], ['porte', 'la porte', 160, 341, 1.4, 'sens'], ['rond', 'la lucarne ronde', 170, 140, .9, 'absent'],
      ['lune', 'la lune', 310, 45, 1.1, 'sens'], ['etoile', 'l’étoile', 45, 50, .9, 'decale', 55, 0], ['echelle', 'l’échelle', 262, 340, 1.1, 'sens'], ['fleur', 'la fleur', 85, 346, 1.1, 'taille', .55], ['oiseau', 'l’oiseau', 250, 95, 1, 'absent']] },
    { nom: 'un bateau', decor: ['M40 270H310L270 350H90Z', 'M170 270V56', 'M180 78V250H290Z'], objets: [
      ['drapeau', 'le drapeau', 182, 36, 1, 'sens'], ['rond', 'un hublot', 110, 305, .7, 'decale', 0, -65], ['rond', 'un hublot', 170, 305, .7, 'taille', 1.7], ['rond', 'un hublot', 230, 305, .7, 'absent'], ['poisson', 'un poisson', 110, 378, 1, 'sens'],
      ['poisson', 'un poisson', 250, 378, 1, 'bas'], ['oiseau', 'l’oiseau', 60, 60, 1, 'taille', 1.8], ['nuage', 'le nuage', 285, 55, 1.3, 'sens'], ['ancre', 'l’ancre', 40, 330, 1.1, 'bas'], ['triangle', 'la petite voile', 118, 165, 1.6, 'sens']] },
    { nom: 'un robot', decor: ['M110 62H230V152H110Z', 'M155 152H185V170H155Z', 'M90 170H250V312H90Z', 'M110 312H150V372H110Z', 'M190 312H230V372H190Z'], objets: [
      ['rond', 'un œil', 140, 92, .7, 'taille', 1.6], ['etoile', 'un œil', 200, 92, .7, 'absent'], ['demirond', 'la bouche', 170, 133, .8, 'bas'], ['drapeau', 'le drapeau', 182, 38, 1, 'sens'], ['triangle', 'un bras', 52, 215, 1.4, 'sens'],
      ['ancre', 'un bras', 290, 215, 1.4, 'bas'], ['fenetre', 'l’écran', 130, 212, 1.1, 'sens'], ['lune', 'le croissant', 212, 212, 1, 'sens'], ['croix', 'la croix', 130, 278, .9, 'decale', 80, 0], ['escalier', 'l’escalier', 295, 350, 1.1, 'absent']] },
    { nom: 'un château', decor: ['M100 200H240V376H100Z', 'M40 135H100V376H40Z', 'M240 135H300V376H240Z', 'M10 376H350'], objets: [
      ['drapeau', 'un drapeau', 80, 111, 1.1, 'sens'], ['drapeau', 'un drapeau', 280, 111, 1.1, 'absent'], ['porte', 'la porte', 170, 342, 1.4, 'sens'], ['rond', 'une ouverture ronde', 70, 180, .8, 'taille', 1.6], ['fenetre', 'une fenêtre', 270, 180, .9, 'decale', 0, 75],
      ['lune', 'la lune', 180, 50, 1.2, 'sens'], ['oiseau', 'l’oiseau', 140, 145, 1, 'decale', 65, 0], ['triangle', 'le triangle', 200, 250, 1, 'bas'], ['escalier', 'l’escalier', 70, 330, 1, 'sens'], ['croix', 'la croix', 130, 245, .9, 'absent']] },
    { nom: 'un aquarium', decor: ['M20 60H340V376H20Z', 'M20 92H340', 'M20 345H340'], objets: [
      ['poisson', 'un poisson', 90, 135, 1.4, 'sens'], ['poisson', 'un poisson', 235, 160, 1.4, 'bas'], ['etoile', 'l’étoile de mer', 55, 318, .9, 'absent'], ['ancre', 'l’ancre', 185, 315, 1.2, 'bas'], ['escalier', 'l’escalier', 285, 318, 1.1, 'sens'],
      ['fleur', 'la plante', 118, 312, 1.2, 'taille', .5], ['rond', 'une bulle', 160, 118, .5, 'decale', 0, 90], ['rond', 'une bulle', 310, 118, .6, 'absent'], ['lune', 'le croissant', 70, 225, 1.1, 'sens'], ['triangle', 'le triangle', 270, 240, 1.1, 'sens']] },
    { nom: 'un jardin', decor: ['M157 236H187V376H157Z', 'M77 148A95 95 0 1 0 267 148A95 95 0 1 0 77 148Z', 'M10 376H350'], objets: [
      ['oiseau', 'l’oiseau', 45, 45, 1.1, 'decale', 0, 60], ['rond', 'une pomme', 135, 125, .7, 'absent'], ['rond', 'une pomme', 210, 120, .7, 'decale', 0, 70], ['echelle', 'l’échelle', 232, 340, 1.4, 'sens'], ['fleur', 'une fleur', 45, 346, 1.1, 'taille', .55],
      ['fleur', 'une fleur', 110, 346, 1.1, 'sens'], ['lune', 'la lune', 310, 45, 1.2, 'sens'], ['drapeau', 'le drapeau', 305, 343, 1.3, 'sens'], ['nuage', 'le nuage', 308, 190, 1.2, 'sens'], ['triangle', 'le triangle', 128, 190, .9, 'bas']] }
  ];
  const DITES = { sens: 'n’avait pas été retourné', bas: 'était à l’envers', decale: 'n’était pas à la bonne place', taille: 'n’avait pas la bonne taille', absent: 'avait été oublié' };
  g5.scenes = SCENES;
  g5.largeurScene = 2 * AXE;
  g5.hauteurScene = H + 40;
  // « la fenêtre (ce dessin n'avait pas été retourné) »
  g5.direErreur = function (scene, i) { const o = SCENES[scene].objets[i]; return o[1] + ' (ce dessin ' + DITES[o[5]] + ')'; };
  // Centre d'un objet, dans la figure 2 : à sa bonne place, ou là où il est mal dessiné.
  g5.centreObjet = function (scene, i, faux) {
    const o = SCENES[scene].objets[i], d = faux && o[5] === 'decale' ? [o[6], o[7]] : [0, 0];
    return [2 * AXE - o[2] - d[0], o[3] + d[1]];
  };
  // Zones parcourues au clavier dans la figure 2, rangées de haut en bas, puis de gauche à droite. Elles ne dépendent que du dessin, jamais des
  // erreurs tirées : la bonne place de chaque objet, la place de ceux qui peuvent être décalés, et des endroits où il n'y a jamais rien.
  const ZONES = 17, RANGEE = 60;
  g5.zonesScene = function (scene) {
    const l = [];
    SCENES[scene].objets.forEach(function (o, i) { l.push(g5.centreObjet(scene, i, false)); if (o[5] === 'decale') l.push(g5.centreObjet(scene, i, true)); });
    while (l.length < ZONES) { // l'endroit le plus éloigné des autres zones
      let mieux = null, loin = 0;
      for (let y = 35; y <= 385; y += 10) for (let x = AXE + 40; x <= 2 * AXE - 40; x += 10) {
        const d = Math.min.apply(null, l.map(function (p) { return g5.dist(p, [x, y]); }));
        if (d > loin) { loin = d; mieux = [x, y]; }
      }
      l.push(mieux);
    }
    l.sort(function (a, b) { return a[1] - b[1]; });
    const rangees = [];
    l.forEach(function (p) { const r = rangees[rangees.length - 1]; if (r && p[1] - r[0][1] < RANGEE) r.push(p); else rangees.push([p]); });
    rangees.forEach(function (r) { r.sort(function (a, b) { return a[0] - b[0]; }); });
    return rangees;
  };
  const forme = function (f, parent) { MEP.svg('path', { d: f[1], fill: f[0], stroke: '#1c2733', 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }, parent); };
  const poser = function (o, erreur, parent) {
    const g = MEP.svg('g', {}, parent), decale = erreur === 'decale' ? [o[6], o[7]] : [0, 0], k = o[4] * (erreur === 'taille' ? o[6] : 1);
    if (erreur === 'absent') return;
    g.setAttribute('transform', 'translate(' + (o[2] + decale[0]) + ' ' + (o[3] + decale[1]) + ') scale(' + (erreur === 'sens' ? -k : k) + ' ' + (erreur === 'bas' ? -k : k) + ')');
    DESSINS[o[0]].forEach(function (f) { forme(f, g); });
  };
  // erreurs : rangs des objets encore faux dans la figure 2
  g5.dessinerScene = function (svg, scene, erreurs) {
    const s = SCENES[scene];
    [false, true].forEach(function (image) {
      const g = MEP.svg('g', image ? { transform: 'matrix(-1 0 0 1 ' + 2 * AXE + ' 0)' } : {}, svg);
      s.decor.forEach(function (d) { forme(['#f7f8fa', d], g); });
      s.objets.forEach(function (o, i) { poser(o, image && erreurs.indexOf(i) >= 0 ? o[5] : '', g); });
    });
    MEP.trait([AXE, 0], [AXE, g5.hauteurScene], svg).setAttribute('style', 'stroke-dasharray:18 5 4 5');
    MEP.lettre(AXE - 20, H + 24, '(d)', svg);
    MEP.lettre(170, H + 24, 'figure 1', svg);
    MEP.lettre(2 * AXE - 170, H + 24, 'figure 2', svg);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
