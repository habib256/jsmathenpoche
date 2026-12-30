/*
 * 4N3s7ex5.js — « Problèmes concrets »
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
    id: '4N3s7ex5',
    titre: 'Problèmes concrets',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut choisir une forme et écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Ce nombre n’existe pas !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero === 1) {
        const i = alea.entier(0, 2), n = [2, 3, 5][i], l = ['deux', 'trois', 'cinq'][i], j = alea.entier(4, 7);
        return { b: n, n: j, unite: 'personnes', texte: 'Le 1er avril, Monsieur Racontar diffuse une rumeur à ' + l + ' personnes. Le lendemain, chacune de ces ' + l + ' personnes met au courant ' + l + ' nouvelles personnes, et ainsi de suite les jours suivants : chaque personne informée la veille en informe ' + l + ' nouvelles. Combien de personnes apprennent la rumeur le ' + j + ' avril ?',
          expl: 'Le 1er avril, ' + n + ' personnes apprennent la rumeur. Chaque jour, elles sont ' + n + ' fois plus nombreuses que la veille : le ' + j + ' avril, on a multiplié ' + j + ' facteurs égaux à ' + n + '.' };
      }
      if (numero < 4) {
        const k = numero === 2 ? alea.entier(3, 6) : 5 * alea.entier(2, 5);
        return { b: 2, n: k, unite: 'mm', texte: 'Une plaque de carton a une épaisseur de 1 mm. En supposant qu’on puisse la plier en deux sur elle-même autant de fois qu’on le veut, quelle épaisseur obtiendrait-on après ' + k + ' pliages ?', expl: 'À chaque pliage, l’épaisseur est multipliée par 2. Au départ, elle est de 1 mm : après ' + k + ' pliages, on a multiplié ' + k + ' facteurs égaux à 2.' };
      }
      if (numero === 4) {
        const b = alea.entier(3, 5), c = alea.entier(4, 10);
        return { b: c, n: b, unite: 'combinaisons', texte: 'Un cadenas possède ' + b + ' boutons ; sur chaque bouton, on choisit une lettre parmi ' + c + '. Combien y a-t-il de combinaisons possibles ?', expl: 'Il y a ' + c + ' choix pour chacun des ' + b + ' boutons : on multiplie ' + b + ' facteurs égaux à ' + c + '.' };
      }
      const c = alea.entier(5, 10);
      return { b: 10, n: c, unite: 'combinaisons', texte: 'Un coffre-fort s’ouvre avec un code de ' + c + ' chiffres choisis parmi 0, 1, 2, …, 9 ; un même chiffre peut être répété. Combien existe-t-il de combinaisons ?', expl: 'Il y a 10 choix pour chacun des ' + c + ' chiffres : on multiplie ' + c + ' facteurs égaux à 10.' };
    },
    consigne: function (q) { return MEP.puissances4N3.corps([q.texte, 'Tu peux répondre par un nombre entier ou avec la notation puissance.']); },
    saisie: function (q) { return { type: 'deroulement:forme', formes: [{ id: 'decimal', titre: 'Nombre entier' }, { id: 'puissance', titre: 'Notation puissance' }], unite: q.unite, champs: { n: { max: 14, touches: '1234567890'.split('').concat(' ') }, exp: { max: 3 }, base: { max: 7 } } }; },
    // Toute puissance égale au résultat est acceptée : 2^(4) ou 4^(2).
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (MEP.incomplet(r)) return 'incomplet';
      const c = MEP.comparerReels(r, q.b + '^(' + q.n + ')', { forme: 'libre' });
      return c === 'signe' ? 'faux' : c;
    },
    solution: function (q) { return q.b + '^(' + q.n + ')'; },
    autresJustes: function (q) { return [MEP.puissances4N3.v(q.b + '^(' + q.n + ')')].concat(q.n % 2 ? [] : [q.b * q.b + '^(' + q.n / 2 + ')']); },
    exemples: function (q) { return [[q.b + '^(' + (q.n + 1) + ')', 'faux'], [String(q.b * q.n + 1), 'faux'], [q.b + '^(…)', 'incomplet'], ['0^(−2)', 'denominateur_nul'], ['05', 'zeros'], ['5,', 'ecriture']]; },
    explication: function (q) { const x = q.b + '^(' + q.n + ')'; return MEP.puissances4N3.corps([q.expl + ' ', '$' + x + ' = ' + MEP.puissances4N3.v(x) + '$ ' + q.unite + '.']); },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p(P.DEFINITION), P.p('Cherche par quel nombre on multiplie à chaque étape, puis combien il y a d’étapes.'), P.liste(['Une rumeur : si chaque personne en informe 4 nouvelles, il y en a 4 le premier jour, $4×4 = 4^(2)$ le deuxième, $4×4×4 = 4^(3)$ le troisième.', 'Un pliage : l’épaisseur double à chaque fois. Pour une feuille de 1 mm : 2 mm, puis $2×2 = 2^(2)$ mm, et ainsi de suite.', 'Un code : avec 2 boutons à 3 lettres, il y a 3 choix pour le premier bouton et, pour chacun, 3 choix pour le second, donc $3×3 = 3^(2)$ combinaisons.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
