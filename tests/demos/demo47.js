/*
 * tests/demos/demo47.js — relatif entre parenthèses, puis somme écrite sans parenthèses dans le même ordre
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
    id: 'demo47',
    titre: 'Remplacer par des nombres relatifs',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut tout compléter !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', oubli_parentheses: 'Écris le nombre négatif entre parenthèses !', parentheses_inutiles: 'Ces parenthèses sont inutiles !' },
    messages: { nombre_faux: 'Tu n’as pas remplacé par le bon nombre !', non_developpee: 'Il reste des parenthèses !', ordre: 'Garde l’ordre des termes !', effectue: 'Écris la somme sans la calculer !' },
    tirer: function (numero, alea) { return { a: alea.signe() * alea.entier(2, 5), b: -alea.entier(6, 9), c: alea.signe() * alea.entier(10, 19) }; },
    verifier: function (q, r) {
      if (['a', 'b', 'c', 'somme'].some(function (n) { return !r[n]; })) return 'vide';
      const l = ['a', 'b', 'c'].map(function (n) { return MEP.comparerRelatif(r[n], q[n], { premier: n === 'a' }).code; }), s = MEP.comparerExpressions(r.somme, exo.solution(q).somme, { forme: 'identique' }).code;
      const remarque = l.concat(s).filter(function (c) { return c in exo.remarques; })[0];
      return remarque || (l.indexOf('faux') >= 0 ? 'nombre_faux' : s);
    },
    fautes: function (q, r) { return ['a', 'b', 'c'].filter(function (n) { return MEP.comparerRelatif(r[n], q[n], { premier: n === 'a' }).code !== 'juste'; }); },
    solution: function (q) {
      const n = MEP.ecrireRelatif, signe = function (x) { return x < 0 ? '−' + -x : '+' + x; };
      return { a: n(q.a, true), b: n(q.b), c: n(q.c), somme: n(q.a, true) + signe(-q.b) + signe(q.c) };
    },
    explication: function (q) { return ['Soustraire un nombre, c’est ajouter son opposé : ', MEP.formule(exo.solution(q).somme), '.']; },
    consigne: function (q, champ) {
      const n = function (x) { return MEP.ecrireRelatif(x, true); };
      return ['Calcule a − b + c pour a = ' + n(q.a) + ', b = ' + n(q.b) + ' et c = ' + n(q.c) + '. Remplace d’abord les lettres, puis écris la somme sans parenthèses.', MEP.html('p', {}, [champ('a'), ' − ', champ('b'), ' + ', champ('c')]), MEP.html('p', {}, ['= ', champ('somme')])];
    },
    saisie: { type: 'expressions', sans: ['×', '²'], champs: { a: { max: 5, etiquette: 'Valeur de a' }, b: { max: 5, etiquette: 'Valeur de b' }, c: { max: 5, etiquette: 'Valeur de c' }, somme: { max: 12, etiquette: 'Somme sans parenthèses' } } },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (x) { return Object.assign({}, s, x); };
      return [[avec({ b: '−' + -q.b }), 'oubli_parentheses'], [avec({ a: '(20)' }), 'parentheses_inutiles'], [avec({ b: '20' }), 'nombre_faux'], [avec({ somme: MEP.developper(s.somme) }), 'effectue'], [avec({ somme: s.a + '−' + s.b + '+' + s.c }), 'non_developpee'],
        [avec({ somme: -q.b + (q.a < 0 ? '−' + -q.a : '+' + q.a) + (q.c < 0 ? '−' + -q.c : '+' + q.c) }), 'ordre'], [avec({ somme: '3+' }), 'ecriture'], [avec({ somme: '3+−2' }), 'signes'], [avec({ b: '(−2' }), 'parenthese'], [avec({ somme: '99+1' }), 'faux']];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple avec a = 20, b = −30 et c = −1 : ', MEP.formule('20−(−30)+(−1)=20+30−1'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
