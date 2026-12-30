/*
 * 6N4s4ex2.js — « Pourcentage d’un nombre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : méthode ; pour e puis pour f : pas, plus petit et plus grand multiple de ce pas.
  const TIRAGES = [
    ['decimal', 1, 2, 99, 1, 2, 99], ['decimal', 1, 2, 99, 1, 2, 99], ['quotient', 1, 2, 99, 100, 2, 9], ['quotient', 1, 2, 99, 100, 2, 9], ['produit', 10, 1, 9, 10, 2, 99], ['produit', 10, 1, 9, 10, 2, 99],
    ['tete', 1, 1, 9, 1, 2, 19], ['tete', 1, 2, 99, 1, 1, 5], ['tete', 10, 1, 9, 1, 2, 9], ['tete', 10, 1, 5, 10, 2, 49]
  ];

  const exo = {
    id: '6N4s4ex2',
    titre: 'Pourcentage d’un nombre',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.genre !== 'tete' ? ['calculatrice'] : []; }, // les questions 7 à 10 se font de tête, comme dans l’original
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !',
      autre: 'Correct ! Mais ce n’est pas la réponse attendue : relis la méthode demandée.' },
    messages: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le résultat !' },
    // e % de f ; genre : méthode imposée, ou 'tete' (méthode libre)
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1];
      return { genre: t[0], e: t[1] * alea.entier(t[2], t[3]), f: t[4] * alea.entier(t[5], t[6]) };
    },
    resultat: function (q) { return MEP.decimal(q.e * q.f, 2); },
    justes: function (q) { // réponses attendues, l'ordre des facteurs étant libre
      const E = MEP.fractions.ecrire, res = exo.resultat(q), p = MEP.decimal(q.e, 2), c = MEP.decimal(q.f, 2);
      if (q.genre === 'decimal') return [E({ x: p, y: q.f, res: res }), E({ x: q.f, y: p, res: res })];
      if (q.genre === 'quotient') return [E({ w: q.e, n: q.f, m: 100, x: q.e, y: c, res: res }), E({ w: q.e, n: q.f, m: 100, x: c, y: q.e, res: res })];
      const l = { a: q.e, b: q.f, m: 100, p: q.e * q.f, m2: 100, res: res };
      return [E(l), E(Object.assign({}, l, { a: q.f, b: q.e }))];
    },
    autres: function (q) { // même résultat, mais une autre méthode que celle demandée
      const E = MEP.fractions.ecrire, res = exo.resultat(q), p = MEP.decimal(q.e, 2), c = MEP.decimal(q.f, 2);
      if (q.genre === 'decimal') return [E({ x: c, y: q.e, res: res }), E({ x: q.e, y: c, res: res })];
      if (q.genre === 'quotient') return [E({ w: q.f, n: q.e, m: 100, x: q.f, y: p, res: res }), E({ w: q.f, n: q.e, m: 100, x: p, y: q.f, res: res })];
      return [];
    },
    examiner: function (q, r) {
      const F = MEP.fractions, c = F.chaine(r, exo.justes(q)), a = exo.autres(q);
      return c.code !== 'juste' && a.length && F.chaine(r, a).code === 'juste' ? { code: 'autre', fautes: [] } : c;
    },
    verifier: function (q, r) { return q.genre === 'tete' ? MEP.fractions.verifierNombre(r, exo.resultat(q)) : exo.examiner(q, r).code; },
    fautes: function (q, r) { return q.genre === 'tete' ? ['reponse'] : exo.examiner(q, r).fautes; },
    solution: function (q) { return q.genre === 'tete' ? MEP.saisi(exo.resultat(q)) : exo.justes(q)[0]; },
    explication: function (q) {
      const F = MEP.fractions, T = F.texte, res = T(exo.resultat(q)), debut = q.e + ' % de ' + T(q.f) + ' = ', p = T(MEP.decimal(q.e, 2)), c = T(MEP.decimal(q.f, 2));
      if (q.genre === 'decimal') return [q.e + ' % = ', F.fr(q.e, 100), ' = ' + p + '. ' + debut + p + ' × ' + q.f + ' = ' + res];
      if (q.genre === 'quotient') return [debut + q.e + ' × ', F.fr(q.f, 100), ' = ' + q.e + ' × ' + c + ' = ' + res];
      const fin = [debut, MEP.fraction(q.e + ' × ' + T(q.f), '100'), ' = ', F.fr(q.e * q.f, 100), ' = ' + res];
      const rapide = { 10: 'on divise par 10', 20: 'on divise par 5', 25: 'on divise par 4', 50: 'on divise par 2' }[q.e];
      return q.genre === 'tete' && rapide ? ['Pour prendre ' + q.e + ' %, ' + rapide + '. '].concat(fin) : fin;
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, nom = q.e + ' % de ' + F.texte(q.f);
      if (q.genre === 'tete') return [F.p('Calcule de tête, avec la méthode de ton choix :'), F.p([nom + ' = ', champ('reponse')])];
      if (q.genre === 'decimal') return [F.p('Complète, en écrivant d’abord le pourcentage sous forme décimale :'), F.p([nom + ' = ', champ('x'), ' × ', champ('y'), ' = ', champ('res')])];
      if (q.genre === 'quotient') return [F.p('Complète, en divisant d’abord ' + F.texte(q.f) + ' par 100 :'), F.p([nom + ' = ', champ('w'), ' × ', MEP.fraction(champ('n'), champ('m'))]), F.p([' = ', champ('x'), ' × ', champ('y'), ' = ', champ('res')])];
      return [F.p('Complète, en commençant par la multiplication :'), F.p([nom + ' = ', MEP.fraction([champ('a'), ' × ', champ('b')], champ('m')), ' = ', MEP.fraction(champ('p'), champ('m2')), ' = ', champ('res')])];
    },
    saisie: function (q) {
      const noms = { decimal: { x: 'Premier facteur', y: 'Deuxième facteur', res: 'Résultat' }, quotient: { w: 'Nombre entier', n: 'Numérateur', m: 'Dénominateur', x: 'Premier facteur', y: 'Deuxième facteur', res: 'Résultat' },
        produit: { a: 'Premier facteur', b: 'Deuxième facteur', m: 'Dénominateur', p: 'Produit', m2: 'Dénominateur', res: 'Résultat' }, tete: { reponse: 'Résultat' } }[q.genre];
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: MEP.fractions.champs(noms, 6) };
    },
    exemples: function (q) {
      const F = MEP.fractions;
      return q.genre === 'tete' ? F.exemplesNombre(exo.resultat(q)) : F.exemplesChaine(exo.justes(q)).concat(exo.autres(q).filter(function (r) { return F.chaine(r, exo.justes(q)).code !== 'juste'; }).map(function (r) { return [r, 'autre']; }));
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p(['Prendre 5 % de 400, c’est calculer ', F.fr(5, 100), ' × 400. Trois méthodes :']),
        F.liste(['Avec l’écriture décimale : 0,05 × 400 = 20.', ['En divisant 400 par 100 : 5 × ', F.fr(400, 100), ' = 5 × 4 = 20.'], ['En multipliant d’abord : ', MEP.fraction('5 × 400', '100'), ' = ', F.fr(2000, 100), ' = 20.']]),
        F.p('De tête : prendre 10 %, c’est diviser par 10 ; 20 %, diviser par 5 ; 25 %, diviser par 4 ; 50 %, diviser par 2.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
