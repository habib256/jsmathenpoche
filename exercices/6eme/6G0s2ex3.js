/*
 * 6G0s2ex3.js — « Les étiquettes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LIBELLES = { etiquette: 'l’étiquette', phrase: 'cette phrase', regle: 'la règle' };

  const exo = {
    id: '6G0s2ex3',
    titre: 'Les étiquettes',
    questions: 3,
    essais: 2,
    modules: ['exercices/communs/6G0logiciel', 'etiquettes'],
    remarques: { vide: function (q) { return q.scene === 3 ? 'Complète la phrase à trous avec deux étiquettes !' : 'Place l’étiquette dans la phrase !'; }, manque: 'Il manque une étiquette dans la phrase !' },
    messages: { faux: 'Ce n’est pas la phrase attendue !', placee: 'L’étiquette est encore dans la phrase !' },
    tirer: function (numero) { return { scene: numero }; },
    verifier: function (q, r) {
      if (q.scene === 2) return r.objet ? 'placee' : r.retiree ? 'juste' : 'vide';
      if (q.scene === 1) return !r.objet ? 'vide' : r.objet === 'etiquette' ? 'juste' : 'faux';
      return !r.objet && !r.quoi ? 'vide' : !r.objet || !r.quoi ? 'manque' : r.quoi === 'phrase' && r.objet === 'etiquette' ? 'juste' : 'faux';
    },
    solution: function (q) { return q.scene === 1 ? { objet: 'etiquette' } : q.scene === 2 ? { objet: '' } : { quoi: 'phrase', objet: 'etiquette' }; },
    reponseJuste: function (q) { return q.scene === 2 ? { objet: '', retiree: true } : exo.solution(q); },
    exemples: function (q) { return q.scene === 2 ? [[{ objet: 'etiquette', retiree: false }, 'placee'], [{ objet: '', retiree: false }, 'vide']] : q.scene === 3 ? [[{ quoi: 'phrase', objet: '' }, 'manque'], [{ quoi: 'etiquette', objet: 'phrase' }, 'faux']] : [[{ objet: 'regle' }, 'faux']]; },
    explication: function (q) { return q.scene === 2 ? 'Il fallait ramener l’étiquette dans la réserve, à côté des touches : la place reste vide.' : q.scene === 1 ? 'La phrase attendue est : « Je complète cette phrase avec l’étiquette. »' : 'La phrase attendue est : « Je complète cette phrase avec l’étiquette. » Le petit mot s’ajoute tout seul.'; },
    consigne: function (q, champ) {
      return MEP.logiciel.paragraphes([['Place l’étiquette « étiquette » dans la phrase.', 'Place l’étiquette « étiquette » dans la phrase, puis change d’avis : ramène-la dans la réserve. Valide quand la place est vide.', 'Utilise deux étiquettes pour écrire : « Je complète cette phrase avec l’étiquette. »'][q.scene - 1],
        ['Je complète ', q.scene === 3 ? champ('quoi') : 'cette phrase', ' avec ', champ('objet'), '.']]);
    },
    saisie: {
      type: 'etiquettes',
      etiquettes: function (q) { return [['regle', 'règle'], ['etiquette', 'étiquette']].concat(q.scene === 3 ? [['phrase', 'phrase']] : []); },
      cibles: function (q) { return Object.assign(q.scene === 3 ? { quoi: { etiquette: 'Première place' } } : {}, { objet: { etiquette: 'Place après « avec »' } }); },
      libelle: function (id) { return LIBELLES[id]; }
    },
    // Pas de figure ; à la question 2, on retient que l'étiquette a été posée puis retirée.
    figure: function (q, zone, champ) {
      zone.hidden = true;
      if (q.scene !== 2) return {};
      const cible = champ('objet').querySelector('[data-valeur]') || champ('objet');
      let posee = false;
      new MutationObserver(function () { if (cible.getAttribute('data-valeur')) posee = true; }).observe(cible, { attributes: true });
      return { lire: function (r) { return { objet: r.objet, retiree: posee && !r.objet }; } };
    },
    aide: function (zone) {
      MEP.logiciel.puces(zone, ['Pour placer une étiquette, fais-la glisser jusqu’au cadre vide. Tu peux aussi la toucher, puis toucher le cadre.', 'Pour l’enlever, fais-la glisser vers la réserve, là où sont les autres étiquettes. Tu peux aussi la toucher, puis toucher la réserve.',
        'Si tu lâches une étiquette à côté, elle revient à sa place.', 'Le texte d’une étiquette peut changer un peu quand elle est posée, pour que la phrase soit correcte.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
