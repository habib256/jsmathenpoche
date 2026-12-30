/*
 * 4G4s1ex1.js — « Produits en croix »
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
    id: '4G4s1ex1',
    titre: 'Produits en croix',
    essais: 2,
    modules: ['nombres', 'champs', 'formules'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ta réponse est mal écrite : on attend une seule opération, un produit ou un quotient.', zeros: 'Supprime les zéros inutiles !', zero: 'On ne peut pas diviser par zéro !' },
    messages: {
      faux: 'Faux !', resultat: 'Faux ! On te demande le calcul à faire, pas un nombre.', produit: 'Faux ! Ici, x n’est pas égal à un produit.',
      quotient: 'Faux ! Ici, x n’est pas égal à un quotient.', inverse: 'Faux ! Ton quotient est à l’envers.'
    },
    preparer: function (alea) { // deux listes de dix nombres différents, de 2 à 19
      const n = []; for (let i = 2; i < 20; i++) n.push(i);
      return { e: alea.parmi(10, n), f: alea.parmi(10, n) };
    },
    tirer: function (numero, alea, partie) { // questions impaires : x/f = e ; paires : e = f/x
      const e = partie.serie.e[numero - 1], f = partie.serie.f[numero - 1];
      return { e: e, f: f === e ? f + 1 : f, produit: numero % 2 === 1 };
    },
    egalite: function (q) { return q.produit ? 'x/' + q.f + ' = ' + q.e : q.e + ' = ' + q.f + '/x'; },
    verifier: function (q, r) {
      if (!r) return 'vide';
      const m = /^(\d+)([×/])(\d+)$/.exec(r);
      if (/(^|\D)0\d/.test(r)) return 'zeros';
      if (/^\d+$/.test(r)) return 'resultat';
      if (!m) return 'ecriture';
      const a = Number(m[1]), b = Number(m[3]);
      if (m[2] === '/' && !b) return 'zero';
      if (q.produit) return m[2] === '/' ? 'quotient' : a === q.e && b === q.f || a === q.f && b === q.e ? 'juste' : 'faux';
      if (m[2] === '×') return 'produit';
      return a * q.e === b * q.f ? 'juste' : a * q.f === b * q.e ? 'inverse' : 'faux'; // entiers : égalité exacte
    },
    solution: function (q) { return q.produit ? q.f + '×' + q.e : q.f + '/' + q.e; },
    autresJustes: function (q) { return [q.produit ? q.e + '×' + q.f : 2 * q.f + '/' + 2 * q.e]; },
    exemples: function (q) {
      return [[q.e + '×', 'ecriture'], [String(q.f), 'resultat'], ['0' + q.f + '×' + q.e, 'zeros'], [q.f + '/0', 'zero']].concat(q.produit
        ? [[q.f + '/' + q.e, 'quotient'], [q.f + '×' + (q.e + 20), 'faux']] : [[q.f + '×' + q.e, 'produit'], [q.e + '/' + q.f, 'inverse'], [(q.f + 20) + '/' + q.e, 'faux']]);
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, ['Écris le calcul qui permet de trouver le nombre inconnu ', MEP.formule('x'), ' dans l’égalité :']), MEP.html('p', { style: 'font-size:1.2em' }, [MEP.formule(exo.egalite(q))]), MEP.html('p', { style: 'font-size:1.2em' }, [MEP.formule('x = {reponse}', champ)]),
        MEP.html('p', { 'class': 'mode' }, 'Écris seulement le calcul, sans l’effectuer. La touche a/b écrit un quotient : tape le numérateur, a/b, puis le dénominateur.')];
    },
    saisie: { type: 'champs', touches: function () { return '1234567890'.split('').concat('×', [['/', 'a/b', 'barre de fraction']]); }, max: 7, montrer: function (t, place, jetons) { return MEP.montrerFormule(t, place, jetons); } },
    explication: function (q) {
      const h = MEP.html;
      return q.produit ? h('span', {}, ['On écrit ' + q.e + ' sous la forme ', MEP.formule(q.e + '/1'), '. Les produits en croix sont égaux : ', MEP.formule('x×1 = ' + q.f + '×' + q.e), ', donc ', MEP.formule('x = ' + q.f + '×' + q.e), '.'])
        : h('span', {}, ['On écrit ' + q.e + ' sous la forme ', MEP.formule(q.e + '/1'), '. Les produits en croix sont égaux : ', MEP.formule(q.e + '×x = ' + q.f + '×1'), ', donc ', MEP.formule('x = ' + q.f + '/' + q.e), '.']);
    },
    aide: function (zone) {
      const h = MEP.html, f = MEP.formule;
      zone.append(h('p', {}, ['Si deux fractions ', f('a/b'), ' et ', f('c/d'), ' sont égales, alors les produits en croix sont égaux : a × d = b × c. Un nombre peut s’écrire comme une fraction de dénominateur 1 : ', f('8 = 8/1'), '.']),
        h('p', {}, ['Exemple 1 : ', f('n/25 = 40'), '. Les produits en croix donnent ', f('n×1 = 25×40'), ', donc ', f('n = 25×40'), '.']),
        h('p', {}, ['Exemple 2 : ', f('21 = 50/n'), '. Les produits en croix donnent ', f('21×n = 50×1'), '. On cherche le nombre qui, multiplié par 21, donne 50 : ', f('n = 50/21'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
