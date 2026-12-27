/*
 * 6G4s2ex8.js — « Mesurer sans utiliser l’origine du rapporteur »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LARGEUR = 460, HAUTEUR = 430, SOMMET = [230, 215], COTE = 212;

  const exo = {
    id: '6G4s2ex8',
    titre: 'Mesurer sans utiliser l’origine du rapporteur',
    questions: 5,
    essais: 2,
    modules: ['rapporteur', 'exercices/communs/6G4mesure'],
    messages: {
      unite: 'Tu as oublié l’unité de mesure !',
      ecriture: 'L’écriture de ta réponse est incorrecte !',
      faux: 'Faux !'
    },
    // Directions en degrés (y vers le bas). Le rapporteur, tourné de « rotation », n'a qu'une graduation :
    // une demi-droite de direction d y passe par la graduation rotation - d.
    tirer: function (numero, alea) {
      const m = alea.entier(10, 169), reste = 180 - m;
      let cote, sens, rotation;
      if (numero === 1) { cote = -alea.entier(5, 85); sens = -1; rotation = cote + 10 * alea.entier(1, Math.max(1, Math.floor(reste / 10))); }
      if (numero === 2) { // le second côté passe par une dizaine
        cote = -alea.entier(90, 170); sens = -1;
        const unite = reste % 10, k = alea.entier(unite ? 0 : 1, Math.floor(reste / 10));
        rotation = cote + 10 * k + unite;
      }
      if (numero === 3) { cote = -alea.entier(5, 85); sens = 1; rotation = cote + alea.entier(m + 5, 180); }
      if (numero === 4) { cote = alea.entier(5, 85); sens = 1; rotation = cote + m + alea.entier(1, reste); }
      if (numero === 5) { cote = -alea.entier(5, 85); sens = -1; rotation = cote + reste; }
      return { cote: cote, sens: sens, rotation: rotation, mesure: m };
    },
    lectures: function (q) { // les deux graduations lues, la plus grande d'abord
      const l = [q.rotation - q.cote, q.rotation - q.cote - q.sens * q.mesure];
      return l[0] > l[1] ? l : l.reverse();
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (r.indexOf('°') < 0) return 'unite';
      if (!/^\d+°$/.test(r)) return 'ecriture';
      return parseInt(r, 10) === q.mesure ? 'juste' : 'faux';
    },
    solution: function (q) { return q.mesure + '°'; },
    exemples: function (q) {
      const l = exo.lectures(q), m = q.mesure;
      return [[l[0] + '°', l[0] === m ? 'juste' : 'faux'], [l[1] + '°', l[1] === m ? 'juste' : 'faux'], [String(m), 'unite'], ['°' + m, 'ecriture']];
    },
    explication: function (q) {
      const l = exo.lectures(q);
      return 'Les côtés passent par les graduations ' + l[0] + ' et ' + l[1] + '. La mesure de l’angle est ' + l[0] + '° − ' + l[1] + '° = ' + q.mesure + '°.';
    },
    consigne: function () { return 'Le centre du rapporteur est bien placé, mais la graduation zéro n’est pas sur un des côtés de l’angle. Donne quand même la mesure de cet angle : {reponse}'; },
    saisie: { type: 'pave', max: 5, accepte: /^[0-9°]$/, touches: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '°'] },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 ' + LARGEUR + ' ' + HAUTEUR, 'class': 'mobile' }, zone), scene = MEP.svg('g', { id: 'scene' }, svg);
      const outils = MEP.html('div', { 'class': 'outils' }), x = SOMMET[0], y = SOMMET[1];
      zone.append(outils);
      MEP.secteur(x, y, 62, q.cote, q.sens * q.mesure, scene);
      const rapporteur = MEP.creerRapporteur(svg, scene, { largeur: LARGEUR, hauteur: HAUTEUR, position: SOMMET, cible: SOMMET }, outils);
      rapporteur.poser(SOMMET, q.rotation);
      rapporteur.bloquer();
      // Rapporteur immobile, à une seule graduation : ni poignées, ni boutons pour tourner ; la loupe reste.
      MEP.mesurer.effacer(scene, '.exterieure, .poignee');
      MEP.mesurer.effacer(outils, 'button:not(:last-child)');
      const g = scene.querySelector('.rapporteur');
      g.style.cursor = 'default';
      g.setAttribute('aria-label', 'Rapporteur immobile');
      g.removeAttribute('tabindex');
      const cotes = MEP.svg('g', { 'class': 'cotes' }, scene);
      [q.cote, q.cote + q.sens * q.mesure].forEach(function (d) { MEP.trait([x, y], MEP.polaire(x, y, COTE, d), cotes); });
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '-215 -215 430 235', 'class': 'schema', role: 'img', 'aria-label': 'Rapporteur dont les côtés de l’angle passent par 30 et par 75' }, zone);
      MEP.secteur(0, 0, 62, -30, -45, svg);
      MEP.dessinerRapporteur(svg);
      MEP.mesurer.effacer(svg, '.exterieure');
      [-30, -75].forEach(function (d) { MEP.trait([0, 0], MEP.polaire(0, 0, 213, d), svg); });
      zone.append(MEP.html('ol', {}, [
        'Lis la graduation où passe chacun des deux côtés de l’angle. Ici, on lit 30 et 75.',
        'L’angle va d’une graduation à l’autre : calcule la différence, la plus grande moins la plus petite. Ici, 75 − 30 = 45 : l’angle mesure 45°.',
        'Vérifie : un angle aigu mesure moins de 90°, un angle obtus mesure plus de 90°.',
        MEP.mesurer.UNITE
      ].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
