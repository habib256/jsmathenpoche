/*
 * 3N2s6ex1.js — « Développer, factoriser »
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
    id: '3N2s6ex1',
    titre: 'Développer, factoriser',
    questions: 10,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'champs', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser', 'exercices/communs/3N2s4equations', 'exercices/communs/3N2s4etapes'],
    get remarques() { return MEP.etapes3N2.textes('remarques', ['lignes']); },
    get messages() { return MEP.etapes3N2.textes('messages', ['lignes'], ['carres']); },

    // Cinq expressions : chacune est développée, puis factorisée.
    preparer: function (alea) {
      const F = MEP.factoriser3N2, X = MEP.etapes3N2.expression, J = MEP.identites3N2.jusqua, e = function (a, b) { return alea.entier(a, b); };
      const premier = function () { return J(function () { return [e(2, 8)].concat(F.paire(alea, 2, 5, 2, 7)); }, function (t) { return t[0] !== t[2]; }); };
      const troisieme = function () { return J(function () { return F.paire(alea, 2, 5, 1, 6).concat(e(3, 9)); }, function (t) { return t[2] > t[1]; }); };
      const a = premier(), b = F.paire(alea, 2, 5, 1, 6), b2 = F.paire(alea, 2, 7, 2, 7, function (t) { return t[0] !== b[0]; }), c = troisieme(), d = premier(), f = troisieme();
      return [
        X('A', 'somme', { U: [1, a[0]], V: [a[1], -a[2]], s: 1 }), X('B', 'somme', { U: b, V: [b2[0], -b2[1]], s: -1 }), X('C', 'carres', { U: [c[0], -c[1]], c: c[2] }),
        X('D', 'somme', { U: [1, -d[0]], V: [d[1], -d[2]], s: 1, envers: true }), X('E', 'carres', { U: [f[0], -f[1]], c: f[2], envers: true })
      ];
    },
    tirer: function (numero, alea, partie) {
      const x = partie.serie[Math.floor((numero - 1) / 2)];
      return numero % 2 ? MEP.etapes3N2.developper(x, 'À la question suivante, tu factoriseras cette même expression.') : MEP.etapes3N2.factoriser(x);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Développer, c’est écrire une somme sans parenthèses. Factoriser, c’est écrire un produit.',
        [['G', '(6y−1)²−(6y−1)(y+8)'], ['', '(36y²−12y+1)−(6y²+48y−y−8)', 'on développe'], ['', '30y²−59y+9', 'on réduit']],
        [['G', '(6y−1)[(6y−1)−(y+8)]', '(6y−1) est le facteur commun'], ['', '(6y−1)[6y−1−y−8]', 'on supprime les parenthèses'], ['', '(6y−1)(5y−9)', 'on réduit']],
        'Rappels : $(a+b)²=a²+2ab+b²$ ; $(a−b)²=a²−2ab+b²$ ; $(a−b)(a+b)=a²−b²$.']);
    }
  };
  // Le reste est commun à la série 6 : voir exercices/communs/3N2s4etapes.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'explication'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.etapes3N2[nom](q, r); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
