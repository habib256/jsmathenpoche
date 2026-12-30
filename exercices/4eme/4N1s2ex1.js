/*
 * 4N1s2ex1.js — « Découverte »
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
    id: '4N1s2ex1',
    titre: 'Découverte',
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', incomplet: 'Il faut écrire toutes les réponses !', accent: 'Vérifie les accents !' },
    messages: { faux: function (q) { return q.genre === 'produit' ? 'Faux !' : 'Faux ! Il y a une ou plusieurs erreurs !'; } },
    preparer: function (alea) { const R = MEP.relatifs4N1; return { e: R.permutation(alea, 10), f: R.permutation(alea, 10) }; },
    tirer: function (numero, alea, partie) {
      const e = partie.serie.e, f = partie.serie.f, genre = ['produit', 'produit', 'somme', 'somme', 'table', 'suite', 'signes', 'signes', 'mots', 'signes'][numero - 1];
      const i = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 4, 7: 5, 8: 6, 9: 8, 10: 8 }[numero];
      const q = { numero: numero, genre: genre, a: genre === 'produit' ? e[i] : Math.min(f[i], 9), b: genre === 'somme' ? numero : f[i] };
      if (genre === 'signes') { q.a = f[i]; q.b = e[i]; q.signes = numero === 8 ? ['+-', '++', '-+'] : ['-+', '+-', '--']; }
      return q;
    },
    modele: function (q) {
      const R = MEP.relatifs4N1, a = q.a, fois = R.op('×'), m = { simple: true };
      if (q.genre === 'produit') {
        m.titre = 'Calcule.';
        m.lignes = [[a + fois + q.b + ' = ', R.nombre('reponse', a * q.b)]];
      } else if (q.genre === 'somme') {
        const termes = [];
        for (let i = 0; i < q.b; i++) termes.push(i ? [' + (−\xa0', R.nombre('t' + (i + 1), a, 'Terme ' + (i + 1)), '\xa0)'] : ['−\xa0', R.nombre('t1', a, 'Terme 1')]);
        m.titre = 'Écris le produit comme une somme de termes égaux, puis calcule.';
        m.lignes = [['§', 'À retenir : le produit de deux nombres positifs est positif.'], ['−' + a + fois + q.b + ' = ' + q.b + fois + '(−' + a + ')'], [q.b + fois + '(−' + a + ') = '].concat(termes), ['donc ' + q.b + fois + '(−' + a + ') = ', R.nombre('resultat', -a * q.b)]];
      } else if (q.genre === 'table' || q.genre === 'suite') {
        const suite = q.genre === 'suite', ligne = function (k) { return '−' + a + fois + R.par(k) + ' = '; };
        m.titre = suite ? 'Continue. Regarde comment les résultats changent d’une ligne à l’autre.' : 'Complète.';
        m.lignes = suite ? [] : [['§', 'À retenir : le produit d’un nombre négatif par un nombre positif est négatif.']];
        for (let k = 5; k >= 0; k--) m.lignes.push([ligne(k), suite ? MEP.nb(-a * k).texte() : R.nombre('p' + (6 - k), -a * k, 'Produit par ' + k)]);
        if (suite) for (let k = 1; k < 4; k++) m.lignes.push([ligne(-k), R.nombre('p' + k, a * k, 'Produit par moins ' + k)]);
      } else if (q.genre === 'signes') {
        m.titre = 'Donne le signe de ces produits : + ou −.';
        m.lignes = q.signes.map(function (s, i) { return [(s[0] === '-' ? '−' : '') + q.a + fois + (s[1] === '-' ? '(−' + q.b + ')' : q.b) + ' : ', R.signe('s' + (i + 1), s[0] === s[1] ? '+' : '−', 'Signe du produit ' + (i + 1))]; });
      } else {
        m.titre = 'Complète par un mot.';
        m.lignes = [['§', 'Le produit de deux nombres de même signe est ', [R.mot('m1', ['positif'], 'Premier mot'), ' ;']], ['§', 'le produit de deux nombres de signes contraires est ', [R.mot('m2', ['négatif'], 'Deuxième mot'), '.']]];
      }
      return m;
    },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) {
      const a = q.a, t = function (n) { return MEP.nb(n).texte(); };
      if (q.genre === 'produit') return a + ' × ' + q.b + ' = ' + a * q.b + '. Le produit de deux nombres positifs est positif.';
      if (q.genre === 'somme') return 'Multiplier par ' + q.b + ', c’est ajouter ' + q.b + ' termes égaux à −' + a + '. Le résultat est ' + t(-a * q.b) + '. Le produit d’un nombre négatif par un nombre positif est négatif.';
      if (q.genre === 'table') return 'Le produit d’un nombre négatif par un nombre positif est négatif. D’une ligne à la suivante, le résultat augmente de ' + a + '.';
      if (q.genre === 'suite') return 'D’une ligne à la suivante, le résultat augmente de ' + a + ' : après 0, on trouve ' + a + ', ' + 2 * a + ' et ' + 3 * a + '. Le produit de deux nombres négatifs est positif.';
      return 'Le produit de deux nombres de même signe est positif. Le produit de deux nombres de signes contraires est négatif.';
    },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['Un produit peut s’écrire comme une somme de termes égaux : 2 × (−12) = −12 + (−12) = −24.', 'Observe ces produits, qui vont de 12 en 12 :', ['−12 × 2 = −24', '−12 × 1 = −12', '−12 × 0 = 0', '−12 × (−1) = 12', '−12 × (−2) = 24'],
        'Pour trouver la règle, compare le signe de chaque produit avec les signes des deux nombres multipliés.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
