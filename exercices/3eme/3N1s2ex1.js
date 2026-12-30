/*
 * 3N1s2ex1.js — « Découverte »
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
    id: '3N1s2ex1',
    titre: 'Découverte',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ta liste est mal écrite : sépare les nombres par un point-virgule !', zeros: 'Supprime les zéros inutiles !', ordre: 'Écris les nombres dans l’ordre croissant !', double: 'Un nombre est écrit plusieurs fois !' },
    messages: { faux: 'Faux !', manque: 'Faux ! Il manque des nombres dans ta liste !', trop: 'Faux ! Il y a des nombres en trop dans ta liste !' },
    tirer: function (numero, alea, partie) {
      if (numero > 2) return { numero: numero, l: numero === 5 ? alea.melange(['oui', 'infinie', 'non']) : [] };
      const A = MEP.arithmetique3N1;
      let n, m, c;
      do { n = A.produitPremiers(alea); m = A.produitPremiers(alea); c = A.diviseurs(A.pgcd(n, m)); }
      while (n <= 99 || m <= 99 || A.divise(n, m) || A.diviseurs(n).length >= 20 || A.diviseurs(m).length >= 20 || c.join(';').length < 6 || partie.precedentes.some(function (q) { return q.n === n || q.m === m; }));
      return { numero: numero, n: n, m: m, c: c };
    },
    attendu: function (q) {
      const o = {};
      if (q.numero === 1) o.liste = [q.c, 'Diviseurs communs'];
      else if (q.numero === 2) o.g = [q.c[q.c.length - 1], 'Plus grand diviseur commun'];
      else {
        o.d = ['1', 'Un diviseur', { max: 2, touches: MEP.arithmetique3N1.CHIFFRES.concat(q.numero === 3 ? ['a'] : ['a', 'b']) }];
        o.f = ['fini', 'Nombre de diviseurs', { choix: [['fini', 'un nombre fini'], ['infini', 'un nombre infini']], boutons: true }];
      }
      return o;
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, D = function (n) { return A.liste(A.diviseurs(n)) + '.'; }, n = q.n, m = q.m;
      if (q.numero === 1) return A.ps(['Diviseurs de ' + n + ' : ' + D(n), 'Diviseurs de ' + m + ' : ' + D(m), 'Écris, dans l’ordre croissant, tous les diviseurs communs à ' + n + ' et à ' + m + ', séparés par un point-virgule :', '{liste}'], champ);
      if (q.numero === 2) return A.ps(['Diviseurs communs à ' + n + ' et à ' + m + ' : ' + A.liste(q.c) + '.', 'Quel est le plus grand diviseur commun à ' + n + ' et à ' + m + ' ? {g}'], champ);
      if (q.numero === 3) return A.ps(['a est un nombre entier strictement positif. On remarque que a = a × 1 et qu’un diviseur de a est forcément un entier inférieur ou égal à a.', 'Cite au moins un diviseur du nombre a : {d}', 'Le nombre a possède :'], champ).concat([champ('f'), A.p('de diviseurs.')]);
      if (q.numero === 4) return A.ps(['a et b sont deux nombres entiers strictement positifs. On ne sait rien d’autre sur ces nombres.', 'Cite un nombre qui est toujours un diviseur commun à a et à b : {d}', 'Les nombres a et b possèdent :'], champ).concat([champ('f'), A.p('de diviseurs communs.')]);
      return [A.p('Quelle phrase est vraie ?'), champ('reponse')];
    },
    PHRASES: { oui: 'Dans une liste finie de nombres entiers, on peut trouver le plus grand élément.', infinie: 'Dans une liste infinie de nombres entiers positifs, on peut toujours trouver le plus grand élément.', non: 'Dans une liste finie de nombres entiers, on ne peut pas toujours trouver le plus grand élément.' },
    saisie: function (q) { return q.numero === 5 ? { type: 'choix', choix: q.l.map(function (c) { return [c, exo.PHRASES[c]]; }) } : MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    juger: function (q, r) {
      const o = Object.assign({}, r);
      if (/^0\d/.test(o.d)) return { code: 'zeros', fautes: [] };
      if (q.numero === 3 && o.d === 'a') o.d = '1'; // a est un diviseur de a
      return MEP.arithmetique3N1.juger(o, exo.attendu(q));
    },
    verifier: function (q, r) { return q.numero === 5 ? !r ? 'vide' : r === 'oui' ? 'juste' : 'faux' : exo.juger(q, r).code; },
    fautes: function (q, r) { return q.numero === 5 ? [] : exo.juger(q, r).fautes; },
    solution: function (q) { return q.numero === 5 ? 'oui' : MEP.arithmetique3N1.solution(exo.attendu(q)); },
    autresJustes: function (q) { return q.numero === 1 ? MEP.arithmetique3N1.autresListes(exo.attendu(q)) : q.numero === 3 ? [{ d: 'a', f: 'fini' }] : []; },
    exemples: function (q) {
      if (q.numero === 5) return [['non', 'faux'], ['infinie', 'faux']];
      return MEP.arithmetique3N1.exemples(exo.attendu(q)).concat(q.numero > 2 ? [[{ d: '1', f: 'infini' }, 'faux'], [{ d: '01', f: 'fini' }, 'zeros']] : [], q.numero === 4 ? [[{ d: 'a', f: 'fini' }, 'faux']] : []);
    },
    explication: function (q) {
      const A = MEP.arithmetique3N1, g = q.c && q.c[q.c.length - 1];
      return A.ps(q.numero === 1 ? ['Les nombres écrits dans les deux listes sont : ' + A.liste(q.c) + '.']
        : q.numero === 2 ? ['Le plus grand des diviseurs communs est ' + g + '. On dit que ' + g + ' est le PGCD (plus grand commun diviseur) de ' + q.n + ' et de ' + q.m + ' et on note : PGCD(' + q.n + ' ; ' + q.m + ') = ' + g + '.']
          : q.numero === 3 ? ['a = a × 1, donc 1 et a sont des diviseurs de a.', 'Les diviseurs de a sont des entiers compris entre 1 et a : il y en a un nombre fini.']
            : q.numero === 4 ? ['1 divise tous les nombres entiers : c’est toujours un diviseur commun à a et à b. Le nombre a, lui, ne divise pas toujours b.', 'a possède un nombre fini de diviseurs, donc a et b possèdent un nombre fini de diviseurs communs.']
              : ['Dans une liste finie de nombres entiers, on peut trouver le plus grand élément. Une liste infinie d’entiers positifs, comme 0 ; 1 ; 2 ; 3…, n’en a pas.', 'Le plus grand élément de la liste des diviseurs communs à a et à b s’appelle le PGCD de a et de b. On le note PGCD(a ; b).']);
    },
    toujoursExpliquer: function (q) { return q.numero > 1; }, // comme l'original
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Exemple : les diviseurs de 28 sont 1 ; 2 ; 4 ; 7 ; 14 ; 28 et les diviseurs de 98 sont 1 ; 2 ; 7 ; 14 ; 49 ; 98.'),
        A.p('Les diviseurs communs sont les nombres présents dans les deux listes : 1 ; 2 ; 7 ; 14. Le plus grand est 14.'),
        A.p('Une liste est finie quand on peut écrire tous ses éléments, du premier au dernier. Elle est infinie quand elle ne s’arrête jamais, comme celle des nombres pairs.'),
        A.p('Pour réfléchir sur une lettre, essaie avec plusieurs nombres : par quels nombres peut-on toujours diviser ?'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
