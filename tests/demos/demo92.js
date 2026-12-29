/*
 * tests/demos/demo92.js — grandeurs réglables : curseur, boutons + et −
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const reglage = function (q) {
    if (q.genre === 'cone') return { // deux grandeurs, dessin libre, relevés
      type: 'figure-dynamique:reglage', hauteur: 260,
      grandeurs: { h: { nom: 'Hauteur', min: 1, max: 7, pas: .5, initial: 2, unite: 'cm' } },
      mesures: [{ nom: 'V', calcul: function (v) { return v.h.fois(12); }, unite: 'cm³', arrondi: 0 }],
      releves: { min: 4, colonnes: ['h', 'V'], entetes: ['Hauteur (en cm)', 'Volume (en cm³)'] },
      dessin: function (v, g) {
        const y = 230 - 28 * v.h;
        MEP.svg('path', { 'class': 'fd-poly', d: 'M270 230V' + y + 'A90 18 0 0 1 450 ' + y + 'V230A90 18 0 0 1 270 230Z' }, g);
        MEP.svg('path', { 'class': 'fd-trait', d: 'M270 ' + y + 'A90 18 0 0 0 450 ' + y }, g);
      }
    };
    return {
      type: 'figure-dynamique:reglage',
      grandeurs: { a: { nom: 'Longueur', min: 1, max: 12, initial: 3, unite: 'cm' }, b: { nom: 'Largeur', min: 1, max: 9, initial: 2, unite: 'cm' } },
      mesures: [{ nom: 'P', calcul: function (v) { return v.a.plus(v.b).fois(2); }, unite: 'cm', arrondi: 0 }],
      objets: function (v) {
        const x = 360 - 15 * v.a, y = 210 - 15 * v.b, u = 30 * v.a, w = 30 * v.b;
        return { A: ['point', x, y], B: ['point', x + u, y], C: ['point', x + u, y + w], D: ['point', x, y + w], r: ['polygone', 'A', 'B', 'C', 'D'], l: ['cote', 'A', 'B'], m: ['cote', 'B', 'C'] };
      }
    };
  };
  const exo = {
    id: 'demo92',
    titre: 'Grandeurs réglables',
    questions: 3,
    essais: 2,
    remarques: { vide: 'Il faut régler la figure !', incomplet: 'Il faut quatre relevés différents !' },
    messages: { faux: 'Faux !', perimetre: 'Le périmètre est bon, mais pas l’aire !' },
    tirer: function (numero, alea) {
      const a = alea.entier(6, 11), b = alea.entier(3, 5);
      return { genre: numero === 3 ? 'cone' : 'rectangle', a: a, b: b };
    },
    figure: function (q, zone, champ) { zone.append(champ('reglage')); if (q.genre === 'cone') zone.append(champ('releves')); },
    saisie: reglage,
    modules: ['figure-dynamique'],
    verifier: function (q, r) {
      if (q.genre === 'cone') { const e = MEP.verifierReleves(r.releves, 4); return e !== 'juste' ? e : Number(r.h) === q.b ? 'juste' : 'faux'; }
      if (!r.a) return 'vide';
      const a = Number(r.a), b = Number(r.b);
      return a * b === q.a * q.b && a + b === q.a + q.b ? 'juste' : a + b === q.a + q.b ? 'perimetre' : 'faux';
    },
    solution: function (q) {
      if (q.genre === 'cone') return { h: String(q.b), releves: MEP.releverFigure(reglage(q), [1, 2, 6, 7].map(function (h) { return { h: h }; })) };
      return { a: String(q.a), b: String(q.b) };
    },
    explication: function (q) { return q.genre === 'cone' ? 'Le volume est proportionnel à la hauteur : ' + 12 * q.b + ' ÷ 12 = ' + q.b + '.' : q.a + ' × ' + q.b + ' = ' + q.a * q.b + ' et 2 × (' + q.a + ' + ' + q.b + ') = ' + 2 * (q.a + q.b) + '.'; },
    consigne: function (q) { return q.genre === 'cone' ? 'Fais quatre relevés, puis règle la hauteur du cylindre pour que son volume soit ' + 12 * q.b + ' cm³.' : 'Règle le rectangle : aire ' + q.a * q.b + ' cm², périmètre ' + 2 * (q.a + q.b) + ' cm.'; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Les boutons + et − changent la grandeur d’un pas. Le curseur va plus vite.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
