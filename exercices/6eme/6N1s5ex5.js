/*
 * 6N1s5ex5.js — « Encadrement d'un nombre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = 'ABCDEFGHIJ';
  const c = function (alea) { return alea.entier(1, 9); }, peut = function (alea, n) { return alea.entier(0, 1) * n; };
  // Par question : [rang de la première grande graduation, fonction qui renvoie [debut, ecart], décimales].
  const TIRAGES = [
    [2, function (a) { return [c(a) * 10, 10]; }, 0],
    [2, function (a) { const p = a.un([10, 100]); return [a.entier(1, 99) * p, p]; }, 0],
    [6, function (a) { return [c(a), 1]; }, 0],
    [6, function (a) { return [peut(a, c(a)) * 10 + c(a), 1]; }, 0],
    [2, function (a) { return [a.entier(1, 99), 1]; }, 1],
    [2, function (a) { return [c(a), 1]; }, 1],
    [2, function (a) { return [c(a) * 100 + peut(a, c(a)) * 10, 1]; }, 1],
    [6, function (a) { return [a.entier(1, 99) * 10 - 1, 1]; }, 1],
    [6, function (a) { return [peut(a, c(a)) * 1000 + c(a) * 100, 1]; }, 2],
    [6, function (a) { return [peut(a, c(a)) * 100 + c(a) * 10 - 1, 1]; }, 2]
  ];

  const exo = {
    id: '6N1s5ex5',
    titre: 'Encadrement d’un nombre',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'droite-graduee', 'exercices/communs/6N1droite'],
    remarques: { vide: 'Il faut compléter les deux zones !', incomplet: 'Réponse incomplète !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      principales: 'Il ne faut pas se limiter aux graduations principales !',
      ordre: 'Respecte l’ordre des nombres !',
      deux: 'Tu n’as pas utilisé les deux bonnes graduations consécutives !',
      faux: 'Un des deux nombres est faux !'
    },
    // pos : petite graduation juste avant le point ; huitiemes : sa place entre les deux graduations, assez loin de chacune.
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], g = t[1](alea);
      return { nom: NOMS[numero - 1], decalage: t[0], pos: alea.entier(-t[0], 15 - t[0]), huitiemes: alea.entier(2, 6), debut: MEP.decimal(g[0], t[2]).texte(0, false), ecart: MEP.decimal(g[1], t[2]).texte(0, false) };
    },
    bornes: function (q) { return [MEP.droites.valeur(q, q.pos), MEP.droites.valeur(q, q.pos + 1)]; },
    grandes: function (q) { const d = Math.floor(q.pos / 10) * 10; return [MEP.droites.valeur(q, d), MEP.droites.valeur(q, d + 10)]; },
    verifier: function (q, r) {
      const a = MEP.decimaux.lire(r.avant), b = MEP.decimaux.lire(r.apres), codes = [a.code, b.code];
      if (codes.indexOf('vide') >= 0) return a.code === b.code ? 'vide' : 'incomplet';
      if (codes.indexOf('ecriture') >= 0) return 'ecriture';
      if (codes.indexOf('zeros') >= 0) return 'zeros';
      const memes = function (l) { return a.valeur.egale(l[0]) && b.valeur.egale(l[1]); }, s = exo.bornes(q);
      if (memes(s)) return 'juste';
      if (memes(exo.grandes(q))) return 'principales';
      if (a.valeur.compare(b.valeur) > 0) return 'ordre';
      return a.valeur.egale(s[0]) || b.valeur.egale(s[1]) ? 'faux' : 'deux';
    },
    solution: function (q) { const s = exo.bornes(q); return { avant: MEP.saisi(s[0]), apres: MEP.saisi(s[1]) }; },
    explication: function (q) {
      const D = MEP.droites, s = exo.bornes(q);
      return 'De ' + D.valeur(q, 0).texte() + ' à ' + D.valeur(q, 10).texte() + ', il y a 10 petits intervalles : chacun vaut ' + D.pas(q).texte() + '. ' + q.nom + ' est entre les graduations ' + s[0].texte() + ' et ' + s[1].texte() + '.';
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Encadre l’abscisse x du point ' + q.nom + ' en utilisant deux graduations consécutives.'), h('p', {}, [champ('avant'), ' < x < ', champ('apres')])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10, champs: { avant: { etiquette: 'Nombre plus petit que x' }, apres: { etiquette: 'Nombre plus grand que x' } } },
    figure: function (q, zone) {
      const D = MEP.droites, grandes = {};
      [0, 10].forEach(function (p) { grandes[p + q.decalage] = D.valeur(q, p).texte(); });
      MEP.dessinerDroite(zone, { graduations: 16, grandes: grandes, fixes: [{ rang: q.pos + q.decalage + q.huitiemes / 8, nom: q.nom }] });
    },
    exemples: function (q) {
      const s = exo.solution(q), D = MEP.droites, g = exo.grandes(q).map(MEP.saisi), loin = [q.pos + 2, q.pos + 3].map(function (p) { return MEP.saisi(D.valeur(q, p)); });
      const e = [[{ avant: s.avant, apres: '' }, 'incomplet'], [{ avant: s.apres, apres: s.avant }, 'ordre'], [{ avant: g[0], apres: g[1] }, 'principales'], [{ avant: loin[0], apres: loin[1] }, 'deux'], [{ avant: s.avant, apres: loin[0] }, 'faux']];
      return e.concat(MEP.decimaux.malEcrits(exo.bornes(q)[0]).map(function (m) { return [{ avant: m[0], apres: s.apres }, m[1]]; }));
    },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Exemple : encadrer l’abscisse x du point K.'));
      MEP.dessinerDroite(zone, { graduations: 16, grandes: { 3: '140', 13: '141' }, fixes: [{ rang: 9.5, nom: 'K' }] }).svg.setAttribute('class', 'schema');
      zone.append(h('ol', {}, [
        'Entre 140 et 141, l’écart est de 1. Il est partagé en 10 parts égales : une petite graduation vaut 0,1.',
        'K est entre la sixième et la septième petite graduation après 140.',
        'On calcule leurs abscisses : 140 + 6 × 0,1 = 140,6 et 140 + 7 × 0,1 = 140,7.',
        'On écrit le plus petit à gauche : 140,6 < x < 140,7.'
      ].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
