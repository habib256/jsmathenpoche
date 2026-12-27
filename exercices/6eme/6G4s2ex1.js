/*
 * 6G4s2ex1.js — « Mesurer « à l’œil » »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LARGEUR = 460, HAUTEUR = 430, SOMMET = [230, 215], COTE = 190;

  const exo = {
    id: '6G4s2ex1',
    titre: 'Mesurer « à l’œil »',
    essais: 1,
    modules: ['rapporteur', 'exercices/communs/6G4mesure'],
    remarques: { vide: 'Choisis une mesure !' },
    messages: { faux: 'Faux !' },
    // Questions 1 à 6 : l'angle est l'un des deux de même nature ; questions 7 à 10 : l'un des trois.
    tirer: function (numero, alea) {
      const m = MEP.mesurer.tirerOeil(numero, alea);
      return { mesure: m[alea.entier(0, numero < 7 ? 1 : 2)], choix: alea.melange(m), cote: -alea.entier(0, 180) };
    },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.mesure ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.mesure); },
    explication: function (q) {
      const m = q.mesure;
      return 'L’angle est ' + (m < 90 ? 'aigu : il mesure moins de 90°' : 'obtus : il mesure plus de 90°') + '. Avec le rapporteur, on lit ' + m + '°.';
    },
    consigne: function () { return 'Clique sur la mesure la plus réaliste pour cet angle.'; },
    saisie: { type: 'choix', choix: function (q) { return q.choix.map(function (m) { return [String(m), m + '°']; }); } },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 ' + LARGEUR + ' ' + HAUTEUR, role: 'img', 'aria-label': 'Angle à estimer' }, zone);
      const x = SOMMET[0], y = SOMMET[1], g = MEP.svg('g', {}, svg);
      MEP.secteur(x, y, 46, q.cote, -q.mesure, svg);
      [q.cote, q.cote - q.mesure].forEach(function (d) { MEP.trait([x, y], MEP.polaire(x, y, COTE, d), svg); });
      return { corriger: function () { // le rapporteur, zéro sur le premier côté : on lit la ligne intérieure
        g.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + q.cote + ')');
        MEP.dessinerRapporteur(g);
      } };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '-215 -200 430 215', 'class': 'schema', role: 'img', 'aria-label': 'Repères : 0, 45, 90, 135 et 180 degrés' }, zone);
      MEP.secteur(0, 0, 40, 0, -90, svg);
      [0, 45, 90, 135, 180].forEach(function (d) {
        MEP.trait([0, 0], MEP.polaire(0, 0, 145, -d), svg);
        const p = MEP.polaire(0, 0, 172, -d);
        MEP.lettre(p[0], p[1], d + '°', svg);
      });
      zone.append(h('p', {}, 'Compare l’angle à des angles connus :'),
        h('ul', {}, ['l’angle droit mesure 90° : c’est le coin d’une feuille ;', 'la moitié d’un angle droit mesure 45° ;', 'un angle droit et sa moitié font 135° ;', 'l’angle plat mesure 180°.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Exemple : un angle un peu plus ouvert que la moitié d’un angle droit peut mesurer 50°, mais pas 80°.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
