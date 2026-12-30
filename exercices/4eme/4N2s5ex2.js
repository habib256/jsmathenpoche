/*
 * 4N2s5ex2.js — « Inverse d'un nombre fractionnaire »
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
    id: '4N2s5ex2',
    titre: 'Inverse d’un nombre fractionnaire',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur: 'Correct ! Mais écris la fraction avec un dénominateur positif !' },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', oppose: 'Attention ! Tu confonds inverse et opposé !', approche: 'Ce n’est qu’une valeur approchée : écris une fraction !', faux: 'Faux !' },

    // Le nombre est e/f ; aux questions 3 et 7 il est négatif, à partir de la question 4 il peut l'être.
    tirer: function (numero, alea, partie) {
      const D = MEP.divisions4N2;
      let e, f;
      do { e = alea.entier(2, 29); f = alea.entier(2, 29); } while (D.pgcd(e, f) !== 1 || !D.nouveau(partie, e));
      const moins = numero === 3 || numero > 3 && numero !== 7 && alea.entier(0, 1) === 1, haut = alea.entier(0, 1) === 1;
      return { numero: numero, cle: e, e: numero === 7 || moins && haut ? -e : e, f: moins && !haut ? -f : f, genre: numero === 10 ? 'lettre' : numero > 4 ? 'forme' : ['haut', 'bas', 'deux', 'deux'][numero - 1] };
    },
    noms: function (q) { return (q.genre === 'haut' ? ['n'] : q.genre === 'bas' ? ['d'] : ['n', 'd']).concat('num', 'den'); },
    // Écriture du nombre : signe devant la barre à la question 7.
    ecrire: function (q) { return q.genre === 'lettre' ? 'a/b' : q.numero === 7 ? '−' + -q.e + '/' + q.f : MEP.divisions4N2.fr([q.e, q.f]); },
    examiner: function (q, r) {
      const D = MEP.divisions4N2;
      return D.cases(r, exo.noms(q), function (v) {
        if (q.genre === 'lettre') { const f = ['n', 'num'].filter(function (n) { return v[n] !== 'b'; }).concat(['d', 'den'].filter(function (n) { return v[n] !== 'a'; })); return { code: f.length ? 'faux' : 'juste', fautes: f }; }
        const nuls = ['d', 'den'].filter(function (n) { return v[n] === 0; });
        if (nuls.length) return { code: 'denominateur_nul', fautes: nuls };
        const f = q.genre === 'haut' ? v.n === q.f ? [] : ['n'] : q.genre === 'bas' ? v.d === q.e ? [] : ['d'] : D.egales(v.n, v.d, [q.f, q.e]) ? [] : ['n', 'd'], bon = D.egales(v.num, v.den, [q.f, q.e]);
        return { code: bon ? f.length ? 'faux' : 'juste' : D.egales(v.num, v.den, [-q.e, q.f]) ? 'oppose' : 'faux', fautes: f.concat(bon ? [] : ['num', 'den']) };
      });
    },
    verifier: function (q, r) { return q.genre === 'forme' ? MEP.divisions4N2.juger(r, [q.f, q.e], { positif: true, oppose: [q.e, q.f] }) : exo.examiner(q, r).code; },
    fautes: function (q, r) { return q.genre === 'forme' ? ['reponse'] : exo.examiner(q, r).fautes; },
    solution: function (q) {
      const D = MEP.divisions4N2, v = q.genre === 'lettre' ? { n: 'b', d: 'a', num: 'b', den: 'a' } : { n: D.n(q.f), d: D.n(q.e), num: D.n(q.f), den: D.n(q.e) }, r = {};
      if (q.genre === 'forme') return D.simple([q.f, q.e]);
      exo.noms(q).forEach(function (n) { r[n] = v[n]; });
      return r;
    },
    autresJustes: function (q) {
      const D = MEP.divisions4N2;
      return q.genre === 'forme' ? D.autres([q.f, q.e]) : q.genre === 'lettre' ? [] : [Object.assign(exo.solution(q), { num: D.n(-q.f), den: D.n(-q.e) }), Object.assign(exo.solution(q), { num: D.n(2 * q.f), den: D.n(2 * q.e) })];
    },
    exemples: function (q) {
      const D = MEP.divisions4N2, s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); };
      if (q.genre === 'forme') return D.exemplesForme([q.f, q.e], { positif: true, oppose: [q.e, q.f] });
      const l = [[a({ den: '' }), 'incomplet'], [a({ num: s.den, den: s.num }), 'faux']];
      return q.genre === 'lettre' ? l : l.concat([[a({ den: '0' }), 'denominateur_nul'], [a({ num: D.n(-q.e), den: D.n(q.f) }), 'oppose'], [a({ num: '012' }), 'zeros'], [a({ num: '−' }), 'ecriture']]);
    },
    consigne: function (q, champ) {
      const D = MEP.divisions4N2, x = exo.ecrire(q), l = [];
      if (q.genre === 'forme') return [D.p('Complète. Choisis d’abord la forme que tu souhaites donner à ta réponse.'), MEP.html('p', {}, ['L’inverse de ', D.ensemble(x), ' est le nombre : ', champ('reponse')])];
      l.push(D.p('Complète :'));
      l.push(MEP.html('p', {}, (q.genre === 'lettre' ? ['a et b sont deux nombres différents de 0, '] : []).concat(MEP.formule(x + '×' + (q.genre === 'bas' ? D.par(q.f) : '{n}') + '/' + (q.genre === 'haut' ? D.par(q.e) : '{d}') + ' = 1', champ))));
      l.push(MEP.html('p', {}, ['donc l’inverse de ', D.ensemble(x), ' est ', MEP.fraction(champ('num'), champ('den'))]));
      return q.numero === 1 ? l.concat([D.p('Rappel : l’opposé d’un nombre a est le nombre b tel que a + b = 0. On le note −a.'), D.p('L’inverse d’un nombre a différent de 0 est le nombre b tel que a × b = 1.')]) : l;
    },
    saisie: function (q) {
      const D = MEP.divisions4N2, c = {}, noms = Object.assign({ n: 'Numérateur du facteur', d: 'Dénominateur du facteur' }, D.ETIQUETTES), m = q.genre === 'lettre' ? 1 : 4;
      if (q.genre === 'forme') return { type: 'deroulement:forme', formes: D.FORMES };
      exo.noms(q).forEach(function (n) { c[n] = { max: m, etiquette: noms[n] }; });
      return { type: 'champs', touches: q.genre === 'lettre' ? ['a', 'b'] : D.CHIFFRES.concat('−'), champs: c };
    },
    explication: function (q) {
      const D = MEP.divisions4N2, x = exo.ecrire(q), f = D.simple([q.f, q.e]), d = D.decimal([q.f, q.e]);
      if (q.genre === 'lettre') return [D.ensemble('a/b×b/a=1'), ', donc l’inverse de ', D.ensemble('a/b'), ' est ', D.ensemble('b/a'), '.'];
      return [D.ensemble(x + '×' + (q.e * q.f < 0 ? '(' + f + ')' : f) + '=1'), ', donc l’inverse de ', D.ensemble(x), ' est ', D.ensemble(f + (d ? '=' + d : '')), '.'];
    },
    aide: function (zone) { MEP.divisions4N2.aideInverse(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
