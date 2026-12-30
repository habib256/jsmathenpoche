/*
 * 4G3s1ex4.js — « Vocabulaire du cercle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G3commun', 'exercices/communs/4G3schemas'];
  const MOTS = { diametre: ['diamètre', 'rayon', 'centre', 'arc'], centre: ['centre', 'rayon', 'diamètre', 'sommet'], corde: ['corde', 'tangente', 'bissectrice', 'médiatrice'], inscrit: ['inscrit', 'circonscrit', 'tangent'], circonscrit: ['inscrit', 'circonscrit', 'tangent'] };
  const JUSTE = { diametre: 'diamètre' };
  // Le nom O se met du côté où aucun segment ne passe près du centre.
  const lisible = function (q) {
    const O = [0, 0], p = q.caps.map(function (c) { return MEP.polaire(0, 0, 170, c); }), l = MEP.polaire(0, 0, 22, q.caps[0] + 90), Q = MEP.q3;
    return [[2, 3], [3, 4], [0, 3], [1, 3]].every(function (s) { return Q.ecart(l, p[s[0]], p[s[1]]) > 14 || Q.ecart(O, p[s[0]], p[s[1]]) > 60; });
  };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return {
      id: '4G3s1ex4',
      titre: 'Vocabulaire du cercle',
      questions: 5,
      essais: 2,
      modules: ['figures', 'champs'],
      remarques: { vide: 'Il faut choisir un mot !' },
      messages: { inverse: 'Faux ! « Inscrit » veut dire à l’intérieur, « circonscrit » veut dire autour.', faux: 'Faux !' },
      preparer: function (alea) { return alea.melange(['diametre', 'centre', 'corde']).concat(alea.melange(['inscrit', 'circonscrit'])); },
      tirer: function (numero, alea, partie) {
        const genre = partie.serie[numero - 1], c = alea.entier(0, 359), a = alea.entier(35, 145), b = alea.entier(30, 115), d = b + alea.entier(35, 145 - b > 35 ? 145 - b : 35);
        // P1P2 : diamètre ; P3 d'un côté ; P4 et P5 de l'autre.
        return { genre: genre, noms: alea.parmi(5, 'ABCDEFGHKLMN'.split('')), caps: [c, c + 180, c + a, c + 180 + b, c + 180 + Math.min(d, 155)], mots: alea.melange(MOTS[genre]) };
      },
      consigne: function (q) {
        const n = q.noms;
        return { diametre: 'Le segment [' + n[0] + n[1] + '] est un {reponse} du cercle.', centre: 'Le point O est le {reponse} du cercle.', corde: 'Le segment [' + n[1] + n[2] + '] est une {reponse} du cercle.',
          inscrit: 'Le triangle ' + n[0] + n[2] + n[3] + ' est {reponse} dans le cercle.', circonscrit: 'Le cercle est {reponse} au triangle ' + n[3] + n[4] + n[1] + '.' }[q.genre];
      },
      saisie: function (q) { return { type: 'champs', champs: { reponse: Q.liste(q.mots) } }; },
      verifier: function (q, r) { const j = JUSTE[q.genre] || q.genre; return !r ? 'vide' : r === j ? 'juste' : (j === 'inscrit' || j === 'circonscrit') && (r === 'inscrit' || r === 'circonscrit') ? 'inverse' : 'faux'; },
      solution: function (q) { return JUSTE[q.genre] || q.genre; },
      exemples: function (q) { return { inscrit: [['circonscrit', 'inverse'], ['tangent', 'faux']], circonscrit: [['inscrit', 'inverse'], ['tangent', 'faux']], diametre: [['rayon', 'faux'], ['arc', 'faux']], centre: [['rayon', 'faux'], ['diamètre', 'faux']], corde: [['tangente', 'faux'], ['bissectrice', 'faux']] }[q.genre]; },
      explication: function (q) {
        return { diametre: 'Ce segment relie deux points du cercle en passant par le centre : c’est un diamètre.', centre: 'Tous les points du cercle sont à la même distance de O : O est le centre.', corde: 'Ce segment relie deux points du cercle : c’est une corde.',
          inscrit: 'Les trois sommets du triangle sont sur le cercle : le triangle est inscrit dans le cercle.', circonscrit: 'Le cercle passe par les trois sommets du triangle : il est circonscrit au triangle.' }[q.genre];
      },
      figure: function (q, zone) {
        const s = G.feuille(zone, [0, 0, 720, 420], 'Un cercle de centre O, cinq points sur ce cercle et les segments tracés entre eux'), O = [360, 210], P = { O: O }, n = q.noms;
        n.forEach(function (l, i) { P[l] = MEP.polaire(O[0], O[1], 170, q.caps[i]); });
        MEP.svg('circle', { 'class': 'trait', cx: O[0], cy: O[1], r: 170, fill: 'none' }, s);
        G.dessiner(s, { points: P, centre: O, segments: [n[0] + n[1], n[1] + n[2], n[0] + n[2], n[2] + n[3], n[0] + n[3], n[3] + n[4], n[4] + n[1], n[3] + n[1]], lettres: { O: MEP.polaire(0, 0, 22, q.caps[0] + 90 + (Math.abs(((q.caps[2] - q.caps[0]) % 360) - 90) < 90 && lisible(q) ? 0 : 180)) } });
        MEP.croix(O[0], O[1], s);
      },
      aide: function (zone) {
        const s = MEP.svg('svg', { viewBox: '0 0 420 244', 'class': 'schema', role: 'img', 'aria-label': 'Un cercle de centre I, un rayon, un diamètre et une corde' }), p = function (d) { return MEP.polaire(210, 110, 95, d); }, P = { I: [210, 110], R: p(-60), S: p(180), T: p(0), U: p(100), V: p(35) };
        MEP.svg('circle', { 'class': 'trait', cx: 210, cy: 110, r: 95, fill: 'none' }, s);
        G.dessiner(s, { points: P, centre: P.I, segments: ['IR', 'ST', 'UV'], lettres: { I: [-10, -16] } });
        G.liseAide(zone, 'Le cercle est formé de tous les points situés à la même distance d’un point I, son centre.', ['Un segment qui joint le centre à un point du cercle, comme [IR], est un rayon.', 'Un segment qui relie deux points du cercle, comme [UV], est une corde.', 'Une corde qui passe par le centre, comme [ST], est un diamètre.', 'Quand les trois sommets d’un triangle sont sur un cercle, le triangle est inscrit dans le cercle (« in » : dedans) et le cercle est circonscrit au triangle (« circon » : autour).']);
        zone.insertBefore(s, zone.querySelector('p'));
      }
    };
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
