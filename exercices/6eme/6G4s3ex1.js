/*
 * 6G4s3ex1.js — « Aigu, droit ou obtus, avec la mesure »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Mesures en dixièmes de degré : les comparaisons à 90° sont exactes.
  function tirerDixiemes(numero, alea) {
    const entiere = function () { return 900 + alea.signe() * alea.entier(2, 88) * 10; };
    switch (numero) {
      case 1: case 2: case 4: return entiere();
      case 3: case 5: return entiere() + alea.entier(1, 9);
      case 6: return alea.entier(1, 4) * 10;          // l'original pouvait donner 0°
      case 7: return 1800 - alea.entier(1, 4) * 10;   // l'original pouvait donner 180°
      case 8: return 900 - alea.entier(1, 9);
      case 9: return 900 + alea.entier(1, 9);
      default: return 900;
    }
  }

  const exo = {
    id: '6G4s3ex1',
    titre: 'Aigu, droit ou obtus, avec la mesure',
    essais: 1,
    modules: ['figures'],
    tirer: function (numero, alea) {
      const d = tirerDixiemes(numero, alea);
      return { dixiemes: d, texte: String(d / 10).replace('.', ',') + '°', nature: d < 900 ? 'aigu' : d > 900 ? 'obtus' : 'droit' };
    },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === q.nature ? 'juste' : 'faux'; },
    solution: function (q) { return q.nature; },
    explication: function (q) {
      return { aigu: q.texte + ' est plus petit que 90° : l’angle est aigu.', droit: 'Un angle de 90° est un angle droit.',
        obtus: q.texte + ' est compris entre 90° et 180° : l’angle est obtus.' }[q.nature];
    },
    consigne: function (q) { return 'Un angle dont la mesure est ' + q.texte + ' est un angle…'; },
    saisie: { type: 'choix', choix: [['aigu', 'aigu'], ['droit', 'droit'], ['obtus', 'obtus']] },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 480 130', 'class': 'schema', role: 'img', 'aria-label': 'Un angle aigu, un angle droit et un angle obtus' }, zone);
      [[30, 45, 'aigu'], [200, 90, 'droit'], [380, 130, 'obtus']].forEach(function (a) {
        if (a[1] === 90) MEP.svg('path', { 'class': 'arc', d: 'M' + a[0] + ' 80h20v20' }, svg);
        else MEP.secteur(a[0], 100, 30, -a[1], a[1], svg);
        [0, -a[1]].forEach(function (d) { MEP.trait([a[0], 100], MEP.polaire(a[0], 100, 85, d), svg); });
        MEP.lettre(a[0] + 35, 116, a[2], svg);
      });
      zone.append(MEP.html('p', {}, 'On compare la mesure de l’angle à celle de l’angle droit, 90° :'),
        MEP.html('ul', {}, ['aigu : la mesure est comprise entre 0° et 90° ;', 'droit : la mesure est exactement 90° ;', 'obtus : la mesure est comprise entre 90° et 180°.']
          .map(function (t) { return MEP.html('li', {}, t); })),
        MEP.html('p', {}, 'Attention aux nombres décimaux : compare d’abord la partie entière, puis les dixièmes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
