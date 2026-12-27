/*
 * 6G4equerre.js — reconnaître la nature d’un angle avec l’équerre (série 6G4s3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const E = MEP.angleEquerre = {};
  const COTE = 185;
  E.SOMMET = [420, 210]; // sur la feuille de 720 sur 420
  E.DEPART = { x: 70, y: 340, rotation: 0 }; // équerre rangée à gauche
  E.CHOIX = [['aigu', 'aigu'], ['droit', 'droit'], ['obtus', 'obtus']];

  E.nature = function (mesure) { return mesure < 90 ? 'aigu' : mesure > 90 ? 'obtus' : 'droit'; };
  E.phrase = function (mesure) { return mesure < 90 ? 'est plus petit qu’un angle droit : il est aigu' : mesure > 90 ? 'est plus grand qu’un angle droit : il est obtus' : 'est un angle droit'; };

  // Angle : { cote, sens, mesure }. L'équerre occupe les directions de rotation - 90 à rotation.
  // Bien posée, elle suit un côté de l'angle et recouvre l'autre côté ou s'arrête avant lui : deux rotations limites.
  E.rotations = function (a) {
    const debut = a.sens > 0 ? a.cote : a.cote - a.mesure;
    return [debut + a.mesure, debut + 90]; // le long du dernier côté, le long du premier
  };
  E.pose = function (a, sommet) { return { x: sommet[0], y: sommet[1], rotation: ((E.rotations(a)[0] % 360) + 360) % 360 }; };
  E.bienPosee = function (a, sommet, equerre) {
    if (!equerre || !equerre.visible || Math.hypot(equerre.x - sommet[0], equerre.y - sommet[1]) > MEP.geo.TOL.pose) return false;
    const l = E.rotations(a), milieu = (l[0] + l[1]) / 2;
    return Math.abs(MEP.geo.ecartAngle(milieu, equerre.rotation)) <= Math.abs(l[0] - l[1]) / 2 + MEP.geo.TOL.poseAngle;
  };

  // Marque d'un angle : un arc, ou le petit carré de l'angle droit. rempli : secteur coloré.
  E.marque = function (sommet, a, rayon, parent, rempli) {
    const x = sommet[0], y = sommet[1], p = function (d, r) { return MEP.polaire(x, y, r, d); };
    if (a.mesure === 90) {
      const u = p(a.cote, rayon), v = p(a.cote + a.sens * 90, rayon);
      return MEP.svg('path', { 'class': 'arc', d: 'M' + u.join(' ') + 'L' + (u[0] + v[0] - x) + ' ' + (u[1] + v[1] - y) + 'L' + v.join(' ') }, parent);
    }
    if (rempli) return MEP.secteur(x, y, rayon, a.cote, a.sens * a.mesure, parent);
    const u = p(a.cote, rayon), v = p(a.cote + a.sens * a.mesure, rayon);
    return MEP.svg('path', { 'class': 'arc', d: 'M' + u.join(' ') + 'A' + rayon + ' ' + rayon + ' 0 0 ' + (a.sens > 0 ? 1 : 0) + ' ' + v.join(' ') }, parent);
  };

  // Feuille avec un seul angle et l'équerre. code : l'angle droit porte son petit carré.
  E.plan = function (zone, a, code, pose) {
    const s = E.SOMMET, bout = function (d) { return MEP.polaire(s[0], s[1], COTE, d); };
    const plan = MEP.creerPlan(zone, { outils: ['equerre'], actif: 'equerre', modes: [], instruments: { equerre: pose || E.DEPART },
      objets: [a.cote, a.cote + a.sens * a.mesure].map(function (d) { return { type: 'segment', a: s, b: bout(d) }; }) });
    const fond = MEP.svg('g', {}, plan.svg), calque = plan.svg.querySelector('.calque-donnees');
    if (a.mesure === 90 && !code) MEP.secteur(s[0], s[1], 40, a.cote, a.sens * 90, fond); else E.marque(s, a, 40, fond, true);
    calque.insertBefore(fond, calque.firstChild);
    return plan;
  };

  /* ---------- Plusieurs angles, une seule validation (6G4s3ex4 et ex5) ---------- */

  // q.angles : liste d'angles ; noms : nom des champs, dans le même ordre.
  E.solution = function (q, noms) { return noms.reduce(function (s, n, i) { s[n] = E.nature(q.angles[i].mesure); return s; }, {}); };
  E.fautes = function (q, r, noms) { return noms.filter(function (n, i) { return r[n] !== E.nature(q.angles[i].mesure); }); };
  E.verifier = function (q, r, noms) {
    const vides = noms.filter(function (n) { return !r[n]; }).length, fautes = E.fautes(q, r, noms);
    if (vides) return vides === noms.length ? 'vide' : 'incomplet';
    if (!fautes.length) return 'juste';
    return fautes.some(function (n) { return q.angles[noms.indexOf(n)].mesure === 90; }) ? 'code' : 'faux';
  };
  E.exemples = function (q, noms) {
    const s = E.solution(q, noms), autre = function (n, v) { const r = Object.assign({}, s); r[n] = v; return r; }, liste = [[autre(noms[3], ''), 'incomplet']];
    noms.forEach(function (n) { liste.push(s[n] === 'droit' ? [autre(n, 'aigu'), 'code'] : [autre(n, 'droit'), 'faux'], [autre(n, s[n] === 'obtus' ? 'aigu' : 'obtus'), s[n] === 'droit' ? 'code' : 'faux']); });
    return liste;
  };

  E.tirerMesure = function (alea) { // deux chances sur cinq d'être aigu, une droit, deux obtus
    const n = alea.entier(0, 4);
    return n < 2 ? alea.entier(85, 88) : n === 2 ? 90 : alea.entier(92, 95);
  };

  // Aide : l'équerre posée sur un angle aigu, un angle droit et un angle obtus.
  E.aide = function (zone) {
    const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 560 235', 'class': 'schema', role: 'img', 'aria-label': 'Équerre posée sur un angle aigu, un angle droit et un angle obtus' }, zone);
    [[20, 65], [205, 90], [420, 115]].forEach(function (a) {
      MEP.secteur(a[0], 205, 34, -a[1], a[1], svg);
      MEP.dessinerInstrument('equerre', MEP.svg('g', { transform: 'translate(' + a[0] + ' 205)', opacity: .8 }, svg));
      [0, -a[1]].forEach(function (d) { MEP.trait([a[0], 205], MEP.polaire(a[0], 205, d ? 195 : 130, d), svg); });
      MEP.lettre(a[0] + 60, 222, E.nature(a[1]), svg);
    });
    zone.append(h('ol', {}, ['Fais glisser l’équerre : le coin de son angle droit va sur le sommet de l’angle.', 'Tourne-la (poignée ronde ou boutons) pour qu’un côté de son angle droit suive un côté de l’angle.', 'Regarde l’autre côté de l’angle.'].map(function (t) { return h('li', {}, t); })),
      h('ul', {}, ['S’il est caché sous l’équerre, l’angle est plus petit que l’angle droit : il est aigu.', 'S’il suit l’autre bord de l’équerre, l’angle est droit.', 'S’il dépasse de l’équerre, l’angle est plus grand que l’angle droit : il est obtus.'].map(function (t) { return h('li', {}, t); })));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
