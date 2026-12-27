/*
 * 6G4s3ex2.js — « Reconnaître « à l’œil » la nature d’un angle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NB = 10, COTE = 65;
  const nature = function (mesure) { return mesure < 90 ? 'aigu' : mesure > 90 ? 'obtus' : 'droit'; };

  const exo = {
    id: '6G4s3ex2',
    titre: 'Reconnaître « à l’œil » la nature d’un angle',
    questions: 1,
    total: NB, // une seule validation, un point par figure
    essais: 1,
    large: true, // toute la largeur de l'écran
    modules: ['figures', 'choix'],
    remarques: {
      vide: 'Il faut choisir une réponse pour chaque figure !',
      incomplet: function (q, reponse) {
        return 'Il manque une réponse : figure ' + q.angles.map(function (a, i) { return i + 1; }).filter(function (i) { return !reponse['f' + i]; }).join(', figure ') + '.';
      }
    },
    tirer: function (numero, alea) {
      const angles = [];
      while (angles.length < NB) {
        const hasard = alea.entier(0, 4); // deux chances sur cinq d'être aigu, une droit, deux obtus
        angles.push({ mesure: hasard < 2 ? alea.entier(10, 85) : hasard === 2 ? 90 : alea.entier(95, 178), depart: alea.entier(0, 359) });
      }
      return { angles: angles };
    },
    points: function (q, reponse) { return q.angles.filter(function (a, i) { return reponse['f' + (i + 1)] === nature(a.mesure); }).length; },
    verifier: function (q, reponse) {
      const vides = q.angles.filter(function (a, i) { return !reponse['f' + (i + 1)]; }).length;
      return vides === NB ? 'vide' : vides ? 'incomplet' : exo.points(q, reponse) === NB ? 'juste' : 'faux';
    },
    solution: function (q) { return q.angles.reduce(function (s, a, i) { s['f' + (i + 1)] = nature(a.mesure); return s; }, {}); },
    explication: function () { return 'Compare chaque angle au coin d’une feuille : plus fermé, il est aigu ; pareil, il est droit ; plus ouvert, il est obtus.'; },
    saisie: {
      type: 'choix', colonnes: 1, choix: [['aigu', 'aigu'], ['droit', 'droit'], ['obtus', 'obtus']],
      groupes: function (q) { return q.angles.reduce(function (g, a, i) { g['f' + (i + 1)] = { etiquette: 'Figure ' + (i + 1) }; return g; }, {}); }
    },
    dessiner: function (a, i) {
      const svg = MEP.svg('svg', { viewBox: '-72 -72 144 144', role: 'img', 'aria-label': 'Angle de la figure ' + (i + 1) });
      const fin = a.depart + a.mesure, p = function (d, r) { return MEP.polaire(0, 0, r, d); };
      if (a.mesure === 90) { // codage de l'angle droit, comme dans l'original
        const u = p(a.depart, 14), v = p(fin, 14);
        MEP.svg('path', { 'class': 'arc', d: 'M' + u.join(' ') + 'L' + (u[0] + v[0]) + ' ' + (u[1] + v[1]) + 'L' + v.join(' ') }, svg);
      } else MEP.secteur(0, 0, 22, a.depart, a.mesure, svg);
      MEP.trait([0, 0], p(a.depart, COTE), svg);
      MEP.trait([0, 0], p(fin, COTE), svg);
      return svg;
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Indique si chaque angle marqué est aigu, droit ou obtus.'), MEP.html('div', { 'class': 'cartes' }, q.angles.map(function (a, i) {
        return MEP.html('div', { 'class': 'carte' }, [MEP.html('strong', {}, 'Figure ' + (i + 1)), exo.dessiner(a, i), champ('f' + (i + 1))]);
      }))];
    },
    exemples: function (q) {
      const s = exo.solution(q), un = Object.assign({}, s, { f1: s.f1 === 'aigu' ? 'obtus' : 'aigu' });
      return [[un, 'faux'], [Object.assign({}, s, { f4: '' }), 'incomplet']];
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 480 130', 'class': 'schema', role: 'img', 'aria-label': 'Un angle aigu, un angle droit et un angle obtus' }, zone);
      [[30, 45, 'aigu'], [200, 90, 'droit'], [380, 130, 'obtus']].forEach(function (a) {
        if (a[1] === 90) MEP.svg('path', { 'class': 'arc', d: 'M' + a[0] + ' 80h20v20' }, svg);
        else MEP.secteur(a[0], 100, 30, -a[1], a[1], svg);
        [0, -a[1]].forEach(function (d) { MEP.trait([a[0], 100], MEP.polaire(a[0], 100, 85, d), svg); });
        MEP.lettre(a[0] + 35, 116, a[2], svg);
      });
      zone.append(h('p', {}, 'Imagine le coin d’une feuille de papier posé sur le sommet : c’est un angle droit.'),
        h('ul', {}, ['Si l’angle est plus fermé que le coin, il est aigu.', 'Si l’angle est plus ouvert que le coin, il est obtus.', 'Le petit carré est le codage de l’angle droit.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Un angle peut être tourné dans tous les sens : cela ne change pas sa nature.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
