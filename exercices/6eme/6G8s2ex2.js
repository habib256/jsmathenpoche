/*
 * 6G8s2ex2.js — « Compter les unités de longueurs »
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
    id: '6G8s2ex2',
    titre: 'Compter les unités de longueurs',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !', mm: 'Il faut convertir ta réponse en cm !' },
    messages: { faux: 'Faux !', aire: 'Tu confonds avec l’aire !', unite: 'Attention à l’unité de longueur utilisée !' },
    // Carrés, rectangles, puis figures en escalier. mm : côté d'un carreau.
    tirer: function (numero, alea) {
      const mm = alea.entier(1, 9);
      if (numero < 4) { const c = alea.entier(2, 5); return { forme: 'rectangle', taille: [c, c], mm: mm }; }
      if (numero > 7) return { forme: 'escalier', taille: [alea.entier(2, 4)], mm: mm };
      let l, h;
      do { h = alea.entier(2, 6); l = alea.entier(2, 9); } while (l === h);
      return { forme: 'rectangle', taille: [l, h], mm: mm };
    },
    contour: function (q) { return MEP.aires.FORMES[q.forme].apply(null, q.taille); },
    cotes: function (q) { return MEP.aires.mesurerForme(exo.contour(q)).reduce(function (s, n) { return s + n; }, 0); }, // en côtés de carreau
    attendu: function (q) { return MEP.decimal(exo.cotes(q) * q.mm, 1); },
    pieges: function (q) { return [[exo.cotes(q) * q.mm, 'mm'], [q.forme === 'escalier' ? q.taille[0] : q.taille[0] * q.taille[1], 'aire'], [exo.cotes(q), 'unite']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const A = MEP.aires, n = exo.cotes(q), t = q.taille, a = exo.attendu(q);
      const compte = q.forme === 'escalier' ? 'En réunissant deux par deux les demi-côtés, le contour fait ' + n + ' côtés de carreau. '
        : t[0] === t[1] ? 'Chaque côté du carré fait ' + t[0] + ' côtés de carreau : 4 × ' + t[0] + ' = ' + n + '. ' : 'Le contour du rectangle fait 2 × (' + t[0] + ' + ' + t[1] + ') = ' + n + ' côtés de carreau. ';
      return compte + n + ' × ' + q.mm + ' mm = ' + n * q.mm + ' mm. Le périmètre est ' + A.cm(a) + '.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Le quadrillage est constitué de carrés tous identiques, de côté ' + q.mm + ' mm. Détermine le périmètre de la figure coloriée.'), p(['Périmètre : ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Périmètre en centimètres' },
    figure: function (q, zone) {
      const A = MEP.aires;
      A.quadriller(zone, { colonnes: 15, lignes: 8, pasX: 48, pasY: 48, gauche: 4, formes: [exo.contour(q)], titre: 'Figure sur quadrillage ; un côté de carreau mesure ' + q.mm + ' mm',
        unites: function (g, place) { A.uniteLongueur(g, place, 1, 3, 1, q.mm + ' mm'); } });
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:400px' });
      zone.append(A.p('Exemple : le côté d’un carreau mesure 12 mm.'), d);
      A.quadriller(d, { colonnes: 7, lignes: 3, gauche: 0, formes: [[[0, 0], [1.5, 0], [1.5, .5], [2, .5], [2, 1], [0, 1]]], titre: 'Figure dont certains côtés mesurent un demi-côté de carreau' });
      zone.append(A.liste(['Fais le tour de la figure et compte les côtés de carreau. Deux demi-côtés font un côté : ici, le tour fait 2 + 1 + 1,5 + 0,5 + 0,5 + 0,5 = 6 côtés.', 'Multiplie par la longueur d’un côté : 6 × 12 mm = 72 mm.', 'Convertis dans l’unité demandée : 10 mm = 1 cm, donc 72 mm = 7,2 cm.', 'Le périmètre est la longueur du tour. Ce n’est pas le nombre de carreaux !']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
