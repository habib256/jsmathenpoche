/*
 * 6G4s2ex6.js — « Mesure approchée »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6G4s2ex6',
    titre: 'Mesure approchée',
    essais: 2,
    modules: ['rapporteur', 'nombres', 'exercices/communs/6G4mesure'],
    remarques: {
      vide: 'Il faut donner une réponse !',
      place: 'Tu dois utiliser le rapporteur : pose son centre sur le sommet !',
      unite: 'Tu as oublié l’unité de mesure !',
      ecriture: 'L’écriture de ta réponse est incorrecte !',
      zeros: 'Supprime les zéros inutiles !',
      nombre: 'L’écriture du nombre est incorrecte !'
    },
    messages: {
      sans: 'Tu n’as pas précisé la mesure de l’angle !',
      ligne: 'Tu t’es trompé de ligne de graduation !',
      faux: 'Faux !'
    },
    // Mesure en dixièmes de degré, de 5,1° à 174,9°, jamais entière.
    tirer: function (numero, alea) {
      const d = alea.entier(50, 1749);
      return Object.assign(MEP.mesurer.situation(numero, alea), { dixiemes: d % 10 ? d : d + 5 });
    },
    bas: function (q) { return Math.floor(q.dixiemes / 10); }, // valeur approchée par défaut, au degré près
    // Toute valeur entre les deux degrés entiers qui encadrent la mesure est acceptée, comme dans l'original.
    verifier: function (q, r) {
      const t = r.texte, bas = exo.bas(q);
      if (!t) return 'vide';
      if (!MEP.mesurer.auSommet(q, r.position)) return 'place';
      if (t === '°') return 'sans';
      if (t.indexOf('°') < 0) return 'unite';
      if (t.indexOf('°') !== t.length - 1) return 'ecriture';
      if (/^0\d/.test(t)) return 'zeros';
      const lu = MEP.lireNombre(t.slice(0, -1));
      if (lu.code) return lu.code === 'zeros' ? 'zeros' : 'nombre';
      const entre = function (a) { return lu.valeur.compare(a) >= 0 && lu.valeur.compare(a + 1) <= 0; };
      if (entre(bas)) return 'juste';
      return lu.valeur.egale(180 - bas) || lu.valeur.egale(179 - bas) ? 'ligne' : 'faux';
    },
    solution: function (q) { return Math.round(q.dixiemes / 10) + '°'; },
    reponseJuste: function (q) { return { texte: exo.solution(q), position: q.sommet }; },
    autresJustes: function (q) { return [0, 1].map(function (i) { return { texte: exo.bas(q) + i + '°', position: q.sommet }; }); },
    exemples: function (q) {
      const b = exo.bas(q), r = function (texte, position) { return { texte: texte, position: position || q.sommet }; };
      return [[r(b + 3 + '°'), b + 3 === 180 - b || b + 3 === 179 - b ? 'ligne' : 'faux'], [r(''), 'vide'], [r(b + '°'), 'juste'], [r(b + 1 + '°'), 'juste'], [r(b + ',5°'), 'juste'], [r(b + '°', [0, 0]), 'place'], [r(String(b)), 'unite'], [r('°' + b), 'ecriture'],
        [r('0' + b + '°'), 'zeros'], [r(b + ',°'), 'nombre'], [r('°'), 'sans'], [r(180 - b + '°'), b === 90 ? 'juste' : 'ligne']];
    },
    explication: function (q) {
      const b = exo.bas(q);
      return 'L’autre côté passe entre ' + b + ' et ' + (b + 1) + ' : on répond ' + b + '° ou ' + (b + 1) + '°. La valeur exacte est ' + MEP.decimal(q.dixiemes, 1).texte() + '°.';
    },
    consigne: function () { return 'Cet angle mesure environ (au degré près) :'; },
    saisie: { type: 'pave', max: 7, accepte: /^[0-9,°]$/, touches: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', ',', '°'] },
    rotationJuste: function (q) { return MEP.mesurer.rotationJuste(q); },
    figure: function (q, zone) { return MEP.mesurer.figure(q, zone, q.dixiemes / 10); },
    aide: function (zone) {
      const M = MEP.mesurer;
      M.aide(zone, M.POSER.concat('Quand le côté passe entre deux traits, choisis l’un des deux degrés qui l’entourent : c’est une mesure au degré près. La loupe t’aide à lire.', M.VERIFIER, M.UNITE));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
