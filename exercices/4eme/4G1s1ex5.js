/*
 * 4G1s1ex5.js — « Retrouver un nombre d’après son carré »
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
    id: '4G1s1ex5',
    titre: 'Retrouver un nombre d’après son carré',
    essais: 2,
    modules: ['nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    remarques: { vide: 'Il faut compléter les égalités !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !', moitie: 'Attention, calculer la racine carrée, ce n’est pas diviser par 2 !' },
    // En dixièmes : n de 2 à 9, puis de 10 à 20, de 21 à 30, et un nombre décimal jusqu'à 10. Dix nombres différents.
    preparer: function (alea) {
      const l = [];
      while (l.length < 10) {
        const i = l.length, n = i < 2 ? 10 * alea.entier(2, 9) : i < 5 ? 10 * alea.entier(10, 20) : i < 7 ? 10 * alea.entier(21, 30) : alea.entier(1, 100);
        if (l.indexOf(n) < 0) l.push(n);
      }
      return l;
    },
    tirer: function (numero, alea, partie) { return { n: partie.serie[numero - 1] }; },
    nombre: function (q) { return MEP.decimal(q.n, 1); },
    carre: function (q) { return MEP.decimal(q.n * q.n, 2); },
    fautes: function (q, r) {
      const v = function (n) { return MEP.lireNombre(r[n]).valeur; };
      return ['carre', 'n'].filter(function (n) { return !(v(n) && v(n).egale(exo[n === 'n' ? 'nombre' : 'carre'](q))); });
    },
    verifier: function (q, r) {
      if (!r.carre && !r.n) return 'vide';
      if (!r.carre || !r.n) return 'incomplet';
      const n = MEP.lireNombre(r.n).valeur;
      if (!n || !MEP.lireNombre(r.carre).valeur) return 'ecriture';
      const f = exo.fautes(q, r);
      return !f.length ? 'juste' : f.indexOf('n') >= 0 && n.plus(n).egale(exo.carre(q)) ? 'moitie' : f.length > 1 ? 'deux' : 'une';
    },
    solution: function (q) { return { carre: MEP.saisi(exo.carre(q)), n: MEP.saisi(exo.nombre(q)) }; },
    exemples: function (q) {
      const s = exo.solution(q), l = [[{ carre: s.carre, n: '' }, 'incomplet'], [{ carre: s.carre, n: ',' }, 'ecriture'], [{ carre: '3', n: '99' }, 'deux']];
      if (q.n !== 20) l.push([{ carre: s.carre, n: MEP.saisi(MEP.decimal(5 * q.n * q.n, 3)) }, 'moitie']);
      return l;
    },
    explication: function (q) { const n = exo.nombre(q).texte(); return 'n est la racine carrée de ' + exo.carre(q).texte() + '. On vérifie : ' + n + ' × ' + n + ' = ' + exo.carre(q).texte() + '.'; },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Détermine, à l’aide de la calculatrice ou du calcul mental, le nombre positif n qui vérifie : n² = ' + exo.carre(q).texte() + '.'),
        MEP.g41.ligne('On note : n = √ {carre}', champ), MEP.g41.ligne('n = {n}', champ)];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, champs: { carre: { etiquette: 'Nombre sous la racine carrée' }, n: { etiquette: 'Valeur de n' } } },
    aide: function (zone) {
      ['Le nombre positif dont le carré est 1 600 s’appelle la racine carrée de 1 600. Il se note √1 600.', '40 × 40 = 1 600, donc √1 600 = 40.', 'Sur la calculatrice, tape √, puis le nombre, puis =.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
