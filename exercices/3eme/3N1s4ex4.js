/*
 * 3N1s4ex4.js — « Volumes, PGCD à trois »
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
    id: '3N1s4ex4',
    titre: 'Volumes, PGCD à trois',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    questions: 5,
    essais: 2,
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', diviseur: 'Faux ! Ton nombre est bien un diviseur commun, mais ce n’est pas le plus grand.' },
    // m = v × a, n = v × b, p = v × c ; v est le PGCD des trois nombres et u celui de m et n.
    preparer: function (alea) {
      const A = MEP.arithmetique3N1, e = alea.entier;
      let v, a, b, c;
      do { v = e(55, 99); a = e(10, 49); b = e(10, 49); c = e(10, 49); } while (A.divise(a, b) || A.pgcd(a, b) === 1 || A.pgcd(A.pgcd(a, b), c) !== 1 || A.euclide(a, b).length > 4 || c === a || c === b);
      return { v: v, u: v * A.pgcd(a, b), a: a, b: b, c: c, m: v * a, n: v * b, p: v * c };
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    attendu: function (q) {
      const B = { choix: [['oui', 'Oui'], ['non', 'Non']], boutons: true }, F = function (k) { return 'Nombre de fois dans R' + k; };
      return [{ g: [q.u, 'u'] }, { g: [q.v, 'v'] }, { d1: ['oui', q.v + ' divise-t-il ' + q.m, B], d2: ['oui', q.v + ' divise-t-il ' + q.n, B] }, { g: [q.v, 'Contenance de R4, en cm³'] }, { a: [q.a, F(1)], b: [q.b, F(2)], c: [q.c, F(3)] }][q.numero - 1];
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, m = q.m, n = q.n, p = q.p, u = q.u, v = q.v, R = 'Trois récipients R1, R2 et R3 ont des contenances respectives de ' + m + ' cm³, ' + n + ' cm³ et ' + p + ' cm³. ';
      if (q.numero === 3) return [A.p('On a trouvé v = ' + v + ', le PGCD de ' + u + ' et de ' + p + '.'), A.p(v + ' divise-t-il ' + m + ' ?'), champ('d1'), A.p(v + ' divise-t-il ' + n + ' ?'), champ('d2')];
      return A.ps([['Soit u le PGCD de ' + m + ' et de ' + n + '. Calcule u.', 'u = {g}'],
        ['On a trouvé u = PGCD(' + m + ' ; ' + n + ') = ' + u + '. Soit v le PGCD de ' + u + ' et de ' + p + '. Calcule v.', 'v = {g}'], null,
        ['On admet que ' + v + ' est le PGCD des trois nombres ' + m + ', ' + n + ' et ' + p + '.', R + 'Quelle doit être la plus grande contenance possible d’un récipient R4 avec lequel on peut remplir exactement les trois autres, en le versant toujours plein ?', 'Contenance du récipient R4 : {g} cm³'],
        [R + 'Le récipient R4 a une contenance de ' + v + ' cm³.', 'Combien de fois faut-il verser le contenu du récipient R4 dans chacun des récipients R1, R2 et R3 pour les remplir à ras bord ?', 'Dans le récipient R1 : {a}', 'Dans le récipient R2 : {b}', 'Dans le récipient R3 : {c}']][q.numero - 1], champ);
    },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    verifier: function (q, r) {
      const c = MEP.arithmetique3N1.juger(r, exo.attendu(q)).code, x = Number(r.g), l = q.numero === 1 ? [q.m, q.n] : q.numero === 2 ? [q.u, q.p] : [q.m, q.n, q.p];
      return c === 'faux' && x > 0 && l.every(function (y) { return y % x === 0; }) ? 'diviseur' : c;
    },
    fautes: function (q, r) { return MEP.arithmetique3N1.juger(r, exo.attendu(q)).fautes; },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    exemples: function (q) { return MEP.arithmetique3N1.exemples(exo.attendu(q)).concat(q.numero === 3 ? [[{ d1: 'oui', d2: 'non' }, 'faux']] : q.numero === 5 ? [] : [[{ g: '1' }, 'diviseur']]); },
    explication: function (q) {
      const A = MEP.arithmetique3N1, v = q.v, f = function (x) { return x + ' ÷ ' + v + ' = ' + x / v; };
      if (q.numero === 1) return A.parEuclide(q.m, q.n);
      if (q.numero === 2) return q.p === q.u ? A.ps(['Les deux nombres sont égaux : leur PGCD est ' + v + '.']) : A.parEuclide(q.u, q.p);
      return A.ps([null, null, [v + ' divise ' + q.u + ', et ' + q.u + ' divise ' + q.m + ' et ' + q.n + '. Donc ' + v + ' divise ' + q.m + ' et ' + q.n + '.', 'On vérifie : ' + f(q.m) + ' et ' + f(q.n) + '.', 'On admettra que ' + v + ' est le PGCD des trois nombres ' + q.m + ', ' + q.n + ' et ' + q.p + '.'],
        ['La contenance de R4 doit diviser ' + q.m + ', ' + q.n + ' et ' + q.p + '. La plus grande possible est leur PGCD : ' + v + ' cm³.'], [f(q.m) + ' ; ' + f(q.n) + ' ; ' + f(q.p) + '.']][q.numero - 1]);
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Le PGCD de trois nombres se calcule en deux étapes : on calcule le PGCD des deux premiers, puis le PGCD du résultat et du troisième.'),
        A.p('Exemple avec 84, 126 et 70 : PGCD(84 ; 126) = 42, puis PGCD(42 ; 70) = 14. Le PGCD des trois nombres est 14.'),
        A.p('Un récipient de 14 cm³ remplit exactement un récipient de 84 cm³ : on le verse 84 ÷ 14 = 6 fois.'),
        A.p('Si un nombre en divise un autre, et si celui-ci en divise un troisième, alors le premier divise le troisième.'));
      A.aideEuclide(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
