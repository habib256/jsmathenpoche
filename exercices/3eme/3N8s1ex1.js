/*
 * 3N8s1ex1.js — « Quantité en fonction d’une autre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };

  const exo = {
    id: '3N8s1ex1',
    titre: 'Quantité en fonction d’une autre',
    questions: 5,
    essais: 1,
    toujoursExpliquer: true, // comme l'original
    modules: ['choix', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Non !' },
    // Les cinq graphiques de l'original, dans son ordre. phrases : la bonne, puis l'autre
    CAS: {
      1: { texte: ['On suspend un objet à un dynamomètre.'], x: { min: 0, max: 10, pas: 1, nom: 'Masse M (en kg)' }, y: { min: 0, max: 90, pas: 10, nom: 'Poids P (en N)' },
        courbe: function (x) { return 9.81 * x; }, a: 8.5, phrases: ['le poids $P$ en fonction de la masse $M$', 'la masse $M$ en fonction du poids $P$'], conclusion: ['$P = f(M)$', '$f : M ↦ P$', 'le poids $P$ d’un objet est fonction de sa masse $M$'] },
      2: { texte: ['On lâche un objet : il est en chute libre.'], x: { min: 0, max: 10, pas: 1, nom: 'Durée T (en s)' }, y: { min: 0, max: 450, pas: 50, nom: 'Hauteur de chute H (en m)' },
        courbe: function (x) { return 5 * x * x; }, a: 9, phrases: ['la hauteur de chute $H$ en fonction de la durée $T$', 'la durée $T$ en fonction de la hauteur de chute $H$'], conclusion: ['$H = f(T)$', '$f : T ↦ H$', 'la hauteur de chute $H$ est fonction de la durée $T$'] },
      3: { texte: ['À 0 °C, un bidon contient 5 L d’essence. Quand la température augmente, l’essence se dilate : son volume augmente.'], x: { min: 0, max: 55, pas: 5, nom: 'Température T (en °C)' }, y: { min: 0, max: 7, pas: 1, nom: 'Volume V (en L)' },
        courbe: function (x) { return 5 + .006 * x; }, a: 50, phrases: ['le volume $V$ en fonction de la température $T$', 'la température $T$ en fonction du volume $V$'], conclusion: ['$V = f(T)$', '$f : T ↦ V$', 'le volume $V$ de l’essence est fonction de sa température $T$'] },
      4: { texte: ['$ABCD$ est un rectangle et $M$ est un point du segment $[AB]$. On note $x$ la longueur $MB$ et $y$ l’aire du trapèze $CDMB$.'], x: { min: 0, max: 50, pas: 5, nom: 'x : longueur MB (en cm)' }, y: { min: 0, max: 900, pas: 100, nom: 'y : aire de CDMB (en cm²)' },
        courbe: function (x) { return 405 + 9 * x; }, a: 45, phrases: ['l’aire $y$ du trapèze en fonction de la longueur $x$', 'la longueur $x$ en fonction de l’aire $y$ du trapèze'], conclusion: ['$y = f(x)$', '$f : x ↦ y$', 'l’aire $y$ du trapèze est fonction de la longueur $x$'] },
      5: { texte: ['Une personne boit une boisson sucrée. On mesure ensuite la quantité $G$ de glucose dans son sang : c’est la glycémie.'], x: { min: 0, max: 165, pas: 15, nom: 'Temps T (en min)' }, y: { min: 0, max: 3.5, pas: .5, nom: 'Glycémie G (en g/L)' },
        courbe: [[0, .8], [40, 2], [70, 2.8], [110, 1.7], [150, .8]], a: 150, phrases: ['la glycémie $G$ en fonction du temps $T$', 'le temps $T$ en fonction de la glycémie $G$'], conclusion: ['$G = f(T)$', '$f : T ↦ G$', 'la glycémie $G$ est fonction du temps $T$'] }
    },
    tirer: function (numero, alea) { return { n: numero, ordre: alea.un(['ab', 'ba']) }; }, // « a » : première phrase affichée
    verifier: function (q, r) { return !r ? 'vide' : r === q.ordre[0] ? 'juste' : 'faux'; },
    solution: function (q) { return q.ordre[0]; },
    explication: function (q) { const c = exo.CAS[q.n].conclusion; return MEP.fonctions3N7.blocs(['On note ' + c[0] + ' ou ' + c[1] + ' pour signifier que ' + c[2] + '.', 'La grandeur qui dépend de l’autre se lit sur l’axe des ordonnées (vertical).']); },
    consigne: function (q) { return MEP.fonctions3N7.blocs(exo.CAS[q.n].texte.concat('Que représente ce graphique ?')); },
    saisie: function (q) { const p = exo.CAS[q.n].phrases; return { type: 'choix', choix: [['a', MEP.fonctions3N7.riche(p[q.ordre === 'ab' ? 0 : 1])], ['b', MEP.fonctions3N7.riche(p[q.ordre === 'ab' ? 1 : 0])]] }; },
    figure: function (q, zone) {
      const c = exo.CAS[q.n];
      if (q.n === 4) exo.trapeze(zone);
      MEP.dessinerRepere(D().cadre(zone), { x: c.x, y: c.y, titre: 'Graphique : ' + c.y.nom + ', ' + c.x.nom, objets: [['courbe', c.courbe, '', { de: 0, a: c.a, style: 1 }]] });
    },
    trapeze: function (zone) { // 45 cm sur 18 cm ; ici MB = 27 cm
      const s = MEP.svg('svg', { viewBox: '0 0 300 135', role: 'img', 'aria-label': 'Rectangle ABCD, point M sur [AB] et trapèze CDMB', style: 'display:block;width:100%;max-width:330px;margin:0 auto 6px' });
      MEP.svg('path', { d: 'M123 22H258V112H33Z', fill: '#dce9f5' }, s);
      MEP.svg('path', { d: 'M33 22H258V112H33ZM123 22L33 112', fill: 'none', stroke: '#1f4e79', 'stroke-width': 2 }, s);
      [['A', 20, 18], ['B', 270, 18], ['C', 270, 124], ['D', 20, 124], ['M', 123, 13], ['x', 190, 13]].forEach(function (l) { MEP.svg('text', { x: l[1], y: l[2], 'text-anchor': 'middle', 'font-size': 15, 'font-style': l[0] === 'x' ? 'italic' : 'normal', fill: '#1b2733' }, s).textContent = l[0]; });
      zone.append(s);
    },
    aide: function (zone) {
      D().blocs(zone, ['Une quantité $A$ est fonction d’une quantité $B$ si, à chaque valeur de $B$, correspond une et une seule valeur de $A$.', 'Sur un graphique, $A$ se lit alors sur l’axe des ordonnées (vertical) et $B$ sur l’axe des abscisses (horizontal). On dit que le graphique représente $A$ en fonction de $B$.']);
      MEP.dessinerRepere(D().cadre(zone, 330), { x: { min: 0, max: 6, pas: 1, ecrire: [0], nom: 'B' }, y: { min: 0, max: 5, pas: 1, ecrire: [0], nom: 'A' }, titre: 'A en fonction de B', objets: [['courbe', [[0, 1], [2, 2], [4, 4], [6, 3]], '', { style: 1 }], ['point', 3, 3.06], ['pointilles', 3, 3.06]] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
