/*
 * 6N1s6ex2.js — « La course aux nombres décimaux »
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
    id: '6N1s6ex2',
    titre: 'La course aux nombres décimaux',
    questions: 1,
    essais: 1,
    modules: ['figures', 'surface', 'nombres', 'exercices/communs/6N1course'],
    parametres: {
      intro: 'Dix nombres décimaux sont cachés. Efface-les du plus grand au plus petit, le plus vite possible ! Le chrono part quand tu touches « Commencer ».',
      niveaux: [1, 2, 3, 4].map(function (n) {
        return { nom: 'n' + n, libelle: 'Niveau ' + n + ' : ' + (n > 1 ? 'jusqu’à ' : '') + ['un chiffre', 'deux chiffres', 'trois chiffres', 'quatre chiffres'][n - 1] + ' après la virgule', valeurs: { decimales: n } };
      }),
      resume: function (v) { return 'Nombres entre 0 et 10, avec ' + v.decimales + (v.decimales > 1 ? ' décimales au plus.' : ' décimale au plus.'); }
    },
    remarques: { vide: function () { return MEP.course.remarques.vide; }, incomplet: function (q, r) { return MEP.course.remarques.incomplet(q, r); } },
    messages: { arret: 'Partie arrêtée !' },
    // Un nombre de partie entière e (1 à 9), puis neuf autres, tous différents, plus petits que e.
    tirer: function (numero, alea, partie) {
      const d = partie.parametres.decimales, dix = Math.pow(10, d), e = alea.entier(1, 9), l = [e * dix + alea.entier(0, dix - 1)];
      while (l.length < 10) { const n = alea.entier(0, e * dix - 1); if (l.indexOf(n) < 0) l.push(n); }
      l.sort(function (a, b) { return b - a; });
      return { nombres: l.map(function (n) { return MEP.decimal(n, d).texte(0, false); }), places: MEP.course.places(alea) };
    },
    verifier: function (q, reponse) { return MEP.course.verifier(q, reponse); },
    solution: function () { return {}; },
    reponseJuste: function () { return MEP.course.entiere(); },
    explication: function (q) { return MEP.course.explication(q); },
    consigne: function () { return [MEP.html('p', {}, MEP.course.consigne), MEP.course.regle()]; },
    saisie: [],
    figure: function (q, zone) { return MEP.course.figure(q, zone); },
    exemples: function () { return MEP.course.exemples(); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('ul', {}, [
        'Promène d’abord le cercle partout, pour repérer les dix nombres.',
        'Compare d’abord les parties entières : 12,3 > 11,98, car 12 > 11.',
        'Si elles sont égales, compare les dixièmes, puis les centièmes… : 11,4 > 11,35, car 4 dixièmes, c’est plus que 3 dixièmes.',
        'Le nombre qui a le plus de chiffres après la virgule n’est pas toujours le plus grand.'
      ].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
