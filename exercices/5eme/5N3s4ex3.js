/*
 * 5N3s4ex3.js — « Avec les abscisses »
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
    id: '5N3s4ex3',
    titre: 'Avec les abscisses',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'droite-graduee', 'exercices/communs/6N1droite', 'exercices/communs/5N3placer', 'exercices/communs/5N3lire'],
    remarques: { vide: 'Il faut compléter les deux cases !', incomplet: 'Réponse incomplète !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', signes: 'Un signe est mal placé ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !' },
    tirer: function (numero, alea) { return MEP.lire5.tirer(numero, alea, 'comparer'); },
    places: function (q) { // le point de gauche d'abord : [{ nom, pos }, { nom, pos }]
      const l = [{ nom: q.nom, pos: q.pos }, { nom: q.nom2, pos: q.pos2 }];
      return q.pos < q.pos2 ? l : l.reverse();
    },
    valeurs: function (q) { return exo.places(q).map(function (p) { return MEP.droites.valeur(q, p.pos); }); },
    verifier: function (q, r) { return MEP.lire5.verifierDeux([r.petit, r.grand], exo.valeurs(q), true); },
    solution: function (q) { const v = exo.valeurs(q); return { petit: MEP.lire5.saisir(v[0]), grand: MEP.lire5.saisir(v[1]) }; },
    explication: function (q) {
      const D = MEP.droites, v = exo.valeurs(q), p = exo.places(q);
      return 'De ' + MEP.lire5.signer(D.valeur(q, 0)) + ' à ' + MEP.lire5.signer(D.valeur(q, 10)) + ', il y a 10 petits intervalles : chacun vaut ' + MEP.nb(q.ecart).texte() + ' ÷ 10 = ' + D.pas(q).texte() +
        '. L’abscisse de ' + p[0].nom + ' est ' + MEP.lire5.signer(v[0]) + ' et celle de ' + p[1].nom + ' est ' + MEP.lire5.signer(v[1]) + '. ' + p[0].nom + ' est à gauche de ' + p[1].nom + ', donc ' + MEP.lire5.signer(v[0]) + '\xa0<\xa0' + MEP.lire5.signer(v[1]) + '.';
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Observe bien la position des points ' + q.nom + ' et ' + q.nom2 + ', puis compare leurs abscisses.'), h('p', { 'class': 'bilan' }, [champ('petit'), ' < ', champ('grand')])];
    },
    saisie: { type: 'champs', touches: '1234567890, +−'.split(''), max: 9, champs: { petit: { etiquette: 'Abscisse la plus petite' }, grand: { etiquette: 'Abscisse la plus grande' } } },
    figure: function (q, zone) { MEP.dessinerDroite(zone, MEP.lire5.dessin(q)); },
    exemples: function (q) {
      const s = exo.solution(q), v = exo.valeurs(q), loin = MEP.lire5.saisir(v[1].plus(1));
      return [[{ petit: s.petit, grand: '' }, 'incomplet'], [{ petit: s.grand, grand: s.petit }, 'deux'], [{ petit: s.petit, grand: loin }, 'une'], [{ petit: MEP.saisi(v[0]), grand: MEP.saisi(v[1]) }, 'juste']]
        .concat(MEP.lire5.malEcrits(v[0]).map(function (m) { return [{ petit: m[0], grand: s.grand }, m[1]]; }), [[{ petit: s.petit, grand: '5,' }, 'ecriture']]);
    },
    regles: function (zone) { MEP.lire5.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Exemple : comparer les abscisses de Y et de T.'));
      MEP.dessinerDroite(zone, { graduations: 28, grandes: { 2: '−30', 12: '−25', 22: '−20' }, fixes: [{ rang: 7, nom: 'Y' }, { rang: 25, nom: 'T' }] }).svg.setAttribute('class', 'schema');
      zone.append(h('ol', {}, [
        'Il y a 5 unités entre deux grandes graduations, partagées en 10 : une petite graduation vaut 0,5.',
        'Pour Y : on part de −25 et on va vers la gauche : −25,5 ; −26 ; −26,5 ; −27 ; −27,5. L’abscisse de Y est −27,5.',
        'Pour T : on part de −20 et on va vers la droite : −19,5 ; −19 ; −18,5. L’abscisse de T est −18,5.',
        'Le nombre le plus petit est l’abscisse du point le plus à gauche : −27,5 < −18,5.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, 'Attention : l’écart entre deux grandes graduations n’est pas toujours le même. Regarde bien les nombres écrits !'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
