/*
 * 4N5s1ex1.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // L'équation a + b(x + c) = dx − (1 − fx) est la même pendant toute la partie ; la lettre change.
  const exo = {
    id: '4N5s1ex1',
    titre: 'Vocabulaire',
    questions: 5,
    essais: 1,
    modules: ['choix', 'exercices/communs/4N5ecriture'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    preparer: function (alea) { // n : un entier qui n'est pas solution (arrondi de la solution, qui n'est pas entière)
      let e, haut, bas;
      do {
        e = { a: alea.entier(2, 9) * alea.signe(), b: alea.entier(2, 9), c: alea.entier(2, 9), d: alea.entier(2, 9) * alea.signe(), f: alea.entier(2, 9) };
        haut = e.a + e.b * e.c + 1;
        bas = e.d + e.f - e.b;
      } while (!bas || haut % bas === 0 || Math.abs(haut) >= 13 * Math.abs(bas));
      e.n = Math.round(haut / bas) + 0;
      return e;
    },
    tirer: function (numero, alea, partie) {
      return Object.assign({ genre: numero, x: MEP.eq.lettre(alea), ordre: alea.melange(['1', '2', '3']) }, partie.serie);
    },
    membres: function (q) {
      return [MEP.eq.s(q.a) + ' + ' + q.b + '(' + q.x + ' + ' + q.c + ')', MEP.eq.s(q.d) + q.x + ' − (1 − ' + q.f + q.x + ')'];
    },
    // La bonne proposition porte le code 2, comme dans l'original.
    propositions: function (q) {
      const E = MEP.eq, m = exo.membres(q), x = '$' + q.x + '$';
      return [
        ['$' + m[1] + '$', '$' + m[0] + '$', '$' + E.s(q.a) + '$'],
        ['Il y a trois inconnues : $' + q.b + q.x + '$, $' + E.s(q.d) + q.x + '$ et $' + q.f + q.x + '$.', 'Il n’y a qu’une seule inconnue, qui intervient trois fois.', 'Il n’y a pas d’inconnue.'],
        ['car un des termes est 1.', 'car, en développant, l’inconnue n’est pas élevée à une puissance supérieure à 1.', 'car l’inconnue n’est écrite qu’une seule fois.'],
        ['les deux membres sont égaux pour toutes les valeurs de ' + x + '.', 'l’on cherche les valeurs de ' + x + ' pour lesquelles les deux membres sont égaux.', 'les deux membres sont à peu près égaux pour toutes les valeurs de ' + x + '.'],
        ['Les deux membres de l’équation prennent la même valeur, donc $' + E.s(q.n) + '$ est une solution de cette équation.',
          'Les deux membres de l’équation ne prennent pas la même valeur, donc $' + E.s(q.n) + '$ n’est pas une solution de cette équation.',
          'L’équation vaut $' + E.s(q.a) + ' + ' + q.b + '(' + E.s(q.n) + ' + ' + q.c + ') = ' + E.s(q.d) + ' × ' + E.p(q.n) + ' − (1 − ' + q.f + ' × ' + E.p(q.n) + ')$.']
      ][q.genre - 1];
    },
    verifier: function (q, r) { return !r ? 'vide' : r === '2' ? 'juste' : 'faux'; },
    solution: function () { return '2'; },
    explication: function (q) {
      const E = MEP.eq, gauche = q.a + q.b * (q.n + q.c), droite = q.d * q.n - (1 - q.f * q.n);
      return E.m([
        'Le membre de gauche est l’expression écrite à gauche du signe =.',
        'L’inconnue est la lettre $' + q.x + '$. C’est toujours le même nombre, même si la lettre est écrite trois fois.',
        'Une fois les parenthèses supprimées, il n’y a que des termes en $' + q.x + '$ et des nombres : pas de $' + q.x + '²$, ni de $' + q.x + '³$…',
        'Une équation est une question : pour quelles valeurs de $' + q.x + '$ les deux membres sont-ils égaux ?',
        'Pour $' + q.x + ' = ' + E.s(q.n) + '$, le membre de gauche vaut $' + E.s(gauche) + '$ et celui de droite vaut $' + E.s(droite) + '$.'
      ][q.genre - 1]);
    },
    consigne: function (q) {
      const E = MEP.eq, m = exo.membres(q);
      return [E.para('On considère l’équation d’inconnue $' + q.x + '$ :'), E.para('$' + m[0] + ' = ' + m[1] + '$', null, 'bilan'),
        E.para(['Le membre de gauche de cette équation est :', 'Combien y a-t-il d’inconnues ?', 'On dit que cette équation est du premier degré…',
          'Le symbole « = » dans cette équation signifie que…', 'Que peut-on dire pour $' + q.x + ' = ' + E.s(q.n) + '$ ?'][q.genre - 1])];
    },
    saisie: { type: 'choix', choix: function (q) { const p = exo.propositions(q); return q.ordre.map(function (c) { return [c, MEP.eq.libelle(p[c - 1])]; }); } },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('Exemple : $5t + 2 = 3t − 8$ est une équation d’inconnue $t$.'), E.liste([
        'Les deux expressions séparées par le signe = sont les membres : $5t + 2$ est à gauche, $3t − 8$ est à droite.',
        'L’inconnue est le nombre cherché. On l’écrit avec une lettre, une ou plusieurs fois.',
        'Le degré est la plus grande puissance de l’inconnue, une fois les membres développés et réduits. Avec $t²$, l’équation serait du second degré.',
        'Résoudre l’équation, c’est trouver toutes les valeurs de $t$ pour lesquelles les deux membres sont égaux. Ces valeurs sont les solutions.',
        'Pour savoir si un nombre est solution, on remplace $t$ par ce nombre dans chaque membre. Pour $t = −5$, les deux membres valent $−23$ : $−5$ est une solution.'
      ]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
