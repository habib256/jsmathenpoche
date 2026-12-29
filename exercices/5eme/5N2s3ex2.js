/*
 * 5N2s3ex2.js — « Même dénominateur »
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
    id: '5N2s3ex2',
    titre: 'Même dénominateur',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le résultat !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // e/g + f/g si e est pair, e/g − f/g sinon ; pas : l'étape intermédiaire est à compléter
    tirer: function (numero, alea) {
      const F = MEP.fractions, t = F.jusqua(function () { return [alea.entier(1, 29), alea.entier(1, 29), alea.entier(2, 20)]; },
        function (c) { return c[0] % 2 ? c[0] > c[1] && F.pgcd(c[0] - c[1], c[2]) === 1 : F.pgcd(c[0] + c[1], c[2]) === 1; });
      return { lettre: MEP.fractions5.lettre(alea), e: t[0], f: t[1], g: t[2], plus: t[0] % 2 === 0, pas: numero < 6 };
    },
    res: function (q) { return q.plus ? q.e + q.f : q.e - q.f; },
    examiner: function (q, r) {
      const C = MEP.fractions5;
      return C.examiner(r, q.pas ? ['a', 'b', 'n', 'm'] : ['n', 'm'], ['m'], ['n', 'm'], function (v) { return { fautes: (q.pas ? C.paire(v, 'a', 'b', q.e, q.f, !q.plus) : []).concat(C.fin(v, 'n', 'm', exo.res(q), q.g)) }; });
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) { return MEP.fractions5.ecrire(Object.assign(q.pas ? { a: q.e, b: q.f } : {}, { n: exo.res(q), m: q.g })); },
    calcul: function (q) { const F = MEP.fractions; return [F.fr(q.e, q.g), MEP.fractions5.signe(q.plus), F.fr(q.f, q.g)]; },
    explication: function (q) {
      const F = MEP.fractions, s = MEP.fractions5.signe(q.plus);
      return ['On garde le dénominateur ' + q.g + ' et on ' + (q.plus ? 'ajoute' : 'soustrait') + ' les numérateurs : ', F.ensemble([q.lettre + ' = '].concat(exo.calcul(q), ' = ', MEP.fraction(q.e + s + q.f, String(q.g)), ' = ', F.fr(exo.res(q), q.g))), '.'];
    },
    consigne: function (q, champ) {
      const C = MEP.fractions5, l = [exo.calcul(q)];
      if (q.pas) l.push([MEP.fraction([champ('a'), C.signe(q.plus), champ('b')], String(q.g))]);
      l.push([MEP.fraction(champ('n'), champ('m'))]);
      return [MEP.fractions.p('Complète pour effectuer cette ' + (q.plus ? 'addition' : 'soustraction') + ' :'), C.calculs(q.lettre, l)];
    },
    saisie: function (q) { return MEP.fractions5.saisie(Object.assign(q.pas ? { a: 'Premier nombre du numérateur', b: 'Deuxième nombre du numérateur' } : {}, { n: 'Numérateur du résultat', m: 'Dénominateur du résultat' }), 3); },
    exemples: function (q) {
      const s = exo.solution(q), A = MEP.fractions5.avec, l = [[A(s, { n: String(2 * s.n), m: String(2 * s.m) }), 'juste'], [A(s, { n: String(Number(s.n) + 1) }), q.pas ? 'resultat' : 'faux'], [A(s, { m: String(2 * q.g) }), q.pas ? 'resultat' : 'faux'], [A(s, { m: '0' }), 'zero'], [A(s, { m: '' }), 'incomplet'], [A(s, { n: '0' + s.n }), 'zeros']];
      if (q.pas) l.push([A(s, { a: s.b, b: s.a }), q.plus ? 'juste' : 'faux']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Pour ajouter ou soustraire deux fractions de même dénominateur :'), F.liste(['on conserve le dénominateur commun ;', 'on ajoute ou on soustrait les numérateurs.']),
        F.p(['Exemples : ', F.ensemble([F.fr(5, 27), ' + ', F.fr(2, 27), ' = ', MEP.fraction('5 + 2', '27'), ' = ', F.fr(7, 27)]), ' ; ', F.ensemble([F.fr(9, 23), ' − ', F.fr(4, 23), ' = ', MEP.fraction('9 − 4', '23'), ' = ', F.fr(5, 23)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
