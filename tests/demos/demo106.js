/*
 * tests/demos/demo106.js — solides : régler les longueurs d’un patron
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
    id: 'demo106',
    titre: 'Patron à régler',
    modules: ['solides', 'nombres'],
    questions: 6,
    essais: 2,
    remarques: { vide: 'Il faut régler le patron !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero % 3 === 1) { const r = alea.entier(1, 4), h = alea.entier(4, 7); return { genre: 'cylindre', d: { rayon: r, hauteur: h }, bon: { rayon: String(r), longueur: ['6.3', '12.6', '18.8', '25.1'][r - 1], hauteur: String(h) } }; }
      if (numero % 3 === 2) { const c = alea.un([[1, 6, 60], [2, 6, 120], [3, 6, 180], [2, 8, 90], [4, 6, 240]]); return { genre: 'cone', d: { rayon: c[0], generatrice: c[1] }, bon: { angle: String(c[2]) } }; }
      const t = alea.un([[3, 5, 6], [3, 4, 6], [5, 6, 7]]), h = alea.entier(5, 7);
      return { genre: 'prisme', d: { l: t, hauteur: h }, bon: { AB: String(t[0]), BC: String(t[1]), CA: String(t[2]), hauteur: String(h) } };
    },
    options: function (q) { return q.genre === 'prisme' ? { permutables: [['AB', 'BC', 'CA']] } : q.genre === 'cylindre' ? { tolerance: { longueur: '0.1' } } : {}; },
    verifier: function (q, r) { return MEP.comparerReglages(r, q.bon, exo.options(q)).code; },
    fautes: function (q, r) { return MEP.comparerReglages(r, q.bon, exo.options(q)).fautes; },
    solution: function (q) { return q.bon; },
    exemples: function (q) { return q.genre === 'cylindre' ? [[Object.assign({}, q.bon, { longueur: '12' }), 'faux']] : []; },
    autresJustes: function (q) { return q.genre === 'cylindre' ? [-1, 1].map(function (d) { return Object.assign({}, q.bon, { longueur: MEP.nb(q.bon.longueur.replace('.', ',')).plus(MEP.nb('0,1').fois(d)).texte().replace(',', '.') }); }) : []; },
    explication: function (q) { return q.genre === 'cylindre' ? 'La longueur du rectangle est le périmètre du disque : 2 × π × ' + q.d.rayon + ' ≈ ' + q.bon.longueur.replace('.', ',') + ' cm.' : q.genre === 'cone' ? 'L’angle est proportionnel à l’arc : 360 × ' + q.d.rayon + ' ÷ ' + q.d.generatrice + ' = ' + q.bon.angle + '°.' : 'Les rectangles ont pour largeurs les côtés de la base.'; },
    consigne: function (q) {
      if (q.genre === 'cylindre') return 'Règle le patron d’un cylindre de rayon ' + q.d.rayon + ' cm et de hauteur ' + q.d.hauteur + ' cm (longueur au dixième).';
      if (q.genre === 'cone') return 'Un cône a pour rayon ' + q.d.rayon + ' cm et pour génératrice ' + q.d.generatrice + ' cm. Règle l’angle de son patron.';
      return 'Règle le patron d’un prisme droit de hauteur ' + q.d.hauteur + ' cm dont la base est un triangle de côtés ' + q.d.l.join(' cm, ') + ' cm.';
    },
    saisie: function (q) {
      if (q.genre === 'cylindre') return { type: 'solides:patron', reglages: { rayon: { max: 4 }, longueur: { max: 26 }, hauteur: { max: 7 } }, unite: 'cm' };
      if (q.genre === 'cone') return { type: 'solides:patron', solide: 'cone', reglages: { angle: { pas: 10, max: 300, depart: 40 } }, fixes: { rayon: q.d.rayon, generatrice: q.d.generatrice } };
      return { type: 'solides:patron', solide: 'prisme', base: ['A', 'B', 'C'], reglages: { AB: { max: 7 }, BC: { max: 7 }, CA: { max: 7 }, hauteur: { max: 8 } }, unite: 'cm' };
    },
    figure: function (q, zone, champ) { zone.append(champ('patron')); },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Le rectangle s’enroule autour du disque : sa longueur est le périmètre du disque. Pour un rayon de 5 cm : 2 × π × 5 ≈ 31,4 cm.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
