/*
 * 5N5s3ex4.js — « Échelle d’agrandissement »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  const jusqua = function (f, si) { return MEP.fractions.jusqua(f, si); };
  // Une question à une seule réponse : reponse(q) -> [valeur, étiquette, unité]
  const probleme = function (tirer, texte, reponse, dire) {
    return {
      tirer: tirer, dire: dire,
      texte: function (q) { return texte(q).concat('Réponse : {reponse} ' + reponse(q)[2]); },
      reponses: function (q) { return { reponse: reponse(q).slice(0, 2) }; }
    };
  };
  const parmi = function (liste, suite) { return function (alea) { const q = suite ? suite(alea) : {}; q.e = alea.un(liste); return q; }; };
  const FOIS = function (e) { return 'Les longueurs du dessin sont ' + T(e) + ' fois plus grandes que les longueurs réelles.'; };

  // e : échelle (combien de fois le dessin est plus grand) ; r : longueur réelle ; q : longueur du dessin
  const PROBLEMES = [
    probleme(parmi([2, 5, 10, 20, 50, 100, 500]), function (q) { return ['Sur un dessin, ' + q.e + ' cm représentent 1 cm dans la réalité.', 'Quelle est l’échelle de ce dessin ?']; }, function (q) { return [q.e, 'Échelle', '']; },
      function (q) { return q.e + ' ÷ 1 = ' + q.e + '. ' + FOIS(q.e) + ' L’échelle est ' + q.e + '.'; }),
    probleme(parmi([50, 100, 200, 500, 1000, 2000]), function (q) { return ['Un dessin est fait à l’échelle ' + T(q.e) + '.', 'Quelle longueur réelle est représentée par 1 cm sur ce dessin ?']; }, function (q) { return [MEP.nb(1).divise(q.e), 'Longueur réelle', 'cm']; },
      function (q) { const r = T(MEP.nb(1).divise(q.e)); return FOIS(q.e) + ' On divise : 1 ÷ ' + T(q.e) + ' = ' + r + ', donc ' + r + ' cm.'; }),
    probleme(parmi([1000, 2000, 4000, 5000, 8000, 10000]), function (q) { return ['On peut comparer un globule rouge à un disque de 0,007 mm de diamètre.', 'Sur un dessin à l’échelle ' + T(q.e) + ', quel est le diamètre d’un globule rouge ?']; }, function (q) { return [d(7 * q.e, 3), 'Diamètre sur le dessin', 'mm']; },
      function (q) { const g = T(d(7 * q.e, 3)); return FOIS(q.e) + ' On multiplie : 0,007 × ' + T(q.e) + ' = ' + g + ', donc ' + g + ' mm.'; }),
    probleme(parmi([40, 50, 100, 200], function (alea) { return { r: alea.entier(50, 70) }; }), // r centièmes de millimètre
      function (q) { return ['Dans un livre de SVT, une jeune larve d’huître de ' + T(d(q.r, 2)) + ' mm de diamètre est représentée par un disque de ' + T(d(q.r * q.e, 3)) + ' cm de diamètre.', 'Quelle est l’échelle de cette représentation ?']; }, function (q) { return [q.e, 'Échelle', '']; },
      function (q) { const g = T(d(q.r * q.e, 2)); return 'On écrit les deux longueurs dans la même unité : ' + T(d(q.r * q.e, 3)) + ' cm = ' + g + ' mm. On divise la longueur du dessin par la longueur réelle : ' + g + ' ÷ ' + T(d(q.r, 2)) + ' = ' + q.e + '. L’échelle est ' + q.e + '.'; }),
    probleme(parmi([10, 20, 25, 50], function (alea) { return { r: alea.entier(30, 50) }; }), // r dixièmes de millimètre
      function (q) { return ['Une pièce d’horlogerie mesure ' + T(d(q.r * q.e, 1)) + ' mm de long sur un dessin technique à l’échelle ' + q.e + '.', 'Quelle est la longueur réelle de cette pièce ?']; }, function (q) { return [d(q.r, 1), 'Longueur réelle', 'mm']; },
      function (q) { const r = T(d(q.r, 1)); return FOIS(q.e) + ' On divise : ' + T(d(q.r * q.e, 1)) + ' ÷ ' + q.e + ' = ' + r + ', donc ' + r + ' mm.'; }),
    probleme(parmi([500, 600, 700, 800, 1000], function (alea) { return { r: alea.entier(20, 35) }; }), // r dix-millièmes de centimètre
      function (q) { return ['Un grain de pollen de ' + T(d(q.r, 4)) + ' cm de diamètre est représenté par un disque sur un dessin à l’échelle ' + T(q.e) + '.', 'Quel est le diamètre de ce disque sur le dessin ?']; }, function (q) { return [d(q.r * q.e, 4), 'Diamètre sur le dessin', 'cm']; },
      function (q) { const g = T(d(q.r * q.e, 4)); return FOIS(q.e) + ' On multiplie : ' + T(d(q.r, 4)) + ' × ' + T(q.e) + ' = ' + g + ', donc ' + g + ' cm.'; }),
    probleme(parmi([2000, 2500, 4000, 5000]), function (q) { return ['Un monocyte est un globule blanc. On peut le comparer à un disque de 0,02 mm de diamètre. Sur un dessin, il est représenté par un disque de ' + T(d(2 * q.e, 3)) + ' cm de diamètre.', 'Quelle est l’échelle de ce dessin ?']; }, function (q) { return [q.e, 'Échelle', '']; },
      function (q) { const g = T(d(2 * q.e, 2)); return 'On écrit les deux longueurs dans la même unité : ' + T(d(2 * q.e, 3)) + ' cm = ' + g + ' mm. ' + g + ' ÷ 0,02 = ' + T(q.e) + '. L’échelle est ' + T(q.e) + '.'; }),
    probleme(function (alea) { return { e: d(alea.entier(11, 20), 1), r: alea.entier(2, 10) }; }, function (q) { return ['On agrandit une image carrée pour l’imprimer. Le coefficient d’agrandissement est ' + T(q.e) + '. Le côté de l’image imprimée mesure ' + T(q.e.fois(q.r)) + ' cm.', 'Combien mesurait le côté de l’image avant l’agrandissement ?']; }, function (q) { return [q.r, 'Côté avant l’agrandissement', 'cm']; },
      function (q) { return 'Les longueurs ont été multipliées par ' + T(q.e) + '. On divise donc : ' + T(q.e.fois(q.r)) + ' ÷ ' + T(q.e) + ' = ' + q.r + ', donc ' + q.r + ' cm.'; }),
    { // l et k : longueur et largeur réelles, en centièmes de millimètre
      tirer: function (alea) { return jusqua(function () { return { e: 100 * alea.entier(3, 8), l: alea.entier(4, 7), k: alea.entier(2, 5) }; }, function (q) { return q.l > q.k; }); },
      texte: function (q) { return ['Sur un schéma, une cellule mesure ' + T(d(q.l * q.e, 3)) + ' cm de long et ' + T(d(q.k * q.e, 3)) + ' cm de large. Sa longueur réelle est ' + T(d(q.l, 2)) + ' mm.', 'Quelle est l’échelle de ce schéma ? {r1}', 'Quelle est la largeur réelle de la cellule ? {r2} mm']; },
      reponses: function (q) { return { r1: [q.e, 'Échelle'], r2: [d(q.k, 2), 'Largeur réelle'] }; },
      dire: function (q) { const g = T(d(q.l * q.e, 2)), h = T(d(q.k * q.e, 2)); return ['Échelle : ' + T(d(q.l * q.e, 3)) + ' cm = ' + g + ' mm et ' + g + ' ÷ ' + T(d(q.l, 2)) + ' = ' + q.e + '. L’échelle est ' + q.e + '.', 'Largeur réelle : ' + T(d(q.k * q.e, 3)) + ' cm = ' + h + ' mm et ' + h + ' ÷ ' + q.e + ' = ' + T(d(q.k, 2)) + ', donc ' + T(d(q.k, 2)) + ' mm.']; }
    },
    { // l et k : longueurs réelles de l'appareil et de la pièce, en millimètres
      tirer: function (alea) { return { e: alea.un([3, 5, 8, 10]), l: alea.entier(60, 160), k: alea.entier(10, 40) }; },
      texte: function (q) { return ['Le dessin technique d’un appareil électronique est fait à l’échelle ' + q.e + '.', 'La longueur de l’appareil sur le dessin est ' + T(d(q.l * q.e, 3)) + ' m. Quelle est sa longueur réelle ? {r1} cm', 'Une pièce de l’appareil mesure ' + T(d(q.k, 1)) + ' cm dans la réalité. Quelle est sa longueur sur le dessin ? {r2} m']; },
      reponses: function (q) { return { r1: [d(q.l, 1), 'Longueur réelle de l’appareil'], r2: [d(q.k * q.e, 3), 'Longueur de la pièce sur le dessin'] }; },
      dire: function (q) { const g = T(d(q.l * q.e, 1)), r = T(d(q.l, 1)), h = T(d(q.k * q.e, 1)); return ['Longueur réelle : ' + T(d(q.l * q.e, 3)) + ' m = ' + g + ' cm et ' + g + ' ÷ ' + q.e + ' = ' + r + ', donc ' + r + ' cm.', 'Pièce sur le dessin : ' + T(d(q.k, 1)) + ' × ' + q.e + ' = ' + h + ', donc ' + h + ' cm, c’est-à-dire ' + T(d(q.k * q.e, 3)) + ' m.']; }
    }
  ];

  const exo = {
    id: '5N5s3ex4',
    titre: 'Échelle d’agrandissement',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice', 'conversion-longueurs'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.grandeurs.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.grandeurs.solution(exo, q); },
    explication: function (q) { return MEP.grandeurs.explication(exo, q); },
    consigne: function (q, champ) { return MEP.grandeurs.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.grandeurs.saisie(exo, q); },
    regles: function (zone) { MEP.grandeurs.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Quand on dessine un objet très petit, on l’agrandit. L’échelle est alors un nombre plus grand que 1 : elle dit combien de fois le dessin est plus grand que l’objet.'), p('Exemple : à l’échelle 30, les longueurs du dessin sont 30 fois plus grandes que les longueurs réelles.'),
        liste(['Une fourmi de 4 mm : 4 × 30 = 120. Sur le dessin, elle mesure 120 mm, donc 12 cm.', 'Une patte de 90 mm sur le dessin : 90 ÷ 30 = 3. Dans la réalité, elle mesure 3 mm.', 'Pour trouver l’échelle, on écrit les deux longueurs dans la même unité, puis on divise la longueur du dessin par la longueur réelle : 120 ÷ 4 = 30.']), p('Rappel : 1 m = 100 cm et 1 cm = 10 mm.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
