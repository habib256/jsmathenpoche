/*
 * 6G4mesure.js — mesurer un angle avec le rapporteur : ce que partagent les séries 6G4s2 et 6G4s4
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const M = MEP.mesurer = {};
  const LARGEUR = 460, HAUTEUR = 330, COTE = 220, BAS = 265, HAUT = 65;

  // Les dix situations de 6G4s2ex5, communes à 6G4s2ex3, ex4 et ex6 dans l'original :
  // hauteur du sommet, direction du premier côté (de, à), sens de l'angle.
  const SITUATIONS = [
    [BAS, 0, 0, -1], [BAS, 180, 180, 1], [HAUT, -13, 0, 1], [HAUT, -179, -166, -1], [BAS, 0, 13, -1],
    [BAS, 166, 180, 1], [HAUT, 0, 13, 1], [HAUT, 166, 180, -1], [BAS, -13, 0, -1], [BAS, -180, -166, 1]
  ];
  M.situation = function (numero, alea) {
    const s = SITUATIONS[numero - 1];
    return { sommet: [LARGEUR / 2, s[0]], cote: alea.entier(s[1], s[2]), sens: s[3] };
  };
  M.auSommet = function (q, position) { return position[0] === q.sommet[0] && position[1] === q.sommet[1]; };

  /* ---------- 6G4s2ex3 et ex4 : mesure entière, comme 6G4s2ex5 ---------- */

  M.verifier = function (q, r) {
    const t = r.texte;
    if (!t) return 'vide';
    if (!M.auSommet(q, r.position)) return 'place';
    if (t.indexOf('°') < 0) return 'unite';
    if (!/^\d+°$/.test(t)) return 'ecriture';
    const n = parseInt(t, 10); // les zéros inutiles au début sont acceptés
    return n === q.mesure ? 'juste' : n === 180 - q.mesure ? 'ligne' : 'faux';
  };
  M.messages = {
    place: 'Le rapporteur est mal placé !',
    unite: 'Tu as oublié l’unité de mesure !',
    ligne: 'Tu t’es trompé de ligne de graduation !',
    ecriture: 'L’écriture de ta réponse est incorrecte !',
    faux: 'Faux !'
  };
  M.exemples = function (q) {
    const m = q.mesure, r = function (texte, position) { return { texte: texte, position: position || q.sommet }; };
    return [[r(''), 'vide'], [r(m + '°', [q.sommet[0] + 1, q.sommet[1]]), 'place'], [r(m + '°', [q.sommet[0], q.sommet[1] - 1]), 'place'], [r(String(m)), 'unite'], [r('°' + m), 'ecriture'],
      [r(m + 1 + '°'), m + 1 === 180 - m ? 'ligne' : 'faux'], [r('0' + m + '°'), 'juste'], [r(180 - m + '°'), m === 90 ? 'juste' : 'ligne']];
  };
  M.explication = function (q) {
    return 'Un côté passe par le zéro ; sur la même ligne de graduation, l’autre côté passe par ' + q.mesure + '. L’angle mesure ' + q.mesure + '°.';
  };

  // Rotation du rapporteur qui met un zéro sur le premier côté et les graduations sur l'angle.
  M.rotationJuste = function (q) { return MEP.normaliser(q.sens > 0 ? q.cote + 180 : q.cote); };

  // Figure : l'angle et le rapporteur mobile. sansDegres : graduation de 5 en 5 degrés seulement.
  M.figure = function (q, zone, mesure, sansDegres) {
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + LARGEUR + ' ' + HAUTEUR, 'class': 'mobile' }, zone), scene = MEP.svg('g', { id: 'scene' }, svg);
    const outils = MEP.html('div', { 'class': 'outils', role: 'group', 'aria-label': 'Tourner le rapporteur' }), x = q.sommet[0], y = q.sommet[1];
    zone.append(outils);
    MEP.secteur(x, y, 62, q.cote, q.sens * mesure, scene);
    const rapporteur = MEP.creerRapporteur(svg, scene, { largeur: LARGEUR, hauteur: HAUTEUR, position: [140, 210], cible: q.sommet }, outils);
    if (sansDegres) M.effacer(scene, '.fin');
    const cotes = MEP.svg('g', { 'class': 'cotes' }, scene); // au-dessus du rapporteur transparent, pour bien lire
    [q.cote, q.cote + q.sens * mesure].forEach(function (d) { MEP.trait([x, y], MEP.polaire(x, y, COTE, d), cotes); });
    return {
      lire: function (texte) { return { texte: texte, position: rapporteur.etat().position }; },
      corriger: function () { rapporteur.poser(q.sommet, M.rotationJuste(q)); },
      bloquer: rapporteur.bloquer
    };
  };
  M.effacer = function (parent, choix) { [].forEach.call(parent.querySelectorAll(choix), function (e) { e.parentNode.removeChild(e); }); };

  // Aide : le rapporteur bien posé sur un angle de 40 degrés (d'une autre valeur au besoin).
  M.aide = function (zone, etapes, sansDegres) {
    const svg = MEP.svg('svg', { viewBox: '-215 -215 430 235', 'class': 'schema', role: 'img', 'aria-label': 'Rapporteur bien placé sur un angle de 40 degrés' }, zone);
    MEP.secteur(0, 0, 62, -40, 40, svg);
    MEP.dessinerRapporteur(svg);
    if (sansDegres) M.effacer(svg, '.fin');
    [0, -40].forEach(function (d) { MEP.trait([0, 0], MEP.polaire(0, 0, 213, d), svg); });
    zone.append(MEP.html('ol', {}, etapes.map(function (t) { return MEP.html('li', {}, t); })));
  };
  M.POSER = [
    'Fais glisser le rapporteur pour poser son centre sur le sommet de l’angle.',
    'Tourne-le (poignées rondes ou boutons) pour qu’un côté de l’angle passe par un zéro et que l’autre côté soit sous les graduations.',
    'Pars de ce zéro et suis la même ligne de graduation jusqu’à l’autre côté. Ici, on part du zéro de droite, ligne intérieure : on lit 40.'
  ];
  M.VERIFIER = 'Vérifie : un angle aigu mesure moins de 90°, un angle obtus mesure plus de 90°.';
  M.UNITE = 'Écris le nombre suivi de l’unité : le degré (°).';

  /* ---------- 6G4s2ex1 et ex2 : trois mesures à l'œil ---------- */

  // Trois mesures par question, relevées dans l'original : a1, puis a2 = a1 + écart, puis a3 au hasard
  // ([de, à]) ou a3 = a2 + écart (nombre seul en tête). Deux mesures diffèrent toujours d'au moins 20°.
  const OEIL = [
    [[5, 45], [40, 45], [90, 179]], [[5, 55], [30, 35], [90, 179]], [[5, 65], [20, 25], [90, 179]],
    [[95, 135], [40, 45], [10, 89]], [[95, 145], [30, 35], [10, 89]], [[95, 155], [20, 25], [10, 89]],
    [[5, 20], [30, 34], [30, 35], true], [[5, 40], [20, 25], [20, 25], true], [[95, 110], [30, 35], [30, 35], true], [[95, 130], [20, 25], [20, 25], true]
  ];
  M.tirerOeil = function (numero, alea) {
    const t = OEIL[numero - 1], a = alea.entier(t[0][0], t[0][1]), b = a + alea.entier(t[1][0], t[1][1]);
    let c;
    do c = (t[3] ? b : 0) + alea.entier(t[2][0], t[2][1]); while (Math.abs(c - a) < 20 || Math.abs(c - b) < 20);
    return [a, b, c];
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
