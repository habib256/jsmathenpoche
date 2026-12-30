/*
 * 2N8s6ex1.js — « Parité d’une fonction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.courbes2N8s4; };
  // Fonctions paires ou impaires, puis décalage v quand la fonction ne doit plus l'être ; a : abscisse du point témoin
  const COURBES = [null,
    { f: function (x) { return -1.5 * x; }, v: [1, 0], a: 2 },
    { f: function (x) { const t = Math.abs(x); return t < 2 ? t - 1 : 1 - 7 / 3 * (t - 2); }, v: [1, 0], a: 2, lisse: false },
    { f: function (x) { return x < -2 ? 3 + 3 * (x + 2) : x > 2 ? -3 + 3 * (x - 2) : -1.5 * x; }, v: [1, -1], a: 2, lisse: false },
    { f: function (x) { return .4 * x * x - 4; }, v: [1, 0], a: 4 },
    { f: function (x) { return -x * x * x / 20; }, v: [-1, 1], a: 4 }];

  const exo = {
    id: '2N8s6ex1',
    titre: 'Parité d’une fonction',
    questions: 5,
    essais: 1,
    modules: ['repere', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { confusion: 'Tu confonds paire et impaire !', faux: 'Faux !' },
    preparer: function (alea) { return alea.un([[0, 1, 0, 1, 0], [0, 0, 1, 0, 1], [1, 0, 0, 1, 0]]); }, // 1 : courbe décalée
    tirer: function (numero, alea, partie) { return { numero: numero, decalee: partie.serie[numero - 1] === 1 }; },
    solution: function (q) { return q.decalee ? 'ni' : q.numero % 2 ? 'impaire' : 'paire'; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : r !== 'ni' && !q.decalee ? 'confusion' : 'faux'; },
    exemples: function (q) { return q.decalee ? [['paire', 'faux'], ['impaire', 'faux']] : [['ni', 'faux'], [q.numero % 2 ? 'paire' : 'impaire', 'confusion']]; },
    consigne: function () { return 'La fonction définie sur ℝ dont la représentation graphique est donnée semble être :'; },
    saisie: { type: 'choix', choix: [['paire', 'paire'], ['impaire', 'impaire'], ['ni', 'ni paire, ni impaire']] },
    figure: function (q, zone) {
      const c = COURBES[q.numero], v = q.decalee ? c.v : [0, 0];
      const g = MEP.dessinerRepere(zone, { x: { min: -6, max: 6, pas: 1 }, y: { min: -6, max: 6, pas: 1 }, objets: [['courbe', function (x) { return c.f(x - v[0]) + v[1]; }, 'C_f', c.lisse === false ? { lisse: false } : {}]] });
      return { corriger: function () {
        const p = q.numero % 2 ? [] : [['verticale', v[0], '', { fin: true, tirets: true }]], a = q.numero === 1 && q.decalee ? 2 : c.a, y = c.f(a);
        const m = [[v[0] - a, (q.numero % 2 ? -y : y) + v[1]], [v[0] + a, y + v[1]]];
        g.ajouter(q.numero === 1 && q.decalee ? [['point', 0, c.f(-v[0]) + v[1]]] : p.concat([['point', m[0][0], m[0][1], 'M'], ['point', m[1][0], m[1][1], 'M’'], ['segment', m[0][0], m[0][1], m[1][0], m[1][1], '', { tirets: true }]], q.numero % 2 ? [['point', v[0], v[1], q.decalee ? 'I' : '']] : []), 'correction');
      } };
    },
    explication: function (q) {
      if (q.numero === 1 && q.decalee) return 'Cette droite ne passe pas par l’origine : l’origine du repère n’est pas un centre de symétrie. L’axe des ordonnées n’est pas un axe de symétrie de la droite. La fonction n’est ni paire, ni impaire.';
      if (q.numero % 2) return q.decalee ? 'Cette courbe a un centre de symétrie, I, mais ce n’est pas l’origine du repère. L’axe des ordonnées n’est pas un axe de symétrie. La fonction n’est ni paire, ni impaire.' : 'Cette courbe a pour centre de symétrie l’origine du repère : la fonction est impaire.';
      return q.decalee ? 'Cette courbe a un axe de symétrie, la droite verticale tracée en plus, mais ce n’est pas l’axe des ordonnées. L’origine du repère n’est pas un centre de symétrie. La fonction n’est ni paire, ni impaire.' : 'Cette courbe a pour axe de symétrie l’axe des ordonnées : la fonction est paire.';
    },
    aide: function (zone) {
      const r = { x: { min: -4, max: 4, pas: 1 }, y: { min: -3, max: 3, pas: 1 } };
      zone.append(E().p('Une fonction f est paire lorsque, pour tout réel x, f(−x) = f(x). Sa courbe est symétrique par rapport à l’axe des ordonnées :'));
      E().reduire(MEP.dessinerRepere(zone, Object.assign({ objets: [['courbe', function (x) { return 3 - 5 / (1 + x * x); }], ['point', -2, 2, 'M'], ['point', 2, 2, 'M’'], ['segment', -2, 2, 2, 2, '', { tirets: true }]] }, r)).svg, 230);
      zone.append(E().p('Une fonction f est impaire lorsque, pour tout réel x, f(−x) = −f(x). Sa courbe est symétrique par rapport à l’origine du repère :'));
      E().reduire(MEP.dessinerRepere(zone, Object.assign({ objets: [['courbe', function (x) { return 5 * x / (1 + x * x); }], ['point', -2, -2, 'M'], ['point', 2, 2, 'M’'], ['segment', -2, -2, 2, 2, '', { tirets: true }]] }, r)).svg, 230);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
