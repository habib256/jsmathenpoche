/*
 * 4N2s3ex4.js — « Dénominateur commun à deux fractions (bis) »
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
    id: '4N2s3ex4',
    titre: 'Dénominateur commun à deux fractions (bis)',
    essais: 2,
    modules: ['deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    // Cinq calculs : le multiple commun aux questions impaires, la transformation des mêmes fractions à la question suivante.
    preparer: function (alea) {
      const S = MEP.sommes4N2;
      const pris = [];
      return [1, 3, 5, 7, 9].map(function (numero) {
        const t = S.jusqua(function () { return [[alea.entier(1, 49), alea.entier(2, 25)], [alea.entier(1, 49), alea.entier(2, 25)]]; }, function (t) {
          const f = t[0][1], h = t[1][1], g = S.pgcd(f, h);
          return f * h < 100 && f !== h && t[0][0] !== t[1][0] && g !== 1 && (numero < 4 || g !== f && g !== h) && S.irreductibles(t) && pris.indexOf(f + '/' + h) < 0;
        });
        pris.push(t[0][1] + '/' + t[1][1]);
        if (numero > 4) t[0][0] *= -1;
        if (numero === 5 || numero === 9) t[1][0] *= -1;
        return t;
      });
    },
    tirer: function (numero, alea, partie) { return MEP.sommes4N2.paire(numero, partie, [1, numero === 2 || numero === 6 ? 1 : -1]); },
    temps: function (q) { return q.genre === 'multiple' ? MEP.sommes4N2.tempsMultiple(q) : MEP.sommes4N2.tempsTransformer(q); },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      zone.append(S.p('Regarde d’abord si le plus grand dénominateur est un multiple de l’autre. Sinon, cherche parmi les multiples du plus grand dénominateur le premier qui est aussi un multiple de l’autre.'),
        S.p('Exemple avec 12 et 30 : les multiples de 30 sont 30, 60, 90… 30 n’est pas un multiple de 12, mais 60 = 12 × 5. Le nombre 60 est un multiple commun, plus petit que le produit 12 × 30 = 360.'),
        S.p('Quand on multiplie le numérateur et le dénominateur d’une fraction par un même nombre non nul, on obtient une fraction égale.'));
      S.exemple(zone, 'Ici, 12 × 5 = 60 et 30 × 2 = 60 :', { t: [[7, 12], [-11, 30]], s: [1, 1] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
