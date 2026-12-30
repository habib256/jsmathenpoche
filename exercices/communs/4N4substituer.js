/*
 * 4N4substituer.js — remplacer la lettre par des entiers (4N4s1ex2 et 4N4s1ex3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { numero, x, nom, a, b, c, d, e, valeurs: { v1: 0, v2: 1, v3: c } }
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const P = function (n) { return MEP.litteral.par(n); };

  // Les cinq expressions : écriture, calcul (v remplace la lettre), étape intermédiaire et valeur.
  const FORMES = {
    1: {
      texte: function (q) { return q.a + q.x + ' + ' + q.b; },
      calcul: function (q, v) { return [q.a + ' × ' + P(v) + ' + ' + q.b, q.a * v + ' + ' + q.b]; },
      valeur: function (q, v) { return q.a * v + q.b; }
    },
    2: {
      texte: function (q) { return '(' + q.a + q.x + ' + ' + q.b + ')(' + q.d + q.x + ' + ' + q.e + ')'; },
      calcul: function (q, v) { return ['(' + q.a + ' × ' + P(v) + ' + ' + q.b + ')(' + q.d + ' × ' + P(v) + ' + ' + q.e + ')', (q.a * v + q.b) + ' × ' + P(q.d * v + q.e)]; },
      valeur: function (q, v) { return (q.a * v + q.b) * (q.d * v + q.e); }
    },
    3: {
      texte: function (q) { return '(' + q.a + q.x + ' - ' + q.b + ')(' + q.d + ' - ' + q.e + q.x + ')'; },
      calcul: function (q, v) { return ['(' + q.a + ' × ' + P(v) + ' - ' + q.b + ')(' + q.d + ' - ' + q.e + ' × ' + P(v) + ')', (q.a * v - q.b) + ' × ' + P(q.d - q.e * v)]; },
      valeur: function (q, v) { return (q.a * v - q.b) * (q.d - q.e * v); }
    },
    4: {
      texte: function (q) { return q.x + '² + ' + q.a + q.x + ' - ' + q.b; },
      calcul: function (q, v) { return [P(v) + '² + ' + q.a + ' × ' + P(v) + ' - ' + q.b, v * v + ' + ' + P(q.a * v) + ' - ' + q.b]; },
      valeur: function (q, v) { return v * v + q.a * v - q.b; }
    },
    5: {
      texte: function (q) { return q.a + q.x + '² - ' + q.b + q.x + ' + 1'; },
      calcul: function (q, v) { return [q.a + ' × ' + P(v) + '² - ' + q.b + ' × ' + P(v) + ' + 1', q.a * v * v + ' - ' + P(q.b * v) + ' + 1']; },
      valeur: function (q, v) { return q.a * v * v - q.b * v + 1; }
    }
  };

  MEP.substituer4N4 = {
    FORMES: FORMES,
    // Valeurs attendues : { v1: …, v2: … }
    attendus: function (q) {
      const r = {};
      Object.keys(q.valeurs).forEach(function (n) { r[n] = FORMES[q.numero].valeur(q, q.valeurs[n]) || 0; }); // || 0 : jamais -0
      return r;
    },
    solution: function (q) { const a = MEP.substituer4N4.attendus(q), r = {}; Object.keys(a).forEach(function (n) { r[n] = MEP.litteral.saisir(a[n]); }); return r; },
    explication: function (q) {
      const L = MEP.litteral, a = MEP.substituer4N4.attendus(q);
      return Object.keys(a).reduce(function (l, n) {
        const v = q.valeurs[n], c = FORMES[q.numero].calcul(q, v);
        return l.concat(MEP.html('span', { style: 'display:block;margin-top:8px' }, ['Pour ', L.E(q.x + ' = ' + v), ' :']), L.lignes([q.nom + ' = ' + c[0], q.nom + ' = ' + c[1], q.nom + ' = ' + a[n]]));
      }, []);
    },
    consigne: function (q, champ) {
      const L = MEP.litteral;
      return [L.p(['Donne la valeur de ', L.E(q.nom + ' = ' + FORMES[q.numero].texte(q)), ' pour les valeurs suivantes du nombre ', L.E(q.x), ' :'])]
        .concat(Object.keys(q.valeurs).map(function (n) { return L.p(['Pour ', L.E(q.x + ' = ' + q.valeurs[n]), ', ' + q.nom + ' = ', champ(n)]); }));
    },
    exemples: function (q) {
      const a = MEP.substituer4N4.attendus(q), s = MEP.substituer4N4.solution(q), n = Object.keys(s)[1], avec = function (v) { const r = Object.assign({}, s); r[n] = v; return r; };
      return [[avec(''), 'incomplet'], [avec('3−'), 'ecriture'], [avec('0' + s[n].replace('−', '')), a[n] < 0 ? 'faux' : 'juste'], [avec(MEP.litteral.saisir(a[n] + 1)), 'faux']];
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
