/*
 * 4N1s5ex4.js — « Carrés magiques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Carrés d'origine, lus ligne par ligne ; vides : rangs des cases à compléter, à partir de 1. On ajoute n à chaque case, ou on la multiplie par n.
  const CARRES = [
    { op: '+', v: [2, -6, 1, -2, -1, 0, -3, 4, -4], vides: [1, 4, 6, 8, 9] },
    { op: '×', v: [2, 256, -8, 64, -16, 4, -32, 1, 128], vides: [2, 3, 4, 6, 8] },
    { op: '+', v: [2, 9, 4, 7, 5, 3, 6, 1, 8], vides: [2, 5, 6, 8, 9] },
    { op: '×', v: [-18, 1, 12, 4, -6, 9, 3, 36, -2], vides: [2, 3, 4, 6, 8] },
    { op: '+', v: [1, 15, 8, 10, 4, 14, 5, 11, 13, 3, 12, 6, 16, 2, 9, 7], vides: [2, 3, 7, 8, 9, 12, 14] }
  ];

  const exo = {
    id: '4N1s5ex4',
    titre: 'Carrés magiques',
    questions: 5,
    essais: 2,
    modules: ['tableaux', 'champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut tout compléter !', incomplet: 'Il faut tout compléter !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !', e7: 'Sept erreurs !' },
    tirer: function (numero, alea) {
      const c = CARRES[numero - 1], n = c.op === '×' ? alea.entier(1, 3) : numero === 5 ? -alea.entier(0, 14) : -alea.entier(2, 8);
      return { op: c.op, n: n, cote: numero === 5 ? 4 : 3, v: c.v.map(function (x) { return c.op === '×' ? x * n : x + n; }), vides: c.vides };
    },
    attendu: function (q) { return q.vides.reduce(function (o, i) { o['c' + i] = q.v[i - 1]; return o; }, {}); },
    verifier: function (q, r) { return MEP.calculs4N1.verifierTout(r, exo.attendu(q)); },
    fautes: function (q, r) { return MEP.calculs4N1.fautes(r, exo.attendu(q)); },
    solution: function (q) { return MEP.calculs4N1.solutionDe(exo.attendu(q)); },
    // Une rangée donnée en entier, qui permet de trouver la somme ou le produit commun.
    rangee: function (q) {
      const k = q.cote, l = [], suite = function (d, p) { const x = []; for (let i = 0; i < k; i++) x.push(d + i * p); return x; };
      for (let i = 0; i < k; i++) { l.push(['la ligne ' + (i + 1), suite(1 + i * k, 1)], ['la colonne ' + (i + 1), suite(1 + i, k)]); }
      l.push(['une diagonale', suite(1, k + 1)], ['une diagonale', suite(k, k - 1)]);
      return l.filter(function (x) { return x[1].every(function (i) { return q.vides.indexOf(i) < 0; }); })[0];
    },
    explication: function (q) {
      const C = MEP.calculs4N1, g = exo.rangee(q), n = g[1].map(function (i) { return q.v[i - 1]; }), t = n.reduce(function (a, b) { return q.op === '×' ? a * b : a + b; });
      return C.phrases(['On regarde d’abord ' + g[0] + ', où tous les nombres sont donnés : ' + n.map(function (x, i) { return i ? C.p(x) : C.e(x); }).join(' ' + q.op + ' ') + ' = ' + MEP.nb(t).texte() + '.',
        'Chaque ligne, chaque colonne et chaque grande diagonale a donc ' + (q.op === '×' ? 'pour produit ' : 'pour somme ') + MEP.nb(t).texte() + '. On complète ensuite les rangées où il ne manque qu’un seul nombre.']);
    },
    consigne: function (q, champ) {
      const lignes = [];
      for (let i = 0; i < q.cote; i++) lignes.push(q.v.slice(i * q.cote, (i + 1) * q.cote).map(function (v, j) { const n = i * q.cote + j + 1; return q.vides.indexOf(n) < 0 ? MEP.calculs4N1.e(v) : MEP.sommesRelatifs.etroit(champ('c' + n), 64); }));
      return [MEP.html('p', {}, ['Complète ce carré magique pour ', MEP.html('strong', {}, q.op === '×' ? 'la multiplication' : 'l’addition'), '.']), MEP.tableauDonnees(lignes, { entetes: 'aucun' })];
    },
    saisie: function (q) {
      return { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 5, champs: q.vides.reduce(function (o, n) { o['c' + n] = { etiquette: 'Ligne ' + (Math.floor((n - 1) / q.cote) + 1) + ', colonne ' + ((n - 1) % q.cote + 1) }; return o; }, {}) };
    },
    exemples: function (q) { return MEP.calculs4N1.exemplesTout(exo.attendu(q)); },
    regles: function (zone) { exo.definition(zone); },
    definition: function (zone) { zone.append(MEP.html('p', {}, 'Un carré est magique pour l’addition (ou pour la multiplication) si la somme des termes (ou le produit des facteurs) est la même sur toutes les lignes, toutes les colonnes et les deux grandes diagonales.')); },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      exo.definition(zone);
      zone.append(h('ol', {}, [l('Cherche une ligne, une colonne ou une grande diagonale complète. Calcule sa somme (ou son produit).'), l('Cherche ensuite une rangée où il ne manque qu’un seul nombre, et trouve ce nombre.'), l('Continue ainsi, puis vérifie toutes les rangées.')]),
        h('p', {}, 'Pour une somme égale à −6, si deux termes sont −3 et 1 : −3 + 1 = −2, et −6 − (−2) = −4. Le nombre manquant est −4.'),
        h('p', {}, 'Pour un produit égal à −30, si deux facteurs sont −5 et −2 : −5 × (−2) = 10, et −30 ÷ 10 = −3. Le nombre manquant est −3.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
