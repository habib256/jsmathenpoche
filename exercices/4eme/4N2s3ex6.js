/*
 * 4N2s3ex6.js — « Sommes, différences, cas général (nombres positifs) »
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
    id: '4N2s3ex6',
    titre: 'Sommes, différences, cas général (nombres positifs)',
    essais: 2,
    modules: ['deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    // Questions 1 et 2 : dénominateurs premiers entre eux ; 3 et 4 : l'un est multiple de l'autre ; 5 et 6 : ni l'un ni l'autre ; ensuite, mélange.
    tirer: function (numero, alea) {
      const S = MEP.sommes4N2, genre = numero < 3 ? 'premiers' : numero < 5 ? 'multiple' : numero < 7 ? 'commun' : 'libre';
      const s = numero % 2 ? 1 : -1, t = S.deux(alea, genre, 12, function (t) { return s > 0 || t[0][0] * t[1][1] > t[1][0] * t[0][1]; });
      return { nom: S.nom(alea), t: t, s: [1, s] };
    },
    temps: function (q) { return MEP.sommes4N2.temps(q, { genre: 'facteurs', suite: true, touches: ['+', '−'] }, ['Complète le calcul de ' + q.nom + ' et donne le résultat sous la forme d’une fraction simplifiée le plus possible.', 'La dernière ligne est facultative : elle sert à écrire la fraction simplifiée.']); },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      S.aideRegle(zone);
      zone.append(S.p('Si les dénominateurs sont différents, regarde si le plus grand est un multiple de l’autre. Sinon, cherche un autre multiple commun : le produit des dénominateurs convient toujours.'));
      S.exemple(zone, 'Exemple 1 : 42 est un multiple de 7.', { t: [[17, 42], [6, 7]], s: [1, 1] });
      S.exemple(zone, 'Exemple 2 : 12 n’est pas un multiple de 7, mais 12 × 7 = 84 est un multiple commun.', { nom: 'B', t: [[5, 12], [2, 7]], s: [1, -1] });
      S.exemple(zone, 'Exemple 3 : 30 n’est pas un multiple de 12, mais 60 est un multiple commun de 12 et de 30.', { nom: 'C', t: [[7, 12], [1, 30]], s: [1, 1] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
