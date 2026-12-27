/*
 * 6G8s1ex3.js — « Unités d’aire (3) »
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
    id: '6G8s1ex3',
    titre: 'Unités d’aire (3)',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', unite: 'Regarde bien l’unité d’aire !' },
    // Largeur et hauteur de l'unité, en demi-carreaux.
    UNITES: [[2, 2], [1, 2], [2, 1], [1, 1], [4, 2], [2, 4], [4, 4]],
    // Une figure pour deux questions ; l'unité change à chaque question.
    preparer: function (alea) {
      const l = [];
      for (let n = 1; n <= 10; n++) {
        const avant = l[n - 2];
        let u;
        do u = alea.un(exo.UNITES); while (avant && avant.unite === u);
        l.push({ unite: u, cases: n % 2 ? MEP.aires.polyomino(alea, n + alea.entier(0, 2 * n - 1), 12, 8) : avant.cases });
      }
      return l;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    demis: function (q) { return q.unite[0] * q.unite[1]; }, // aire de l'unité, en quarts de carreau
    aire: function (q) { return MEP.nb(q.cases.length * 4).divise(exo.demis(q)); },
    pieges: function (q) { return [[q.cases.length, 'unite'], [MEP.nb(q.cases.length * exo.demis(q)).divise(4), 'unite']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.aire(q), exo.pieges(q)); },
    explication: function (q) {
      const n = q.cases.length, u = exo.demis(q), a = exo.aire(q).texte(), compte = 'La figure compte ' + n + ' carreau' + (n > 1 ? 'x' : '') + '. ', fin = ' L’aire est ' + a + ' u.a.';
      if (u === 4) return compte + 'L’unité d’aire est un carreau.' + fin;
      return compte + (u < 4 ? 'Un carreau contient ' + 4 / u + ' unités d’aire : ' + n + ' × ' + 4 / u : 'L’unité d’aire contient ' + u / 4 + ' carreaux : ' + n + ' ÷ ' + u / 4) + ' = ' + a + '.' + fin;
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Dénombre les unités d’aire (u.a.) qui composent la figure coloriée, afin de déterminer son aire.'), p(['Aire : ', champ('reponse'), ' u.a.'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Aire en unités d’aire' },
    figure: function (q, zone) {
      const A = MEP.aires, d = A.quadriller(zone, { colonnes: 18, lignes: 9, pasX: 42, pasY: 42, gauche: 4, cases: q.cases, titre: 'Figure sur quadrillage et unité d’aire', unites: function (g, place) { A.uniteAire(g, place, 1, 4, q.unite[0] / 2, q.unite[1] / 2); } });
      return { corriger: function () { A.numeroter(d, q.cases); } };
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:420px' }), cases = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]];
      zone.append(A.p('L’unité d’aire change d’une question à l’autre. Compare-la à un carreau avant de compter.'), d);
      A.numeroter(A.quadriller(d, { colonnes: 7, lignes: 4, gauche: 0, cases: cases, titre: 'Figure de 7 carreaux' }), cases);
      zone.append(A.liste(['Exemple : la figure compte 7 carreaux.', 'Si l’unité est un demi-carreau, il y a 2 unités dans chaque carreau : 7 × 2 = 14. L’aire est 14 u.a.', 'Si l’unité est faite de 2 carreaux, on regroupe les carreaux par 2 : 7 ÷ 2 = 3,5. L’aire est 3,5 u.a.', 'Plus l’unité est petite, plus il en faut !']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
