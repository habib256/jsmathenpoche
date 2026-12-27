/*
 * 6N3s7ex2.js — « Troncature et arrondi (bis) »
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
    id: '6N3s7ex2',
    titre: 'Troncature et arrondi (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N3arrondi'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut compléter les deux réponses !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      confusion: 'Tu confonds « troncature » et « arrondi » !',
      rang0: 'Tu as donné la troncature et l’arrondi à l’unité !', rang1: 'Tu as donné la troncature et l’arrondi au dixième !',
      rang2: 'Tu as donné la troncature et l’arrondi au centième !', rang3: 'Tu as donné la troncature et l’arrondi au millième !',
      arrondi: 'Ta valeur arrondie est fausse !', troncature: 'Ta troncature est fausse !', faux: 'Faux !'
    },
    // Questions 1 à 6 : deux rangs voisins, dans un ordre au hasard. Ensuite, le rang suivant de la question d'avant.
    preparer: function (alea) {
      const suivant = function (r) { return r % 3 + 1; }, x = alea.entier(1, 3);
      return alea.melange([0, 1]).concat(alea.melange([1, 2]), alea.melange([2, 3]), [x, suivant(x), suivant(suivant(x)), alea.entier(0, 2)]);
    },
    tirer: function (numero, alea, partie) {
      const A = MEP.arrondir, r = partie.serie[numero - 1];
      let a, c;
      if (numero < 3) a = A.nombre(alea, 1000, 10000, [2, 3], r);
      else if (numero < 5) a = A.nombre(alea, 10000, 100000, [3, 4], r);
      else if (numero < 8) a = A.nombre(alea, 10000, 100000, [4, 5], r);
      else if (numero === 10) a = A.nombre(alea, 100000, 1000000, [4, 5], r);
      else do { a = A.nombre(alea, 10000, 100000, [4, 5], r); c = a.split(',')[1]; } while (c[r - 1] !== '9' || c[r] < '4'); // un 9 au rang demandé
      return { a: a, b: 1, rang: r };
    },
    verifier: function (q, reponse) {
      const A = MEP.arrondir, t = A.lire(reponse.troncature, q.rang), a = A.lire(reponse.arrondi, q.rang);
      if (t.code === 'vide' || a.code === 'vide') return t.code === a.code ? 'vide' : 'incomplet';
      if (t.code || a.code) return t.code === 'ecriture' ? t.code : a.code || t.code;
      const T = A.valeur(q, q.rang, false), R = A.valeur(q, q.rang, true), bonT = t.valeur.egale(T), bonA = a.valeur.egale(R);
      if (bonT && bonA) return 'juste';
      if (t.valeur.egale(R) && a.valeur.egale(T)) return 'confusion';
      for (let k = 0; k < 4; k++) if (k !== q.rang && t.valeur.egale(A.valeur(q, k, false)) && a.valeur.egale(A.valeur(q, k, true))) return 'rang' + k;
      return bonT ? 'arrondi' : bonA ? 'troncature' : 'faux';
    },
    fautes: function (q, reponse) {
      return ['troncature', 'arrondi'].filter(function (n) { const lu = MEP.arrondir.lire(reponse[n], q.rang); return !lu.valeur || !lu.valeur.egale(MEP.arrondir.valeur(q, q.rang, n === 'arrondi')); });
    },
    solution: function (q) { const A = MEP.arrondir; return { troncature: A.ecrire(A.valeur(q, q.rang, false), q.rang), arrondi: A.ecrire(A.valeur(q, q.rang, true), q.rang) }; },
    explication: function (q) { return [MEP.html('p', {}, MEP.arrondir.expliquerTroncature(q)), MEP.html('p', {}, MEP.arrondir.expliquerArrondi(q))]; },
    consigne: function (q, champ) {
      const h = MEP.html, au = MEP.arrondir.AU[q.rang];
      return [h('p', {}, ['Donne la troncature et l’arrondi ', h('strong', {}, au), ' du nombre ', h('strong', {}, MEP.nb(q.a).texte()), '.']),
        h('p', {}, ['La troncature ' + au + ' est égale à : ', champ('troncature')]), h('p', {}, ['L’arrondi ' + au + ' est égal à : ', champ('arrondi')])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10, champs: { troncature: { etiquette: 'Troncature' }, arrondi: { etiquette: 'Arrondi' } } },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    exemples: function (q) {
      const A = MEP.arrondir, s = exo.solution(q), T = A.valeur(q, q.rang, false), R = A.valeur(q, q.rang, true), n = MEP.saisi;
      const e = [[{ troncature: n(T), arrondi: n(R) }, 'juste'], [{ troncature: s.troncature, arrondi: '' }, 'incomplet'], [{ troncature: ',5', arrondi: s.arrondi }, 'ecriture'],
        [{ troncature: s.troncature, arrondi: n(R.plus(8)) }, 'arrondi'], [{ troncature: n(T.plus(8)), arrondi: s.arrondi }, 'troncature'], [{ troncature: n(T.plus(8)), arrondi: n(R.plus(8)) }, 'faux'],
        [{ troncature: T.texte(q.rang + 1, false), arrondi: s.arrondi }, 'zeros']];
      if (!T.egale(R)) e.push([{ troncature: s.arrondi, arrondi: s.troncature }, 'confusion']);
      for (let k = 0; k < 4; k++) {
        const t = A.valeur(q, k, false), a = A.valeur(q, k, true);
        if (k !== q.rang && !(t.egale(T) && a.egale(R)) && !(t.egale(R) && a.egale(T))) e.push([{ troncature: n(t), arrondi: n(a) }]);
      }
      return e;
    },
    aide: function (zone) { MEP.arrondir.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
