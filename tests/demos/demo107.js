/*
 * tests/demos/demo107.js — solides : placer un point sur le globe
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
    id: 'demo107',
    titre: 'Globe terrestre',
    modules: ['solides', 'nombres', 'champs'],
    questions: 6,
    essais: 2,
    remarques: { vide: 'Il faut répondre !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !', hemisphere: 'Les degrés sont justes, mais pas les directions !', inverse: 'Tu as échangé la latitude et la longitude !', latitude: 'La longitude est juste, mais pas la latitude !', longitude: 'La latitude est juste, mais pas la longitude !' },
    tirer: function (numero, alea) { return { lire: numero % 2 === 0, lat: 15 * alea.entier(1, 4) * alea.signe(), lon: 10 * alea.entier(2, 17) * alea.signe() }; },
    verifier: function (q, r) { return q.lire ? MEP.comparerCoordonneesTerre(r, [q.lat, q.lon]) : !r.globe ? 'vide' : r.globe === MEP.coordonneesTerre(q.lat, q.lon) ? 'juste' : 'faux'; },
    solution: function (q) { return q.lire ? { latitude: String(Math.abs(q.lat)), ns: q.lat > 0 ? 'N' : 'S', longitude: String(Math.abs(q.lon)), eo: q.lon > 0 ? 'E' : 'O' } : { globe: MEP.coordonneesTerre(q.lat, q.lon) }; },
    exemples: function (q) {
      if (!q.lire) return [];
      const s = exo.solution(q);
      const l = [[Object.assign({}, s, { ns: s.ns === 'N' ? 'S' : 'N' }), 'hemisphere'], [Object.assign({}, s, { latitude: ',5' }), 'ecriture'], [Object.assign({}, s, { eo: '' }), 'incomplet'], [Object.assign({}, s, { latitude: '7', longitude: '7' }), 'faux'], [Object.assign({}, s, { latitude: '7' }), 'latitude'], [Object.assign({}, s, { longitude: '7' }), 'longitude']];
      return s.latitude === s.longitude ? l : l.concat([[Object.assign({}, s, { latitude: s.longitude, longitude: s.latitude }), 'inverse']]);
    },
    explication: function (q) { return 'Le point M a pour latitude ' + MEP.ecrireLatitude(q.lat) + ' et pour longitude ' + MEP.ecrireLongitude(q.lon) + '.'; },
    consigne: function (q) { return q.lire ? 'Latitude : {latitude}° {ns} Longitude : {longitude}° {eo}' : 'Place le point M à la latitude ' + MEP.ecrireLatitude(q.lat) + ' et à la longitude ' + MEP.ecrireLongitude(q.lon) + '.'; },
    saisie: function (q) { return q.lire ? { type: 'champs', touches: '1234567890'.split('').concat(','), champs: { latitude: { max: 3 }, ns: { choix: [['N', 'Nord'], ['S', 'Sud']] }, longitude: { max: 3 }, eo: { choix: [['E', 'Est'], ['O', 'Ouest']] } } } : { type: 'solides:globe', affiche: false }; },
    figure: function (q, zone, champ) {
      if (!q.lire) { zone.append(champ('globe')); return; }
      const svg = MEP.svg('svg', { viewBox: '0 0 440 400' });
      zone.append(svg);
      MEP.dessinerGlobe(svg, { vue: [q.lon - 25 * Math.sign(q.lon), 20 * Math.sign(q.lat)], points: [{ nom: 'M', latitude: q.lat, longitude: q.lon }], lignes: true });
    },
    aide: function (zone) { const svg = MEP.svg('svg', { viewBox: '0 0 440 340' }); zone.append(svg); MEP.dessinerGlobe(svg, { vue: [10, 20], points: [{ nom: 'A', latitude: 30, longitude: 40 }], lignes: true }); zone.append(MEP.html('p', {}, 'Un parallèle tous les 15°, un méridien tous les 10°. Le point A est à 30° Nord et 40° Est.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
