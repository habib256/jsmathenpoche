/*
 * 4N1s4ex6.js — « Calculs et priorités (niveau 1) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Deux formes par question. Chacune rend [calcul, lignes à compléter, nombres attendus]. r(a, b) : entier au hasard ; p : parenthèses autour d'un négatif.
  const FORMES = [
    [function (r, p) { const a = -r(2, 10), b = r(2, 10), c = -r(2, 10); return [a + '-' + b + '×' + p(c), ['{r1}+{r2}', '{r3}'], [a, -b * c, a - b * c]]; },
      function (r, p) { const a = r(2, 10), b = -r(2, 10), c = r(2, 10); return [a + '×' + p(b) + '-' + c, ['{r1}-{r2}', '{r3}'], [a * b, c, a * b - c]]; }],
    [function (r, p) { const k = -r(2, 10), b = r(2, 10), c = -r(2, 10); return [k * b + '÷' + b + '×' + p(c), ['{r1}×({r2})', '{r3}'], [k, c, k * c]]; },
      function (r) { const b = -r(2, 10), c = r(12, 20), k = -r(2, 6); return [k * (b + c) + '÷(' + b + '+' + c + ')', ['{r1}÷{r2}', '{r3}'], [k * (b + c), b + c, k]]; }],
    [function (r) { const a = -r(2, 7), b = r(2, 6), c = -r(1, 6), d = r(7, 13); return [a + '×' + b + '×(' + c + '+' + d + ')', ['{r1}×{r2}', '{r3}'], [a * b, c + d, a * b * (c + d)]]; },
      function (r, p) { const a = r(2, 10), b = -r(2, 10), c = -r(12, 20), d = r(1, 9); return [a + '×' + p(b) + '+' + p(c) + '×' + d, ['{r1}-{r2}', '{r3}'], [a * b, -c * d, a * b + c * d]]; }],
    [function (r, p) { const a = -r(20, 28), d = -r(2, 8), c = r(2, 10), k = r(2, 10); return [a + '+(' + (c - k * d) + '-' + c + ')÷' + p(d), ['{r1}+{r2}÷({r3})', '{r4}-{r5}', '{r6}'], [a, -k * d, d, a, k, a - k]]; },
      function (r, p) { const a = -r(20, 28), d = -r(2, 8), c = r(2, 10), k = r(2, 10); return [a + '+(' + (c + k) + '-' + c + ')×' + p(d), ['{r1}+{r2}×({r3})', '{r4}-{r5}', '{r6}'], [a, k, d, a, -k * d, a + k * d]]; }],
    [function (r, p) { const d = -r(2, 8), c = r(2, 10), b = r(2, 10), k = r(2, 10), a = k * d - b * c; return ['(' + a + '+' + b + '×' + c + ')÷' + p(d), ['({r1}+{r2})÷({r3})', '{r4}÷({r5})', '{r6}'], [a, b * c, d, k * d, d, k]]; },
      function (r, p) { const a = r(2, 8), b = -r(2, 10), c = r(2, 5), e = r(2, 10), k = r(2, 7); return [a + '×' + p(b) + '+' + c + '×' + p(-k * e) + '÷' + e, ['{r1}-{r2}÷{r3}', '{r4}-{r5}', '{r6}'], [a * b, c * k * e, e, a * b, c * k, a * b - c * k]]; }]
  ];

  const exo = {
    id: '4N1s4ex6',
    titre: 'Calculs et priorités (niveau 1)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    remarques: { vide: 'Il faut compléter toutes les cases !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !' },
    tirer: function (numero, alea) {
      const t = FORMES[numero - 1][alea.entier(0, 1)](function (a, b) { return alea.entier(a, b); }, MEP.calculs4N1.p);
      return { nom: 'ABCDE'[numero - 1], calcul: t[0].replace(/-/g, '−'), etapes: t[1].map(function (l) { return l.replace(/-/g, '−'); }), v: t[2] };
    },
    // Réponses attendues : r1, r2…, dans l'ordre de lecture.
    attendu: function (q) { return q.v.reduce(function (o, v, i) { o['r' + (i + 1)] = v; return o; }, {}); },
    verifier: function (q, r) { return MEP.calculs4N1.verifierTout(r, exo.attendu(q)); },
    fautes: function (q, r) { return MEP.calculs4N1.fautes(r, exo.attendu(q)); },
    solution: function (q) { return MEP.calculs4N1.solutionDe(exo.attendu(q)); },
    explication: function (q) {
      const t = exo.attendu(q);
      return MEP.calculs4N1.lignes(q.nom, [q.calcul].concat(q.etapes.map(function (l) { return l.replace(/\{(r\d)\}/g, function (x, n) { return MEP.calculs4N1.e(t[n]); }); })));
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Complète le calcul. Ne change pas l’ordre dans les calculs intermédiaires.'), MEP.calculs4N1.lignes(q.nom, [q.calcul].concat(q.etapes), champ)];
    },
    saisie: function (q) {
      return { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 5, champs: q.v.reduce(function (o, v, i) { o['r' + (i + 1)] = { etiquette: i === q.v.length - 1 ? 'Résultat' : 'Nombre ' + (i + 1) }; return o; }, {}) };
    },
    exemples: function (q) { return MEP.calculs4N1.exemplesTout(exo.attendu(q)); },
    aide: function (zone) {
      const C = MEP.calculs4N1;
      C.reglePriorites(zone);
      zone.append(MEP.html('p', {}, 'Exemple :'), C.lignes('K', ['−7+6÷(−3)', '−7+(−2)', '−7−2', '−9']));
      C.regleSomme(zone);
      C.regleProduit(zone, true);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
