/*
 * 5N2s1ex5.js — « Fractions et critères de divisibilité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const N = ['a', 'b', 'c', 'd'];
  const lire = function (r) { return N.map(function (n) { return Number(r[n]); }); };
  // Décomposition de e/f en (a × b)/(c × d) ; exige : facteur commun demandé, ou rien.
  const decomposition = function (r, e, f, exige) {
    const vides = N.filter(function (n) { return !r[n]; }).length;
    if (vides) return vides === 4 ? 'vide' : 'incomplet';
    if (N.some(function (n) { return /^0\d/.test(r[n]); })) return 'zeros';
    const v = lire(r), communs = v.slice(0, 2).filter(function (x) { return x === v[2] || x === v[3]; });
    if (v[0] * v[1] !== e || v[2] * v[3] !== f) return 'faux';
    if (!communs.length) return 'sans';
    const g = Math.max.apply(null, communs);
    return g === 1 ? 'un' : exige && g !== exige ? 'sans' : 'juste';
  };
  const RAISONS = { 2: 'leur chiffre des unités est pair', 3: 'la somme de leurs chiffres est un multiple de 3', 5: 'leur chiffre des unités est 0 ou 5', 6: 'ils sont divisibles par 2 et par 3', 9: 'la somme de leurs chiffres est un multiple de 9', 10: 'leur chiffre des unités est 0' };
  const DITS = ['Premier facteur du numérateur', 'Deuxième facteur du numérateur', 'Premier facteur du dénominateur', 'Deuxième facteur du dénominateur'];

  // Écrire e/f = (a × b)/(c × d) avec un facteur commun.
  const decomposer = function (titre, donnee, exige, si) {
    const ici = function (reponses) { const f = donnee(reponses); return { e: f[0], f: f[1], g: MEP.fractions.pgcd(f[0], f[1]) }; };
    return {
      titre: titre, si: si, echec: 'clore',
      consigne: function (q, champ, reponses) {
        const t = ici(reponses);
        return [MEP.fractions.p('Fais apparaître un facteur commun au numérateur et au dénominateur.'), MEP.fractions.p([MEP.fractions.fr(t.e, t.f), ' = ', MEP.fraction([champ('a'), ' × ', champ('b')], [champ('c'), ' × ', champ('d')])])];
      },
      saisie: function () { const c = {}; N.forEach(function (n, i) { c[n] = { max: 3, etiquette: DITS[i] }; }); return { type: 'champs', touches: '1234567890'.split(''), champs: c }; },
      verifier: function (q, r, reponses) { const t = ici(reponses); return decomposition(r, t.e, t.f, exige && t.g); },
      fautes: function (q, r, reponses) { const t = ici(reponses), v = lire(r); return (v[0] * v[1] === t.e ? [] : ['a', 'b']).concat(v[2] * v[3] === t.f ? [] : ['c', 'd']); },
      solution: function (q, reponses) { const t = ici(reponses); return { a: String(t.e / t.g), b: String(t.g), c: String(t.f / t.g), d: String(t.g) }; },
      explication: function (q, reponses) { const t = ici(reponses); return t.e + ' et ' + t.f + ' sont divisibles par ' + t.g + ' : ' + (RAISONS[t.g] || 'ils sont dans la table de ' + t.g) + '.'; },
      autresJustes: function (q, reponses) { const t = ici(reponses); return [{ a: String(t.g), b: String(t.e / t.g), c: String(t.f / t.g), d: String(t.g) }]; },
      exemples: function (q, reponses) {
        const t = ici(reponses), x = function (a, b, c, d) { return { a: String(a), b: String(b), c: String(c), d: String(d) }; }, l = [[x(t.e + 1, 1, t.f, 1), 'faux'], [x(t.e, 1, t.f, 1), 'un'], [x(t.e, '', t.f, 1), 'incomplet'], [x('0' + t.e, 1, t.f, 1), 'zeros']];
        return t.e !== t.g && t.e !== t.f / t.g ? l.concat([[x(t.e, 1, t.g, t.f / t.g), 'sans']]) : l;
      }
    };
  };
  // Fraction simplifiée ; fin : elle doit l'être le plus possible.
  const simplifier = function (titre, donnee, rang, fin, si) {
    return {
      titre: titre, si: si, echec: 'clore',
      consigne: function (q, champ, reponses) {
        const f = donnee(reponses), r = reponses[rang];
        return [MEP.fractions.p(fin ? 'Écris la fraction simplifiée le plus possible.' : 'Écris la fraction simplifiée.'), MEP.fractions.p([MEP.fractions.fr(f[0], f[1]), ' = ', r ? MEP.fractions.produits(r.a, r.b, r.c, r.d) : '', ' = ', MEP.fraction(champ('num'), champ('den'))])];
      },
      saisie: function () { return MEP.simplif5.saisie(); },
      verifier: function (q, r) { const c = MEP.simplif5.verifier(r, [q.e, q.f]); return c !== 'non_simplifie' ? c : Number(r.num) >= q.e ? 'pareille' : fin ? c : 'juste'; },
      fautes: function (q, r) { return MEP.simplif5.fautes(r, [q.e, q.f]); },
      solution: function (q) { return MEP.simplif5.solution([q.e, q.f]); },
      explication: function (q) { return ['On supprime le facteur commun : ', MEP.fractions.ensemble([MEP.fractions.fr(q.e, q.f), ' = ', MEP.fractions.produits(q.e / q.g, q.g, q.f / q.g, q.g), ' = ', MEP.fractions.fr(q.e / q.g, q.f / q.g)]), '.']; },
      autresJustes: function (q) { const l = []; if (!fin) for (let k = 2; k < q.g; k++) if (q.g % k === 0) l.push({ num: String(q.e / k), den: String(q.f / k) }); return l; },
      exemples: function (q) { return MEP.simplif5.exemples([q.e, q.f]).filter(function (x) { return x[1] !== 'non_simplifie'; }).concat([[{ num: String(q.e), den: String(q.f) }, 'pareille']]); }
    };
  };

  const exo = {
    id: '5N2s1ex5',
    titre: 'Fractions et critères de divisibilité',
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !',
      sans: 'Correct, mais tu ne vas pas pouvoir poursuivre ! Cherche une autre décomposition !', un: 'Mettre 1 en facteur commun ne sert à rien ! Cherche une autre décomposition !',
      pareille: 'C’est égal, mais ta fraction n’est pas plus simple !', non_simplifie: 'C’est égal, mais on peut encore simplifier !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !' },
    tirer: function (numero, alea) {
      const max = numero < 6 ? 99 : 149, permis = numero < 3 ? [2] : numero < 6 ? [3, 5, 10] : [4, 6, 9];
      const t = MEP.fractions.jusqua(function () { return [alea.entier(1, max), alea.entier(1, max)]; }, function (c) {
        const p = MEP.fractions.pgcd(c[0], c[1]);
        return permis.indexOf(p) >= 0 && c[0] !== c[1] && c[1] !== p && (numero < 3 || c[0] < 11 * p && c[1] < 11 * p);
      });
      return { e: t[0], f: t[1], g: MEP.fractions.pgcd(t[0], t[1]) };
    },
    consigne: function (q) { return MEP.fractions.p(['Utilise les critères de divisibilité pour simplifier la fraction ', MEP.fractions.fr(q.e, q.f), ' le plus possible.']); },
    temps: function (q) {
      const depart = function () { return [q.e, q.f]; }, milieu = function (reponses) { return reponses[1] ? [Number(reponses[1].num), Number(reponses[1].den)] : MEP.simplif5.reduire([q.e, q.f]); };
      const encore = function (q, reponses) { const m = milieu(reponses); return MEP.fractions.pgcd(m[0], m[1]) > 1; };
      return [decomposer('Décomposer', depart, false), simplifier('Simplifier', depart, 0, false), decomposer('Poursuivre la simplification', milieu, true, encore), simplifier('Terminer', milieu, 2, true, encore)];
    },
    aide: function (zone) {
      zone.append(MEP.fractions.p('Un nombre entier est divisible :'), MEP.fractions.liste(['par 2 s’il se termine par 0, 2, 4, 6 ou 8 ;', 'par 5 s’il se termine par 0 ou 5 ; par 10 s’il se termine par 0 ;', 'par 3 si la somme de ses chiffres est divisible par 3 ;', 'par 9 si la somme de ses chiffres est divisible par 9 ;', 'par 4 si ses deux derniers chiffres forment un nombre divisible par 4.']),
        MEP.fractions.p(['Exemple : 21 et 51 sont divisibles par 3, car 2 + 1 = 3 et 5 + 1 = 6. ', MEP.fractions.ensemble([MEP.fractions.fr(21, 51), ' = ', MEP.fractions.produits(7, 3, 17, 3), ' = ', MEP.fractions.fr(7, 17)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
