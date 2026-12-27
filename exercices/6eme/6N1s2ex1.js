/*
 * 6N1s2ex1.js — « Zéros inutiles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : nombre de chiffres utiles moins un, places possibles de la virgule, combien de chiffres du milieu
  // sont tirés (les autres valent 0), et si le premier chiffre peut être 0 quand il est seul devant la virgule.
  const TIRAGES = [[1, 1, 1, 0, 0, 0], [2, 1, 2, 1, 1, 1], [3, 1, 3, 1, 1, 1], [3, 1, 3, 0, 0, 1], [4, 2, 4, 2, 3, 1],
    [4, 1, 4, 0, 1, 0], [5, 2, 5, 2, 4, 1], [5, 1, 5, 0, 3, 0], [6, 3, 6, 2, 4, 1], [6, 1, 6, 0, 2, 0]];
  const sansEspace = function (t) { return t.replace(/ /g, ''); };

  const exo = {
    id: '6N1s2ex1',
    titre: 'Zéros inutiles',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut réécrire le nombre sans les zéros inutiles !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.' },
    messages: { reste: 'Il reste des zéros inutiles !', utile: 'Attention, tu as changé le nombre : certains zéros sont utiles !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], fin = t[0], virgule = alea.entier(t[1], t[2]), milieu = [];
      for (let i = 1; i < fin; i++) milieu.push(i);
      const tires = alea.parmi(alea.entier(t[3], t[4]), milieu);
      let chiffres = String(alea.entier(1, 9)); // le dernier chiffre n'est jamais 0
      milieu.forEach(function (i) { chiffres = (tires.indexOf(i) >= 0 ? alea.entier(0, 9) : 0) + chiffres; });
      chiffres = (t[5] && virgule === fin && alea.entier(0, 1) ? 0 : alea.entier(1, 9)) + chiffres;
      const coupe = chiffres.length - virgule, z = alea.un([[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]]);
      return { nombre: chiffres.slice(0, coupe) + ',' + chiffres.slice(coupe), affiche: '0'.repeat(z[0]) + chiffres.slice(0, coupe) + ',' + chiffres.slice(coupe) + '0'.repeat(z[1]) };
    },
    verifier: function (q, reponse) {
      const lu = MEP.decimaux.lire(reponse);
      if (lu.code === 'vide' || lu.code === 'ecriture') return lu.code;
      if (lu.valeur.egale(q.nombre)) return lu.code ? 'reste' : 'juste';
      const nus = function (t) { return sansEspace(t).replace(/[0,]/g, ''); };
      return nus(reponse) === nus(q.nombre) ? 'utile' : 'faux';
    },
    solution: function (q) { return MEP.saisi(q.nombre); },
    explication: function (q) {
      return MEP.decimaux.espacer(q.affiche) + ' = ' + MEP.nb(q.nombre).texte() + '. On supprime seulement les zéros placés au début de la partie entière et à la fin de la partie décimale.';
    },
    consigne: function (q) { return 'Le nombre ' + MEP.decimaux.espacer(q.affiche) + ' se réécrit sans les zéros inutiles : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) {
      const e = [[MEP.saisi(MEP.nb(q.nombre).plus(1)), /^9/.test(q.nombre) ? undefined : 'faux'], [MEP.numeration.espacer(q.nombre.split(',')[0]) + ',' + q.nombre.split(',')[1] + '0', 'reste'], [',5', 'ecriture'], ['12 3,5', 'ecriture'], [q.nombre.replace(',', ',0'), q.nombre.split(',')[0].length > 3 ? 'ecriture' : 'utile']];
      return e;
    },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Exemple : 0\u00a0040,205\u00a000'), h('ul', {}, [
        'Les zéros du début de la partie entière sont inutiles : ils n’indiquent aucune dizaine, aucune centaine…',
        'Les zéros de la fin de la partie décimale sont inutiles.',
        'Tous les autres zéros sont utiles : ils gardent chaque chiffre à son rang.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['On écrit donc ', h('strong', {}, '40,205'), '. Le 0 de 40 et le 0 entre 2 et 5 restent.']),
      h('p', {}, 'S’il ne reste rien avant la virgule, on garde un seul zéro : 00,7 s’écrit 0,7.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
