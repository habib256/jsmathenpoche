/*
 * demo8.js — quadrillage et papier pointé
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
    id: 'demo8',
    titre: 'Démonstration : quadrillage',
    questions: 7,
    essais: 2,
    modules: ['quadrillage'],
    remarques: { vide: 'Trace ta réponse sur la figure !', incomplet: 'Réponse incomplète !' },
    messages: { faux: 'Faux !', nombre: 'Il n’y a pas le bon nombre de tracés !' },
    tirer: function (numero, alea) {
      const x = alea.entier(1, 4), y = alea.entier(1, 3), z = alea.entier(4, 6), axe = MEP.ecrireDroite([5, 0], [5, 8]), sym = function (p) { return MEP.symetrique(p, axe); };
      if (numero === 1) return { genre: 'point', points: [[x, y], [x - 1, z]], solution: { A: MEP.ecrirePoints([sym([x, y])]), B: MEP.ecrirePoints([sym([x - 1, z])]) } };
      if (numero === 2) { const l = [[x, y], [x, z], [0, z]]; return { genre: 'segments', ligne: l, solution: { figure: MEP.ecrireSegments([[sym(l[0]), sym(l[1])], [sym(l[1]), sym(l[2])]]) } }; }
      if (numero === 3) { const c = [[x, y], [x - 1, y], [x, z]]; return { genre: 'cases', cases: c, solution: { figure: MEP.ecrireCases(c.map(function (k) { return [9 - k[0], k[1]]; })) } }; }
      if (numero === 4) return { genre: 'droite', rectangle: [x, y, x + 3, y + 3], solution: { axe: MEP.ecrireDroite([x + 1.5, 0], [x + 1.5, 8]) }, demi: true };
      if (numero === 5) return { genre: 'droites', rectangle: [x, y, x + 2, y + 4], solution: { axes: MEP.ecrireDroites([[[x + 1, 0], [x + 1, 8]], [[0, y + 2], [10, y + 2]]]) } };
      if (numero === 6) return { genre: 'choix', rectangle: [2, 1, 8, 5], solution: { axes: 'd1 d2' } };
      const k = alea.entier(1, 3); return { genre: 'points', k: k, solution: { points: MEP.ecrirePoints([1, 2, 3, 4, 5].map(function (i) { return [i, i * k]; })) } };
    },
    verifier: function (q, r) {
      const s = q.solution, noms = Object.keys(s), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (noms.every(function (n) { return r[n] === s[n]; })) return 'juste';
      return noms.some(function (n) { return r[n].split(' ').length !== s[n].split(' ').length; }) ? 'nombre' : 'faux';
    },
    fautes: function (q, r) { return Object.keys(q.solution).filter(function (n) { return r[n] !== q.solution[n]; }); },
    solution: function (q) { return q.solution; },
    explication: function (q) { return q.genre === 'points' ? 'On lit chaque colonne du tableau.' : 'Chaque point et son symétrique sont à la même distance de l’axe.'; },
    consigne: function (q) {
      return { point: 'Place les symétriques A et B des deux points par rapport à l’axe.', segments: 'Trace le symétrique de la ligne.', cases: 'Colorie les cases symétriques.', droite: 'Trace l’axe de symétrie vertical du carré.',
        droites: 'Trace les axes de symétrie du rectangle.', choix: 'Touche les axes de symétrie du rectangle.', points: 'Un objet coûte ' + q.k + ' €. Marque les points pour 1, 2, 3, 4 et 5 objets.' }[q.genre];
    },
    saisie: function (q) {
      const rect = function (r) { return ['polygone', [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]]]; }, axe = ['axe', [5, 0], [5, 8], '(d)'];
      const o = { type: 'quadrillage', colonnes: 10, lignes: 8, champs: {}, demi: q.demi, papier: q.genre === 'segments' ? 'points' : 'carreaux' };
      if (q.genre === 'point') { o.champs = { A: { genre: 'point' }, B: { genre: 'point' } }; o.fond = MEP.formes([axe, ['point', q.points[0], 'M'], ['point', q.points[1], 'N']]); }
      if (q.genre === 'segments') { o.champs = { figure: { genre: 'segments' } }; o.fond = MEP.formes([axe, ['ligne', q.ligne]]); }
      if (q.genre === 'cases') { o.champs = { figure: { genre: 'cases' } }; o.fond = MEP.formes([['cases', q.cases], axe]); }
      if (q.genre === 'droite') { o.champs = { axe: { genre: 'droite' } }; o.fond = MEP.formes([rect(q.rectangle)]); }
      if (q.genre === 'droites') { o.champs = { axes: { genre: 'droites' } }; o.fond = MEP.formes([rect(q.rectangle)]); }
      if (q.genre === 'choix') { o.champs = { axes: { genre: 'choix', droites: { d1: [[5, 0], [5, 8]], d2: [[0, 3], [10, 3]], d3: [[1, 0], [9, 8]] } } }; o.fond = MEP.formes([rect(q.rectangle)]); }
      if (q.genre === 'points') Object.assign(o, { colonnes: 6, lignes: 15, pasX: 70, pasY: 24, precis: true, champs: { points: { genre: 'points', parColonne: true } },
        repere: { x: ['0', '1', '2', '3', '4', '5', '6'], y: { 0: '0', 5: '5', 10: '10', 15: '15' }, titreX: 'Nombre d’objets', titreY: 'Prix en €' } });
      return o;
    },
    figure: function (q, zone, champ) { zone.append(champ('quadrillage')); },
    aide: function (zone) { MEP.dessinerQuadrillage(zone, { colonnes: 8, lignes: 4, fond: MEP.formes([['axe', [4, 0], [4, 4]], ['point', [1, 2], 'K'], ['point', [7, 2], 'L']]) }); zone.append(MEP.html('p', {}, 'K et L sont à trois carreaux de l’axe, de chaque côté.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
