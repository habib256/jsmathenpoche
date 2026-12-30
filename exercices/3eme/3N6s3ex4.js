/*
 * 3N6s3ex4.js — « Vitesse, astronomie (2) »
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
  const G = function () { return MEP.astronomie3N6; };
  const FORME = 'Tu peux répondre en écriture scientifique ou en écriture décimale.';
  const ORBITES = [['Mercure', 57, 880], ['Vénus', 108, 2247], ['la Terre', 150, 3652.5], ['Mars', 228, 6870]]; // rayon en millions de km, dixièmes de jour
  const secondes = function (o) { return o[2] * 8640; };
  const tour = function (o) { return 6280000 * o[1]; }; // 2 × 3,14 × rayon, en km
  const ecart = function (d) { return MEP.nb(Math.abs(150 - d)).divise(150); };

  const PROBLEMES = [
    { // galaxie à 0,9 × j × 10^p km ; aller et retour à 3 × 10^5 km/s, année de 3 × 10^7 s : 0,2 × j × 10^(p − 12) années
      tirer: function (alea) { return { j: alea.un([2, 3, 4, 6, 7, 8, 9, 10]), p: alea.entier(18, 22) }; },
      texte: function (q) {
        return [G().LUMIERE, 'Une galaxie est située à environ $' + G().sci([MEP.saisi(MEP.decimal(9 * q.j, 1)), q.p]) + '$ km de la nôtre. On suppose qu’une année dure environ $3×10^(7)$ s.',
          'Un signal part de la Terre vers cette galaxie, à la vitesse de la lumière. Dès son arrivée, une réponse est émise vers nous, à la même vitesse. Combien d’années s’écouleront entre le départ du signal et la réception de la réponse ?', FORME, 'Réponse : {reponse}'];
      },
      reponses: function (q) { return { reponse: { genre: 'libre', v: q.j < 5 ? [String(2 * q.j), q.p - 13] : [MEP.saisi(MEP.decimal(2 * q.j, 1)), q.p - 12], unite: 'années' } }; },
      dire: function (q) {
        const d = MEP.decimal(9 * q.j, 1), v = PROBLEMES[0].reponses(q).reponse.v, r = MEP.saisi(MEP.decimal(2 * q.j, 1)), s = '×10^(' + (q.p - 12) + ')';
        return ['En une année, la lumière parcourt $3×10^(5)×3×10^(7) = 9×10^(12)$ km. Le signal et la réponse parcourent $2×' + MEP.saisi(d) + '×10^(' + q.p + ')$ km.',
          '$(2×' + MEP.saisi(d) + '×10^(' + q.p + '))/(9×10^(12)) = ' + r + s + (q.j < 5 ? ' = ' + G().sci(v) : '') + '$, soit ' + G().decimal(v).texte() + ' années.'];
      }
    },
    {
      tirer: function (alea) { return { d: 102 + 2 * alea.entier(0, 245) }; },
      texte: function (q) { return ['À l’échelle du Système solaire, on utilise l’unité astronomique (ua) : c’est la distance moyenne entre le Soleil et la Terre, soit 150 millions de km.', 'Une comète passe à ' + T(MEP.decimal(q.d, 2)) + ' ua de nous. Quelle distance cela représente-t-il ?', FORME, 'Réponse : {reponse}']; },
      reponses: function (q) { return { reponse: { genre: 'libre', v: [MEP.saisi(MEP.decimal(15 * q.d, 3)), 8], unite: 'km' } }; },
      dire: function (q) { const d = MEP.saisi(MEP.decimal(q.d, 2)), v = PROBLEMES[1].reponses(q).reponse.v; return ['$' + d + '×150×10^(6) = ' + MEP.saisi(MEP.decimal(150 * q.d, 2)) + '×10^(6) = ' + G().sci(v) + '$ km, ou bien ' + d + ' × 150 000 000 = ' + G().decimal(v).texte() + ' km.']; }
    },
    {
      tirer: function (alea) { const l = alea.parmi(2, [0, 1, 3, 4, 5, 6, 7, 8]); return { n: l[0], m: l[1] }; },
      texte: function (q) { const P = G().PLANETES; return ['On rappelle que 1 unité astronomique (ua) vaut 150 millions de km.', G().tableau(), 'Calcule, en unités astronomiques :', 'la distance entre la Terre et ' + P[q.n][0] + ', quand ces deux astres sont alignés avec le Soleil, du même côté : {terre} ua', 'la distance entre le Soleil et ' + P[q.m][0] + ' : {soleil} ua']; },
      reponses: function (q) { const P = G().PLANETES; return { terre: { genre: 'nombre', v: ecart(P[q.n][1]), etiquette: 'Distance entre la Terre et ' + P[q.n][0] + ', en ua' }, soleil: { genre: 'nombre', v: MEP.nb(P[q.m][1]).divise(150), etiquette: 'Distance entre le Soleil et ' + P[q.m][0] + ', en ua' } }; },
      dire: function (q) {
        const P = G().PLANETES, a = P[q.n], b = P[q.m], e = Math.abs(150 - a[1]);
        return ['Terre et ' + a[0] + ' : ' + T(Math.max(150, a[1])) + ' − ' + T(Math.min(150, a[1])) + ' = ' + T(e) + ' millions de km, et ' + T(e) + ' ÷ 150 = ' + T(ecart(a[1])) + ', soit ' + T(ecart(a[1])) + ' ua.', 'Soleil et ' + b[0] + ' : ' + T(b[1]) + ' ÷ 150 = ' + T(MEP.nb(b[1]).divise(150)) + ', soit ' + T(MEP.nb(b[1]).divise(150)) + ' ua.'];
      }
    },
    {
      tirer: function (alea) { return { o: alea.entier(0, 3) }; },
      texte: function (q) { const o = ORBITES[q.o]; return ['On considère que ' + o[0] + ' décrit autour du Soleil un cercle de rayon ' + o[1] + ' millions de km en ' + T(MEP.nb(Math.round(10 * o[2])).divise(100)) + ' jours.', 'Quelle est sa vitesse sur ce cercle, arrondie à l’unité ? Prends π ≈ 3,14.', 'Réponse : {reponse} km/s']; },
      reponses: function (q) { const o = ORBITES[q.o]; return { reponse: { genre: 'nombre', v: MEP.nb(Math.floor((2 * tour(o) + secondes(o)) / (2 * secondes(o)))) } }; },
      dire: function (q) {
        const o = ORBITES[q.o], j = T(MEP.nb(Math.round(10 * o[2])).divise(100)), v = PROBLEMES[3].reponses(q).reponse.v.texte();
        return ['Longueur du cercle : 2 × 3,14 × ' + T(1000000 * o[1]) + ' = ' + T(tour(o)) + ', soit ' + T(tour(o)) + ' km.', 'Durée : ' + j + ' × 24 × 3 600 = ' + T(secondes(o)) + ', soit ' + T(secondes(o)) + ' s.', T(tour(o)) + ' ÷ ' + T(secondes(o)) + ' ≈ ' + v + '. La vitesse est environ ' + v + ' km/s.'];
      }
    },
    {
      tirer: function (alea) { return { v: alea.entier(20, 49), n: alea.entier(50, 149) }; },
      texte: function (q) { return ['On rappelle qu’une unité astronomique (1 ua) vaut environ $1,5×10^(8)$ km et qu’une année dure environ $3×10^(7)$ s.', 'Dans un film, une comète située à ' + T(MEP.decimal(2 * q.v * q.n, 1)) + ' ua se dirige vers la Terre à la vitesse de ' + q.v + ' km/s. Dans combien d’années l’atteindra-t-elle ?', 'Réponse : {reponse} ans']; },
      reponses: function (q) { return { reponse: { genre: 'nombre', v: MEP.nb(q.n) } }; },
      dire: function (q) {
        const d = MEP.decimal(2 * q.v * q.n, 1), D = MEP.saisi(d.fois('1,5')), a = MEP.saisi(MEP.nb(3 * q.v));
        return ['Distance : $' + MEP.saisi(d) + '×1,5×10^(8) = ' + D + '×10^(8)$ km.', 'En une année, la comète parcourt $' + q.v + '×3×10^(7) = ' + a + '×10^(7)$ km.', '$(' + D + '×10^(8))/(' + a + '×10^(7)) = ' + q.n + '$. La comète atteindra la Terre dans ' + q.n + ' ans.'];
      }
    }
  ];

  const exo = {
    id: '3N6s3ex4',
    titre: 'Vitesse, astronomie (2)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'figures', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N6s3grandeurs'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return MEP.astronomie3N6.REMARQUES; },
    get messages() { const m = MEP.astronomie3N6.MESSAGES; return { faux: m.faux, mantisse: m.mantisse }; },
    liste: PROBLEMES,
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const g = G();
      g.aideVitesse(zone);
      zone.append(g.p('Exemple 1 : à 300 000 km/s, en $6×10^(4)$ s, la lumière parcourt $3×10^(5)×6×10^(4) = 18×10^(9) = 1,8×10^(10)$ km.'),
        g.p('Exemple 2 : 1 ua = 150 millions de km. 45 millions de km font 45 ÷ 150 = 0,3 ua ; 0,4 ua font 0,4 × 150 = 60 millions de km.'),
        g.p('Exemple 3 : un point fait un tour de cercle de rayon 50 m en 20 s. La longueur du cercle est 2 × π × rayon : 2 × 3,14 × 50 = 314 m. Sa vitesse est 314 ÷ 20 = 15,7 m/s.'));
      g.aideScientifique(zone);
    }
  };
  // Réponses, vérification et correction : MEP.astronomie3N6.
  ['tirer', 'verifier', 'fautes', 'solution', 'exemples', 'autresJustes', 'explication', 'consigne', 'saisie'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.astronomie3N6; return g[nom].apply(g, [exo].concat(Array.prototype.slice.call(arguments))); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
