/*
 * 4N6s1ex6.js — « Durées, horaires (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const F = function (a, b) { return MEP.n6.fr(a, b); };
  const DUREE = { formes: [['h', 'min'], ['h'], ['min']] };
  const jusqua = function (tirage, condition) { return MEP.fractions.jusqua(tirage, condition); };
  // Vers des heures et des minutes ; q.m : nombre total de minutes.
  const enMinutes = function (tirer, texte, dire) { return { tirer: tirer, texte: function (q) { return ['Complète la conversion suivante.', texte(q)]; }, reponses: function (q) { return { reponse: [60 * q.m, 'Ta réponse', 'duree', DUREE] }; }, dire: dire }; };
  const ecrire = function (q) { return T(MEP.nb(q.m).divise(60)) + ' h = {reponse}'; };
  const fraction = function (q) { return [F(q.a, q.b), ' h = {reponse}']; };
  const decimal = function (q) {
    const m = q.m % 60, h = (q.m - m) / 60, x = T(MEP.nb(m).divise(60));
    return [(h ? T(MEP.nb(q.m).divise(60)) + ' h = ' + h + ' h + ' + x + ' h, et ' : '') + x + ' h = ' + x + ' × 60 min = ' + m + ' min.', 'La réponse est ' + (h ? h + ' h ' : '') + m + ' min.'];
  };
  const SIMPLES = [[1, 2], [1, 3], [1, 5], [1, 6], [2, 3], [3, 4], [2, 5], [3, 5]], GRANDES = [[1, 3], [1, 5], [1, 6], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [5, 12], [7, 12]];
  // Vers une seule unité : q.g grandes unités et q.p petites, base petites par grande. noms : [grande unité, petite, « Une heure, c'est 60 min »]
  const enUnite = function (tirer, noms, base) {
    const texte = function (q) { return (q.g ? q.g + ' ' + noms[0] + ' ' : '') + q.p + ' ' + noms[1]; };
    return {
      tirer: tirer,
      texte: function (q) { return ['Complète la conversion suivante. Donne la valeur exacte : un nombre décimal, ou une fraction simplifiée.', texte(q) + ' = {reponse} ' + noms[0]]; },
      reponses: function (q) { return { reponse: [MEP.n6.reduite(base * q.g + q.p, base), 'Ta réponse', 'forme'] }; },
      dire: function (q) {
        const n = base * q.g + q.p, f = MEP.n6.reduite(n, base), x = MEP.n6.decimale(f);
        return [noms[2] + (q.g ? ' : ' + texte(q) + ' = ' + n + ' ' + noms[1] : '') + '.',
          ['On divise par ' + base + ' : ', F(n, base), ' = ', F(f.num, f.den), (x ? ' = ' + T(x) : '') + '. La réponse est '].concat(x ? T(x) + ' ' + noms[0] + '.' : [F(f.num, f.den), ' ' + noms[0] + '. Ce n’est pas un nombre décimal : on garde la fraction.'])];
      }
    };
  };
  const HEURES = ['h', 'min', 'Une heure, c’est 60 min'];
  const sansDemie = function (tirage) { return jusqua(tirage, function (q) { return q.p !== 30; }); };


  const PROBLEMES = [
    enMinutes(function (alea) { return { m: 15 * alea.entier(1, 3) }; }, ecrire, decimal),
    enMinutes(function (alea) { return { m: 60 * alea.entier(2, 6) + 15 * alea.entier(1, 3) }; }, ecrire, decimal),
    enMinutes(function (alea) { return { m: 60 * alea.entier(2, 6) + 6 * alea.entier(1, 9) }; }, ecrire, decimal),
    enMinutes(function (alea) { const f = alea.un(SIMPLES); return { a: f[0], b: f[1], m: 60 * f[0] / f[1] }; }, fraction, function (q) { return ['Une heure, c’est 60 min : ' + q.a + ' × 60 min ÷ ' + q.b + ' = ' + q.m + ' min.']; }),
    enMinutes(function (alea) { const f = alea.un(GRANDES), a = alea.entier(2, 5) * f[1] + f[0]; return { a: a, b: f[1], m: 60 * a / f[1] }; }, fraction, function (q) { const m = q.m % 60, h = (q.m - m) / 60; return ['Une heure, c’est 60 min : ' + q.a + ' × 60 min ÷ ' + q.b + ' = ' + q.m + ' min.', 'On écrit : ' + q.m + ' min = ' + h + ' × 60 min + ' + m + ' min = ' + h + ' h ' + m + ' min.']; }),
    enUnite(function (alea) { return { g: alea.entier(2, 7), p: 6 * alea.entier(1, 3) }; }, ['jours', 'h', 'Un jour, c’est 24 h'], 24),
    enUnite(function (alea) { return sansDemie(function () { return { g: alea.entier(5, 10), p: 6 * alea.entier(1, 9) }; }); }, HEURES, 60),
    enUnite(function (alea) { return { g: 0, p: alea.un([10, 20, 40, 50]) }; }, HEURES, 60),
    enUnite(function (alea) { return sansDemie(function () { return { g: alea.entier(1, 5), p: 6 * alea.entier(1, 9) }; }); }, HEURES, 60),
    enUnite(function (alea) { return sansDemie(function () { return { g: alea.entier(1, 5), p: 3 * alea.entier(1, 19) }; }); }, ['min', 's', 'Une minute, c’est 60 s'], 60)
  ];

  const exo = {
    id: '4N6s1ex6',
    titre: 'Durées, horaires (bis)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'deroulement', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: {
      vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Si un nombre est nul, écris 0 ou choisis une autre forme.', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !',
      zero: 'Tu ne peux pas diviser par 0 !', entier: 'Ta réponse peut s’écrire sous la forme d’un nombre entier !', simplifie: 'Simplifie ta fraction !'
    },
    messages: { faux: 'Faux !', soixante: 'La durée est la bonne, mais mal écrite : 60 min font 1 h !', approche: 'Ce nombre décimal n’est qu’une valeur approchée ! Donne la valeur exacte.' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Une heure compte 60 minutes, et non 100 : 1,2 h, ce n’est pas 1 h 20 min.'),
        p('Pour passer des heures aux minutes, on multiplie par 60.'), liste(['11,7 h = 11 h + 0,7 h, et 0,7 × 60 = 42 : 11,7 h = 11 h 42 min.', [F(5, 4), ' h : 5 × 60 ÷ 4 = 75, donc 75 min, ou 1 h 15 min.']]),
        p('Pour passer des minutes aux heures, on divise par 60.'), liste([['12 h 15 min = 735 min, et 735 ÷ 60 = 12,25 : 12 h 15 min = 12,25 h, ou ', F(49, 4), ' h.'], ['5 min = ', F(5, 60), ' h = ', F(1, 12), ' h. Ce n’est pas un nombre décimal : on garde la fraction.']]),
        p('On fait de même entre jours et heures avec 24, entre minutes et secondes avec 60.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
