/*
 * 6G3s2ex2.js — « Vocabulaire des quadrilatères particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { trapeze: 'trapèze', rectangle: 'rectangle', parallelogramme: 'parallélogramme', carre: 'carré', losange: 'losange', cerfvolant: 'cerf-volant', quelconque: 'quadrilatère quelconque' };
  // Ce qu'on sait, le nom attendu, les noms vrais mais moins précis ; les autres noms demandent une information de plus.
  const DONNEES = [
    ['quatre angles droits', 'rectangle', ['parallelogramme', 'trapeze']],
    ['trois côtés de même longueur et deux côtés opposés parallèles', 'trapeze', []],
    ['trois angles droits', 'rectangle', ['parallelogramme', 'trapeze']],
    ['ses côtés opposés parallèles deux à deux', 'parallelogramme', ['trapeze']],
    ['quatre angles droits et quatre côtés de même longueur', 'carre', ['rectangle', 'losange', 'parallelogramme', 'trapeze', 'cerfvolant']],
    ['quatre côtés de même longueur', 'losange', ['parallelogramme', 'trapeze', 'cerfvolant']],
    ['une diagonale perpendiculaire à l’autre et passant par son milieu', 'cerfvolant', []],
    ['deux côtés consécutifs de même longueur, et les deux autres côtés de même longueur aussi', 'cerfvolant', []],
    ['deux côtés opposés parallèles', 'trapeze', []],
    ['deux côtés de même longueur', 'quelconque', []]
  ];

  const exo = {
    id: '6G3s2ex2',
    titre: 'Vocabulaire des quadrilatères particuliers',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G3figures'],
    get remarques() { return Object.assign({}, MEP.g3.remarques, { vide: 'Il faut choisir une réponse !' }); },
    messages: { trop: 'On ne peut pas en être sûr avec cette information !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const d = DONNEES[numero - 1];
      return { donnee: d[0], attendu: { nom: d[1] }, vague: { nom: d[2] }, numero: numero, ordre: alea.melange(Object.keys(NOMS)) };
    },
    verifier: function (q, r) { const code = MEP.g3.juger(q, r); return code === 'faux' && r.nom !== 'quelconque' ? 'trop' : code; },
    solution: function (q) { return q.attendu; },
    explication: function (q) {
      return ['Un quadrilatère qui a quatre angles droits est un rectangle ; on ne sait pas si ses côtés ont tous la même longueur.', 'C’est un trapèze. On ne sait pas si le quatrième côté a la même longueur que les trois autres : ce n’est pas toujours un losange.',
        'Avec trois angles droits, le quatrième est droit aussi : c’est un rectangle.', 'C’est la définition du parallélogramme.', 'C’est à la fois un rectangle et un losange : un carré.', 'C’est la définition du losange ; on ne sait rien de ses angles.',
        'Le quadrilatère est symétrique par rapport à cette diagonale : c’est un cerf-volant.', 'C’est la définition du cerf-volant.', 'C’est la définition du trapèze.', 'Cette information ne suffit pas pour reconnaître un quadrilatère particulier.'][q.numero - 1];
    },
    consigne: function (q, champ) { return MEP.g3.phrase('Si on sait juste qu’un quadrilatère a ' + q.donnee + ', on peut seulement dire que c’est un : {nom}', champ); },
    saisie: function (q) { return { type: 'etiquettes', cibles: ['nom'], etiquettes: q.ordre.map(function (n) { return [n, NOMS[n]]; }) }; },
    exemples: function (q) {
      return Object.keys(NOMS).map(function (n) { return [{ nom: n }, n === q.attendu.nom ? 'juste' : q.vague.nom.indexOf(n) >= 0 ? 'precis' : n === 'quelconque' ? 'faux' : 'trop']; });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 600, 250], 'Six quadrilatères particuliers', 'schema'), D = { lettres: false };
      const nommer = function (x, y, t) { MEP.svg('text', { 'class': 'legende', x: x, y: y }, svg, t); };
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [50, 20], B: [120, 20], C: [165, 85], D: [30, 85] }, polygones: ['ABCD'] }, D)); nommer(98, 112, 'trapèze');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [240, 20], B: [380, 20], C: [350, 85], D: [210, 85] }, polygones: ['ABCD'] }, D)); nommer(295, 112, 'parallélogramme');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [430, 20], B: [570, 20], C: [570, 85], D: [430, 85] }, polygones: ['ABCD'], droits: ['DAB', 'ABC', 'BCD', 'CDA'] }, D)); nommer(500, 112, 'rectangle');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [30, 175], B: [100, 138], C: [170, 175], D: [100, 212] }, polygones: ['ABCD'], marques: { AB: 1, BC: 1, CD: 1, DA: 1 } }, D)); nommer(100, 240, 'losange');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [215, 175], B: [250, 140], C: [380, 175], D: [250, 210] }, polygones: ['ABCD'], marques: { AB: 1, BC: 2, CD: 2, DA: 1 } }, D)); nommer(295, 240, 'cerf-volant');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [465, 140], B: [535, 140], C: [535, 210], D: [465, 210] }, polygones: ['ABCD'], marques: { AB: 1, BC: 1, CD: 1, DA: 1 }, droits: ['DAB', 'ABC', 'BCD', 'CDA'] }, D)); nommer(500, 240, 'carré');
      zone.append(h('p', {}, 'Un trapèze a deux côtés opposés parallèles. Un parallélogramme a ses côtés opposés parallèles deux à deux.'),
        h('p', {}, 'Lis bien l’information donnée, puis choisis le nom dont tu es sûr. Exemple : si on sait juste qu’un quadrilatère a un seul angle droit, on ne peut lui donner aucun nom particulier : il est quelconque.'),
        h('p', {}, 'Si l’information fait penser à plusieurs noms, demande-toi : « En suis-je sûr, ou me manque-t-il quelque chose ? »'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
