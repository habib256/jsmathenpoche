/*
 * 6G8s2ex4.js — « Reconnaître les figures de même périmètre »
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
    id: '6G8s2ex4',
    titre: 'Reconnaître les figures de même périmètre',
    questions: 5,
    essais: 2,
    modules: ['figures', 'choix', 'quadrillage', 'exercices/communs/numeration', 'nombres', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut désigner deux figures !', incomplet: 'Ta réponse est incomplète !', trop: 'Désigne seulement deux figures !' },
    // Cinq figures de 8 carreaux ; carreaux plus petits à partir de la question 4. Au moins trois périmètres différents.
    tirer: function (numero, alea) {
      const A = MEP.aires, pas = numero > 3 ? 18 : 26;
      let f, p;
      do { f = A.deuxFigures.tirer(alea, [8, 8, 8, 8, 8]); p = f.map(A.perimetre); } while (p.filter(function (v, i) { return p.indexOf(v) === i; }).length !== 3 && p.filter(function (v, i) { return p.indexOf(v) === i; }).length !== 4);
      return { figures: f, px: pas, py: pas };
    },
    verifier: function (q, r) { return MEP.aires.deuxFigures.verifier(q, r, MEP.aires.perimetre); },
    solution: function (q) { return MEP.aires.deuxFigures.paires(q, MEP.aires.perimetre, true)[0]; },
    autresJustes: function (q) { return MEP.aires.deuxFigures.paires(q, MEP.aires.perimetre, true); },
    exemples: function (q) { return MEP.aires.deuxFigures.paires(q, MEP.aires.perimetre, false).slice(0, 2).map(function (r) { return [r, 'faux']; }).concat([[['1'], 'incomplet'], [['1', '2', '3'], 'trop']]); },
    explication: function (q) {
      const P = MEP.aires.perimetre, toutes = MEP.aires.deuxFigures.paires(q, P, true), s = toutes[0];
      return 'Le tour des figures ' + s[0] + ' et ' + s[1] + ' compte ' + P(q.figures[s[0] - 1]) + ' côtés de carreau. Périmètres, dans l’ordre des figures : ' + q.figures.map(P).join(', ') + ' u.l.' + (toutes.length > 1 ? ' D’autres réponses étaient possibles.' : '');
    },
    consigne: function (q, champ) { return MEP.aires.deuxFigures.consigne(champ, 'le même périmètre'); },
    saisie: { type: 'cases', choix: [1, 2, 3, 4, 5].map(function (i) { return [String(i), 'Figure ' + i]; }), colonnes: 2 },
    figure: function (q, zone, champ) { return MEP.aires.deuxFigures.figure(q, zone, champ, MEP.aires.perimetre, 'u.l.'); },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:520px' }), a = [[0, 0], [1, 0], [0, 1], [1, 1]], b = [[0, 0], [1, 0], [2, 0], [3, 0]];
      zone.append(A.p('Exemple : ces deux figures ont chacune 4 carreaux. Ont-elles le même périmètre ?'), d);
      const g = A.quadriller(d, { colonnes: 10, lignes: 4, gauche: 0, formes: A.contours(a).concat([A.contours(b)[0].map(function (p) { return [p[0] + 4, p[1]]; })]), titre: 'Un carré de 4 carreaux et une bande de 4 carreaux' });
      A.compterContour(g, a);
      A.compterContour({ groupe: g.groupe, place: function (x, y) { return g.place(x + 4, y); } }, b);
      zone.append(A.liste(['Fais le tour de chaque figure en comptant les côtés de carreau, et note le résultat.', 'Carré : 8 côtés. Bande : 10 côtés. Les périmètres sont différents, même si les deux figures ont la même aire.', 'Cherche ensuite deux figures qui ont le même résultat.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
