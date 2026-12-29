/*
 * tests/demos/demo49.js — calcul avec des nombres imposés ; produit qui fait apparaître un facteur commun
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
    id: 'demo49',
    titre: 'Le compte est bon et simplifications',
    questions: 5,
    essais: 2,
    remarques: {
      vide: 'Il faut écrire un calcul !', ecriture: 'Ton calcul est mal écrit !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite !', zero: 'Tu as divisé par 0 !', etranger: 'Tu dois utiliser les nombres proposés !', repete: 'Tu ne peux pas utiliser deux fois le même nombre !',
      parentheses_inutiles: 'Tes parenthèses sont inutiles !', un: 'Mettre 1 en facteur ne sert à rien !', effectue: 'Écris la méthode utilisée pour simplifier !'
    },
    messages: { sans_facteur: 'C’est juste, mais aucun facteur commun n’apparaît !', faux: 'Faux ! Ton calcul ne convient pas !' },
    tirer: function (numero, alea) {
      if (numero % 2) { const n = alea.parmi(4, [2, 3, 4, 5, 6, 7, 8, 9]); return { nombres: n, but: '(' + n[0] + '+' + n[1] + ')×' + n[2], resultat: (n[0] + n[1]) * n[2] }; }
      const p = alea.un([3, 7, 11]), c = alea.parmi(2, [2, 5, 13]);
      return { p: p, num: c[0] * p, den: c[1] * p };
    },
    verifier: function (q, r) {
      if (q.nombres) return MEP.verifierCompte(r, { nombres: q.nombres, resultat: q.resultat }).code;
      const l = [MEP.comparerProduit(r.num, { valeur: q.num, facteurs: [q.p], quotient: true }).code, MEP.comparerProduit(r.den, { valeur: q.den, facteurs: [q.p], quotient: true }).code];
      if (l.every(function (c) { return c === 'juste'; }) && /÷/.test(r.num) !== /÷/.test(r.den)) return 'faux';
      return l.filter(function (c) { return c in exo.remarques; })[0] || l.filter(function (c) { return c !== 'juste'; })[0] || 'juste';
    },
    solution: function (q) { return q.nombres ? q.but : { num: q.num / q.p + '×' + q.p, den: q.den / q.p + '×' + q.p }; },
    explication: function (q) { const s = exo.solution(q); return q.nombres ? ['Par exemple : ', MEP.formule(q.but + '=' + q.resultat), '.'] : ['Le facteur commun est ' + q.p + ' : ', MEP.formule(q.num + '/' + q.den + '=(' + s.num + ')/(' + s.den + ')'), '.']; },
    consigne: function (q, champ) {
      if (q.nombres) return 'Avec les nombres ' + q.nombres.join(', ') + ', utilisés une fois au plus, écris un calcul égal à ' + q.resultat + ' : {reponse}';
      return ['Fais apparaître la simplification : ', MEP.formule(q.num + '/' + q.den), ' = ', MEP.fraction(champ('num'), champ('den'))];
    },
    saisie: function (q) { return Object.assign({ type: 'expressions', avec: ['÷'], sans: ['²'] }, q.nombres ? {} : { max: 8, champs: { num: { etiquette: 'Numérateur' }, den: { etiquette: 'Dénominateur' } } }); },
    modules: ['expressions'],
    exemples: function (q) {
      if (q.nombres) { const n = q.nombres; return [[n[0] + '+' + n[1], 'faux'], [n[0] + '+1', 'etranger'], [n[0] + '+' + n[0], 'repete'], ['(' + q.but + ')', 'parentheses_inutiles'], ['(' + n[0], 'parenthese'], [n[0] + '÷(' + n[1] + '−' + n[1] + ')', 'zero'], [n[0] + '+', 'ecriture'], [n[0] + '×−' + n[1], 'signes']]; }
      const s = exo.solution(q);
      return [[{ num: String(q.num), den: String(q.den) }, 'effectue'], [{ num: '1×' + q.num, den: '1×' + q.den }, 'un'], [{ num: q.num + '×2÷2', den: s.den }, 'faux'], [{ num: q.num + '÷' + q.num / q.p, den: q.den + '÷' + q.den / q.p }, 'sans_facteur']];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple de simplification : ', MEP.formule('20/25=(4×5)/(5×5)'), ' ou ', MEP.formule('20/25=(20÷5)/(25÷5)'), '.']), MEP.html('p', {}, ['Exemple de calcul avec 9, 6 et 1 : ', MEP.formule('(9−6)×1=3'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
