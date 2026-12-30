/*
 * 4N1s4ex7.js — « Calculs et priorités (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les dix calculs d'origine, avec leurs étapes ; la dernière est le résultat. r(a, b) : entier au hasard.
  const CALCULS = [
    function (r) { const a = r(1, 4), b = r(12, 16), c = r(4, 7), d = r(8, 11), e = r(2, 7), x = a + c - b, y = d - e; return ['-(-' + a + '+' + b + '-' + c + ')-(-' + d + '+' + e + ')', '-(' + b + '-' + (a + c) + ')-(' + -y + ')', x + '+' + y, x + y]; },
    function (r) { const a = r(1, 4), b = r(7, 11), c = r(4, 11), d = r(8, 11), e = r(8, 13); return [a + '-' + b + '×(-' + c + ')+' + d + '×(-' + e + ')', a + '+' + b * c + '-' + d * e, a + b * c + '-' + d * e, a + b * c - d * e]; },
    function (r) { const a = r(2, 5), b = r(4, 6), c = r(8, 15), d = r(5, 8), e = r(5, 10), x = b - c, y = -x * d, z = y - e; return ['-' + a + '×[(' + b + '-' + c + ')×(-' + d + ')-' + e + ']', '-' + a + '×[' + x + '×(-' + d + ')-' + e + ']', '-' + a + '×[' + y + '-' + e + ']', '-' + a + '×' + z, z ? -a * z : 0]; },
    function (r) { const a = r(8, 11), b = r(4, 6), c = r(8, 15), d = r(5, 8); return [a + '-' + b + '×[' + c + '-(-' + d + ')]', a + '-' + b + '×[' + c + '+' + d + ']', a + '-' + b + '×' + (c + d), a + '-' + b * (c + d), a - b * (c + d)]; },
    function (r) { const c = r(2, 5), s = r(6, 9), a = r(3, 6), k = r(3, 6); return ['(' + a + '-' + (k * s + a) + ')÷(-' + c + '-' + (s - c) + ')', -k * s + '÷(' + -s + ')', k]; },
    function (r) { const c = r(2, 5), s = r(6, 9), a = r(3, 11), k = r(7, 17); return [a + '-' + k * s + '÷(' + c + '-' + (s + c) + ')', a + '-' + k * s + '÷(' + -s + ')', a + '+' + k, a + k]; },
    function (r) { const e = r(9, 17), c = r(2, 5), s = r(6, 9), a = r(3, 6), k = r(3, 6); return [e + '-(' + a + '-' + (k * s + a) + ')÷(-' + c + '-' + (s - c) + ')', e + '-(' + -k * s + ')÷(' + -s + ')', e + '-' + k, e - k]; },
    function (r) { const c = r(2, 5), s = r(6, 9), a = r(3, 11), b = r(2, 5) * s; return [b + '²÷(' + c + '-' + (s + c) + ')-' + a + '²', b * b + '÷(' + -s + ')-' + a * a, -b * b / s + '-' + a * a, -b * b / s - a * a]; }, // s divise b
    function (r) { const a = r(2, 5), b = r(4, 6), c = r(1, 4); return ['-' + a + '²-' + b + '×(-' + c + ')²-(-' + b + ')×(-' + b + ')', '-' + a * a + '-' + b + '×' + c * c + '-' + b * b, '-' + a * a + '-' + b * c * c + '-' + b * b, -a * a - b * c * c - b * b]; },
    function (r) {
      const a = r(2, 5), b = r(4, 6), c = r(1, 4), d = r(1, 4), e = r(7, 10), f = r(4, 6), g = r(5, 7), h = r(4, 6), x = e - d, y = g * h - f, z = c * c - x * y, debut = a + '-' + b + '×[' + c * c + '-' + x + '×';
      return [a + '-' + b + '×[(-' + c + ')²+(' + d + '-' + e + ')×(-' + f + '+' + g + '×' + h + ')]', debut + '(-' + f + '+' + g * h + ')]', debut + y + ']', a + '-' + b + '×[' + c * c + '-' + x * y + ']', a + '-' + b + '×(' + z + ')', a + '-(' + b * z + ')', a - b * z];
    }
  ];

  const exo = {
    id: '4N1s4ex7',
    titre: 'Calculs et priorités (niveau 2)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },

    tirer: function (numero, alea) {
      const l = CALCULS[numero - 1](function (a, b) { return alea.entier(a, b); }).map(function (t) { return String(t).replace(/-/g, '−'); });
      return { nom: 'ABCDEFGHIJ'[numero - 1], etapes: l, v: Number(l[l.length - 1].replace('−', '-')) };
    },
    verifier: function (q, r) { return MEP.calculs4N1.verifier(r, q.v); },
    solution: function (q) { return MEP.saisi(q.v); },
    explication: function (q) { return ['Voici les étapes de ce calcul :', MEP.calculs4N1.lignes(q.nom, q.etapes)]; },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Effectue ce calcul :'), MEP.calculs4N1.lignes(q.nom, [q.etapes[0], '{reponse}'], champ)]; },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([' ', '+', '−']), max: 6 },
    exemples: function (q) { return MEP.calculs4N1.exemples(q.v); },
    aide: function (zone) {
      const C = MEP.calculs4N1;
      C.reglePriorites(zone, true);
      zone.append(MEP.html('p', {}, 'Exemple :'), C.lignes('K', ['8−2×[(3−7)×(−2)−5]', '8−2×[−4×(−2)−5]', '8−2×[8−5]', '8−2×3', '8−6', '2']));
      C.regleSomme(zone);
      C.regleProduit(zone, true);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
