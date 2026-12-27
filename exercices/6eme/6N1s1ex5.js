/*
 * 6N1s1ex5.js — « Recomposition d’un entier »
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
    id: '6N1s1ex5',
    titre: 'Recomposition d’un entier',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration'],
    outils: ['tableau'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { zeroManquant: 'Attention aux zéros : un rang absent s’écrit 0 !', faux: 'Faux !' },
    tirer: function (numero, alea) { return { chiffres: MEP.numeration.tirerDecomposable(numero, alea) }; },
    verifier: function (q, reponse) {
      const n = MEP.numeration.coller(q.chiffres), code = MEP.numeration.verifier(reponse, n);
      return code === 'faux' && reponse.replace(/[ 0]/g, '') === n.replace(/0/g, '') ? 'zeroManquant' : code;
    },
    solution: function (q) { return MEP.numeration.espacer(MEP.numeration.coller(q.chiffres)); },
    explication: function (q) { return MEP.numeration.insecable(MEP.numeration.decomposer(q.chiffres)) + ' = ' + MEP.numeration.insecable(exo.solution(q)) + '.'; },
    consigne: function (q) {
      return ['Le nombre ', MEP.html('strong', {}, MEP.numeration.decomposer(q.chiffres).split(' + ').map(function (t, i) { return (i ? ' + ' : '') + MEP.numeration.insecable(t); })), ' est égal à :'];
    },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), max: 12 },
    exemples: function (q) {
      const n = MEP.numeration.coller(q.chiffres);
      return /0/.test(n) ? [[MEP.numeration.espacer(n.replace('0', '')), 'zeroManquant']] : [[MEP.numeration.espacer(n + '1'), 'faux']];
    },
    regles: function (zone) { MEP.numeration.regles(zone); },
    aide: function (zone) {
      const h = MEP.html, ligne = function (b, l) { return h('tr', {}, l.map(function (c, i) { return h(b, { 'class': i % 3 === 2 ? 'fin-classe' : '' }, c); })); };
      zone.append(h('p', {}, 'Le chiffre multiplié indique ce qu’on écrit ; 10, 100, 1 000… indique le rang où on l’écrit.'),
        h('p', {}, ['Exemple : ', h('strong', {}, '(6×10 000) + (2×100) + 9')]),
        h('table', { 'class': 'numeration' }, [ligne('th', ['', 'dizaines de mille', 'unités de mille', 'centaines', 'dizaines', 'unités']), ligne('td', ['', '6', '0', '2', '0', '9'])]),
        h('p', {}, 'Aucune unité de mille, aucune dizaine : on écrit 0 à ces rangs. Le nombre est 60 209.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
