/*
 * 3N5s2ex3.js — « Décrire les solutions (bis) »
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
    id: '3N5s2ex3',
    titre: 'Décrire les solutions (bis)',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    get remarques() { return I().remarques([]); },
    get messages() { return I().messages(['faux', 'sens', 'large']); },
    tirer: function (numero, alea) {
      const i = I(), a = i.d(alea.signe() * alea.entier(4, 70), 1), bon = alea.un(i.SIGNES), gauche = alea.entier(0, 1) === 0, x = i.lettre(alea), diag = {};
      i.SIGNES.forEach(function (t) { diag[t] = i.contraire(bon) === t || i.famille(bon).indexOf(t) >= 0 ? 'sens' : (t === '<' || t === '≤') === (bon === '<' || bon === '≤') ? 'large' : 'faux'; });
      const ecrit = function (t) { return gauche ? x + ' ' + t + ' ' + a : a + ' ' + i.contraire(t) + ' ' + x; };
      return { bas: ['Sélectionne l’inéquation dont les solutions sont tous les nombres ' + i.phrase(bon, a) + '.'], colonnes: 2,
        choix: alea.melange(i.SIGNES).map(function (t) { return [t, '$' + ecrit(t) + '$']; }), bon: bon, diag: diag,
        corr: ['« $' + x + '$ est ' + { '<': 'strictement inférieur', '>': 'strictement supérieur', '≤': 'inférieur ou égal', '≥': 'supérieur ou égal' }[bon] + ' à $' + a + '$ » s’écrit $' + x + ' ' + bon + ' ' + a + '$' + (gauche ? '.' : ' ou $' + ecrit(bon) + '$.')] };
    },
    aide: function (zone) {
      I().aide(zone, ['$<$ : strictement inférieur à. $≤$ : inférieur ou égal à.', '$>$ : strictement supérieur à. $≥$ : supérieur ou égal à.', 'Exemple : « $t$ est inférieur ou égal à 85 » s’écrit $t ≤ 85$ ou $85 ≥ t$.', 'Quand on échange les deux membres, on retourne le signe : la pointe reste tournée vers le plus petit nombre.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
