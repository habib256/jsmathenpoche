/*
 * demo2.js — choix multiple et étiquettes à ranger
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
    id: 'demo2',
    titre: 'Démonstration : cases à cocher et rangement',
    questions: 5,
    essais: 2,
    modules: ['choix', 'etiquettes'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Il manque une réponse !' },
    tirer: function (numero, alea) { return { liste: alea.parmi(4, [2, 3, 4, 5, 6, 7, 8, 9]).map(String) }; },
    pairs: function (q) { return q.liste.filter(function (n) { return Number(n) % 2 === 0; }).concat(q.liste.every(function (n) { return Number(n) % 2; }) ? ['aucun'] : []); },
    verifier: function (q, r) {
      const s = exo.solution(q), places = ['r1', 'r2', 'r3', 'r4'], vides = places.filter(function (n) { return !r[n]; }).length;
      if (vides === 4 && !r.pairs.length) return 'vide';
      if (vides || !r.pairs.length) return 'incomplet';
      return places.every(function (n) { return r[n] === s[n]; }) && r.pairs.slice().sort().join() === s.pairs.slice().sort().join() ? 'juste' : 'faux';
    },
    solution: function (q) { const t = q.liste.slice().sort(); return { r1: t[0], r2: t[1], r3: t[2], r4: t[3], pairs: exo.pairs(q) }; },
    explication: function () { return 'Du plus petit au plus grand.'; },
    consigne: function (q, champ) { return [MEP.html('p', {}, ['Range : ', champ('r1'), ' < ', champ('r2'), ' < ', champ('r3'), ' < ', champ('r4')]), MEP.html('p', {}, 'Puis coche les nombres pairs.')]; },
    saisie: [
      { type: 'etiquettes', etiquettes: function (q) { return q.liste.map(function (n) { return [n, n]; }); }, cibles: { r1: { classe: 'petite' }, r2: { classe: 'petite' }, r3: { classe: 'petite' }, r4: { classe: 'petite' } } },
      { type: 'cases', colonnes: 5, groupes: function (q) { return { pairs: { choix: q.liste.concat('aucun').map(function (n) { return [n, n]; }) } }; } }
    ],
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Un nombre pair se termine par 0, 2, 4, 6 ou 8.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
