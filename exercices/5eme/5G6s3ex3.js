/*
 * 5G6s3ex3.js — « Aire latérale d’un prisme »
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
    id: '5G6s3ex3',
    titre: 'Aire latérale d’un prisme',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/6G7solides', 'exercices/communs/5G6prismes'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', conversion: 'Attention aux unités !' },
    preparer: function (alea) { return MEP.prismes5.tirerFigures(alea); },
    // g : périmètre de la base, h : hauteur, avec les rangs de leurs unités (1 dam … 4 cm). Unités différentes à partir de la question 3.
    tirer: function (numero, alea, partie) {
      const e = alea.entier, u = alea.parmi(2, [1, 2, 3, 4]), dix = function (a, b) { return MEP.saisi(MEP.decimal(e(a, b), 1)); };
      const m = [[e(2, 10), e(2, 10)], [10, dix(10, 100)], [e(2, 10), e(2, 10)], [alea.un([10, 100]), dix(100, 1000)], [dix(100, 1000), alea.un(['0,01', '0,1', 1])]][numero - 1];
      return { figure: partie.serie[numero - 1], g: String(m[0]), h: String(m[1]), ug: u[0], uh: numero < 3 ? u[0] : u[1], u: numero < 5 ? u[0] : Math.max(u[0], u[1]) };
    },
    // Les deux mesures dans l'unité demandée.
    mesures: function (q) { const P = MEP.prismes5; return [P.convertir(q.g, q.ug, q.u, 1), P.convertir(q.h, q.uh, q.u)]; },
    attendu: function (q) { const m = exo.mesures(q); return m[0].fois(m[1]); },
    pieges: function (q) { return q.ug === q.uh ? [] : [[MEP.nb(q.g).fois(MEP.nb(q.h)), 'conversion']]; },
    verifier: function (q, r) { return MEP.prismes5.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const P = MEP.prismes5, m = exo.mesures(q), U = P.UNITES, u = U[q.u];
      const conversion = (q.ug === q.u ? [] : [P.t(q.g) + ' ' + U[q.ug] + ' = ' + P.t(m[0]) + ' ' + u + '']).concat(q.uh === q.u ? [] : [P.t(q.h) + ' ' + U[q.uh] + ' = ' + P.t(m[1]) + ' ' + u]);
      return (conversion.length ? 'On convertit : ' + conversion.join(' et ') + '. ' : '') + 'Aire latérale = périmètre de la base × hauteur = ' + P.t(m[0]) + ' × ' + P.t(m[1]) + ' = ' + P.t(exo.attendu(q)) + '. L’aire latérale est ' + P.t(exo.attendu(q)) + ' ' + u + '².';
    },
    consigne: function (q, champ) {
      const P = MEP.prismes5, U = P.UNITES;
      return [P.p('Un prisme droit a pour base un ' + P.POLYGONES[q.figure >> 1] + ' de périmètre ' + P.t(q.g) + ' ' + U[q.ug] + ' et pour hauteur ' + P.t(q.h) + ' ' + U[q.uh] + '.'),
        P.p('Calcule son aire latérale.'), P.p(['Son aire latérale est : ', champ('reponse'), ' ' + U[q.u] + '²'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 16 },
    outils: ['calculatrice'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    figure: function (q, zone) { MEP.prismes5.illustrer(zone, q.figure); },
    aide: function (zone) {
      MEP.prismes5.aideLaterale(zone);
      zone.append(MEP.prismes5.p('Si les unités sont différentes, convertis d’abord. Exemple : 2 dm = 20 cm.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
