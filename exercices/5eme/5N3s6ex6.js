/*
 * 5N3s6ex6.js — « Somme algébrique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LETTRES = 'ABCDEFGHIJ';
  // Questions 6 à 10 : signes des termes, et plus petite valeur de chacun (la plus grande : 10 de plus).
  const SUITES = [['-+-+-'], ['+---+'], ['+-+-+-'], ['--+--+'], ['+-+---', [20, 12, 12, 12, 20, 20]]];

  const exo = {
    id: '5N3s6ex6',
    titre: 'Somme algébrique',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/5N3s6sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return MEP.sommesAlgebriques.preparer(alea); },
    tirer: function (numero, alea, partie) {
      const q = { nom: LETTRES[numero - 1] };
      if (numero < 6) q.somme = MEP.sommesAlgebriques.tirer(numero, partie);
      else {
        const s = SUITES[numero - 6];
        q.somme = s[0].split('').map(function (signe, i) { const min = s[1] ? s[1][i] : 2; return (signe === '-' ? '-' : i ? '+' : '') + alea.entier(min, min + 10); }).join('');
      }
      return q;
    },
    verifier: function (q, r) { const lu = MEP.sommesRelatifs.lire(r); return lu.code || (lu.valeur.egale(MEP.sommesAlgebriques.groupes(q.somme).total) ? 'juste' : 'faux'); },
    solution: function (q) { return MEP.saisi(MEP.sommesAlgebriques.groupes(q.somme).total); },
    explication: function (q) { return MEP.sommesAlgebriques.expliquer(q.somme); },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Calcule avec la méthode de ton choix (utilise un brouillon).')].concat(MEP.sommesRelatifs.lignes([[q.nom, MEP.ecrireSomme(MEP.sommesAlgebriques.termes(q.somme))], [q.nom, [champ('reponse')]]]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−']), max: 6 },
    exemples: function (q) {
      const g = MEP.sommesAlgebriques.groupes(q.somme), e = [[MEP.saisi(g.plus.plus(g.moins)), 'faux'], ['−−3', 'ecriture'], ['012', 'zeros']];
      if (g.total.signe()) e.push([MEP.saisi(g.total.oppose()), 'faux']);
      if (g.total.signe() > 0) e.push(['+' + MEP.saisi(g.total), 'juste']);
      return e;
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Tu peux choisir ta méthode. Exemple : A = 4 − 7 + 11 − 12'), h('ul', {}, [
        l('Dans l’ordre, de gauche à droite : 4 − 7 = −3, puis −3 + 11 = 8, puis 8 − 12 = −4.'),
        l('En regroupant : 4 + 11 = 15 et 7 + 12 = 19, puis 15 − 19 = −4.')]),
        h('p', {}, 'Les deux méthodes donnent A = −4. En cas de difficulté, refais les deux exercices précédents.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
