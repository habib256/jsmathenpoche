/*
 * 6G4s2ex2.js — « Comparaison « à l’œil » »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const RANGS = [0, 1, 2], CHAMPS = ['f1', 'f2', 'f3'];

  const exo = {
    id: '6G4s2ex2',
    titre: 'Comparaison « à l’œil »',
    essais: 2,
    modules: ['rapporteur', 'etiquettes', 'exercices/communs/6G4mesure'],
    remarques: { vide: 'Place les trois mesures sous les figures !', incomplet: 'Il faut une mesure sous chaque figure !' },
    messages: { une: 'Une seule mesure est juste !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const m = MEP.mesurer.tirerOeil(numero, alea);
      return { angles: alea.melange(m).map(function (v) { return { mesure: v, cote: alea.entier(0, 359) }; }), etiquettes: alea.melange(m) };
    },
    solution: function (q) { return CHAMPS.reduce(function (s, n, i) { s[n] = String(q.angles[i].mesure); return s; }, {}); },
    fautes: function (q, r) { return CHAMPS.filter(function (n, i) { return Number(r[n]) !== q.angles[i].mesure; }); },
    verifier: function (q, r) {
      const vides = CHAMPS.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      return ['juste', 'faux', 'une', 'faux'][exo.fautes(q, r).length];
    },
    exemples: function (q) {
      const s = exo.solution(q);
      return [[{ f1: s.f2, f2: s.f3, f3: s.f1 }, 'faux'], [{ f1: s.f2, f2: s.f1, f3: s.f3 }, 'une'], [Object.assign({}, s, { f2: '' }), 'incomplet']];
    },
    explication: function (q) {
      const ordre = RANGS.slice().sort(function (u, v) { return q.angles[u].mesure - q.angles[v].mesure; });
      return 'Du plus petit au plus grand : ' + ordre.map(function (i) { return 'figure ' + (i + 1) + ' (' + q.angles[i].mesure + '°)'; }).join(', ') + '.';
    },
    consigne: function () { return 'Associe à chaque figure la mesure de son angle, sans rapporteur.'; },
    saisie: {
      type: 'etiquettes',
      etiquettes: function (q) { return q.etiquettes.map(function (m) { return [String(m), m + '°']; }); },
      cibles: { f1: { etiquette: 'Mesure de la figure 1' }, f2: { etiquette: 'Mesure de la figure 2' }, f3: { etiquette: 'Mesure de la figure 3' } }
    },
    figure: function (q, zone, champ) {
      zone.append(MEP.html('div', { style: 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-gap:6px' }, q.angles.map(function (a, i) {
        const svg = MEP.svg('svg', { viewBox: '-84 -84 168 168', style: 'display:block;width:100%', role: 'img', 'aria-label': 'Angle de la figure ' + (i + 1) });
        MEP.secteur(0, 0, 24, a.cote, a.mesure, svg);
        [a.cote, a.cote + a.mesure].forEach(function (d) { MEP.trait([0, 0], MEP.polaire(0, 0, 80, d), svg); });
        return MEP.html('div', { style: 'text-align:center;padding:4px;border:1px solid #b9c6d3;border-radius:8px' }, [MEP.html('strong', {}, 'Figure ' + (i + 1)), svg, champ('f' + (i + 1))]);
      })));
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 480 130', 'class': 'schema', role: 'img', 'aria-label': 'Trois angles rangés : 25, 70 et 140 degrés' }, zone);
      [[20, 25], [180, 70], [380, 140]].forEach(function (a) {
        MEP.secteur(a[0], 100, 30, -a[1], a[1], svg);
        [0, -a[1]].forEach(function (d) { MEP.trait([a[0], 100], MEP.polaire(a[0], 100, 85, d), svg); });
        MEP.lettre(a[0] + 40, 118, a[1] + '°', svg);
      });
      zone.append(h('p', {}, 'Range d’abord les trois angles, du moins ouvert au plus ouvert.'),
        h('p', {}, 'Range ensuite les trois mesures, de la plus petite à la plus grande.'),
        h('p', {}, 'La plus petite mesure va avec l’angle le moins ouvert, la plus grande avec l’angle le plus ouvert. La longueur des côtés ne compte pas.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
