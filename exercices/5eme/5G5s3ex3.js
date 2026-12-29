/*
 * 5G5s3ex3.js — « Parallélisme et angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // paire : rangs des angles (voir 5G5angles.js) ; a = base + pas × (0 à fois) ; b = a, ou 180 − a (somme) ; ecart : ce que l'on ajoute à b une fois sur deux.
  const QUESTIONS = [
    { paire: [2, 6], base: 100, pas: 4, fois: 6, ecart: 1 }, { paire: [3, 5], base: 30, pas: 4, fois: 6, ecart: 1 }, { paire: [3, 6], base: 50, pas: 0, fois: 0, ecart: 10, somme: true },
    { paire: [1, 7], base: 40, pas: 4, fois: 6, ecart: 1 }, { paire: [4, 8], base: 100, pas: 4, fois: 6, ecart: 1 }, { paire: [1, 8], base: 40, pas: 4, fois: 6, ecart: 1, somme: true },
    { paire: [4, 6], base: 100, pas: 4, fois: 6, ecart: 1 }, { paire: [4, 5], base: 50, pas: 10, fois: 2, ecart: 10, somme: true }, { paire: [2, 7], base: 100, pas: 4, fois: 6, ecart: 1, somme: true },
    { paire: [3, 7], base: 90, pas: 0, fois: 0, ecart: 0 }
  ];

  const exo = {
    id: '5G5s3ex3',
    titre: 'Parallélisme et angles',
    essais: 1,
    modules: ['figures', 'choix', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const s = QUESTIONS[numero - 1], a = s.base + s.pas * alea.entier(0, s.fois), j = s.ecart * alea.entier(0, 1);
      return { paire: s.paire, a: a, b: (s.somme ? 180 - a : a) + j, vrai: j === 0, tourne: alea.entier(-10, 10), sens: alea.entier(0, 1) };
    },
    solution: function (q) { return q.vrai ? 'vrai' : 'faux'; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    exemples: function (q) { return [[q.vrai ? 'faux' : 'vrai', 'faux']]; },
    explication: function (q) {
      const g = MEP.angles5.genre(q.paire[0], q.paire[1]), fin = q.vrai ? ' Donc les droites (d) et (d’) sont parallèles.' : ' Donc les droites (d) et (d’) ne sont pas parallèles.';
      if (g !== 'meme-cote') return 'Les deux angles marqués sont ' + g + (q.vrai ? ' et ont la même mesure, ' + q.a + '°.' : ', mais ils n’ont pas la même mesure : ' + q.a + '° et ' + q.b + '°.') + fin;
      return 'L’angle adjacent à celui de ' + q.a + '° mesure 180 − ' + q.a + ' = ' + (180 - q.a) + '°. Cet angle et celui de ' + q.b + '° sont correspondants' + (q.vrai ? ' et ont la même mesure.' : ', mais ils n’ont pas la même mesure.') + fin;
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Les droites (d) et (d’) sont parallèles.'), h('p', { 'class': 'mode' }, 'Vrai ou faux ? Sers-toi des mesures écrites : à l’œil, on ne voit pas une différence de 1°.'), champ('reponse')];
    },
    saisie: { type: 'choix', choix: [['vrai', 'Vrai'], ['faux', 'Faux']], colonnes: 2 },
    figure: function (q, zone) {
      const A = MEP.angles5, un = q.paire[0] % 2 ? q.a : 180 - q.a, deux = q.paire[1] % 2 ? q.b : 180 - q.b; // angles 1 et 5
      const ef = q.tourne + un, centre = [320, 190], demi = Math.min(125, 68 / Math.sin(un * Math.PI / 180)), G = A.polaire(centre, -demi, ef), H = A.polaire(centre, demi, ef);
      const f = A.secante({ G: G, H: H, ab: q.tourne, cd: ef - deux }), svg = A.feuille(zone, 640, 380, 'Droites (d) et (d’) coupées par une sécante ; angles de ' + q.a + '° et ' + q.b + '°');
      f.marquer(svg, q.paire[0], q.a === 90 ? { droit: true, texte: '90°' } : { texte: q.a + '°' });
      f.marquer(svg, q.paire[1], q.b === 90 ? { droit: true, texte: '90°' } : { texte: q.b + '°' });
      [[G, f.ab, '(d)'], [H, f.cd, '(d’)']].forEach(function (x) {
        const k = Math.cos(x[1] * Math.PI / 180), g = (x[0][0] - 45) / k, d = (595 - x[0][0]) / k, n = A.polaire(x[0], d - 14, x[1]);
        A.droite(svg, x[0], x[1], g, d);
        A.texte(svg, [n[0], n[1] - 20], x[2]);
      });
      A.droite(svg, centre, ef, demi + 85, demi + 85);
    },
    aide: function (zone) {
      const A = MEP.angles5, l = function (i, j, t) { return A.ligneAide(A.vignette(i, j, t, { ef: 58 }), t); };
      zone.append(MEP.html('p', {}, 'Deux droites sont coupées par une sécante.'),
        l(3, 5, 'Si deux angles alternes-internes ont la même mesure, alors les droites sont parallèles. S’ils n’ont pas la même mesure, elles ne sont pas parallèles.'),
        l(4, 8, 'La même règle marche avec deux angles correspondants.'),
        MEP.html('p', {}, 'Si les angles marqués ne sont ni alternes-internes ni correspondants, calcule d’abord la mesure d’un angle voisin : deux angles opposés par le sommet ont la même mesure, deux angles supplémentaires ont pour somme 180°.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
