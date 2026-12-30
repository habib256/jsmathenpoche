/*
 * 4N2s3ex3.js — « Dénominateur commun à deux fractions »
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
    id: '4N2s3ex3',
    titre: 'Dénominateur commun à deux fractions',
    essais: 2,
    modules: ['deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    // Cinq calculs : le multiple commun aux questions impaires, la transformation des mêmes fractions à la question suivante.
    preparer: function (alea) {
      const S = MEP.sommes4N2;
      const serie = [1, 3, 5, 7, 9].map(function (numero) {
        const t = S.jusqua(function () { return [[alea.entier(1, 49), alea.entier(2, 25)], [alea.entier(1, 49), alea.entier(2, 25)]]; },
          function (t) { return t[0][1] * t[1][1] < 100 && t[0][0] !== t[1][0] && S.pgcd(t[0][1], t[1][1]) === 1 && S.irreductibles(t); });
        if (numero > 4) t[0][0] *= -1;
        if (numero === 5 || numero === 9) t[1][0] *= -1;
        return t;
      });
      return serie;
    },
    tirer: function (numero, alea, partie) { return MEP.sommes4N2.paire(numero, partie, [1, numero === 2 || numero === 6 ? 1 : -1]); },
    temps: function (q) { return q.genre === 'multiple' ? MEP.sommes4N2.tempsMultiple(q) : MEP.sommes4N2.tempsTransformer(q); },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      zone.append(S.p('Un multiple commun à deux nombres se trouve dans la table de l’un et dans la table de l’autre. Le produit des deux dénominateurs convient toujours.'),
        S.p('Exemple : 12 n’est pas un multiple de 7. Le produit 12 × 7 = 84 est un multiple commun de 12 et de 7.'),
        S.p('Quand on multiplie le numérateur et le dénominateur d’une fraction par un même nombre non nul, on obtient une fraction égale.'));
      S.exemple(zone, 'Ici, on multiplie par 7 en haut et en bas de la première fraction, et par 12 en haut et en bas de la seconde :', { t: [[5, 12], [2, 7]], s: [1, 1] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
