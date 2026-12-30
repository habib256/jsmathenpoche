/*
 * 3N6s3ex3.js — « Vitesse, astronomie (1) »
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
  const EXACT = 'N’arrondis pas ton résultat.';
  // Écriture scientifique d'un nombre exact : [mantisse, exposant].
  const sci = function (n) { const s = MEP.scientifique(MEP.saisi(n)); return [MEP.saisi(s.mantisse), Number(MEP.saisi(s.exposant).replace('−', '-'))]; };
  const formule = function (v) { return '$' + G().sci(v) + '$'; };

  const PROBLEMES = [
    {
      tirer: function (alea) { let q; do q = { n: alea.entier(2, 9), m: alea.entier(2, 5) }; while (q.n === q.m); return q; },
      texte: function (q) { return [G().LUMIERE, 'Quelle est la distance parcourue par la lumière en ' + q.n + ' min ? {minutes}', 'Quelle est la distance parcourue par la lumière en ' + q.m + ' h ? {heures}', 'Tu peux répondre en écriture scientifique ou en écriture décimale.']; },
      reponses: function (q) { return { minutes: { genre: 'libre', v: sci(MEP.nb(18000000 * q.n)), etiquette: 'Distance parcourue en ' + q.n + ' min', unite: 'km' }, heures: { genre: 'libre', v: sci(MEP.nb(1080000000 * q.m)), etiquette: 'Distance parcourue en ' + q.m + ' h', unite: 'km' } }; },
      dire: function (q) {
        const r = PROBLEMES[0].reponses(q), un = function (d, s, v) { return d + ' = ' + T(s) + ' s. $' + MEP.saisi(MEP.nb(s)) + '×3×10^(5) = ' + MEP.saisi(MEP.nb(3 * s)) + '×10^(5) = ' + G().sci(v) + '$, donc la distance est ' + formule(v) + ' km, ou ' + G().decimal(v).texte() + ' km.'; };
        return [un(q.n + ' min', 60 * q.n, r.minutes.v), un(q.m + ' h', 3600 * q.m, r.heures.v)];
      }
    },
    {
      tirer: function (alea) { return { astre: alea.entier(0, 8) }; },
      texte: function (q) { return [G().LUMIERE, G().tableau(), 'Combien de temps met la lumière pour aller du Soleil à ' + G().PLANETES[q.astre][0] + ' ? Choisis la forme de ta réponse.', 'Réponse : {reponse}']; },
      reponses: function (q) { return { reponse: { genre: 'duree', v: G().PLANETES[q.astre][1] * 10 / 3, formes: [['s'], ['min', 's']].concat(q.astre > 4 ? [['h', 'min', 's']] : []) } }; },
      dire: function (q) {
        const d = G().PLANETES[q.astre][1], s = d * 10 / 3, f = [['min', 's']].concat(q.astre > 4 ? [['h', 'min', 's']] : []);
        return ['t = d ÷ v : ' + T(1000000 * d) + ' ÷ 300 000 = ' + T(s) + '. La lumière met ' + T(s) + ' s, c’est-à-dire ' + f.map(function (x) { return MEP.ecrireDuree(s, x); }).join(', ou ') + '.'];
      }
    },
    {
      tirer: function (alea) { return { n: alea.entier(2, 6), ordre: alea.melange([0, -4, 3, 10, -20]) }; },
      texte: function (q) { return [G().LUMIERE, 'Choisis l’écriture scientifique de la distance parcourue par la lumière en ' + q.n + ' jours, en kilomètres.']; },
      // écarts en millièmes sur le nombre décimal ; 0 : la bonne écriture
      choix: function (q) { const v = sci(MEP.decimal(2592 * q.n, 3).fois(10000000000)); return q.ordre.map(function (e) { return ['e' + (e + 20), G().sci([MEP.saisi(MEP.nb(v[0]).plus(MEP.decimal(e, 3))), v[1]]) + ' "km"']; }); },
      reponses: function () { return { reponse: { genre: 'choix', v: 'e20', choix: PROBLEMES[2].choix } }; },
      dire: function (q) { const s = 86400 * q.n, v = sci(MEP.nb(300000).fois(s)); return ['Durée en secondes : ' + q.n + ' × 24 × 3 600 = ' + T(s) + '.', 'Distance en kilomètres : $' + MEP.saisi(MEP.nb(s)) + '×3×10^(5) = ' + MEP.saisi(MEP.nb(3 * s)) + '×10^(5) = ' + G().sci(v) + '$, donc la distance est ' + formule(v) + ' km.']; }
    },
    {
      tirer: function () { return {}; },
      texte: function () { return [G().LUMIERE, 'Une unité utilisée en astronomie est l’année-lumière : c’est la distance que parcourt la lumière en une année julienne.', 'Calcule cette distance, en écriture scientifique, sachant qu’une année julienne compte 365,25 jours. ' + EXACT, 'Réponse : {reponse}']; },
      reponses: function () { return { reponse: { genre: 'sci', v: ['9,467 28', 12], unite: 'km' } }; },
      dire: function () { return ['Durée en secondes : 365,25 × 24 × 3 600 = 31 557 600.', 'Distance en kilomètres : $31 557 600×3×10^(5) = 94 672 800×10^(5) = 9,467 28×10^(12)$, donc une année-lumière vaut $9,467 28×10^(12)$ km.']; }
    },
    {
      tirer: function (alea) { return { d: 2 * alea.entier(20, 52) }; },
      texte: function (q) { return ['Une année-lumière vaut environ $9,5×10^(12)$ km.', 'Deux étoiles sont distantes de ' + q.d + ' années-lumière. Exprime cette distance en kilomètres, en écriture scientifique. ' + EXACT, 'Réponse : {reponse}']; },
      reponses: function (q) { return { reponse: { genre: 'sci', v: [MEP.saisi(MEP.decimal(95 * q.d, 3)), 14], unite: 'km' } }; },
      dire: function (q) { const v = PROBLEMES[4].reponses(q).reponse.v, n = MEP.saisi(MEP.decimal(95 * q.d, 1)); return ['$' + q.d + '×9,5×10^(12) = ' + n + '×10^(12) = ' + G().sci(v) + '$, donc la distance est ' + formule(v) + ' km.']; }
    }
  ];

  const exo = {
    id: '3N6s3ex3',
    titre: 'Vitesse, astronomie (1)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'figures', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N6s3grandeurs'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return MEP.astronomie3N6.REMARQUES; },
    get messages() { return MEP.astronomie3N6.MESSAGES; },
    liste: PROBLEMES,
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const g = G();
      g.aideVitesse(zone);
      zone.append(g.p('Exemple 1 : le son parcourt environ 340 m en 1 s. En 5 min, c’est-à-dire 300 s, il parcourt $340×300 = 102 000$ m, soit $1,02×10^(5)$ m.'),
        g.p('Exemple 2 : pour parcourir 45 000 000 km à 300 000 km/s, il faut 45 000 000 ÷ 300 000 = 150 s. 150 = 2 × 60 + 30, donc 150 s = 2 min 30 s.'));
      g.aideScientifique(zone);
    }
  };
  // Réponses, vérification et correction : MEP.astronomie3N6.
  ['tirer', 'verifier', 'fautes', 'solution', 'exemples', 'autresJustes', 'explication', 'consigne', 'saisie'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.astronomie3N6; return g[nom].apply(g, [exo].concat(Array.prototype.slice.call(arguments))); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
