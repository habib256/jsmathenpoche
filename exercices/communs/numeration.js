/*
 * numeration.js — ce que partagent les exercices sur l'écriture des entiers
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const BLANC = String.fromCharCode(160);
  const PUISSANCES = ['1', '10', '100', '1 000', '10 000', '100 000', '1 000 000'];

  MEP.numeration = {
    RANGS: ['unités', 'dizaines', 'centaines', 'unités de mille', 'dizaines de mille', 'centaines de mille',
      'unités de millions', 'dizaines de millions', 'centaines de millions', 'unités de milliards', 'dizaines de milliards', 'centaines de milliards'],
    PUISSANCES: PUISSANCES,
    // chiffres[i] : chiffre de rang i (0 pour les unités) -> texte sans espace
    coller: function (chiffres) { return chiffres.slice().reverse().join(''); },
    // Les classes d'un texte de chiffres séparées par des espaces ordinaires.
    espacer: function (texte) { return texte.replace(/\B(?=(\d{3})+$)/g, ' '); },
    insecable: function (texte) { return texte.split(' ').join(BLANC); },

    remarques: {
      vide: 'Il faut écrire une réponse !',
      ecriture: 'Ton nombre est mal écrit ! Vérifie les espaces entre les classes.',
      zeros: 'Supprime les zéros inutiles !'
    },
    // Compare la réponse à l'entier attendu ; une écriture incorrecte est une remarque, sans perte d'essai.
    verifier: function (texte, attendu) {
      const lu = MEP.lireNombre(texte);
      if (lu.code === 'vide') return 'vide';
      if (lu.code === 'zeros') return 'zeros';
      if (lu.code) return 'ecriture';
      return lu.valeur.egale(attendu) ? 'juste' : 'faux';
    },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Les chiffres d’un entier se regroupent par trois, en partant de la droite. On laisse un espace entre deux groupes.'),
        h('p', {}, ['Exemple : on écrit ', h('strong', {}, MEP.nb(45210).texte()), ' et non 45210 ni 452 10.']),
        h('p', {}, 'On n’écrit pas de zéro inutile au début : 58, et non 058.'));
    },

    // Termes d'une décomposition : chiffres non nuls, du plus grand rang au plus petit.
    decomposer: function (chiffres) {
      const t = [];
      chiffres.forEach(function (c, i) { if (c) t.unshift(i ? c + '×' + PUISSANCES[i] : String(c)); });
      return t.length === 1 ? t[0] : t.map(function (x) { return x.indexOf('×') > 0 ? '(' + x + ')' : x; }).join(' + ');
    },
    // Entiers des exercices 5 et 6. L'original fixe, question par question, la longueur
    // et le nombre de chiffres non nuls après le premier.
    tirerDecomposable: function (numero, alea) {
      const longueur = [2, 3, 3, 4, 4, 5, 5, 6, 6, 7][numero - 1];
      const non_nuls = [[0, 1], [1, 2], [0, 2], [0, 1], [0, 2], [0, 2], [2, 3], [0, 3], [2, 2], [2, 2]][numero - 1];
      const rangs = [];
      for (let i = 0; i < longueur - 1; i++) rangs.push(i);
      const garder = alea.parmi(alea.entier(non_nuls[0], non_nuls[1]), rangs);
      return rangs.map(function (r) { return garder.indexOf(r) >= 0 ? alea.entier(1, 9) : 0; }).concat(alea.entier(1, 9));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
