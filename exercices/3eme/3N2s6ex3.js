/*
 * 3N2s6ex3.js — « Développer, factoriser, calculer (radicaux) »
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
    id: '3N2s6ex3',
    titre: 'Développer, factoriser, calculer (radicaux)',
    questions: 5,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'champs', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser', 'exercices/communs/3N2s4equations', 'exercices/communs/3N2s4etapes'],
    get remarques() { return MEP.etapes3N2.textes('remarques', ['lignes', 'calculer'], ['entier', 'moins_un', 'denominateur']); },
    get messages() { return MEP.etapes3N2.textes('messages', ['lignes', 'calculer'], ['carres']); },

    // Une seule expression pour les cinq questions.
    preparer: function (alea) {
      const F = MEP.factoriser3N2, X = MEP.etapes3N2.expression, J = MEP.identites3N2.jusqua, e = function (a, b) { return alea.entier(a, b); }, genre = alea.un(['A', 'B', 'C']);
      let x;
      if (genre === 'A') { const t = J(function () { return [e(2, 5)].concat(F.paire(alea, 2, 5, 2, 5)); }, function (c) { return c[0] > c[2]; }); x = X('A', 'somme', { U: [1, t[0]], V: [t[1], -t[2]], s: 1 }); }
      else if (genre === 'B') { const a = F.paire(alea, 2, 4, 1, 4), b = F.paire(alea, 2, 6, 2, 5, function (c) { return c[0] !== a[0]; }); x = X('A', 'somme', { U: a, V: [b[0], -b[1]], s: -1 }); }
      else { const t = J(function () { return F.paire(alea, 2, 5, 1, 4).concat(e(3, 7)); }, function (c) { return c[2] > c[1]; }); x = X('A', 'carres', { U: [t[0], -t[1]], c: t[2] }); }
      return { x: x, v: [[1, alea.un([2, 3, 5, 7])], [-1, alea.un([2, 3, 5])], [e(2, 3), alea.un([2, 3, 5])]] }; // [k, r] pour x = k√r
    },
    tirer: function (numero, alea, partie) {
      const H = MEP.etapes3N2, x = partie.serie.x, ecrire = function (t) { return (t[0] === 1 ? '' : t[0] === -1 ? '−' : t[0]) + '√' + t[1]; }, v = partie.serie.v.map(ecrire);
      if (numero === 1) return H.developper(x, 'Aux questions suivantes, tu factoriseras $A$, puis tu calculeras sa valeur pour $x=' + v[0] + '$, pour $x=' + v[1] + '$ et pour $x=' + v[2] + '$.');
      if (numero === 2) return H.factoriser(x);
      const t = partie.serie.v[numero - 3], p = MEP.polynome(x.dev), k = ['x²', 'x', ''].map(function (m) { return Number(p.terme(m).num); }), carre = t[0] * t[0] * t[1];
      const milieu = MEP.lignesLitterales.S([[k[1] * t[0], '√' + t[1]], [k[2], '']]), debut = k[0] === 1 ? String(carre) : String(k[0]).replace('-', '−') + '×' + carre;
      return H.calculer(x, v[numero - 3], 'dev', milieu === '0' ? [debut] : [debut + (milieu[0] === '−' ? '' : '+') + milieu], true);
    },
    aide: function (zone) {
      const I = MEP.identites3N2;
      I.aide(zone, ['Pour développer ou factoriser, pense aux identités remarquables et au facteur commun.', 'Pour calculer la valeur d’une expression, on remplace la lettre par le nombre dans la forme développée. On sait que $(√a)²=a$ si $a$ est positif.',
        [['G', '4y²−3y+1'], ['', '4×(2√11)²−3×2√11+1', 'pour y = 2√11'], ['', '4×44−6√11+1', 'car (2√11)² = 4 × 11 = 44'], ['', '177−6√11']], 'Écris le résultat sous la forme la plus simple, avec une racine carrée si c’est nécessaire : une valeur approchée n’est pas acceptée.']);
    }
  };
  // Le reste est commun à la série 6 : voir exercices/communs/3N2s4etapes.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'explication'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.etapes3N2[nom](q, r); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
