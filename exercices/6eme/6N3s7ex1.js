/*
 * 6N3s7ex1.js — « Troncature et arrondi »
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
    id: '6N3s7ex1',
    titre: 'Troncature et arrondi',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N3arrondi', 'operations-posees'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 6 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      tronque0: 'Tu as donné la troncature à l’unité !', tronque1: 'Tu as donné la troncature au dixième !', tronque2: 'Tu as donné la troncature au centième !', tronque3: 'Tu as donné la troncature au millième !',
      exces: 'Tu as donné la valeur approchée à l’unité par excès !',
      arrondi: 'Tu as donné l’arrondi !',
      faux: 'Faux !'
    },
    // Rangs demandés : le suivant de la question d'avant (dixième, centième, millième, dixième…).
    preparer: function (alea) {
      const suivant = function (r) { return r % 3 + 1; }, x = alea.entier(1, 2), y = alea.entier(1, 3), z = alea.entier(1, 3);
      return [x, suivant(x), 0, y, suivant(y), 0, z, suivant(z), suivant(suivant(z)), 0];
    },
    tirer: function (numero, alea, partie) { return Object.assign(exo.tirage(numero, alea, partie), { numero: numero }); },
    tirage: function (numero, alea, partie) {
      const A = MEP.arrondir, r = partie.serie[numero - 1];
      if (numero < 4) return { a: numero === 1 ? A.nombre(alea, 1000, 10000, [3, 4], r) : A.nombre(alea, 10000, 100000, numero === 2 ? [3, 4] : [2, 3], r), b: 1, rang: r, arrondi: !r };
      const place = Math.pow(10, 4 - Math.max(r, 1)); // le quotient posé garde au plus six chiffres
      const q = [
        function () { return A.quotient(alea, 1000, 5000, 1, 13, 5, [50, place], r); },
        function () { return A.quotient(alea, 1000, 10000, 1, 21, 6, [100, place], r); },
        function () { return A.quotient(alea, 1000, 10000, 1, 11, 4, [50, 1000], r); },
        function () { return A.quotient(alea, 100, 1000, 1, 13, 5, [50, 1000], r); },
        function () { return A.quotient(alea, 100, 1000, 1, 21, 6, [100, 1000], r); },
        function () { return A.quotient(alea, 1000, 10000, 1, 21, 6, [100, 10000], r); },
        function () { return A.quotient(alea, 1000, 10000, 1, 21, 6, [100, 10000], r); }
      ][numero - 4]();
      q.arrondi = !r;
      q.posee = numero < 7;
      return q;
    },
    verifier: function (q, reponse) {
      const A = MEP.arrondir, lu = A.lire(reponse, q.rang), v = lu.valeur;
      if (lu.code) return lu.code;
      if (v.egale(A.valeur(q, q.rang, q.arrondi))) return 'juste';
      for (let k = 0; k < 4; k++) if (v.egale(A.valeur(q, k, false))) return 'tronque' + k;
      if (q.arrondi) return v.egale(A.valeur(q, 0, false).plus(1)) ? 'exces' : 'faux';
      return v.egale(A.valeur(q, q.rang, true)) ? 'arrondi' : 'faux';
    },
    solution: function (q) { return MEP.arrondir.ecrire(MEP.arrondir.valeur(q, q.rang, q.arrondi), q.rang); },
    explication: function (q) { return MEP.arrondir[q.arrondi ? 'expliquerArrondi' : 'expliquerTroncature'](q); },
    consigne: function (q, champ) {
      const h = MEP.html, A = MEP.arrondir;
      return [h('p', {}, [q.arrondi ? 'L’' : 'La ', h('strong', {}, (q.arrondi ? 'arrondi ' : 'troncature ') + A.AU[q.rang]), ' ' + A.nom(q) + ' est ' + (q.arrondi ? 'égal' : 'égale') + ' à : ', champ('reponse')])]
        .concat(q.b > 1 && !q.posee ? h('p', {}, 'Utilise la calculatrice pour calculer ce quotient.') : []);
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10 },
    figure: function (q, zone) {
      const A = MEP.arrondir;
      zone.append(q.posee ? A.division(q, q.rang + 1 + (q.arrondi ? 1 : 0)) : MEP.html('p', { style: 'margin:14px;text-align:center;font-size:34px' }, A.ecriture(q)));
    },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    exemples: function (q) {
      const A = MEP.arrondir, bon = A.valeur(q, q.rang, q.arrondi), e = [[',5', 'ecriture'], [A.ecrire(bon, q.rang + 1), 'zeros'], [MEP.saisi(bon), 'juste'], [MEP.saisi(bon.plus(7)), 'faux']];
      for (let k = 0; k < 4; k++) { const t = A.valeur(q, k, false); if (!t.egale(bon)) e.push([MEP.saisi(t)]); }
      const autre = A.valeur(q, 0, false).plus(1), arrondi = A.valeur(q, q.rang, true);
      if (q.arrondi && !autre.egale(bon)) e.push([MEP.saisi(autre), 'exces']);
      if (!q.arrondi && !arrondi.egale(bon)) e.push([MEP.saisi(arrondi), 'arrondi']);
      return e;
    },
    aide: function (zone) { MEP.arrondir.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
