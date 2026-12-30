/*
 * 3N2s2ex2.js — « Carré d’une différence »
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
    id: '3N2s2ex2',
    titre: 'Carré d’une différence',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['un', 'zero']); },
    get messages() { return MEP.identites3N2.messages(['faux', 'perimetre', 'double', 'rectangles', 'non_developpee', 'non_reduite']); },
    tirer: function (numero) {
      const A = MEP.identites3N2.questionAire;
      const dev = 'a²−2ab+b²', faux = [['double', 'a²+b²'], ['rectangles', 'a²−b²']];
      if (numero === 1) return A('diff', 'Exprime, en fonction de $a$ et de $b$, l’aire du carré hachuré.', ['Aire', '{r}'], { genre: 'libre', attendue: '(a−b)²', pieges: [['perimetre', '4(a−b)']] }, ['Chaque côté du carré hachuré mesure $a−b$.', ['Aire', '(a−b)×(a−b)'], ['', '(a−b)²']], { perimetre: 'Tu as calculé le périmètre du carré hachuré !' }, { justes: [{ r: '(a−b)(a−b)' }, { r: dev }] });
      if (numero === 2) return A('deux', 'On place côte à côte un carré de côté $a$ et un carré de côté $b$. Exprime l’aire totale de la surface hachurée.', ['Aire', '{r}'], { genre: 'libre', attendue: 'a²+b²', pieges: [['perimetre', '4a+2b']] }, ['L’aire totale est la somme des aires des deux carrés.', ['Aire', 'a×a+b×b'], ['', 'a²+b²']], { perimetre: 'Tu as calculé le périmètre de la surface !' }, { justes: [{ r: 'a(a+b)−b(a−b)' }] });
      if (numero === 3) return A('coupe', 'Dans la surface précédente, d’aire $a²+b²$, on enlève deux rectangles blancs identiques, de côtés $a$ et $b$. Il reste le carré hachuré de la question 1. À partir de ces aires, écris l’aire du carré hachuré d’une autre façon, sans parenthèses.', [null, '(a−b)² = {r}'], { genre: 'dev', groupes: true, attendue: 'a²+b²−2ab', pieges: faux }, ['L’aire du carré hachuré est l’aire totale moins celles des deux rectangles.', [null, '(a−b)² = a²+b²−ab−ab'], [null, '(a−b)² = a²+b²−2ab']], { double: 'Tu as oublié d’enlever les deux rectangles !', rectangles: 'La surface hachurée est la surface totale privée de deux rectangles identiques !', non_developpee: 'Il faut exprimer l’aire du carré hachuré d’une autre façon, sans parenthèses !' }, { justes: [{ r: 'a²+b²−ab−ab' }, { r: 'a²+b²−2×a×b' }, { r: dev }, { r: '(a²+b²)−2ab' }], essais: [[{ r: '(a−b)²' }, 'non_developpee']] });
      if (numero === 4) return A('', 'Développe le produit $(a−b)(a−b)$. Il n’est pas demandé de réduire.', [null, '(a−b)(a−b) = {r}'], { genre: 'dev', attendue: dev, pieges: faux }, ['On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, avec son signe.', [null, '(a−b)(a−b) = a²−ab−ba+b²']], { double: 'Tu as oublié certains termes !', rectangles: 'Tu as oublié certains termes !' }, { justes: [{ r: 'a²−ab−ba+b²' }], essais: [[{ r: '(a−b)²' }, 'non_developpee']] });
      return A('', 'Donne l’expression développée et réduite de $(a−b)²$.', [null, '(a−b)² = {r}'], { genre: 'reduite', attendue: dev, pieges: faux }, ['Le carré d’un nombre est le produit de ce nombre par lui-même.', [null, '(a−b)² = (a−b)(a−b)'], [null, '(a−b)² = a²−ab−ba+b²'], [null, '(a−b)² = ' + dev]], { double: 'Tu as oublié un terme important !', rectangles: 'Tu as oublié un terme important !', non_reduite: 'Ton expression est correcte, mais elle n’est pas réduite !' }, { essais: [[{ r: 'a²−ab−ab+b²' }, 'non_reduite'], [{ r: '(a−b)²' }, 'non_developpee']] });
    },
    figure: function (q, zone) { MEP.identites3N2.dessinAire(q, zone); },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Aire d’un carré de côté $c$ : $c×c=c²$. Aire d’un rectangle de côtés $L$ et $l$ : $L×l$.', 'Repère d’abord la longueur du côté sur la figure : si on enlève une longueur $n$ à une longueur $m$, il reste $m−n$.', 'Quand on enlève des morceaux à une surface, on soustrait leurs aires à l’aire totale.', 'Pour développer, on multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, avec son signe :', [[null, '(m−n)(p−q) = mp−mq−np+nq']], 'Pour réduire, on regroupe les termes semblables : $−mn−nm=−2mn$.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
