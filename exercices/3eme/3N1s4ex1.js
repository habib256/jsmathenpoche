/*
 * 3N1s4ex1.js — « Ensembles de nombres »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const ENSEMBLES = [['N', 'N : les entiers naturels'], ['Z', 'Z : les entiers relatifs'], ['D', 'D : les décimaux relatifs'], ['Q', 'Q : les rationnels'], ['R', 'R : les réels']];

  const exo = {
    id: '3N1s4ex1',
    titre: 'Ensembles de nombres',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    remarques: { vide: 'Il faut sélectionner un ensemble !' },
    messages: {
      faux: 'Faux !',
      dedans: function (q, r) { return 'Faux ! Ce nombre appartient bien à l’ensemble ' + r + ', mais ce n’est pas le plus petit ensemble qui le contient.'; }
    },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
    // f : écriture pour MEP.formule ; bon : le plus petit ensemble ; dire : la raison.
    tirer: function (numero, alea, partie) {
      const A = MEP.arithmetique3N1, e = alea.entier, genre = partie.serie[numero - 1];
      const decimal = function (b) { while (b % 2 === 0) b /= 2; while (b % 5 === 0) b /= 5; return b === 1; };
      let a, b, c;
      if (genre === 1) { a = e(1, 10); return { genre: genre, f: a + ',0', bon: 'N', dire: '$' + a + ',0=' + a + '$ : c’est un entier naturel.' }; }
      if (genre === 2) {
        do { a = e(1, 9); b = Math.pow(2, e(1, 5)); } while (a % b === 0);
        return { genre: genre, f: a + '/' + b, bon: 'D', dire: '$' + a + '/' + b + '=' + MEP.decimal(a * 100000 / b, 5).texte() + '$ : l’écriture décimale est finie, mais ce n’est pas un entier.' };
      }
      if (genre === 3) { a = e(1, 6); c = '−' + MEP.decimal(Math.pow(5, a), a).texte(); return { genre: genre, f: c, bon: 'D', dire: '$' + c + '$ a une écriture décimale finie, mais ce n’est pas un entier.' }; }
      if (genre === 4) {
        do { a = e(1, 31); b = e(1, 31); } while (decimal(b / A.pgcd(a, b)));
        return { genre: genre, f: a + '/' + b, bon: 'Q', dire: 'C’est le quotient de deux entiers, mais la division de ' + a + ' par ' + b + ' ne se termine jamais : ce n’est pas un nombre décimal.' };
      }
      if (genre === 5) {
        do { b = alea.un([3, 7, 11]); a = e(1, 99); } while (a % b === 0);
        c = '';
        for (let r = a % b, i = 0; i < { 3: 5, 7: 12, 11: 6 }[b]; i++) { r *= 10; c += (r - r % b) / b; r %= b; }
        return { genre: genre, f: (a - a % b) / b + ',' + c + '…', periode: c.slice(0, { 3: 1, 7: 6, 11: 2 }[b]), bon: 'Q', dire: 'L’écriture décimale est infinie et périodique : ce nombre est rationnel, égal à $' + a + '/' + b + '$, mais il n’est pas décimal.' };
      }
      if (genre === 6) { a = e(4, 99); return { genre: genre, f: 'π/' + a, bon: 'R', dire: 'π est un nombre irrationnel et son quotient par un entier l’est aussi : l’écriture décimale est infinie et non périodique.' }; }
      if (genre === 7) { a = alea.un([2, 3, 5, 6, 7, 8]); b = e(2, 9); return { genre: genre, f: '√' + a + '/' + b, bon: 'R', dire: '$√' + a + '$ est un nombre irrationnel et son quotient par un entier l’est aussi : l’écriture décimale est infinie et non périodique.' }; }
      if (genre === 8) {
        do { a = e(2, 9); b = Math.pow(2, e(0, 3)); } while (a % b === 0);
        return { genre: genre, f: '√' + a * a + '/' + b, bon: 'D', dire: '$√' + a * a + '/' + b + '=' + a + '/' + b + '=' + MEP.decimal(a * 1000 / b, 3).texte() + '$ : c’est un nombre décimal, mais pas un entier.' };
      }
      if (genre === 9) {
        do { a = e(2, 9); b = e(2, 9); } while (a === b);
        return { genre: genre, f: '−' + a + '^(2)−(√' + b + ')^(2)', bon: 'Z', dire: '$−' + a + '^(2)−(√' + b + ')^(2)=−' + a * a + '−' + b + '=−' + (a * a + b) + '$ : c’est un entier relatif négatif.' };
      }
      do { a = e(2, 19); b = e(2, 5); } while (a <= b);
      c = a * a + b * b;
      return { genre: genre, f: '√(' + c + '−' + a * a + ')', bon: 'N', dire: '$√(' + c + '−' + a * a + ')=√' + b * b + '=' + b + '$ : c’est un entier naturel.' };
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1;
      return [A.p('Sélectionne le plus petit ensemble dans lequel se trouve le nombre :'), MEP.html('p', { style: 'font-size:28px;text-align:center' }, [MEP.formule(q.f)])]
        .concat(q.periode ? A.p(q.periode.length > 1 ? 'Les chiffres ' + q.periode + ' se répètent sans fin.' : 'Le chiffre ' + q.periode + ' se répète sans fin.') : [], champ('reponse'));
    },
    saisie: { type: 'choix', choix: ENSEMBLES },
    verifier: function (q, r) {
      const o = 'NZDQR';
      return !r ? 'vide' : r === q.bon ? 'juste' : o.indexOf(r) > o.indexOf(q.bon) ? 'dedans' : 'faux';
    },
    solution: function (q) { return q.bon; },
    exemples: function (q) { return (q.bon === 'R' ? [] : [['R', 'dedans']]).concat(q.bon === 'N' ? [] : [['N', 'faux']]); },
    explication: function (q) { return MEP.arithmetique3N1.ps([q.dire, 'Le plus petit ensemble qui contient ce nombre est ' + q.bon + '. ' + { N: 'Il est contenu dans les quatre autres ensembles.', Z: 'Il est contenu dans D, Q et R.', D: 'Il est contenu dans Q et R.', Q: 'Il est contenu dans R.', R: 'C’est le plus grand des cinq ensembles.' }[q.bon]]); },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Chaque ensemble est contenu dans le suivant : tout nombre de N est aussi dans Z, tout nombre de Z est aussi dans D, etc.'),
        A.ul(['N, entiers naturels : 0 ; 12 ; 250.', 'Z, entiers relatifs : on ajoute les entiers négatifs, comme −14.', 'D, décimaux relatifs : on ajoute les nombres dont l’écriture décimale est finie, comme 12,7 ou $−31/20=−1,55$.',
          'Q, rationnels : on ajoute les autres quotients de deux entiers, comme $32/15$. Leur écriture décimale est infinie et périodique : 2,1333…', 'R, réels : on ajoute les irrationnels, comme π ou $√13$. Leur écriture décimale est infinie et non périodique.']),
        A.p('Commence par simplifier l’écriture du nombre : $√169=13$, $(√13)^(2)=13$. Attention : le carré se calcule avant de prendre l’opposé, $−12^(2)=−144$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
