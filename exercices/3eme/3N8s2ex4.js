/*
 * 3N8s2ex4.js — « Déterminer l’expression d’une fonction linéaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };

  const exo = {
    id: '3N8s2ex4',
    titre: 'Déterminer l’expression d’une fonction linéaire',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['expressions', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Écriture incorrecte !', signes: 'Écriture incorrecte : vérifie les signes !', parenthese: 'Écriture incorrecte : vérifie les parenthèses !' },
    messages: { faux: 'Faux !', non_reduite: 'Réduis correctement ton expression !' },
    // Questions 1 à 3 : coefficients directeurs 1, 2 et 3 dans le désordre
    preparer: function (alea) { return { a: alea.melange([1, 2, 3]) }; },
    tirer: function (numero, alea, partie) {
      const s = partie.serie;
      return D().neuf(partie, function () {
        const u = numero < 7 ? [1, 1] : D().unites(alea), m = numero < 4 ? 2 * s.a[numero - 1] : alea.signe() * (numero < 6 ? 2 * alea.entier(1, 4) : alea.entier(1, 7));
        return D().pente(m, 0, u[0], u[1], '', false);
      }, function (q) { return [q.a, q.b, q.ux, q.uy].join('|'); });
    },
    verifier: function (q, r) { return D().verifierExpression(q, r); },
    solution: function (q) { return D().serrer(D().expr(q.a, q.b)); },
    exemples: function (q) { return D().exemplesExpression(q); },
    explication: function (q) { return MEP.fonctions3N7.blocs([D().calculPente(q), 'Donc $f(x) = ' + D().expr(q.a, q.b) + '$.']); },
    consigne: function (q, champ) { return MEP.fonctions3N7.blocs(['La droite tracée dans le repère représente la fonction linéaire $f$. Détermine l’expression de $f(x)$.', '$f(x) = {reponse}$'].concat(D().attention(q)), champ); },
    saisie: { type: 'expressions', lettres: ['x'], avec: [',', '/'], sans: ['²'] },
    figure: function (q, zone) { return D().dessin(zone, q, D().escalier(q)); },
    aide: function (zone) { D().aidePente(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
