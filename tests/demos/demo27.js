/*
 * tests/demos/demo27.js — choix emboîtés, puis deux nombres de forme libre ; la question s’arrête après une erreur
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
    id: 'demo27',
    titre: 'Solutions de x² = a',
    questions: 4,
    essais: 1,
    echec: 'clore',
    modules: ['formules'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter les deux solutions !' },
    tirer: function (numero, alea) { return numero === 2 ? { a: -alea.entier(2, 40) } : numero % 2 ? { a: Math.pow(alea.entier(2, 12), 2) } : { a: alea.un([2, 3, 5, 7, 11, 13]) }; },
    consigne: function (q) { return ['On cherche les solutions de ', MEP.formule('x² = ' + (q.a < 0 ? '−' : '') + Math.abs(q.a)), '.']; },
    temps: function (q) {
      const r = Math.round(Math.sqrt(Math.abs(q.a))), carre = r * r === q.a, s = carre ? String(r) : '√' + q.a, bon = q.a < 0 ? '0' : q.a ? '2' : '1';
      return [
        { consigne: 'Cette équation :',
          saisie: { type: 'choix', choix: [['0', 'n’a pas de solution'], ['1', 'a une seule solution'], ['2', 'a deux solutions']] },
          verifier: function (q, r) { return !r ? 'vide' : r === bon ? 'juste' : 'faux'; }, solution: bon,
          explication: q.a < 0 ? 'Un carré n’est jamais négatif.' : 'Le nombre ' + q.a + ' est positif.' },
        { si: function () { return q.a > 0; },
          consigne: 'Écris les deux solutions. {x1} {x2}',
          saisie: [{ type: 'deroulement:forme', nom: 'x1', formes: ['entier', 'radical'], invite: 'Première solution :' }, { type: 'deroulement:forme', nom: 'x2', formes: ['entier', 'radical'], invite: 'Seconde solution :' }],
          verifier: function (q, r) {
            if (!r.x1 && !r.x2) return 'vide';
            if (!r.x1 || !r.x2 || MEP.incomplet(r.x1) || MEP.incomplet(r.x2)) return 'incomplet';
            return [r.x1, r.x2].sort().join() === [s, '−' + s].sort().join() ? 'juste' : 'faux';
          },
          solution: { x1: s, x2: '−' + s }, autresJustes: function () { return [{ x1: '−' + s, x2: s }]; },
          explication: 'Les deux solutions sont opposées.' }
      ];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : les solutions de ', MEP.formule('x² = 6'), ' sont ', MEP.formule('√6'), ' et ', MEP.formule('−√6'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
