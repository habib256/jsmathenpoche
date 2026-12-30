/*
 * 4N5s5ex10.js — « Utilisations d’inégalités »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Inégalité m s ax + b s n, ou ax + b s n (sans m). S : signe de l'énoncé ; il est inversé dans la réponse si a est négatif.
  const exo = {
    id: '4N5s5ex10',
    titre: 'Utilisations d’inégalités',
    essais: 2,
    modules: ['champs', 'exercices/communs/4N5ecriture'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', incomplet: 'Il faut compléter les deux zones de saisie !', ecriture: 'Ton nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const grand = function () { return alea.entier(2, 99); }, petit = function () { return alea.entier(2, 11); };
      let q;
      if (numero < 3) q = { a: 1, b: petit() * (numero === 1 ? 1 : -1), n: petit() * alea.signe(), signe: alea.un(['<', '>']) };
      else if (numero < 5) {
        q = { a: petit(), b: 0, signe: numero === 3 ? '<' : '>' };
        do q.n = q.a * alea.entier(1, 10); while (q.n > 99);
        q.n *= alea.signe();
      } else {
        const deux = numero > 6;
        do { // solutions entières, entre −10 et 10
          q = { a: petit() * (numero === 6 || numero === 10 ? -1 : 1), b: grand() * (numero === 6 || numero === 8 ? -1 : 1), n: grand() * alea.signe() };
          if (deux) q.m = grand() * alea.signe();
          q.signe = deux ? (numero < 9 ? '<' : '>') : '';
        } while ([q.n].concat(deux ? q.m : []).some(function (v) { return (v - q.b) % q.a !== 0 || Math.abs((v - q.b) / q.a) > 10; }) || deux && (q.signe === '<' ? q.m >= q.n : q.m <= q.n));
        if (!deux) q.signe = alea.un(['<', '>']);
      }
      q.x = MEP.eq.lettre(alea);
      return q;
    },
    double: function (q) { return q.m !== undefined; },
    bornes: function (q) { return { m: exo.double(q) ? (q.m - q.b) / q.a + 0 : null, n: (q.n - q.b) / q.a + 0 }; },
    final: function (q) { return q.a < 0 ? MEP.eq.symetrique(q.signe) : q.signe; },
    verifier: function (q, r) {
      const b = exo.bornes(q), noms = exo.double(q) ? ['m', 'n'] : ['n'], vides = noms.filter(function (k) { return !r[k]; }).length;
      if (vides) return vides === noms.length && noms.length === 1 ? 'vide' : 'incomplet';
      const lus = noms.map(function (k) { return MEP.eq.entier(r[k]); });
      if (lus.indexOf(null) >= 0) return 'ecriture';
      return noms.every(function (k, i) { return lus[i] === b[k]; }) ? 'juste' : 'faux';
    },
    solution: function (q) {
      const b = exo.bornes(q), s = { n: MEP.eq.s(b.n) };
      return exo.double(q) ? { m: MEP.eq.s(b.m), n: s.n } : s;
    },
    explication: function (q) {
      const E = MEP.eq, d = exo.double(q), s = ' ' + q.signe + ' ', t = ' ' + exo.final(q) + ' ', ax = (q.a === 1 ? '' : E.s(q.a)) + q.x, b = exo.bornes(q), l = [];
      const chaine = function (m, milieu, n, signe) { return '$' + (d ? m + signe : '') + milieu + signe + n + '$'; };
      if (q.b) {
        const o = ' ' + E.op(-q.b);
        l.push((q.b > 0 ? 'On soustrait $' + q.b : 'On ajoute $' + -q.b) + '$ : ' + chaine(E.s(q.m) + o, ax + ' ' + E.op(q.b) + o, E.s(q.n) + o, s) + ', d’où ' + chaine(E.s(q.m - q.b), ax, E.s(q.n - q.b), s) + '.');
      }
      if (q.a !== 1) {
        const f = function (h) { return '{' + h + '/' + E.s(q.a) + '}'; };
        l.push('On divise par $' + E.s(q.a) + '$, ' + (q.a < 0 ? 'négatif : l’ordre est inversé' : 'positif') + ' : ' + chaine(f(E.s(q.m - q.b)), f(ax), f(E.s(q.n - q.b)), t) + ', d’où ' + chaine(E.s(b.m), q.x, E.s(b.n), t) + '.');
      }
      return E.blocs(l);
    },
    consigne: function (q, champ) {
      const E = MEP.eq, s = ' ' + q.signe + ' ', d = exo.double(q), t = ' ' + exo.final(q) + ' ', ax = (q.a === 1 ? '' : E.s(q.a)) + q.x;
      return [E.para('$' + q.x + '$ désigne un nombre. ' + (d ? 'Complète les deux zones de saisie :' : 'Complète la zone de saisie :')),
        E.para('Si $' + (d ? E.s(q.m) + s : '') + ax + (q.b ? ' ' + E.op(q.b) : '') + s + E.s(q.n) + '$, alors', null, 'bilan'),
        E.para((d ? '{m} $' + t + '$ ' : '') + '$' + q.x + t + '$ {n}', champ, 'bilan')];
    },
    saisie: { type: 'champs', touches: '1234567890−'.split(''), max: 4, champs: function (q) { return exo.double(q) ? { m: { etiquette: 'Borne de gauche' }, n: { etiquette: 'Borne de droite' } } : { n: { etiquette: 'Borne' } }; } },
    exemples: function (q) { return [[Object.assign({}, exo.solution(q), { n: '4−' }), 'ecriture']]; },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('On cherche à isoler l’inconnue, comme dans une équation, en faisant la même opération sur tous les membres.'), E.liste([
        'Supprime d’abord le nombre ajouté ou soustrait. L’ordre ne change pas.',
        'Divise ensuite tous les membres par le nombre qui multiplie l’inconnue. S’il est positif, l’ordre ne change pas. S’il est négatif, l’ordre est inversé.'
      ], true), E.para('Exemple : si $1 < 4t + 13 < 53$, alors $1 − 13 < 4t < 53 − 13$, donc $−12 < 4t < 40$. On divise par $4$ : $−3 < t < 10$.'),
      E.para('Exemple avec un nombre négatif : si $−12t < 24$, on divise par $−12$ et on trouve $t > −2$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
