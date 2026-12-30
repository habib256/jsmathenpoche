/*
 * 4N3s4ex7.js — « Synthèse »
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
    id: '4N3s4ex7',
    titre: 'Synthèse',
    questions: 10,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'choix', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide_choix: 'Il faut choisir une proposition !' },
    messages: { faux: 'Faux !' },
    // Pour chaque règle, une des deux questions part du produit (ou du quotient…), l’autre de son résultat, dans un ordre au hasard.
    preparer: function (alea) { return [0, 1, 2, 3, 4].map(function () { return alea.entier(0, 1); }); },
    tirer: function (numero, alea, partie) {
      const rang = (numero - 1) % 5, i = rang + ((numero > 5) === (partie.serie[rang] === 0) ? 5 : 0), M = 'a^(m)', N = 'a^(n)', F = [
        [M + '×' + N, 'a^(m+n)', 'a^(m×n)', '(2a)^(m+n)', '(a×a)^(m×n)', 'on additionne les exposants'],
        ['(a^(m))/(a^(n))', 'a^(m−n)', 'a^(m÷n)', 'a^(m+n)', 'a^(n−m)', 'on soustrait les exposants'],
        ['(a^(m))^(n)', 'a^(m×n)', 'a^(m−n)', 'a^(m+n)', 'a^(m)×a^(n)', 'on multiplie les exposants'],
        ['(a×b)^(n)', 'a^(n)×b^(n)', 'a^(n)+b^(n)', 'a×n×b×n', 'a×n+b×n', 'chaque facteur est élevé à la puissance n'],
        ['(a/b)^(n)', '(a^(n))/(b^(n))', '(a×n)/(b×n)', '(a−b)^(n)', 'a^(n)−b^(n)', 'le numérateur et le dénominateur sont élevés à la puissance n'],
        ['a^(m+n)', M + '×' + N, M + '+' + N, 'a×m+a×n', 'a×(m+n)', 'pour un produit de puissances d’un même nombre, on additionne les exposants'],
        ['a^(m−n)', '(a^(m))/(a^(n))', '(a×m)/(a×n)', M + '−' + N, 'a×m−a×n', 'pour un quotient de puissances d’un même nombre, on soustrait les exposants'],
        ['a^(m×n)', '(a^(m))^(n)', M + '×' + N, M + '+' + N, 'a×(m×n)', 'pour une puissance de puissance, on multiplie les exposants'],
        ['a^(n)×b^(n)', '(a×b)^(n)', '(a+b)^(n)', '(a×b)×n', '(a×b)^(n+n)', 'il y a autant de facteurs a que de facteurs b'],
        ['(a^(n))/(b^(n))', '(a/b)^(n)', '(a×n)/(b×n)', '(a−b)^(n)', 'a^(n)−b^(n)', 'le numérateur et le dénominateur ont le même exposant']
      ][i], b = i > 7 || i === 3 || i === 4;
      return MEP.reglesPuissances.operations(alea, [(b ? 'a et b désignent des nombres différents de 0 et n' : 'a désigne un nombre différent de 0, m et n') + (b ? ' un entier relatif.' : ' deux entiers relatifs.'), 'Sélectionne l’écriture qui est toujours égale à $' + F[0] + '$ :'], F.slice(1, 5), ['La bonne écriture est $' + F[0] + ' = ' + F[1] + '$ : ' + F[5] + '.']);
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      zone.append.apply(zone, R.corps(['Une puissance est un produit de facteurs égaux : $11^(3) = 11×11×11$.', 'Si tu hésites, remplace les lettres par de petits nombres et compte les facteurs, en haut et en bas. Exemples :']));
      zone.append(R.liste(['$2^(4)×2^(1) = (2×2×2×2)×2 = 32$ ;', '$(2^(4))/(2^(1)) = (2×2×2×2)/2 = 8$ ;', '$(2^(3))^(2) = 2^(3)×2^(3) = 8×8 = 64$ ;', '$(2×5)^(3) = 10^(3) = 1 000$ ;', '$(6/2)^(3) = 3^(3) = 27$.']));
      zone.append.apply(zone, R.corps(['Calcule de la même façon chaque proposition avec les mêmes nombres : élimine celles qui ne donnent pas le même résultat.', 'Attention : $a^(n)$ n’est pas $a×n$. Par exemple, $2^(5) = 32$, mais $2×5 = 10$.']));
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
