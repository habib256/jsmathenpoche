/*
 * 4N2s3ex9.js — « Sommes, différences, cas général (niveau 3) »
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
    id: '4N2s3ex9',
    titre: 'Sommes, différences, cas général (niveau 3)',
    essais: 2,
    modules: ['deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    // Trois fractions aux questions 1 à 5, quatre ensuite ; jamais un résultat entier.
    tirer: function (numero, alea) {
      const S = MEP.sommes4N2, s = [[1, 1, 1], [1, -1, 1], [1, 1, -1], [1, -1, -1], [1, 1, -1], [1, -1, 1, -1], [1, 1, 1, 1], [1, -1, -1, -1], [1, 1, -1, 1], [1, -1, -1, -1]][numero - 1];
      const genre = numero < 3 ? 'premiers' : numero < 5 ? 'multiple' : numero === 5 ? 'commun' : numero === 6 ? 'quatre' : 'libres';
      return { nom: S.nom(alea), t: S.plusieurs(alea, genre, numero !== 1 && numero !== 3, function (t) { return !S.entier(t, s); }), s: s };
    },
    temps: function (q) { return MEP.sommes4N2.temps(q, { genre: 'fractions', suite: true, touches: ['+', '−', '×'] }, ['Complète le calcul de ' + q.nom + ' et donne le résultat sous la forme d’une fraction simplifiée le plus possible.', 'La dernière ligne est facultative : elle sert à écrire la fraction simplifiée. Sur la deuxième ligne, tu peux écrire un produit comme 5 × 3.']); },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      S.aideRegle(zone);
      zone.append(S.p('Si les dénominateurs sont différents, regarde si le plus grand est un multiple de tous les autres. Sinon, cherche un autre multiple commun : le produit des dénominateurs convient toujours.'));
      S.exemple(zone, 'Exemple 1 : 18 est un multiple de 6 et de 9.', { t: [[-5, 6], [-4, 9], [35, 18]], s: [1, -1, 1] });
      S.exemple(zone, 'Exemple 2 : 10 n’est pas un multiple de 4, mais 20 est un multiple commun de 4, de 10 et de 5.', { nom: 'B', t: [[3, 4], [-7, 10], [2, 5]], s: [1, 1, -1] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
