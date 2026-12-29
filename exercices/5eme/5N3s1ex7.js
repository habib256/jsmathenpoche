/*
 * 5N3s1ex7.js — « Opposé d’un nombre »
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
    id: '5N3s1ex7',
    titre: 'Opposé d’un nombre',
    essais: 1,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/5N3lire'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', signes: 'Tu as mal placé un signe ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const moins = alea.entier(0, 1) === 1;
      const n = numero < 3 ? MEP.nb(alea.entier(1, 51)) : numero < 5 ? MEP.nb(alea.entier(1, 5001)) : numero < 7 ? MEP.decimal(alea.entier(1, 5001), 3) : numero === 7 ? MEP.nb(0) : MEP.decimal(alea.entier(1, 90001), 3);
      return { n: n.texte(0, false), signe: moins ? '−' : numero < 6 ? '+' : '' };
    },
    oppose: function (q) { const n = MEP.nb(q.n); return q.signe === '−' ? n : n.oppose(); },
    verifier: function (q, r) { const code = MEP.lire5.verifier(r, exo.oppose(q)); return code === 'signe' ? 'faux' : code; },
    solution: function (q) { return MEP.lire5.saisir(exo.oppose(q)); },
    explication: function (q) {
      const n = MEP.nb(q.n), t = q.signe + n.texte();
      if (!n.signe()) return 'L’opposé de 0 est 0 : 0 = +0 = −0.';
      return 'Deux nombres opposés ont la même distance à zéro et des signes contraires. ' + t + ' est ' + (q.signe === '−' ? 'négatif, son opposé est positif : +' + n.texte() + ' (ou ' + n.texte() + ').' : 'positif, son opposé est négatif : −' + n.texte() + '.');
    },
    consigne: function (q) { return 'L’opposé du nombre ' + q.signe + MEP.nb(q.n).texte() + ' est le nombre {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890, +−'.split(''), max: 9 },
    exemples: function (q) {
      const n = exo.oppose(q), e = MEP.lire5.malEcrits(n).concat([[MEP.saisi(n.plus(1)), 'faux'], ['5,', 'ecriture']]);
      return n.signe() ? e.concat([[MEP.saisi(n.oppose()), 'faux']]) : e.concat([['−0', 'juste'], ['+0', 'juste']]);
    },
    regles: function (zone) { MEP.lire5.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Pour écrire l’opposé d’un nombre, on garde la même distance à zéro et on change le signe.'), h('ul', {}, [
        'L’opposé de +7 est −7.', 'L’opposé de −13 est +13, ou 13.', 'L’opposé de −0,015 est +0,015, ou 0,015.', 'Un nombre écrit sans signe est positif : l’opposé de 2,4 est −2,4.'
      ].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
