/*
 * 4G5s4ex4.js — « Volume avec l’aire de la base (cône) »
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
    id: '4G5s4ex4',
    titre: 'Volume avec l’aire de la base (cône)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'On ne divise pas par zéro !' },
    messages: { faux: 'Faux !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !', non_decimal: 'Le nombre qui multiplie π n’est pas un nombre décimal !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', approche: 'Incorrect ! On ne demande pas la valeur exacte !', tiers: 'As-tu bien divisé par 3 ?' },
    preparer: function (alea) { return { decimaux: alea.melange([true, true, false, false, false]) }; },
    // Questions 1 à 5 : valeur exacte ; 6 et 7 : arrondi à l'unité (deux unités à la 7e) ; 8 à 10 : capacité.
    tirer: function (numero, alea, partie) {
      const V = MEP.volumes4G5;
      let q, bon;
      do {
        q = { r: alea.entier(6, 15), h: numero === 7 ? alea.entier(80, 220) : 10 * alea.entier(8, 22), unite: 'dm', pi: true, mode: numero < 6 ? 'exact' : 'unite', autre: numero === 7 };
        q.coef = V.coefCone(q);
        bon = numero > 5 || (q.r * q.h / 10 % 3 === 0) === partie.serie.decimaux[numero - 1];
        if (bon && numero >= 8) bon = V.tirerCapacite(alea, q, function (al) { const u = al.entier(2, 6); return [u, u < 4 ? al.entier(1, u) : 2]; });
      } while (!bon || V.ambigu(q));
      return q;
    },
    verifier: function (q, r) { return MEP.volumes4G5.verifier(q, r); },
    solution: function (q) { return MEP.volumes4G5.solution(q); },
    autresJustes: function (q) { return MEP.volumes4G5.autresJustes(q); },
    exemples: function (q) { return MEP.volumes4G5.exemples(q); },
    explication: function (q) { const V = MEP.volumes4G5; return V.blocs(V.explication(q, '(' + q.r * q.r + 'π×' + V.dix(q.h) + ')/3', ['Volume = aire de la base × hauteur ÷ 3.'].concat(q.autre ? [V.phraseConversion(q.h, q)] : []))); },
    consigne: function (q, champ) {
      const V = MEP.volumes4G5;
      return [V.p('L’aire de la base de ce cône est égale à ' + q.r * q.r + 'π ' + q.unite + '². Sa hauteur [SO] mesure ' + V.longueur(q.h, q, q.autre) + '.'), V.p(V.demande(q, 'ce cône')), V.champ(q, champ)];
    },
    saisie: function (q) { return MEP.volumes4G5.saisie(q); },
    figure: function (q, zone) { const V = MEP.volumes4G5; V.dessinerCone(zone, q.r, q.h / 10, [['S', 'O', V.longueur(q.h, q, q.autre)]]); },
    aide: function (zone) { MEP.volumes4G5.aideVolume(zone, 'cone'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
