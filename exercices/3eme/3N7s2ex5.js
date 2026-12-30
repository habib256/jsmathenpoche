/*
 * 3N7s2ex5.js — « Lecture d’images »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const exo = {
    id: '3N7s2ex5',
    titre: 'Lecture d’images',
    questions: 10,
    essais: 2,
    modules: ['champs', 'repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    get remarques() { return F().remarques(F().NOMBRE); },
    messages: { faux: 'Faux !', signe: 'Attention au signe !' },
    // k et n : la courbe (F().lisse) ; a : le nombre dont on lit l'image, en dixièmes
    tirer: function (numero, alea) {
      return F().jusqua(function () { return { f: alea.un(['f', 'g', 'h']), k: alea.entier(0, 5), n: alea.entier(10, 49), a: alea.entier(-50, 50), tour: numero % 3 }; },
        function (q) { return Math.abs(q.a) > 2 && Math.abs(F().lisse(q.k, q.n)(q.a / 10)) >= .15; });
    },
    exacte: function (q) { return F().valeurLue(F().lisse(q.k, q.n), q.a); },
    verifier: function (q, r) {
      const l = F().lire(r), y = exo.exacte(q);
      if (l.code) return l.code;
      return F().proche(l.valeur, y, '0,1') ? 'juste' : F().proche(l.valeur, y.oppose(), '0,1') ? 'signe' : 'faux';
    },
    solution: function (q) { return MEP.saisi(exo.exacte(q).arrondi(1)); },
    autresJustes: function (q) { return F().voisines(exo, q); },
    exemples: function (q) { const s = exo.solution(q); return [['−', 'signes'], ['97', 'faux'], [s[0] === '−' ? s.slice(1) : '−' + s, 'signe']]; },
    explication: function (q) { const a = F().ecrit(q.a, 1); return F().blocs(['On part de ' + a + ' sur l’axe des abscisses, on va jusqu’à la courbe, puis jusqu’à l’axe des ordonnées : $' + q.f + '(' + a + ')$ ≈ ' + exo.solution(q) + '.']); },
    consigne: function (q, champ) {
      const a = F().ecrit(q.a, 1), f = '$' + q.f + '$';
      return F().blocs([[ 'Par la fonction ' + f + ', le nombre ' + a + ' a pour image : {reponse}', 'L’image du nombre ' + a + ' par la fonction ' + f + ' est le nombre : {reponse}', '$' + q.f + '(' + a + ') = {reponse}$'][q.tour], '(On donnera une valeur approchée à 0,1 près.)'], champ);
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', '−'), max: 5 },
    figure: function (q, zone) {
      const l = MEP.creerLecture(zone, { repere: F().repereLecture(q), mode: 'point', finesse: .1 });
      return { corriger: function () { const y = Number(exo.solution(q).replace('−', '-').replace(',', '.')); l.corriger([['point', q.a / 10, y], ['pointilles', q.a / 10, y, { valeurs: true }]]); }, bloquer: l.bloquer };
    },
    aide: function (zone) {
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(d);
      MEP.dessinerRepere(d, { x: { min: -2, max: 5, nom: 'x' }, y: { min: -2, max: 4, nom: 'y' }, objets: [['courbe', [[-2, 3], [0, -1], [3, 2], [5, 1]], 'C_k', { style: 1 }], ['point', 3, 2], ['pointilles', 3, 2, { valeurs: true }]] });
      F().blocs(['Pour lire l’image de 3 par la fonction $k$ : on part de 3 sur l’axe des abscisses, on va verticalement jusqu’à la courbe, puis horizontalement jusqu’à l’axe des ordonnées. On lit 2 : $k(3) = 2$.', 'Tu peux faire glisser le point sur la courbe pour t’aider à lire.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
