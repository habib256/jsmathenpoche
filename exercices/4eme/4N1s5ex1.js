/*
 * 4N1s5ex1.js — « Substitutions de valeurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les dix questions d'origine : [valeurs des lettres, expression, étapes…, résultat]. r(a, b) : entier au hasard.
  const CALCULS = [
    function (r) { const a = r(4, 12), b = r(4, 12), c = r(4, 12); return ['a=' + a + ' ; b=-' + b + ' ; c=-' + c, '-a+b-c', '-' + a + '+(-' + b + ')-(-' + c + ')', '-' + a + '-' + b + '+' + c, -a - b + '+' + c, c - a - b]; },
    function (r) { const a = r(4, 12), b = r(4, 12); return ['a=-' + a + ' ; b=' + b, '2a-3b', '2×(-' + a + ')-3×' + b, -2 * a + '-' + 3 * b, -2 * a - 3 * b]; },
    function (r) { const a = r(7, 10), b = r(7, 10), c = r(3, 10), d = r(5, 8); return ['a=' + a + ' ; b=-' + b + ' ; c=-' + c + ' ; d=' + d, 'ac-bd', a + '×(-' + c + ')-(-' + b + ')×' + d, -a * c + '+' + b * d, b * d - a * c]; },
    function (r) { const k = r(2, 5), a = r(2, 10), b = r(4, 12), c = r(8, 15), d = r(3, 10); return ['a=-' + a + ' ; b=-' + b + ' ; c=' + c + ' ; d=-' + d, '-' + k + 'ac-bd', '-' + k + '×(-' + a + ')×' + c + '-(-' + b + ')×(-' + d + ')', k * a * c + '-' + b * d, k * a * c - b * d]; },
    function (r) { const a = r(2, 10), k = r(4, 12), b = r(3, 10), c = r(3, 10), s = a + k * b; return ['a=' + a + ' ; b=-' + b + ' ; c=' + c, '2(a-' + k + 'b)-c', '2×[' + a + '-' + k + '×(-' + b + ')]-' + c, '2×(' + a + '+' + k * b + ')-' + c, '2×' + s + '-' + c, 2 * s + '-' + c, 2 * s - c]; },
    function (r) { const k = r(2, 6), b = r(4, 12), a = r(3, 10), m = r(3, 10); return ['a=-' + a + ' ; b=' + b, k + '-b-' + m * a + '÷a', k + '-' + b + '-' + m * a + '÷(-' + a + ')', k + '-' + b + '+' + m, k - b + '+' + m, k - b + m]; },
    function (r) { const a = r(4, 10), b = r(6, 10), c = r(9, 17); return ['x=0', a + 'x²-' + b + 'x-' + c, a + '×0²-' + b + '×0-' + c, '0-0-' + c, -c]; },
    function (r) { const a = r(4, 10), b = r(6, 10), c = r(9, 17), x = r(1, 3); return ['x=' + x, '-' + a + 'x²+' + b + 'x-' + c, '-' + a + '×' + x + '²+' + b + '×' + x + '-' + c, '-' + a + '×' + x * x + '+' + b * x + '-' + c, -a * x * x + '+' + b * x + '-' + c, -a * x * x + b * x + '-' + c, -a * x * x + b * x - c]; },
    function (r) { const a = r(4, 10), b = r(6, 10), c = r(9, 17), x = r(1, 3); return ['x=-' + x, '-' + a + 'x²-' + b + 'x+' + c, '-' + a + '×(-' + x + ')²-' + b + '×(-' + x + ')+' + c, '-' + a + '×' + x * x + '+' + b * x + '+' + c, -a * x * x + '+' + (b * x + c), -a * x * x + b * x + c]; },
    function (r) { const a = r(4, 10), b = r(6, 10), c = r(9, 17), x = r(3, 5); return ['x=-' + x, a + 'x²-' + b + 'x-' + c, a + '×(-' + x + ')²-' + b + '×(-' + x + ')-' + c, a + '×' + x * x + '+' + b * x + '-' + c, a * x * x + '+' + b * x + '-' + c, a * x * x + b * x + '-' + c, a * x * x + b * x - c]; }
  ];

  const exo = {
    id: '4N1s5ex1',
    titre: 'Substitutions de valeurs',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },

    tirer: function (numero, alea) {
      const l = CALCULS[numero - 1](function (a, b) { return alea.entier(a, b); }).map(function (t) { return String(t).replace(/-/g, '−'); });
      return { nom: 'ABCDEFGHIJ'[numero - 1], donnees: l[0], expression: l[1], etapes: l.slice(2), v: Number(l[l.length - 1].replace('−', '-')) };
    },
    verifier: function (q, r) { return MEP.calculs4N1.verifier(r, q.v); },
    solution: function (q) { return MEP.saisi(q.v); },
    explication: function (q) { return ['On remplace chaque lettre par sa valeur, puis on calcule :', MEP.calculs4N1.lignes(q.nom, [q.expression].concat(q.etapes))]; },
    consigne: function (q, champ) {
      const d = q.donnees.split(' ; ');
      return [MEP.html('p', {}, ['On donne '].concat(d.reduce(function (l, t, i) { return l.concat(i ? i === d.length - 1 ? ' et ' : ', ' : '', MEP.formule(t)); }, []), '. Calcule :')), MEP.calculs4N1.lignes(q.nom, [q.expression, '{reponse}'], champ)];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 6 },
    exemples: function (q) { return MEP.calculs4N1.exemples(q.v); },
    aide: function (zone) {
      const C = MEP.calculs4N1, h = MEP.html;
      zone.append(h('p', {}, 'Récris l’expression en remplaçant chaque lettre par sa valeur. Pense aux signes × qui ne sont pas écrits, et mets un nombre négatif entre parenthèses.'),
        h('p', {}, ['Exemple : pour ', MEP.formule('x = −2'), ', on calcule K ainsi :']), C.lignes('K', ['5x²−3x+1', '5×(−2)²−3×(−2)+1', '5×4+6+1', '27']));
      C.reglePriorites(zone, true);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
