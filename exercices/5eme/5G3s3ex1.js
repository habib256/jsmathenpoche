/*
 * 5G3s3ex1.js — « Définitions des quadrilatères particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { trapeze: 'trapèze', parallelogramme: 'parallélogramme', rectangle: 'rectangle', losange: 'losange', carre: 'carré' };
  // Propriété, nom attendu, noms vrais mais moins précis, noms vrais mais bien trop vagues.
  const DEFINITIONS = [
    ['Un quadrilatère est un {nom} s’il a deux côtés parallèles.', 'trapeze', []],
    ['Un quadrilatère est un {nom} s’il a ses côtés opposés parallèles deux à deux.', 'parallelogramme', ['trapeze']],
    ['Un quadrilatère est un {nom} s’il a quatre angles droits.', 'rectangle', ['parallelogramme'], ['trapeze']],
    ['Un quadrilatère non croisé est un {nom} s’il a ses quatre côtés de même longueur.', 'losange', ['parallelogramme'], ['trapeze']],
    ['Un quadrilatère est un {nom} s’il est à la fois un rectangle et un losange.', 'carre', ['rectangle', 'losange'], ['parallelogramme', 'trapeze']]
  ];
  const MOTS = { opposes: 'opposés', paralleles: 'parallèles', un: 'un', deux: 'deux', trois: 'trois', quatre: 'quatre', rectangle: 'rectangle', parallelogramme: 'parallélogramme', losange: 'losange' };
  const TROUS = [
    { texte: 'Un quadrilatère est un trapèze s’il a {a} côtés {b}.', attendu: { a: 'deux', b: 'paralleles' } },
    { texte: 'Un quadrilatère est un parallélogramme s’il a ses côtés {a} {b} deux à deux.', attendu: { a: 'opposes', b: 'paralleles' } },
    { texte: 'Un quadrilatère est un rectangle s’il a {a} angles droits.', attendu: { a: 'quatre' } },
    { texte: 'Un quadrilatère non croisé est un losange s’il a ses {a} côtés de même longueur.', attendu: { a: 'quatre' } },
    { texte: 'Un quadrilatère est un carré s’il est à la fois un {a} et un {b}.', attendu: { a: 'rectangle', b: 'losange' }, echange: [['a', 'b']] }
  ];

  const exo = {
    id: '5G3s3ex1',
    titre: 'Définitions des quadrilatères particuliers',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G3figures'],
    get remarques() { return Object.assign({}, MEP.g3.remarques, { precis: 'C’est vrai, mais j’attends une réponse plus précise !' }); },
    messages: {
      loin: function (q, r) { return 'C’est vrai, mais beaucoup trop vague : c’est un ' + NOMS[r.nom] + ' particulier !'; },
      trop: function (q, r) { return 'Il manque une information : un ' + NOMS[r.nom] + ' a cette propriété, mais un quadrilatère qui a cette propriété n’est pas toujours un ' + NOMS[r.nom] + ' !'; },
      faux: function (q, r) { return MEP.g3.direErreurs(q, r); }
    },
    preparer: function (alea) { return { noms: alea.melange([0, 1, 2, 3, 4]), trous: alea.melange([0, 1, 2, 3, 4]) }; },
    tirer: function (numero, alea, partie) {
      const s = partie.serie;
      if (numero < 6) {
        const d = DEFINITIONS[s.noms[numero - 1]];
        return { texte: d[0], attendu: { nom: d[1] }, vague: { nom: d[2] }, loin: d[3] || [], ordre: Object.keys(NOMS) };
      }
      const k = s.trous[numero - 6], t = TROUS[k];
      return Object.assign({ ordre: ['opposes', 'paralleles'].concat(k === 2 ? ['un', 'deux', 'quatre'] : ['deux', 'trois', 'quatre'], ['rectangle', 'parallelogramme', 'losange']) }, t);
    },
    verifier: function (q, r) { const c = MEP.g3.juger(q, r); return c === 'faux' && q.attendu.nom ? (q.loin.indexOf(r.nom) >= 0 ? 'loin' : 'trop') : c; },
    solution: function (q) { return q.attendu; },
    autresJustes: function (q) { return MEP.g3.autresJustes(q); },
    explication: function (q) { return q.attendu.nom ? 'C’est la définition du ' + NOMS[q.attendu.nom] + '.' : 'Cette phrase est une définition : elle est à savoir par cœur.'; },
    consigne: function (q, champ) { return MEP.g3.phrase(q.texte, champ); },
    saisie: function (q) {
      const noms = q.attendu.nom ? NOMS : MOTS;
      return { type: 'etiquettes', cibles: Object.keys(q.attendu), etiquettes: q.ordre.map(function (n) { return [n, noms[n]]; }) };
    },
    exemples: function (q) {
      if (!q.attendu.nom) return MEP.g3.exemplesEtiquettes(q);
      return q.ordre.map(function (n) { return [{ nom: n }, n === q.attendu.nom ? 'juste' : q.vague.nom.indexOf(n) >= 0 ? 'precis' : q.loin.indexOf(n) >= 0 ? 'loin' : 'trop']; });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 640, 260], 'Un trapèze, un parallélogramme, un rectangle, un losange et un carré', 'schema');
      const D = { lettres: false, polygones: ['ABCD'] }, ecrire = function (x, y, t) { MEP.svg('text', { 'class': 'legende', x: x, y: y }, svg, t); };
      const angles = ['DAB', 'ABC', 'BCD', 'CDA'], egaux = { AB: 1, BC: 1, CD: 1, DA: 1 };
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [60, 20], B: [130, 20], C: [185, 90], D: [30, 90] } }, D)); ecrire(108, 115, 'trapèze');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [270, 20], B: [410, 20], C: [370, 90], D: [230, 90] } }, D)); ecrire(320, 115, 'parallélogramme');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [470, 20], B: [610, 20], C: [610, 90], D: [470, 90] }, droits: angles }, D)); ecrire(540, 115, 'rectangle');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [130, 182], B: [205, 145], C: [280, 182], D: [205, 219] }, marques: egaux }, D)); ecrire(205, 248, 'losange');
      MEP.g3.dessiner(svg, Object.assign({ points: { A: [395, 145], B: [469, 145], C: [469, 219], D: [395, 219] }, marques: egaux, droits: angles }, D)); ecrire(432, 248, 'carré');
      zone.append(h('p', {}, 'Compare la phrase avec les figures : combien de côtés sont parallèles ? Combien d’angles sont droits ? Quels côtés ont la même longueur ?'),
        h('p', {}, 'Choisis le nom le plus précis dont tu es sûr. Exemple : un quadrilatère qui a quatre angles droits et quatre côtés de même longueur est un rectangle, mais il est plus précis de dire que c’est un carré.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
