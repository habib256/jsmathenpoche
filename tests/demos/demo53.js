/*
 * tests/demos/demo53.js — écriture scientifique et exposant à boutons
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const montrer = function (t, place, jetons) { return MEP.montrerFormule(t, place, jetons); };
  const exo = {
    id: 'demo53',
    titre: 'Écriture scientifique',
    questions: 6,
    essais: 2,
    modules: ['nombres-reels'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un de tes nombres est mal écrit !', zeros: 'Supprime les zéros inutiles !', mantisse: 'Tes nombres sont égaux, mais ce n’est pas l’écriture scientifique !' },
    messages: { faux: 'Faux !', exposant: 'Vérifie l’exposant !', signe: 'Attention au signe du nombre !' },
    tirer: function (numero, alea) {
      const n = MEP.decimal(alea.entier(11, 99) * 10 + alea.entier(1, 9), 2), e = alea.entier(3, 7) * (numero % 2 ? 1 : -1);
      return { nombre: MEP.saisi(MEP.foisDix(n.fois(numero > 4 ? -1 : 1), e)) };
    },
    verifier: function (q, r) { return MEP.comparerReels(r, q.nombre, { forme: 'scientifique' }); }, // r : { mantisse, exposant }
    solution: function (q) { const s = MEP.scientifique(q.nombre); return { mantisse: MEP.saisi(s.mantisse), exposant: MEP.saisi(s.exposant) }; },
    explication: function (q) { const s = MEP.scientifique(q.nombre); return MEP.phraseDecalage(s.mantisse, s.exposant); },
    consigne: function (q, champ) { return ['Donne l’écriture scientifique : ', MEP.formule(q.nombre + ' = {mantisse}×10^({exposant})', champ)]; },
    figure: function (q, zone) { zone.append(MEP.html('p', {}, 'Observe un exemple :'), MEP.exposantABoutons({ facteur: '45', exposant: 3, min: 0, max: 7 })); },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',− '); }, champs: { mantisse: { max: 8, etiquette: 'Facteur' }, exposant: { max: 3, etiquette: 'Exposant de 10' } } },
    exemples: function (q) {
      const s = MEP.scientifique(q.nombre), e = function (n) { return String(n).replace('-', '−'); }, m = MEP.saisi(s.mantisse);
      return [[{ mantisse: MEP.saisi(MEP.foisDix(s.mantisse, 1)), exposant: e(s.exposant - 1) }, 'mantisse'], [{ mantisse: m, exposant: e(-s.exposant) }, 'exposant'], [{ mantisse: m, exposant: '' }, 'incomplet'], [{ mantisse: m + '0', exposant: '2' }, 'zeros'], [{ mantisse: m + ',', exposant: '2' }, 'ecriture'], [{ mantisse: MEP.saisi(s.mantisse.oppose()), exposant: e(s.exposant) }, 'signe']];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Un seul chiffre, différent de 0, avant la virgule. Exemples : ', MEP.formule('6 100 = 6,1×10^(3)'), ' et ', MEP.formule('0,061 = 6,1×10^(−2)'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
