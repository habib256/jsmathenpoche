/*
 * 5G5s2ex1.js — « Définitions, propriétés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = { adj: 'adjacents', com: 'complémentaires', sup: 'supplémentaires', opp: 'opposés par le sommet', mes: 'de même mesure', aig: 'aigus' };
  // vrai : réponse exacte, mais qui n'est pas la propriété à connaître ; aussi : autres réponses acceptées.
  const PHRASES = {
    1: { texte: 'Deux angles qui ont le même sommet, un côté commun, et qui sont situés de part et d’autre de ce côté s’appellent des angles {a}.', juste: { a: 'adj' }, raison: 'C’est la définition de deux angles adjacents.' },
    2: { texte: 'Deux angles dont la somme des mesures est égale à 90° s’appellent des angles {a}.', juste: { a: 'com' }, raison: 'Complémentaires : la somme des mesures est 90°.' },
    3: { texte: 'Deux angles dont la somme des mesures est égale à 180° s’appellent des angles {a}.', juste: { a: 'sup' }, raison: 'Supplémentaires : la somme des mesures est 180°.' },
    4: { texte: 'Deux angles distincts qui ont le même sommet et leurs côtés dans le prolongement l’un de l’autre s’appellent des angles {a}.', juste: { a: 'opp' }, raison: 'C’est la définition de deux angles opposés par le sommet.' },
    5: { texte: 'Les deux angles à la base d’un triangle isocèle sont {a}.', juste: { a: 'mes' }, vrai: 'aig', raison: 'Dans un triangle isocèle, les deux angles à la base ont la même mesure.' },
    6: { texte: 'Les deux angles {a} d’un triangle rectangle sont {b}.', juste: { a: 'aig', b: 'com' }, aussi: [{ a: 'com', b: 'aig' }], raison: 'L’angle droit mesure 90°. Les deux angles aigus ont pour somme 180 − 90 = 90°.' },
    7: { texte: 'La somme des mesures des trois angles d’un triangle est la même que celle de deux angles {a}.', juste: { a: 'sup' }, raison: 'Dans les deux cas, la somme des mesures est 180°.' },
    8: { texte: 'Si deux angles sont {a}, alors ils sont {b}.', juste: { a: 'opp', b: 'mes' }, aussi: [{ a: 'com', b: 'aig' }], raison: 'Deux angles opposés par le sommet ont toujours la même mesure. Attention : deux angles de même mesure ne sont pas toujours opposés par le sommet.' },
    9: { texte: 'Si deux angles adjacents forment un angle droit, alors ils sont {a}.', juste: { a: 'com' }, vrai: 'aig', raison: 'Leur somme est la mesure de l’angle droit, 90°.' },
    10: { texte: 'Si deux angles adjacents forment un angle plat, alors ils sont {a}.', juste: { a: 'sup' }, raison: 'Leur somme est la mesure de l’angle plat, 180°.' }
  };

  const exo = {
    id: '5G5s2ex1',
    titre: 'Définitions, propriétés',
    essais: 2,
    modules: ['etiquettes'],
    remarques: { vide: 'Il faut compléter la phrase !', incomplet: 'La phrase est incomplète !', vrai: 'C’est vrai, mais ce n’est pas la propriété demandée : cherche une réponse plus précise.' },
    messages: { une: 'Il y a une erreur !', deux: 'Il y a deux erreurs !', faux: 'Faux !' },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4]).concat(alea.melange([5, 6, 7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) { return { phrase: partie.serie[numero - 1], ordre: alea.melange(Object.keys(NOMS)) }; },
    attendues: function (q) { const p = PHRASES[q.phrase]; return [p.juste].concat(p.aussi || []); },
    // Places fausses, par rapport à la bonne réponse la plus proche.
    fautes: function (q, r) {
      return exo.attendues(q).map(function (a) { return Object.keys(a).filter(function (n) { return r[n] !== a[n]; }); }).sort(function (u, v) { return u.length - v.length; })[0];
    },
    verifier: function (q, r) {
      const p = PHRASES[q.phrase], places = Object.keys(p.juste), vides = places.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === places.length ? 'vide' : 'incomplet';
      const n = exo.fautes(q, r).length;
      if (!n) return 'juste';
      if (places.length === 2) return n === 1 ? 'une' : 'deux';
      return p.vrai === r.a ? 'vrai' : 'faux';
    },
    solution: function (q) { return PHRASES[q.phrase].juste; },
    autresJustes: function (q) { return PHRASES[q.phrase].aussi || []; },
    exemples: function (q) {
      const p = PHRASES[q.phrase];
      if (p.juste.b) return [[{ a: p.juste.a, b: 'adj' }, 'une'], [{ a: 'adj', b: 'sup' }, 'deux'], [{ a: '', b: p.juste.b }, 'incomplet']];
      return [[{ a: p.juste.a === 'opp' ? 'adj' : 'opp' }, 'faux']].concat(p.vrai ? [[{ a: p.vrai }, 'vrai']] : []);
    },
    explication: function (q) { return PHRASES[q.phrase].raison; },
    consigne: function (q, champ) {
      const h = MEP.html, t = PHRASES[q.phrase].texte.split(/\{(\w)\}/).map(function (m, i) { return i % 2 ? champ(m) : m; });
      return [h('p', {}, 'Complète avec ' + (PHRASES[q.phrase].juste.b ? 'les bonnes étiquettes.' : 'la bonne étiquette.')), h('p', { 'class': 'phrase' }, t)];
    },
    saisie: {
      type: 'etiquettes', etiquettes: function (q) { return q.ordre.map(function (n) { return [n, NOMS[n]]; }); },
      cibles: function (q) { return Object.keys(PHRASES[q.phrase].juste); }
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('ul', {}, [
        l('Adjacent veut dire « à côté de » : les deux angles se touchent, le long d’un côté commun.'),
        l('Complémentaires et supplémentaires parlent d’une somme. Exemples : 30° et 60° sont complémentaires, 110° et 70° sont supplémentaires.'),
        l('Opposés par le sommet : deux droites qui se coupent forment deux paires de ces angles, face à face.'),
        l('Un angle aigu est plus petit qu’un angle droit.'),
        l('Un angle droit mesure 90°, un angle plat mesure 180°. La somme des mesures des angles d’un triangle est égale à 180°.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
