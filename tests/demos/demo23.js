/*
 * tests/demos/demo23.js — listes de champs que l’élève allonge ou raccourcit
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
    id: 'demo23',
    titre: 'Produits et décompositions',
    questions: 5,
    essais: 2,
    modules: ['deroulement'], // saisie est une fonction : le composant se cite
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { manque: function (q) { return q.genre === 'puissance' ? 'Il manque des facteurs !' : 'Il manque des décompositions !'; }, trop: function (q) { return q.genre === 'puissance' ? 'Il y a trop de facteurs !' : 'Il y a trop de lignes !'; }, double: 'Une décomposition est écrite deux fois !', faux: 'Faux !' },
    tirer: function (numero, alea) { return numero % 2 ? { genre: 'puissance', a: alea.entier(2, 9), n: alea.entier(3, 8) } : { genre: 'lignes', n: alea.un([12, 18, 20, 28, 45, 50]) }; },
    attendu: function (q) {
      const l = [];
      if (q.genre === 'puissance') for (let i = 0; i < q.n; i++) l.push(String(q.a));
      else for (let d = 1; d * d <= q.n; d++) if (q.n % d === 0) l.push([String(d), String(q.n / d)]);
      return l;
    },
    verifier: function (q, r) { return MEP.comparerLignes(r, exo.attendu(q), { commute: true }); }, // 3 × 5 et 5 × 3 : la même ligne
    solution: function (q) { return exo.attendu(q).map(function (e) { return [].concat(e).join('|'); }).join(' ; '); },
    autresJustes: function (q) { return q.genre === 'puissance' ? [] : [exo.attendu(q).map(function (e) { return e[1] + '|' + e[0]; }).join(' ; ')]; },
    exemples: function (q) {
      const s = exo.solution(q).split(' ; ');
      return [[s.slice(1).join(' ; '), 'manque'], [s.concat(q.genre === 'puissance' ? s[0] : '77|99').join(' ; '), 'trop'], [s.slice(1).concat('…' + (q.genre === 'puissance' ? '' : '|…')).join(' ; '), 'incomplet'], ['0' + s.join(' ; '), 'zeros']]
        .concat(q.genre === 'puissance' ? [] : [[s.slice(1).concat(s[1]).join(' ; '), 'double']]);
    },
    explication: function (q) { return q.genre === 'puissance' ? 'L’exposant ' + q.n + ' donne le nombre de facteurs.' : 'On essaie 1, 2, 3… jusqu’à retrouver un facteur déjà écrit.'; },
    consigne: function (q, champ) {
      return q.genre === 'puissance' ? ['Écris sans exposant : ' + q.a, MEP.html('sup', {}, String(q.n)), ' = ', champ('reponse')] : ['Écris toutes les décompositions de ' + q.n + ' en produit de deux facteurs.', champ('reponse')];
    },
    saisie: function (q) {
      return q.genre === 'puissance' ? { type: 'deroulement:liste', min: 2, max: 10, separateur: '×', taille: 2, ajouter: 'Ajouter un facteur', enlever: 'Enlever un facteur' }
        : { type: 'deroulement:liste', max: 7, lignes: ['a', 'b'], modele: q.n + ' = {a} × {b}', taille: 3 };
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Exemple : 15 = 1 × 15 et 15 = 3 × 5.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
