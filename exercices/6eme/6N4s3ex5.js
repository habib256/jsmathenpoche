/*
 * 6N4s3ex5.js — « Choix de la méthode »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const multiple = function (a, b) { return a % b === 0; };
  const court = function (a, b) { return 100 * a % b === 0; }; // quotient décimal avec deux chiffres au plus après la virgule
  const A = { methode: 'ef', d: [2, 9], e: [2, 100], f: [2, 10], si: function (d, e, f) { return multiple(e, f) && e <= 10 * f && e !== f && !court(d, f); } };
  const B = { methode: 'df', d: [2, 100], e: [2, 9], f: [2, 10], si: function (d, e, f) { return multiple(d, f) && d <= 10 * f && d !== f && !court(e, f); } };
  const C = { methode: 'de', d: [2, 20], e: [2, 20], f: [2, 20], si: function (d, e, f) { return !court(e, f) && !court(d, f) && multiple(d * e, f) && d * e !== f && d * e <= 150 && d !== e; } };
  const D = { methode: 'ef', d: [2, 99], e: [2, 99], f: [2, 99], si: function (d, e, f) { return multiple(e, f) && !court(d, f) && e !== f && d !== 10 && d * e >= 100 && d * e <= 500 * f; } };
  const E = { methode: 'df', d: [2, 99], e: [2, 99], f: [2, 99], si: function (d, e, f) { return multiple(d, f) && !court(e, f) && d !== f && d !== 10 && d * e >= 100 && d * e <= 500 * f; } };
  const G = { methode: 'de', d: [2, 99], e: [2, 99], f: [2, 99], si: function (d, e, f) { return !court(e, f) && !court(d, f) && multiple(d * e, f) && d * e <= 145 * f && d * e <= 1000 && d !== e && d * e !== f; } };
  const TIRAGES = { 1: A, 2: B, 3: C, 4: B, 5: C, 6: A, 7: D, 8: E, 9: G, 10: D };

  const exo = {
    id: '6N4s3ex5',
    titre: 'Choix de la méthode',
    essais: 2,
    modules: ['choix', 'champs', 'nombres', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 6 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut choisir un calcul !', incomplet: 'Ta réponse est incomplète !', poursuis: 'Bien ! Tu peux poursuivre le calcul !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      methode: 'Ce quotient n’est pas un nombre simple ! Choisis une méthode plus appropriée !', long: 'Ce n’est pas le calcul le plus simple !',
      premier: 'Ta méthode est la bonne, mais le résultat du premier calcul est faux !', resultat: 'Le début est juste, mais pas le résultat final !'
    },
    // d × e/f ; methode : 'ef' (e ÷ f d'abord), 'df' (d ÷ f d'abord) ou 'de' (d × e d'abord)
    tirer: function (numero, alea) {
      const F = MEP.fractions, t = TIRAGES[numero], v = F.jusqua(function () { return [alea.entier(t.d[0], t.d[1]), alea.entier(t.e[0], t.e[1]), alea.entier(t.f[0], t.f[1])]; }, function (c) { return t.si(c[0], c[1], c[2]); });
      return { numero: numero, d: v[0], e: v[1], f: v[2], methode: t.methode, ordre: alea.melange(['ef', 'df', 'de']), entierDevant: alea.entier(0, 1) === 1 };
    },
    premier: function (q) { return q.methode === 'ef' ? q.e / q.f : q.methode === 'df' ? q.d / q.f : q.d * q.e; },
    verifier: function (q, r) {
      if (!r.methode) return r.un || r.res ? 'incomplet' : 'vide';
      if (r.methode !== q.methode) return r.methode === 'de' ? 'long' : 'methode';
      if (!r.un && !r.res) return 'poursuis';
      if (!r.un || !r.res) return 'incomplet';
      const c = MEP.fractions.chaine({ un: r.un, res: r.res }, [exo.reste(q)]).code;
      return c === 'faux' ? 'premier' : c;
    },
    reste: function (q) { return MEP.fractions.ecrire({ un: exo.premier(q), res: q.d * q.e / q.f }); },
    fautes: function (q, r) { return r.methode !== q.methode ? ['methode'] : MEP.fractions.chaine({ un: r.un, res: r.res }, [exo.reste(q)]).fautes; },
    solution: function (q) { return Object.assign({ methode: q.methode }, exo.reste(q)); },
    explication: function (q) {
      const F = MEP.fractions, T = F.texte, k = exo.premier(q), res = T(q.d * q.e / q.f);
      if (q.methode === 'ef') return [q.e + ' ÷ ' + q.f + ' = ' + k + ' : c’est un nombre entier, on commence par là. ' + q.d + ' × ' + k + ' = ' + res + '.'];
      if (q.methode === 'df') return [q.d + ' ÷ ' + q.f + ' = ' + k + ' : c’est un nombre entier, on commence par là. ' + k + ' × ' + q.e + ' = ' + res + '.'];
      return ['Ni ' + q.e + ' ÷ ' + q.f + ', ni ' + q.d + ' ÷ ' + q.f + ' ne donne un nombre entier : on commence par la multiplication. ' + q.d + ' × ' + q.e + ' = ' + T(k) + ', puis ', F.fr(k, q.f), ' = ' + res + '.'];
    },
    expression: function (q) { const F = MEP.fractions; return q.entierDevant ? [q.d + ' × ', F.fr(q.e, q.f)] : [F.fr(q.e, q.f), ' × ' + q.d]; },
    consigne: function (q, champ) {
      const F = MEP.fractions;
      return [F.p(['On veut calculer '].concat(exo.expression(q), '. Choisis le calcul le plus simple pour débuter :')), champ('methode'),
        F.p(['Résultat de ce premier calcul : ', champ('un')]), F.p(exo.expression(q).concat(' = ', champ('res')))];
    },
    saisie: function (q) {
      const F = MEP.fractions, vues = { ef: F.fr(q.e, q.f), df: F.fr(q.d, q.f), de: q.d + ' × ' + q.e };
      return [{ type: 'choix', colonnes: 3, groupes: { methode: { etiquette: 'Calcul pour débuter', choix: q.ordre.map(function (o) { return [o, vues[o]]; }) } } },
        { type: 'champs', touches: MEP.TOUCHES.espaces, champs: F.champs({ un: 'Résultat du premier calcul', res: 'Résultat final' }, 6) }];
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      const l = [[avec({ un: '', res: '' }), 'poursuis'], [avec({ res: '' }), 'incomplet'], [avec({ methode: '' }), 'incomplet'], [avec({ un: '1234' }), 'ecriture'], [avec({ un: '012' }), 'zeros'],
        [avec({ res: '9 999' }), 'resultat'], [avec({ un: '9 999' }), 'premier'], [{ methode: q.methode === 'ef' ? 'df' : 'ef', un: '', res: '' }, 'methode']];
      if (q.methode !== 'de') l.push([{ methode: 'de', un: '', res: '' }, 'long']);
      return l;
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('On cherche d’abord une division qui donne un nombre entier.'),
        F.liste([['18 × ', F.fr(35, 7), ' : 35 ÷ 7 = 5, on commence par ', F.fr(35, 7), '. 18 × 5 = 90.'],
          ['36 × ', F.fr(5, 9), ' : 5 ÷ 9 ne donne pas un nombre entier, mais 36 ÷ 9 = 4. On commence par ', F.fr(36, 9), '. 4 × 5 = 20.'],
          ['10 × ', F.fr(21, 6), ' : ni 21 ÷ 6, ni 10 ÷ 6 ne donnent un nombre entier. On commence par 10 × 21 = 210, puis 210 ÷ 6 = 35.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
