/*
 * 6N2s3ex3.js — « Multiplications à trous (de tête) »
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
    id: '6N2s3ex3',
    titre: 'Multiplications à trous (de tête)',
    essais: 2,
    modules: ['nombres', 'exercices/communs/6N2calcul'],
    preparer: function (alea) { return alea.parmi(5, [2, 3, 4, 5, 6, 7, 8, 9, 10]); }, // premiers facteurs des questions 1 à 5
    tirer: function (numero, alea, partie) {
      const dix = function (max) { return Math.pow(10, alea.entier(1, max)); };
      let f;
      if (numero < 6) return { facteurs: [partie.serie[numero - 1], alea.entier(2, 10)], place: numero % 2 };
      if (numero === 6) return { facteurs: alea.un([[25, 4], [125, 8]]), place: alea.entier(0, 1) };
      if (numero === 7) return { facteurs: [dix(2), alea.entier(10, 99)], place: 0 };
      if (numero === 8) return { facteurs: [dix(3), alea.entier(10, 99)], place: 1 };
      const max = numero === 9 ? 9 : 10;
      do f = [alea.entier(2, max), alea.entier(2, max), alea.entier(2, max)];
      while (numero === 9 ? exo.produit(f) >= 130 : exo.produit(f) % 10 !== 0);
      return { facteurs: f, place: numero === 9 ? alea.entier(0, 1) : 2 };
    },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    produit: function (l) { return l.reduce(function (s, t) { return s * t; }, 1); },
    verifier: function (q, reponse) { return MEP.calcul.verifier(reponse, q.facteurs[q.place]); },
    solution: function (q) { return String(q.facteurs[q.place]); },
    explication: function (q) {
      const t = MEP.calcul.texte, autres = q.facteurs.filter(function (f, i) { return i !== q.place; }), connu = exo.produit(autres), total = exo.produit(q.facteurs);
      return (autres.length > 1 ? autres.map(t).join(' × ') + ' = ' + t(connu) + '. ' : '') + 'On cherche combien de fois ' + t(connu) + ' est contenu dans ' + t(total) + ' : ' +
        t(total) + ' ÷ ' + t(connu) + ' = ' + t(q.facteurs[q.place]) + '.';
    },
    consigne: function (q, champ) { return MEP.calcul.trous('Calcule le facteur manquant dans le produit.', q.facteurs, q.place, '×', exo.produit(q.facteurs), champ); },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 5 },
    exemples: function (q) { return MEP.calcul.exemples(q.facteurs[q.place]); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Pour trouver un facteur manquant dans un produit, on fait une division.'),
        h('p', {}, ['Exemple 1 : ', h('strong', {}, '12 × ? = 84')]),
        h('p', {}, 'On cherche combien de fois 12 est contenu dans 84 : 84 ÷ 12 = 7. On vérifie : 12 × 7 = 84.'),
        h('p', {}, ['Exemple 2 : ', h('strong', {}, '12 × ? × 2 = 120')]),
        h('p', {}, 'On regroupe les facteurs connus : 12 × 2 = 24. Puis 120 ÷ 24 = 5. On vérifie : 12 × 5 × 2 = 120.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
