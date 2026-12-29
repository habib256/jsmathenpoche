/*
 * tests/demos/demo45.js — inégalités et encadrements : sens, inégalité stricte, manque de précision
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
    id: 'demo45',
    titre: 'Encadrer une expression',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut écrire une réponse !', relation: 'Utilise les signes de comparaison !', imprecise: 'C’est vrai, mais ce n’est pas assez précis !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !' },
    messages: { sens: 'Attention au sens de l’inégalité !', stricte: 'Tu as confondu < et ≤ !', equivalente: 'C’est vrai, mais ce n’est pas l’expression demandée !' },
    tirer: function (numero, alea) {
      const a = alea.entier(-9, 2), b = a + alea.entier(2, 9), k = alea.entier(2, 5), n = function (x) { return MEP.ecrireRelatif(x, true); };
      return numero % 2 ? { donnee: 'x<' + n(b), but: 'x+' + k + '<' + n(b + k), quoi: 'x+' + k, large: 'x+' + k + '<' + n(b + k + 5) }
        : { donnee: n(a) + '≤x<' + n(b), but: n(-k * b) + '<−' + k + 'x≤' + n(-k * a), quoi: '−' + k + 'x' };
    },
    verifier: function (q, r) { return MEP.comparerEgalites(r, q.but).code; },
    solution: function (q) { return q.but; },
    explication: function (q) { return ['On obtient ', MEP.formule(q.but), '. Multiplier par un nombre négatif change le sens des inégalités.']; },
    consigne: function (q) { return ['On sait que ', MEP.formule(q.donnee), '. Écris ce que l’on peut en déduire pour ', MEP.formule(q.quoi), ' : ']; },
    saisie: { type: 'expressions', lettres: ['x'], avec: ['<', '>', '≤', '≥'], sans: ['²', '×'] },
    exemples: function (q) {
      const tourne = function (t) { return t.replace(/[<>≤≥]/g, function (s) { return { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[s]; }); };
      return [[tourne(q.but), 'sens'], [q.but.replace('<', '≤'), 'stricte'], [q.donnee, 'equivalente'], ['x', 'relation'], ['x<', 'ecriture'], ['x<−99', 'faux']].concat(q.large ? [[q.large, 'imprecise']] : []);
    },
    autresJustes: function (q) { return [q.but.split(/[<≤]/).reverse().join('>')].filter(function (t) { return q.large; }); },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : si ', MEP.formule('1<y<4'), ', alors ', MEP.formule('3<y+2<6'), ' et ', MEP.formule('−8<−2y<−2'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
