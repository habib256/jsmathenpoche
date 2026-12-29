/*
 * 5G6s5ex6.js — « Solides complexes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const SOLIDES = [
    { genre: 'tetraedre', d: { arete: 4 }, nom: 'un tétraèdre régulier', faces: 4, aretes: 6, sommets: 4, face: 'triangles équilatéraux', cotes: 3, autour: 3 },
    { genre: 'cube', d: { cote: 4 }, nom: 'un cube', faces: 6, aretes: 12, sommets: 8, face: 'carrés', cotes: 4, autour: 3 },
    { genre: 'octaedre', d: { arete: 4 }, nom: 'un octaèdre régulier', faces: 8, aretes: 12, sommets: 6, face: 'triangles équilatéraux', cotes: 3, autour: 4 },
    { genre: 'icosaedre', d: { arete: 4 }, nom: 'un icosaèdre régulier', faces: 20, aretes: 30, sommets: 12, face: 'triangles équilatéraux', cotes: 3, autour: 5 },
    { genre: 'dodecaedre', d: { arete: 4 }, nom: 'un dodécaèdre régulier', faces: 12, aretes: 30, sommets: 20, face: 'pentagones réguliers', cotes: 5, autour: 3 }
  ];
  const NOMS = ['faces', 'aretes', 'sommets'];

  const exo = {
    id: '5G6s5ex6',
    titre: 'Solides complexes',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres'],
    remarques: { vide: 'Tu dois compléter les trois réponses !' },
    messages: { faux: 'Faux !', une: 'Une seule réponse juste !', deux: 'Deux réponses sont justes !' },
    // Même ordre que l'original, du plus simple au plus complexe ; seule la position de départ change.
    tirer: function (numero, alea) { return { solide: numero - 1, tour: alea.entier(0, 11) * 30 + 12, haut: alea.un([15, 22, 30]) }; },
    s: function (q) { return SOLIDES[q.solide]; },
    fautes: function (q, r) { const s = exo.s(q); return NOMS.filter(function (n) { return Number(r[n]) !== s[n]; }); },
    verifier: function (q, r) {
      if (!r || NOMS.some(function (n) { return !r[n]; })) return 'vide';
      return ['juste', 'deux', 'une', 'faux'][exo.fautes(q, r).length];
    },
    solution: function (q) { const s = exo.s(q); return { faces: String(s.faces), aretes: String(s.aretes), sommets: String(s.sommets) }; },
    exemples: function (q) {
      const b = exo.solution(q), f = function (x) { return Object.assign({}, b, x); };
      return [[f({ faces: '7' }), 'deux'], [f({ faces: '7', aretes: '9' }), 'une'], [{ faces: '7', aretes: '9', sommets: '5' }, 'faux'], [f({ sommets: '' }), 'vide']];
    },
    explication: function (q) {
      const s = exo.s(q), n = s.faces * s.cotes;
      return 'C’est ' + s.nom + '. Ses ' + s.faces + ' faces sont des ' + s.face + ' : ' + s.faces + ' × ' + s.cotes + ' = ' + n + ' côtés. Chaque arête est le côté de deux faces : ' + n + ' ÷ 2 = ' + s.aretes + ' arêtes. En chaque sommet se touchent ' + s.autour + ' faces : ' + n + ' ÷ ' + s.autour + ' = ' + s.sommets + ' sommets.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, l = function (t, n) { return h('p', {}, [t + ' : ', champ(n)]); };
      return [h('p', {}, 'Compte le nombre de faces, le nombre d’arêtes et le nombre de sommets de ce solide.'), h('p', { 'class': 'mode' }, 'Fais tourner le solide avec le doigt ou avec les flèches.'), l('Nombre de faces', 'faces'), l('Nombre d’arêtes', 'aretes'), l('Nombre de sommets', 'sommets')];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { faces: { max: 2, etiquette: 'Nombre de faces' }, aretes: { max: 2, etiquette: 'Nombre d’arêtes' }, sommets: { max: 2, etiquette: 'Nombre de sommets' } } },
    figure: function (q, zone) { const s = exo.s(q); MEP.creerSolideTournant(zone, { solide: [s.genre, s.d], vue: [q.tour, q.haut], dessin: { noms: false } }); },
    aide: function (zone) {
      const h = MEP.html;
      MEP.creerSolideTournant(zone, { solide: ['pyramide', { cotes: 4, cote: 3, hauteur: 3 }], hauteur: 250, dessin: { noms: false } });
      zone.append(h('ul', {}, ['Une face est une des surfaces planes du solide. Une arête est un côté commun à deux faces. Un sommet est une extrémité d’arêtes.', 'Compte avec méthode : d’abord ce qui est en haut, puis au milieu, puis en bas. Les arêtes cachées sont en pointillé.', 'Tu peux aussi compter tous les côtés de toutes les faces : chaque arête est alors comptée deux fois.', 'Exemple : cette pyramide à base carrée a 5 faces, 8 arêtes et 5 sommets.'].map(function (x) { return h('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
