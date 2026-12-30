/*
 * 3N2s2ex3.js — « Produit de la somme par la différence »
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
    id: '3N2s2ex3',
    titre: 'Produit de la somme par la différence',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['un', 'zero']); },
    get messages() { return MEP.identites3N2.messages(['faux', 'perimetre', 'parentheses', 'autre_signe', 'recopie', 'inattendue', 'non_developpee', 'non_reduite']); },
    tirer: function (numero) {
      const A = MEP.identites3N2.questionAire;
      const dev = 'a²−b²', produit = '(a+b)(a−b)';
      if (numero === 1) return A('equerre', 'On enlève un carré de côté $b$ à un carré de côté $a$. Exprime, en fonction de $a$ et de $b$, l’aire de la partie hachurée.', ['Aire', '{r}'], { genre: 'libre', attendue: dev, pieges: [['perimetre', '4a']] }, ['On soustrait l’aire du petit carré à l’aire du grand carré.', ['Aire', dev]], { perimetre: 'Tu as calculé le périmètre de la partie hachurée !' }, { justes: [{ r: 'a×a−b×b' }, { r: 'a(a−b)+b(a−b)' }, { r: '(a−b)²+2b(a−b)' }] });
      if (numero === 2) return A('trapezes', 'La partie hachurée est formée de deux trapèzes identiques : leurs bases mesurent $a$ et $b$, leur hauteur mesure $a−b$. Exprime l’aire d’un trapèze. Rappel : l’aire d’un trapèze est la moitié du produit de la somme des bases par la hauteur.', ['Aire', '{r}'], { genre: 'libre', attendue: '((a+b)(a−b))/2', pieges: [['parentheses', 'a+(b(a−b))/2'], ['parentheses', 'a−(b(a+b))/2'], ['parentheses', 'a²−(b²)/2'], ['parentheses', 'a+b(a−b)']] }, ['La somme des bases est $a+b$ et la hauteur est $a−b$.', ['Aire', '((a+b)×(a−b))/2']], { parentheses: 'Il manque des parenthèses !' }, { justes: [{ r: '(a²−b²)/2' }, { r: '(a+b)/2×(a−b)' }], avec: ['/'] });
      if (numero === 3) return A('trapezes', 'L’aire de la partie hachurée est égale à $a²−b²$. C’est aussi deux fois l’aire d’un trapèze. Complète l’égalité avec un produit.', [null, 'a²−b² = {r}'], { genre: 'libre', attendue: produit, autre: 'recopie', pieges: [['parentheses', 'a+b(a−b)'], ['parentheses', 'a−b(a+b)']] }, ['L’aire de la partie hachurée est égale à deux fois l’aire d’un trapèze.', [null, 'a²−b² = 2×((a+b)(a−b))/2'], [null, 'a²−b² = ' + produit]], { parentheses: 'Attention aux parenthèses !', recopie: 'L’aire de la partie hachurée est égale à deux fois l’aire d’un trapèze : écris-la avec un produit !', inattendue: 'Cette expression est juste, mais ce n’est pas le produit attendu !' },
        { avec: ['/'], justes: [{ r: '(a−b)(a+b)' }, { r: '2×((a+b)(a−b))/2' }, { r: '(2(a+b)(a−b))/2' }, { r: '(a−b)×(b+a)' }], essais: [[{ r: 'a²−b²' }, 'recopie'], [{ r: 'a(a−b)+b(a−b)' }, 'inattendue'], [{ r: '2×(a²−b²)/2' }, 'inattendue']] });
      if (numero === 4) return A('', 'Développe le produit $(a−b)(a+b)$. Il n’est pas demandé de réduire.', [null, '(a−b)(a+b) = {r}'], { genre: 'dev', attendue: dev, pieges: [['autre_signe', 'a²+b²'], ['autre_signe', 'a²−2ab+b²'], ['autre_signe', 'a²−2ab−b²']] }, ['On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, avec son signe.', [null, '(a−b)(a+b) = a²+ab−ba−b²']], { autre_signe: 'Attention aux signes des produits !' }, { justes: [{ r: 'a²+ab−ba−b²' }], essais: [[{ r: '(a+b)(a−b)' }, 'non_developpee']] });
      return A('', 'Donne l’expression développée et réduite de $(a+b)(a−b)$.', [null, '(a+b)(a−b) = {r}'], { genre: 'reduite', attendue: dev, pieges: [['autre_signe', 'a²+b²'], ['autre_signe', 'a²−2ab+b²']] }, ['On développe, puis on réduit : les termes $ab$ et $−ab$ s’annulent.', [null, '(a+b)(a−b) = a²−ab+ba−b²'], [null, '(a+b)(a−b) = ' + dev]], { autre_signe: 'Attention aux signes des produits !', non_reduite: 'Ton expression est correcte, mais elle n’est pas réduite !' }, { essais: [[{ r: 'a²+ab−ab−b²' }, 'non_reduite'], [{ r: '(a−b)(a+b)' }, 'non_developpee']] });
    },
    figure: function (q, zone) { MEP.identites3N2.dessinAire(q, zone); },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Aire d’un carré de côté $c$ : $c×c=c²$. Quand on enlève un morceau à une surface, on soustrait son aire.', 'Pour écrire l’aire d’un trapèze, remplace chaque longueur par son expression. Si cette expression est une somme ou une différence, garde des parenthèses : avec des bases $m$ et $n$ et une hauteur $m−1$, l’aire est $((m+n)(m−1))/2$.', 'Pour développer, on multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, avec son signe :', [[null, '(m−n)(p+q) = mp+mq−np−nq']], 'Deux termes opposés s’annulent : $mn−nm=0$.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
