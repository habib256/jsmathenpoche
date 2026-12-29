/*
 * tests/demos/demo33.js — formules : vecteurs dans une figure et dans une phrase, réponse sous une flèche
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
    id: 'demo33',
    titre: 'Vecteurs d’un parallélogramme',
    questions: 5,
    essais: 2,
    modules: ['formules', 'formules-reponses'],
    remarques: { vide: 'Il faut compléter l’égalité !', lettres: 'Utilise deux points de la figure !', simplifier: 'Tu peux écrire plus simplement ta réponse !', ecriture: 'Ce vecteur est mal écrit !' },
    messages: { sens: 'La direction et la longueur conviennent, mais pas le sens !' },
    tirer: function (numero, alea) {
      const p = { A: [alea.entier(2, 4), 9], B: [alea.entier(12, 14), alea.entier(8, 10)], D: [alea.entier(5, 7), 2] };
      p.C = [p.B[0] + p.D[0] - p.A[0], p.B[1] + p.D[1] - p.A[1]];
      const c = alea.un([['vec(AB)+vec(BC)', 'AC'], ['vec(AB)+vec(AD)', 'AC'], ['vec(BA)+vec(BC)', 'BD'], ['vec(DA)+vec(AB)', 'DB'], ['vec(AC)−vec(AB)', 'AD'], ['vec(AB)+vec(CD)', '0']]);
      return { points: p, f: c[0], s: c[1] };
    },
    verifier: function (q, r) { return MEP.comparerVecteurs(r, q.s, { points: q.points }); },
    solution: function (q) { return q.s; },
    autresJustes: function (q) { return ['AB', 'BA', 'BC', 'CB', 'CD', 'DC', 'DA', 'AD', 'AC', 'CA', 'BD', 'DB'].filter(function (r) { return exo.verifier(q, r) === 'juste'; }); },
    explication: function (q) { return ['On obtient ', MEP.formule(q.f + ' = vec(' + q.s + ')'), '.']; },
    consigne: function (q, champ) { return ['ABCD est un parallélogramme. Complète par un seul vecteur : ', MEP.formule(q.f + ' = vec({reponse})', champ)]; },
    saisie: { type: 'champs', touches: ['A', 'B', 'C', 'D', '0'], max: 2, majuscules: true },
    exemples: function (q) { const f = ['AB', 'AD', 'AC', 'BD'].filter(function (r) { return exo.verifier(q, r) === 'faux'; })[0]; return [[f, 'faux'], ['A', 'lettres'], q.s === '0' ? ['AA', 'simplifier'] : [q.s[1] + q.s[0], 'sens']]; },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 720 420' }, zone), e = function (n) { return [q.points[n][0] * 32 + 20, q.points[n][1] * 32 + 30]; };
      MEP.svg('path', { 'class': 'trait', d: 'M' + ['A', 'B', 'C', 'D'].map(function (n) { return e(n).join(' '); }).join('L') + 'Z' }, svg);
      MEP.flecheVecteur(svg, e('A'), e('B'), { nom: 'AB', cote: -1 });
      MEP.flecheVecteur(svg, e('A'), e('D'), { nom: 'AD', couleur: '#0b4f9e' });
      [['A', -16, 12], ['B', 12, 18], ['C', 16, -10], ['D', -12, -14]].forEach(function (l) { const p = e(l[0]); MEP.lettre(p[0] + l[1], p[1] + l[2], l[0], svg); });
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Pour tous les points M, N et P : ', MEP.formule('vec(MN)+vec(NP) = vec(MP)'), '. Le vecteur nul s’écrit ', MEP.vecteur('0'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
