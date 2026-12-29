/*
 * tests/demos/demo133.js — intervalles : bornes à poser sur l’axe, dessin à choisir, écriture
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo133',
    titre: 'Intervalles et axe',
    questions: 6,
    essais: 2,
    modules: ['equations', 'choix'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ton intervalle est mal écrit !', echange: 'La plus petite borne s’écrit à gauche !' },
    messages: { faux: 'Faux !', nombre: 'Combien y a-t-il d’intervalles ?', crochets: 'Regarde bien les crochets !', bornes: 'Regarde bien les bornes !' },
    tirer: function (numero, alea) {
      const a = alea.entier(-4, 0), b = alea.entier(a + 2, 4), s = alea.un(['<', '≤']), t = alea.un(['<', '≤']);
      const i = (s === '<' ? ']' : '[') + a + ';' + b + (t === '<' ? '[' : ']');
      return { genre: numero % 3, a: a, b: b, s: s, t: t, i: i, ordre: alea.melange([0, 1, 2]) };
    },
    dessins: function (q) { return [q.i, (q.s === '<' ? '[' : ']') + q.a + ';' + q.b + (q.t === '<' ? ']' : '['), ']-∞;' + q.a + (q.s === '<' ? '[' : ']')]; },
    consigne: function (q, champ) {
      const e = MEP.formule(M(q.a) + ' ' + q.s + ' x ' + q.t + ' ' + M(q.b));
      return q.genre === 1 ? ['Représente les nombres x tels que ', e, '.'] : q.genre === 2 ? ['Quel dessin représente les nombres x tels que ', e, ' ?'] : ['Écris l’intervalle des nombres x tels que ', e, ' : ', champ('reponse')];
    },
    figure: function (q, zone, champ) { if (q.genre === 1) zone.append(champ('axe')); else zone.hidden = true; },
    saisie: function (q) {
      return q.genre === 1 ? { type: 'equations:axe', min: -5, max: 5, aucune: true } : q.genre === 2 ? { type: 'choix', colonnes: 2, choix: q.ordre.map(function (k) { return [String(k), MEP.axe(exo.dessins(q)[k], { bornes: [String(q.a), String(q.b)] })]; }) }
        : { type: 'champs', touches: MEP.touchesIntervalles(), max: 14, curseur: true };
    },
    verifier: function (q, r) { return q.genre === 2 ? !r ? 'vide' : r === '0' ? 'juste' : 'faux' : MEP.comparerIntervalles(q.genre ? r.axe : r, q.i); },
    solution: function (q) { return q.genre === 1 ? { axe: q.i } : q.genre === 2 ? '0' : q.i.replace(/-/g, '−'); },
    explication: function (q) { return 'L’intervalle est ' + MEP.montrerIntervalles(q.i) + '. Le crochet est tourné vers les solutions quand la borne est comprise.'; },
    exemples: function (q) { const f = function (t) { return q.genre ? { axe: t } : t; }; return q.genre === 2 ? [] : [[f(q.i.replace(String(q.b), String(q.b + 1))), 'bornes'], [f('[-5;-4[ ∪ ]4;5]'), 'nombre'], [f('?;3]'), 'incomplet']].concat(q.genre ? [] : [['[2', 'ecriture'], ['[3;−3]', 'echange']]); },
    aide: function (zone) { zone.append(MEP.html('p', {}, '1 < x ≤ 3 : 1 est exclu, 3 est compris. On écrit ]1 ; 3].'), MEP.axe(']1;3]')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
