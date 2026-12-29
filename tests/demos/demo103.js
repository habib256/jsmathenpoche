/*
 * tests/demos/demo103.js — solides : solide à tourner dans la figure, réponse écrite à côté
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
    id: 'demo103',
    titre: 'Solide inscrit dans un cube',
    modules: ['solides', 'nombres'],
    questions: 4,
    essais: 2,
    remarques: { vide: 'Il faut écrire tes réponses !', incomplet: 'Il manque une réponse !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero) { return [{ dedans: 'ABCDE', f: '5', a: '8', s: '5' }, { dedans: 'ACH', f: '', a: '', s: '' }, { dedans: 'ABCF', f: '4', a: '6', s: '4' }, { dedans: 'ABDEFH', f: '5', a: '9', s: '6' }, { dedans: 'ACFH', f: '4', a: '6', s: '4' }].filter(function (x) { return x.f; })[numero - 1]; },
    verifier: function (q, r) { const l = [r.f, r.a, r.s]; return !l.join('') ? 'vide' : l.indexOf('') >= 0 ? 'incomplet' : r.f === q.f && r.a === q.a && r.s === q.s ? 'juste' : 'faux'; },
    fautes: function (q, r) { return ['f', 'a', 's'].filter(function (n) { return r[n] !== q[n]; }); },
    solution: function (q) { return { f: q.f, a: q.a, s: q.s }; },
    explication: function (q) { return 'Il a ' + q.f + ' faces, ' + q.a + ' arêtes et ' + q.s + ' sommets.'; },
    consigne: function () { return 'Tourne le cube. Le solide en trait épais a {f} faces, {a} arêtes et {s} sommets.'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { f: { max: 2 }, a: { max: 2 }, s: { max: 2 } } },
    figure: function (q, zone) { MEP.creerSolideTournant(zone, { solide: ['cube', { cote: 4, noms: 'ABCDEFGH' }], vue: 'cavaliere', dessin: { dedans: q.dedans } }); },
    aide: function (zone) { MEP.creerSolideTournant(zone, { solide: ['prisme', { cotes: 5, cote: 2, hauteur: 3 }], hauteur: 260 }); zone.append(MEP.html('p', {}, 'Ce prisme a 7 faces, 15 arêtes et 10 sommets : compte d’abord ceux d’une base.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
