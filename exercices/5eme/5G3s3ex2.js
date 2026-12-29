/*
 * 5G3s3ex2.js — « Définitions et codages »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { quelconque: 'quadrilatère quelconque', losange: 'losange', rectangle: 'rectangle', carre: 'carré' };
  // marques : côtés codés ; droits : sommets des angles droits. Figures à main levée, comme dans l'original.
  const FIGURES = [
    { nom: 'losange', marques: [0, 1, 2, 3], droits: [], forme: 0, vague: [], dire: 'Les quatre côtés ont la même longueur : c’est la définition du losange. Rien ne dit qu’un angle est droit.' },
    { nom: 'quelconque', marques: [0, 3], droits: [], forme: 0, vague: [], dire: 'Seuls deux côtés consécutifs sont codés de même longueur : on ne sait rien des deux autres, cela ne suffit pas.' },
    { nom: 'rectangle', marques: [], droits: [0, 1, 2, 3], forme: 1, vague: ['quelconque'], dire: 'Les quatre angles sont droits : c’est la définition du rectangle. Rien ne dit que ses côtés ont la même longueur.' },
    { nom: 'quelconque', marques: [], droits: [0, 2], forme: 1, vague: [], dire: 'Seuls deux angles opposés sont codés droits : on ne sait rien des deux autres, cela ne suffit pas.' },
    { nom: 'rectangle', marques: [], droits: [0, 2, 3], forme: 1, vague: ['quelconque'], dire: 'Trois angles sont droits. La somme des angles d’un quadrilatère est 360° : le quatrième est droit aussi. C’est un rectangle.' }
  ];
  const FORMES = [[[60, 185], [330, 45], [530, 215], [265, 275]], [[95, 60], [500, 50], [490, 255], [110, 265]]];

  const exo = {
    id: '5G3s3ex2',
    titre: 'Définitions et codages',
    questions: 5,
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { trop: 'Le codage ne donne pas assez d’informations pour en être sûr !', faux: 'Le codage permet d’être plus précis !' },
    tirer: function (numero, alea) { return { numero: numero, nom: MEP.g3.lettres(alea, 4, 4).join('') }; },
    verifier: function (q, r) { const n = FIGURES[q.numero - 1].nom; return !r.nom ? 'vide' : r.nom === n ? 'juste' : r.nom === 'quelconque' ? 'faux' : 'trop'; },
    solution: function (q) { return { nom: FIGURES[q.numero - 1].nom }; },
    explication: function (q) { return FIGURES[q.numero - 1].dire; },
    consigne: function (q, champ) { return ['Figure à main levée. D’après le codage, le quadrilatère ' + q.nom + ' est un : ', champ('nom')]; },
    saisie: { type: 'etiquettes', cibles: ['nom'], etiquettes: Object.keys(NOMS).map(function (n) { return [n, NOMS[n]]; }) },
    exemples: function (q) { return Object.keys(NOMS).map(function (n) { const a = FIGURES[q.numero - 1].nom; return [{ nom: n }, n === a ? 'juste' : n === 'quelconque' ? 'faux' : 'trop']; }); },
    figure: function (q, zone) {
      const d = FIGURES[q.numero - 1], n = q.nom, f = { points: {}, polygones: [n], marques: {}, droits: [], croquis: true };
      n.split('').forEach(function (a, i) { f.points[a] = FORMES[d.forme][i]; });
      d.marques.forEach(function (i) { f.marques[n[i] + n[(i + 1) % 4]] = 2; });
      d.droits.forEach(function (i) { f.droits.push(n[(i + 3) % 4] + n[i] + n[(i + 1) % 4]); });
      MEP.g3.dessiner(MEP.g3.feuille(zone, [20, 5, 560, 310], 'Quadrilatère ' + n + ' codé, à main levée'), f);
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 420, 150], 'Deux segments codés de même longueur et un angle codé droit', 'schema');
      MEP.g3.dessiner(svg, { points: { E: [30, 110], F: [105, 35], G: [180, 110] }, segments: ['EF', 'FG'], marques: { EF: 2, FG: 2 } });
      MEP.g3.dessiner(svg, { points: { R: [270, 35], S: [270, 115], T: [385, 115] }, segments: ['RS', 'ST'], droits: ['RST'] });
      zone.append(h('p', {}, 'La figure est faite à main levée : ne te fie pas à ce que tu vois, seulement au codage.'),
        h('p', {}, 'Des côtés qui portent le même signe ont la même longueur. Un petit carré marque un angle droit.'),
        h('p', {}, 'Un losange a quatre côtés de même longueur. Un rectangle a quatre angles droits. Un carré a les deux. Si le codage ne permet d’être sûr de rien, le quadrilatère est quelconque.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
