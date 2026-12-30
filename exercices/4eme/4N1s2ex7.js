/*
 * 4N1s2ex7.js — « Produit de plusieurs facteurs »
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
    id: '4N1s2ex7',
    titre: 'Produit de plusieurs facteurs',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Facteurs sans leur signe et regroupements commodes (n : le nombre tiré).
    tirer: function (numero, alea) {
      const n = numero === 1 ? alea.entier(11, 15) : numero === 4 ? 5 * alea.entier(1, 10) : numero === 5 ? alea.entier(11, 17) : alea.entier(5, 9);
      const l = [['2', '10', '5', n], ['0,1', n, '2', '10'], ['5', '100', '0,1', n, '20'], [n, '0,01', '0,1', '1000', '2'], ['25', '0,1', '5', '4', n, '2']][numero - 1];
      return { n: n, numero: numero, facteurs: l.map(function (f) { return (alea.signe() < 0 ? '-' : '') + f; }) };
    },
    negatifs: function (q) { return q.facteurs.filter(function (f) { return f.charAt(0) === '-'; }).length; },
    produit: function (q) { return q.facteurs.reduce(function (p, f) { return p.fois(f); }, MEP.nb(1)); },
    modele: function (q) { const R = MEP.relatifs4N1; return { titre: 'Effectue le calcul.', virgule: true, lignes: [[q.facteurs.map(R.avecSigne).join(R.op('×')) + ' ', ['= ', R.nombre('reponse', exo.produit(q))]]] }; },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) {
      const k = exo.negatifs(q), n = q.n, p = exo.produit(q), t = function (x) { return MEP.nb(x).texte(); }, d = MEP.sommesRelatifs.distance(p);
      const groupes = ['2 × 5 = 10, puis 10 × 10 = 100 et 100 × ' + n, '0,1 × 10 = 1, puis ' + n + ' × 2', '5 × 20 = 100, puis 100 × 0,1 = 10, ' + '10 × 100 = ' + t(1000) + ' et ' + t(1000) + ' × ' + n, '0,01 × 0,1 × ' + t(1000) + ' = 1, puis ' + n + ' × 2', '25 × 4 = 100 et 0,1 × 5 × 2 = 1, puis 100 × ' + n][q.numero - 1];
      return MEP.relatifs4N1.para([(k ? 'Il y a ' + k + ' facteur' + (k > 1 ? 's négatifs' : ' négatif') : 'Il n’y a aucun facteur négatif') + ', un nombre ' + (k % 2 ? 'impair : le produit est négatif.' : 'pair : le produit est positif.'),
        'Pour multiplier les distances à zéro, on regroupe : ' + groupes + ' = ' + t(d) + '.', 'Le produit est ' + t(p) + '.']);
    },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['Exemple : (−4) × (+25) × (−0,5) × (−2)', ['Signe : il y a 3 facteurs négatifs. Un nombre impair de facteurs négatifs donne un produit négatif ; un nombre pair donne un produit positif.',
        'Distance à zéro : on change l’ordre des facteurs pour trouver des produits simples. 4 × 25 = 100 et 0,5 × 2 = 1, donc 100 × 1 = 100.', 'Le produit est −100.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
