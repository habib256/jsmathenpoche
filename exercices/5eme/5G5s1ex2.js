/*
 * 5G5s1ex2.js — « Somme (triangles quelconques) »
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
    id: '5G5s1ex2',
    titre: 'Somme (triangles quelconques)',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Écris un nombre, puis le signe ° une seule fois.' },
    messages: { unite: 'Oui, mais tu as oublié l’unité !', fauxUnite: 'Faux… et il manque l’unité !', faux: 'Faux !' },
    tirer: function (numero, alea) { // un angle obtus ou assez grand, et deux angles d'au moins 10°
      const a = alea.entier(60, 129), b = alea.entier(10, 170 - a), q = { angles: [a, b, 180 - a - b], figure: numero < 6 };
      if (!q.figure) return Object.assign(q, { cherche: 2 });
      return Object.assign(q, { cherche: alea.entier(0, 2), noms: alea.lettres(3), pose: MEP.angles5.pose(alea) });
    },
    connus: function (q) { return [0, 1, 2].filter(function (i) { return i !== q.cherche; }).map(function (i) { return q.angles[i]; }); },
    nom: function (q) { return q.noms[(q.cherche + 1) % 3] + q.noms[q.cherche] + q.noms[(q.cherche + 2) % 3]; },
    solution: function (q) { return q.angles[q.cherche] + '°'; },
    verifier: function (q, r) { return MEP.angles5.verifierDegres(r, q.angles[q.cherche]); },
    exemples: function (q) { return MEP.angles5.exemplesDegres(q.angles[q.cherche]); },
    explication: function (q) { const c = exo.connus(q); return '180 − (' + c[0] + ' + ' + c[1] + ') = 180 − ' + (c[0] + c[1]) + ' = ' + q.angles[q.cherche] + '. L’angle mesure ' + q.angles[q.cherche] + '°.'; },
    consigne: function (q, champ) {
      const h = MEP.html, c = exo.connus(q);
      if (q.figure) return [h('p', {}, ['La mesure de l’angle ', MEP.chapeau(exo.nom(q)), ' est :']), champ('reponse')];
      return [h('p', {}, 'Si deux des angles d’un triangle mesurent ' + c[0] + '° et ' + c[1] + '°, alors la mesure du troisième angle est :'), champ('reponse')];
    },
    saisie: { type: 'champs', touches: '1234567890°'.split(''), max: 5, etiquette: 'Mesure de l’angle, avec l’unité' },
    figure: function (q, zone) {
      if (!q.figure) { zone.hidden = true; return null; }
      const A = MEP.angles5, dessiner = function (tout) {
        MEP.vider(zone);
        const svg = A.feuille(zone, 640, 360, 'Triangle ' + q.noms.join('') + ', deux angles sont mesurés');
        A.triangle(svg, A.sommets(q.angles, 640, 360, 48, q.pose), { noms: q.noms, teintes: q.angles.map(function (a, i) { return A.TEINTES[i === q.cherche ? 1 : 0]; }),
          textes: q.angles.map(function (a, i) { return i === q.cherche && !tout ? '?' : a + '°'; }) });
      };
      dessiner(false);
      return { corriger: function () { dessiner(true); } };
    },
    aide: function (zone) {
      const h = MEP.html, A = MEP.angles5, svg = A.feuille(zone, 420, 170, 'Triangle dont deux angles mesurent 35° et 27°', 'schema');
      A.triangle(svg, A.sommets([118, 35, 27], 420, 170, 22, [0, 0, 0]), { textes: ['?', '35°', '27°'], teintes: [A.TEINTES[1]] });
      zone.append(h('p', {}, 'La somme des mesures des trois angles d’un triangle est égale à 180°.'),
        h('p', {}, 'Exemple : deux angles mesurent 35° et 27°. On les ajoute : 35 + 27 = 62. Puis on calcule 180 − 62 = 118. Le troisième angle mesure 118°.'), h('p', {}, 'N’oublie pas l’unité.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
