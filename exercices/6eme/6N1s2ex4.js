/*
 * 6N1s2ex4.js — « Placer la virgule »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : nombre de chiffres, nombres possibles de chiffres après la virgule.
  const TIRAGES = [[2, 1, 2], [3, 1, 2], [3, 2, 3], [4, 1, 3], [4, 2, 3], [4, 1, 3], [5, 1, 3], [5, 2, 4], [6, 2, 5], [6, 3, 6]];

  const exo = {
    id: '6N1s2ex4',
    titre: 'Placer la virgule',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], n = t[0], chiffre = alea.entier(1, 9), c = [];
      const zeros = numero === 10 ? alea.entier(1, 3) : 0; // à la dernière question, le nombre se termine par des zéros
      const place = alea.entier(zeros, n - 1);
      for (let i = 0; i < n; i++) { // le chiffre cité n'apparaît qu'une fois
        const min = i === 0 || i === n - 1 || numero === 10 ? 1 : 0;
        let x;
        do x = alea.entier(min, 9); while (x === chiffre);
        c.push(i < zeros ? 0 : i === place ? chiffre : x);
      }
      const virgule = alea.entier(t[1], t[2]);
      return { entier: Number(MEP.numeration.coller(c)), chiffre: chiffre, virgule: virgule, rang: place - virgule };
    },
    nombre: function (q) { return MEP.decimal(q.entier, q.virgule); },
    verifier: function (q, reponse) { return MEP.decimaux.verifier(reponse, exo.nombre(q)); },
    solution: function (q) { return MEP.saisi(exo.nombre(q)); },
    explication: function (q) {
      const n = exo.nombre(q), avecZeros = MEP.decimaux.espacer(n.texte(q.virgule, false));
      return 'Dans ' + n.texte() + ', ' + q.chiffre + ' est le chiffre des ' + MEP.decimaux.rang(q.rang) + '.' + (avecZeros !== n.texte() ? ' (' + avecZeros + ' s’écrit ' + n.texte() + ' sans les zéros inutiles.)' : '');
    },
    consigne: function (q) {
      return 'Place une virgule dans le nombre ' + MEP.nb(q.entier).texte() + ' pour que le chiffre ' + q.chiffre + ' devienne le chiffre des ' + MEP.decimaux.rang(q.rang) + ' : {reponse}';
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12 },
    exemples: function (q) { return MEP.decimaux.malEcrits(exo.nombre(q)).concat([[MEP.saisi(MEP.decimal(q.entier, q.virgule + 1)), 'faux']]); },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Exemple : place une virgule dans 305\u00a0276 pour que 7 devienne le chiffre des centièmes.'), h('ol', {}, [
        'Les centièmes sont au deuxième rang après la virgule.',
        'Le 7 doit donc être le deuxième chiffre après la virgule. Le premier est le 2.',
        'La virgule se place juste avant le 2.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['On obtient ', h('strong', {}, '305,276'), '.']));
      MEP.decimaux.aideRangs(zone);
      zone.append(h('p', {}, 'Si la virgule arrive devant le premier chiffre, écris un zéro devant : 0,305\u00a0276. Supprime les zéros inutiles à la fin.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
