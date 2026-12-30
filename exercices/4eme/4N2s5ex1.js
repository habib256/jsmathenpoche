/*
 * 4N2s5ex1.js — « Inverse d'un nombre »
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
    id: '4N2s5ex1',
    titre: 'Inverse d’un nombre',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', oppose: 'Attention ! Tu confonds inverse et opposé !', approche: 'Ce n’est qu’une valeur approchée : écris une fraction !', faux: 'Faux !' },

    // Une des questions 8 et 9 a un nombre négatif, comme les questions 5 et 6.
    preparer: function (alea) { return { negatif: alea.un([8, 9]) }; },
    tirer: function (numero, alea, partie) {
      const D = MEP.divisions4N2;
      let e;
      do e = alea.entier(2, 29); while (!D.nouveau(partie, e));
      return { numero: numero, cle: e, e: numero === 5 || numero === 6 || numero === partie.serie.negatif ? -e : e, genre: numero === 10 ? 'lettre' : numero > 6 ? 'forme' : [3, 4, 6].indexOf(numero) >= 0 ? 'bas' : 'produit' };
    },
    examiner: function (q, r) {
      const D = MEP.divisions4N2;
      return D.cases(r, ['x', 'num', 'den'], function (v) {
        if (q.genre === 'lettre') { const f = ['x', 'num'].filter(function (n) { return v[n] !== 1; }).concat(v.den === 'a' ? [] : ['den']); return { code: f.length ? 'faux' : 'juste', fautes: f }; }
        const f = v.x === (q.genre === 'bas' ? q.e : 1) ? [] : ['x'];
        if (v.den === 0) return { code: 'denominateur_nul', fautes: ['den'] };
        const bon = D.egales(v.num, v.den, [1, q.e]);
        return { code: bon ? f.length ? 'faux' : 'juste' : D.egales(v.num, v.den, [-q.e, 1]) || D.egales(v.num, v.den, [-1, q.e]) ? 'oppose' : 'faux', fautes: f.concat(bon ? [] : v.num === 1 ? ['den'] : ['num', 'den']) };
      });
    },
    verifier: function (q, r) { return q.genre === 'forme' ? MEP.divisions4N2.juger(r, [1, q.e], { oppose: [q.e, 1] }) : exo.examiner(q, r).code; },
    fautes: function (q, r) { return q.genre === 'forme' ? ['reponse'] : exo.examiner(q, r).fautes; },
    solution: function (q) {
      const D = MEP.divisions4N2;
      return q.genre === 'forme' ? D.simple([1, q.e]) : q.genre === 'lettre' ? { x: '1', num: '1', den: 'a' } : { x: q.genre === 'bas' ? D.n(q.e) : '1', num: '1', den: D.n(q.e) };
    },
    autresJustes: function (q) {
      const D = MEP.divisions4N2;
      return q.genre === 'forme' ? D.autres([1, q.e]).concat('1/' + D.par(q.e)) : q.genre === 'lettre' ? [] : [Object.assign(exo.solution(q), { num: '−1', den: D.n(-q.e) })];
    },
    exemples: function (q) {
      const D = MEP.divisions4N2, s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); };
      if (q.genre === 'forme') return D.exemplesForme([1, q.e], { oppose: [q.e, 1] });
      const l = [[a({ den: '' }), 'incomplet'], [a({ x: q.genre === 'bas' ? '1' : '0' }), 'faux'], [a({ num: '01' }), 'zeros']];
      return q.genre === 'lettre' ? l : l.concat([[a({ den: '0' }), 'denominateur_nul'], [a({ num: D.n(-q.e), den: '1' }), 'oppose'], [a({ num: '−1' }), 'oppose'], [a({ num: '−' }), 'ecriture']]);
    },
    consigne: function (q, champ) {
      const D = MEP.divisions4N2, l = [];
      if (q.genre === 'forme') return [D.p('Complète. Choisis d’abord la forme que tu souhaites donner à ta réponse.'), MEP.html('p', {}, ['L’inverse du nombre ' + D.n(q.e) + ' est ', champ('reponse')])];
      l.push(D.p('Complète :'));
      l.push(MEP.html('p', {}, (q.genre === 'lettre' ? ['a est un nombre différent de 0, '] : []).concat(MEP.formule(q.genre === 'lettre' ? 'a×1/a = {x}' : D.n(q.e) + '×1/' + (q.genre === 'bas' ? '{x} = 1' : D.par(q.e) + ' = {x}'), champ))));
      l.push(MEP.html('p', {}, ['donc l’inverse de ' + (q.genre === 'lettre' ? 'a' : D.n(q.e)) + ' est ', MEP.fraction(champ('num'), champ('den'))]));
      return q.numero === 1 ? l.concat([D.p('Rappel : l’opposé d’un nombre a est le nombre b tel que a + b = 0. On le note −a.'), D.p('L’inverse d’un nombre a différent de 0 est le nombre b tel que a × b = 1.')]) : l;
    },
    saisie: function (q) {
      const D = MEP.divisions4N2;
      if (q.genre === 'forme') return { type: 'deroulement:forme', formes: D.FORMES };
      const m = q.genre === 'lettre' ? 1 : 4;
      return { type: 'champs', touches: D.CHIFFRES.concat(q.genre === 'lettre' ? 'a' : '−'), champs: { x: { max: m, etiquette: q.genre === 'bas' ? 'Dénominateur' : 'Résultat du produit' }, num: { max: m, etiquette: D.ETIQUETTES.num }, den: { max: m, etiquette: D.ETIQUETTES.den } } };
    },
    explication: function (q) {
      const D = MEP.divisions4N2, d = D.decimal([1, q.e]);
      if (q.genre === 'lettre') return [D.ensemble('a×1/a=1'), ', donc l’inverse de a est ', D.ensemble('1/a'), '.'];
      return [D.ensemble(D.n(q.e) + '×1/' + D.par(q.e) + '=1'), ', donc l’inverse de ' + D.n(q.e) + ' est ', D.ensemble('1/' + D.par(q.e) + (q.e < 0 ? '=−1/' + -q.e : '') + (d ? '=' + d : '')), '.'];
    },
    aide: function (zone) { MEP.divisions4N2.aideInverse(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
