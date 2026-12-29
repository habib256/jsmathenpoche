/*
 * tests/demos/demo89.js — schéma d’opérateurs, programme de calcul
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
    id: 'demo89',
    titre: 'Schéma d’opérateurs',
    questions: 5,
    essais: 2,
    modules: ['fonctions-et-donnees'],
    remarques: { vide: 'Il faut compléter le schéma !', incomplet: 'Il reste des cases vides !' },
    tirer: function (numero, alea) { const x = alea.entier(2, 9), a = alea.entier(2, 9), b = alea.entier(1, 9); return { x: x, a: a, b: b, genre: ['aller', 'retour', 'debout', 'operation', 'moins'][numero - 1] }; },
    verifier: function (q, r) { const s = exo.solution(q), n = Object.keys(s), v = n.filter(function (k) { return !r[k]; }).length; return v ? v === n.length ? 'vide' : 'incomplet' : n.every(function (k) { return r[k] === s[k]; }) ? 'juste' : 'faux'; },
    solution: function (q) {
      const m = String(q.x * q.a), f = String(q.x * q.a + q.b);
      return q.genre === 'aller' ? { u: m, v: f } : q.genre === 'operation' ? { op: '−' + q.b, x: String(q.x) } : q.genre === 'moins' ? { x: String(q.x) } : { u: m, x: String(q.x) };
    },
    explication: function (q) { return q.x + ' × ' + q.a + ' = ' + q.x * q.a + '.'; },
    consigne: function (q) { return 'Complète le schéma.'; },
    saisie: function (q) { const c = {}; Object.keys(exo.solution(q)).forEach(function (n) { c[n] = { etiquette: 'Case du schéma' }; }); return { type: 'champs', champs: c, touches: '1234567890+−×÷'.split(''), max: 4 }; },
    figure: function (q, zone, champ) {
      const f = String(q.x * q.a + q.b), S = MEP.schemaOperateurs;
      zone.append(q.genre === 'aller' ? S([String(q.x), '× ' + q.a, '{u}', '+ ' + q.b, '{v}'], champ)
        : q.genre === 'retour' ? S(['{x}', '× ' + q.a, '{u}', '+ ' + q.b, f], champ, { retour: true })
        : q.genre === 'debout' ? S(['{x}', '× ' + q.a, '{u}', '+ ' + q.b, f], champ, { retour: true, debout: true, titre: 'Schéma du programme de calcul' })
        : q.genre === 'operation' ? S(['{x}', '+ ' + q.b, String(q.x + q.b)], champ, { retour: ['{op}'] })
        : S([String(q.x + q.b), '− x', String(q.b)], champ), q.genre === 'moins' ? MEP.html('p', {}, ['x = ', champ('x')]) : '');
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Pour revenir au nombre de départ, on remonte la chaîne avec les opérations inverses.'), MEP.schemaOperateurs(['x', '× 2/3', '2/3x', '+ (−5)', '9'], null, { retour: true })); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
