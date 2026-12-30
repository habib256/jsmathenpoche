/*
 * 3N5s2ex2.js — « Décrire les solutions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; };
  const exo = {
    id: '3N5s2ex2',
    titre: 'Décrire les solutions',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    get remarques() { return I().remarques([]); },
    get messages() { return I().messages(['faux', 'sens', 'large']); },
    tirer: function (numero, alea) {
      const i = I(), a = i.d(alea.signe() * alea.entier(4, 70), 1), s = alea.un(i.SIGNES), gauche = alea.entier(0, 1) === 0, x = i.lettre(alea), bon = gauche ? s : i.contraire(s), diag = {};
      i.SIGNES.forEach(function (t) { diag[t] = i.contraire(bon) === t || i.famille(bon).indexOf(t) >= 0 ? 'sens' : (t === '<' || t === '≤') === (bon === '<' || bon === '≤') ? 'large' : 'faux'; });
      return { bas: ['Les solutions de l’inéquation $' + (gauche ? x + ' ' + s + ' ' + a : a + ' ' + s + ' ' + x) + '$ sont les nombres qui sont…'],
        choix: alea.melange(i.SIGNES).map(function (t) { return [t, i.phrase(t, a)]; }), bon: bon, diag: diag,
        corr: [(gauche ? '' : '$' + a + ' ' + s + ' ' + x + '$ s’écrit aussi $' + x + ' ' + bon + ' ' + a + '$. ') + 'Les solutions sont les nombres ' + i.phrase(bon, a) + '.'] };
    },
    aide: function (zone) {
      I().aide(zone, ['$<$ : strictement inférieur à. $≤$ : inférieur ou égal à.', '$>$ : strictement supérieur à. $≥$ : supérieur ou égal à.', 'Exemple : $t > 85$ signifie que $t$ est strictement supérieur à 85.', 'Exemple : $80 < t$ signifie que 80 est strictement inférieur à $t$, donc que $t$ est strictement supérieur à 80. On peut aussi écrire $t > 80$.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
