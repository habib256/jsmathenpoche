/*
 * tests/demos/demo30.js — formules : champ au numérateur, au dénominateur, en exposant, sous une racine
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
    id: 'demo30',
    titre: 'Champs dans une formule',
    questions: 10,
    essais: 2,
    modules: ['formules'],
    remarques: { vide: 'Il faut compléter l’égalité !', ecriture: 'Ce nombre est mal écrit !' },
    tirer: function (numero, alea) {
      const a = alea.entier(2, 9), m = alea.entier(2, 9), n = alea.entier(2, 9), k = alea.entier(2, 9);
      switch ((numero - 1) % 10) {
        case 0: return { f: a + '^(' + m + ')×' + a + '^(' + n + ') = ' + a + '^({reponse})', s: m + n };
        case 1: return { f: a + '/' + (a + 1) + ' = {reponse}/' + (a + 1) * k, s: a * k };
        case 2: return { f: a + '/' + (a + 1) + ' = ' + a * k + '/{reponse}', s: (a + 1) * k };
        case 3: return { f: '√({reponse}) = ' + a, s: a * a };
        case 4: return { f: '1/' + a + '^(' + n + ') = ' + a + '^({reponse})', s: -n };
        case 5: return { f: a + '^(' + m + ')/' + a + '^({reponse}) = ' + a + '^(' + (m - n) + ')', s: n };
        case 6: return { f: '((' + a + ')^({reponse}))^(' + n + ') = ' + a + '^(' + m * n + ')', s: m };
        case 7: return { f: '√(' + a + '^(2)×{reponse}) = ' + a + '√(' + k + ')', s: k };
        case 8: return { f: '1+1/(1+1/{reponse}) = ' + (2 * k + 1) + '/' + (k + 1), s: k };
        default: return { f: '(({reponse})/(' + (a + 1) + '))^(2) = ' + a * a + '/' + (a + 1) * (a + 1), s: a };
      }
    },
    verifier: function (q, r) { return !r ? 'vide' : !/^−?\d+$/.test(r) ? 'ecriture' : Number(r.replace('−', '-')) === q.s ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.s).replace('-', '−'); },
    explication: function (q) { return MEP.formule(q.f.replace(/-/g, '−').replace('{reponse}', '(' + exo.solution(q) + ')')); },
    consigne: function (q, champ) { return ['Complète : ', MEP.formule(q.f.replace(/-/g, '−'), champ)]; },
    exemples: function () { return [['−', 'ecriture']]; },
    saisie: { type: 'champs', touches: '1234567890−'.split(''), max: 3 },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemples : ', MEP.formule('5^(2)×5^(4) = 5^(6)'), ', ', MEP.formule('3/4 = 15/20'), ', ', MEP.formule('√(100) = 10'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
