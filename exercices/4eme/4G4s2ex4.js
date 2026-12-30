/*
 * 4G4s2ex4.js — « Écrire la relation »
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
    id: '4G4s2ex4',
    titre: 'Écrire la relation',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    get remarques() { return Object.assign({}, MEP.g44.remarquesCos, { incomplet: 'Il faut saisir les deux réponses !' }); },
    get messages() { return { inverse: MEP.g44.INVERSE, faux: 'Faux !' }; },
    tirer: function (numero, alea) { return MEP.g44.tirer(numero, alea, numero % 2 === 1); },
    verifier: function (q, r) {
      const G = MEP.g44, l = [r.num, r.den], vides = l.filter(function (t) { return !t; }).length;
      return vides ? vides === 2 ? 'vide' : 'incomplet' : l.map(G.ecritureLongueur).filter(Boolean)[0] || G.jugerRapport(r.num, r.den, G.adjacent(q), G.hypotenuse(q));
    },
    solution: function (q) { return { num: MEP.g44.adjacent(q), den: MEP.g44.hypotenuse(q) }; },
    autresJustes: function (q) { const s = exo.solution(q), r = MEP.g3.retourne; return [{ num: r(s.num), den: s.den }, { num: s.num, den: r(s.den) }, { num: r(s.num), den: r(s.den) }]; },
    exemples: function (q) {
      const s = exo.solution(q), o = MEP.g44.oppose(q);
      return [[{ num: s.den, den: s.num }, 'inverse'], [{ num: o, den: s.den }, 'faux'], [{ num: s.num, den: o }, 'faux'], [{ num: '[' + s.num + ']', den: s.den }, 'crochets'], [{ num: s.num, den: '' }, 'incomplet'], [{ num: s.num[0], den: s.den }, 'ecriture'], [{ num: s.num[0] + s.num[0], den: s.den }, 'double']];
    },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Le triangle ' + MEP.g44.triangle(q) + ' est rectangle en ' + q.l[q.droit] + ', donc :'), MEP.html('p', {}, [MEP.g44.rapport(MEP.g44.nomAngle(q), champ)])]; },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort(); }, majuscules: true, champs: { num: { max: 2, etiquette: 'Numérateur' }, den: { max: 2, etiquette: 'Dénominateur' } } },
    figure: function (q, zone) { MEP.g44.dessiner(zone, q); },
    explication: function (q) { return MEP.g44.expliquer(q); },
    aide: function (zone) { MEP.g44.aideCosinus(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
