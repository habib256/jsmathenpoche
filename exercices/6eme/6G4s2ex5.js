/*
 * 6G4s2ex5.js — « Mesure au degré près »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const LARGEUR = 460, HAUTEUR = 330, COTE = 220;
  const BAS = 265, HAUT = 65; // hauteur du sommet, selon que l'angle s'ouvre vers le haut ou vers le bas

  // Une ligne par question, comme dans l'original :
  // hauteur du sommet, direction du premier côté (de, à), sens de l'angle.
  const SITUATIONS = [
    [BAS, 0, 0, -1], [BAS, 180, 180, 1], [HAUT, -13, 0, 1], [HAUT, -179, -166, -1], [BAS, 0, 13, -1],
    [BAS, 166, 180, 1], [HAUT, 0, 13, 1], [HAUT, 166, 180, -1], [BAS, -13, 0, -1], [BAS, -180, -166, 1]
  ];

  const exo = {
    id: '6G4s2ex5',
    titre: 'Mesure au degré près',
    essais: 2,
    modules: ['rapporteur'],
    messages: {
      place: 'Le rapporteur est mal placé !',
      unite: 'Tu as oublié l’unité de mesure !',
      ligne: 'Tu t’es trompé de ligne de graduation !',
      ecriture: 'L’écriture de ta réponse est incorrecte !',
      faux: 'Faux !'
    },
    tirer: function (numero, alea) {
      const s = SITUATIONS[numero - 1];
      return { sommet: [LARGEUR / 2, s[0]], cote: alea.entier(s[1], s[2]), sens: s[3], mesure: alea.entier(5, 180) };
    },
    // reponse : { texte, position du centre du rapporteur }
    verifier: function (q, reponse) {
      const t = reponse.texte;
      if (!t) return 'vide';
      if (reponse.position[0] !== q.sommet[0] || reponse.position[1] !== q.sommet[1]) return 'place';
      if (t.indexOf('°') < 0) return 'unite';
      if (!/^\d+°$/.test(t)) return 'ecriture';
      const n = parseInt(t, 10); // les zéros inutiles au début sont acceptés
      return n === q.mesure ? 'juste' : n === 180 - q.mesure ? 'ligne' : 'faux';
    },
    solution: function (q) { return q.mesure + '°'; },
    // Pour les tests : la réponse complète, avec la position du rapporteur (voir tests/gestes/6G4s2ex5.mjs).
    reponseJuste: function (q) { return { texte: q.mesure + '°', position: q.sommet }; },
    exemples: function (q) {
      const r = function (texte, position) { return { texte: texte, position: position || q.sommet }; }, m = q.mesure;
      return [[r(''), 'vide'], [r(m + '°', [q.sommet[0] + 1, q.sommet[1]]), 'place'], [r(String(m)), 'unite'], [r('°' + m), 'ecriture'], [r(m + 1 + '°'), m + 1 === 180 - m ? 'ligne' : 'faux'], [r(180 - m + '°'), m === 90 ? 'juste' : 'ligne']];
    },
    explication: function (q) {
      return 'Un côté passe par le zéro ; sur la même ligne de graduation, l’autre côté passe par ' + q.mesure + '. L’angle mesure ' + q.mesure + '°.';
    },
    consigne: function () { return 'Cet angle a pour mesure :'; },
    saisie: {
      type: 'pave', max: 5, accepte: /^[0-9°]$/,
      touches: function () { return ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '°']; }
    },
    // Rotation qui met le zéro du rapporteur sur un côté et le corps sur l'angle.
    rotationJuste: function (q) { return q.sens > 0 ? q.cote + q.mesure : q.cote; },

    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 ' + LARGEUR + ' ' + HAUTEUR, 'class': 'mobile' }, zone);
      const scene = MEP.svg('g', { id: 'scene' }, svg);
      const outils = MEP.html('div', { 'class': 'outils', role: 'group', 'aria-label': 'Tourner le rapporteur' });
      const x = q.sommet[0], y = q.sommet[1];
      zone.append(outils);
      MEP.secteur(x, y, 62, q.cote, q.sens * q.mesure, scene);
      const rapporteur = MEP.creerRapporteur(svg, scene, { largeur: LARGEUR, hauteur: HAUTEUR, position: [140, 210], cible: q.sommet }, outils);
      // Les côtés sont au-dessus du rapporteur transparent, pour bien lire la graduation.
      const cotes = MEP.svg('g', { 'class': 'cotes' }, scene);
      [q.cote, q.cote + q.sens * q.mesure].forEach(function (d) { MEP.trait([x, y], MEP.polaire(x, y, COTE, d), cotes); });
      return {
        lire: function (texte) { return { texte: texte, position: rapporteur.etat().position }; },
        corriger: function () { rapporteur.poser(q.sommet, exo.rotationJuste(q)); },
        bloquer: rapporteur.bloquer
      };
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '-215 -215 430 235', 'class': 'schema', role: 'img', 'aria-label': 'Rapporteur bien placé sur un angle de 40 degrés' }, zone);
      MEP.secteur(0, 0, 62, -40, 40, svg);
      MEP.dessinerRapporteur(svg);
      [0, -40].forEach(function (d) { MEP.trait([0, 0], MEP.polaire(0, 0, 213, d), svg); });
      zone.append(MEP.html('ol', {}, [
        'Fais glisser le rapporteur pour poser son centre sur le sommet de l’angle.',
        'Tourne-le (poignées rondes ou boutons) pour qu’un côté de l’angle passe par un zéro et que l’autre côté soit sous les graduations.',
        'Pars de ce zéro et suis la même ligne de graduation jusqu’à l’autre côté. Ici, on part du zéro de droite, ligne intérieure : on lit 40.',
        'Vérifie : un angle aigu mesure moins de 90°, un angle obtus mesure plus de 90°.',
        'Écris le nombre suivi de l’unité : le degré (°).'
      ].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
