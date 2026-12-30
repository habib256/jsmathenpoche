/*
 * 3N1s3ex2.js — « Opérations sur les fractions (niveau 2) » : reprend 4N2s6ex3 (même programme d'origine)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const exo = racine.MEP.reprendre({
    id: '3N1s3ex2',
    copie_de: '4N2s6ex3',
    titre: 'Opérations sur les fractions (niveau 2)',
    consigne: function (q, champ) { const M = racine.MEP; return [M.divisions4N2.p('Calcule ' + q.nom + ' sous forme d’une fraction irréductible (ou d’un nombre entier, si c’est possible). Choisis d’abord la forme que tu souhaites donner à ta réponse.'), M.lignesFormules([[q.nom, M.etapes4N2.ecrire(q.x)]]), M.html('p', {}, [q.nom + ' = ', champ('reponse')])]; }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
