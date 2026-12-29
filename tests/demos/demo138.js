/*
 * tests/demos/demo138.js — segments rigides à assembler, triangle constructible ou non
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo138',
    titre: 'Triangle constructible',
    questions: 5,
    essais: 1,
    modules: ['transformations', 'choix'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const a = alea.entier(7, 12), b = alea.entier(3, a - 2), oui = alea.entier(0, 1) === 1, c = oui ? alea.entier(a - b + 1, a - 1) : alea.entier(1, a - b - 1 || 1);
      return { a: a, b: b, c: c };
    },
    possible: function (q) { return q.b + q.c > q.a; },
    consigne: function () { return 'Assemble les trois segments. Peut-on construire un triangle avec ces longueurs ?'; },
    saisie: [{ type: 'transformations:segments', segments: function (q) { return { a: q.a, b: q.b, c: q.c }; } }, { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']] }],
    figure: function (q, zone, champ) { zone.append(champ('segments')); },
    verifier: function (q, r) { return !r.reponse ? 'vide' : (r.reponse === 'oui') === exo.possible(q) ? 'juste' : 'faux'; },
    solution: function (q) { return { reponse: exo.possible(q) ? 'oui' : 'non' }; },
    explication: function (q) { return 'Les deux petits côtés mesurent ensemble ' + (q.b + q.c) + ' cm, le plus grand ' + q.a + ' cm.'; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Le plus grand côté doit être plus court que les deux autres mis bout à bout.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
