/*
 * 3N2s2ex1.js — « Carré d’une somme »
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
    id: '3N2s2ex1',
    titre: 'Carré d’une somme',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['un', 'zero']); },
    get messages() { return MEP.identites3N2.messages(['faux', 'perimetre', 'double', 'non_developpee', 'non_reduite']); },
    tirer: function (numero) {
      const A = MEP.identites3N2.questionAire;
      const dev = 'a²+2ab+b²', faux = [['double', 'a²+b²']];
      if (numero === 1) return A('carre', 'Exprime, en fonction de $a$ et de $b$, l’aire du grand carré.', ['Aire', '{r}'], { genre: 'libre', attendue: '(a+b)²', pieges: [['perimetre', '4(a+b)']] }, ['Chaque côté du grand carré mesure $a+b$.', ['Aire', '(a+b)×(a+b)'], ['', '(a+b)²']], { perimetre: 'Tu as calculé le périmètre du carré !' }, { justes: [{ r: '(a+b)(a+b)' }, { r: dev }] });
      if (numero === 2) return A('carre', 'Ce carré est composé de quatre rectangles, dont deux sont des carrés. Écris son aire comme la somme des quatre aires.', ['Aire', '{r}'], { genre: 'dev', attendue: dev, pieges: faux }, ['Il y a un carré de côté $a$, deux rectangles de côtés $a$ et $b$, et un carré de côté $b$.', ['Aire', 'a²+ab+ab+b²'], ['', dev]], { double: 'Tu as oublié les aires de deux rectangles !', non_developpee: 'L’expression attendue est la somme des quatre aires !' }, { justes: [{ r: 'a×a+a×b+b×a+b×b' }], essais: [[{ r: '(a+b)²' }, 'non_developpee']] });
      if (numero === 3) return A('carre', 'Tu as exprimé l’aire du grand carré de deux façons. Complète l’égalité que tu as démontrée.', [null, '(a+b)² = {r}'], { genre: 'dev', attendue: dev, pieges: faux }, ['Les deux expressions donnent la même aire.', [null, '(a+b)² = ' + dev]], { double: 'Tu as oublié les aires de deux rectangles !', non_developpee: 'Il faut écrire la somme des quatre aires, trouvée à la question précédente !' }, { justes: [{ r: 'a²+ab+ab+b²' }], essais: [[{ r: '(a+b)²' }, 'non_developpee']] });
      if (numero === 4) return A('', 'Développe le produit $(a+b)(a+b)$. Il n’est pas demandé de réduire.', [null, '(a+b)(a+b) = {r}'], { genre: 'dev', attendue: dev, pieges: faux }, ['On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième.', [null, '(a+b)(a+b) = a²+ab+ba+b²']], { double: 'Tu as oublié certains termes !' }, { justes: [{ r: 'a²+ab+ba+b²' }], essais: [[{ r: '(a+b)²' }, 'non_developpee']] });
      return A('', 'Donne l’expression développée et réduite de $(a+b)²$.', [null, '(a+b)² = {r}'], { genre: 'reduite', attendue: dev, pieges: faux }, ['Le carré d’un nombre est le produit de ce nombre par lui-même.', [null, '(a+b)² = (a+b)(a+b)'], [null, '(a+b)² = a²+ab+ba+b²'], [null, '(a+b)² = ' + dev]], { double: 'Tu as oublié un terme important !', non_reduite: 'Ton expression est correcte, mais elle n’est pas réduite !' }, { essais: [[{ r: 'a²+ab+ab+b²' }, 'non_reduite'], [{ r: '(a+b)²' }, 'non_developpee']] });
    },
    figure: function (q, zone) { MEP.identites3N2.dessinAire(q, zone); },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Aire d’un carré de côté $c$ : $c×c=c²$. Aire d’un rectangle de côtés $L$ et $l$ : $L×l$.', 'Quand une figure est partagée en plusieurs morceaux, son aire est la somme des aires des morceaux.', 'Pour développer un produit de deux sommes, on multiplie chaque terme de la première par chaque terme de la deuxième :', [[null, '(m+n)(p+q) = mp+mq+np+nq']], 'Pour réduire, on regroupe les termes semblables. Par exemple, $mn$ et $nm$ sont égaux : $mn+nm=2mn$.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
