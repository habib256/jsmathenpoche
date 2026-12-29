/*
 * tests/demos/demo83.js — tableau de signes : l’élève choisit le nombre de signes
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
    id: 'demo83',
    titre: 'Tableau de signes à construire',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Choisis le nombre de signes !', incomplet: 'Il reste des cases à compléter !', ecriture: 'Un nombre est mal écrit !' },
    messages: { colonnes: 'Le nombre de signes ne convient pas !', signe: 'Les signes sont à revoir !', abscisses: 'La ligne des x est à revoir !', faux: 'Il y a plusieurs erreurs !' },
    tirer: function (numero, alea) {
      const n = 1 + (numero % 3) + 1, x = [-60].concat(alea.parmi(n - 1, [-45, -20, -5, 10, 25, 50]).sort(function (a, b) { return a - b; }), 60).map(function (v) { return String(v).replace('-', '−'); });
      return { x: x, premier: alea.un(['+', '−']) };
    },
    solution: function (q) {
      const s = { nb: String(q.x.length - 1) };
      for (let i = 0; i < 5; i++) s['x' + i] = q.x[i] || '';
      for (let i = 0; i < 4; i++) s['s' + i] = i + 1 < q.x.length ? i % 2 === (q.premier === '+' ? 0 : 1) ? '+' : '−' : '';
      return s;
    },
    verifier: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).code; },
    fautes: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).fautes; },
    explication: function (q) { return 'La fonction s’annule ' + (q.x.length - 2) + ' fois : il y a ' + (q.x.length - 1) + ' signes.'; },
    consigne: function (q, champ) { return ['La fonction g, définie sur [−60 ; 60], s’annule en changeant de signe pour x = ' + q.x.slice(1, -1).join(' ; ') + '. Elle est ' + (q.premier === '+' ? 'positive' : 'négative') + ' au début. Construis son tableau de signes.', champ('signes')]; },
    saisie: { type: 'fonctions-et-donnees:signes', colonnes: 'libre', max: 4, fonction: 'g(x)' },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }, v = { s0: s.s0 === '+' ? '−' : '+' };
      return [[{ nb: '1', x0: '−60', x1: '60', x2: '', x3: '', x4: '', s0: '+', s1: '', s2: '', s3: '' }, 'colonnes'], [a(v), 'signe'], [a({ x0: '0' }), 'abscisses'], [a(Object.assign({ x0: '0' }, v)), 'faux'], [a({ x0: '' }), 'incomplet']];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Une fonction qui s’annule une fois en changeant de signe a deux signes.'), MEP.tableauSignes({ x: ['−5', '1', '5'], lignes: [{ nom: 'h(x)', signes: ['−', '+'] }] })); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
