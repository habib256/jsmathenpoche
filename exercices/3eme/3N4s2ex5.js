/*
 * 3N4s2ex5.js — « Synthèse »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s2ex5',
    titre: 'Synthèse',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'inverse', 'une_fausse']); },
    // y isolable dans la première équation (substitution), ou coefficients quelconques (combinaison).
    preparer: function (alea) { return alea.melange([1, 1, 2, 2, alea.entier(1, 2)]); },
    tirer: function (numero, alea, partie) {
      const s = S(), l = s.lettres(alea), un = partie.serie[numero - 1] === 1, t = un ? s.substitution(alea) : s.combinaison(alea);
      return s.questionSysteme(l[0], l[1], t.x, t.y, s.equations(t, l[0], l[1]), un ? { methode: 'substitution' } : { elimine: l[1] });
    },
    aide: function (zone) {
      S().aide(zone, ['Travaille au brouillon. Deux méthodes : la substitution, si une inconnue est facile à isoler ; la combinaison, sinon.', 'Exemple par substitution :', { s: ['8m+n = 13', '3m−5n = −22'] }, { e: [['8m+n = 13', '3m−5n = −22'], { methode: 'substitution' }] }, 'Exemple par combinaison :', { s: ['7m+2n = 11', '3m−5n = −7'] }, { e: [['7m+2n = 11', '3m−5n = −7'], { elimine: 'n' }] }, 'Vérifie ton couple dans les deux équations de départ.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
