/*
 * 3G3s1terre.js — repérage sur le globe terrestre (3G3s2ex4, 3G3s2ex5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Latitude et longitude en degrés, Nord et Est positifs.
  const T = MEP.terre3G3 = {
    p: function (t) { return MEP.html('p', {}, t); },
    ESPACES: 'Il y a un méridien tous les 10° et un parallèle tous les 15°.',
    couple: function (lat, lon) { return '(' + MEP.ecrireLongitude(lon) + ' ; ' + MEP.ecrireLatitude(lat) + ')'; },
    // Point placé sur le globe : vide juste sens longitude latitude faux.
    comparerPlace: function (globe, lat, lon) {
      if (!globe) return 'vide';
      if (globe === MEP.coordonneesTerre(lat, lon)) return 'juste';
      const c = globe.split(';').map(Number), a = c[0] === lat, b = c[1] === lon;
      if (Math.abs(c[0]) === Math.abs(lat) && Math.abs(c[1]) === Math.abs(lon)) return 'sens';
      return a ? 'longitude' : b ? 'latitude' : 'faux';
    },
    exemplesPlace: function (lat, lon) {
      const g = function (a, b) { return { globe: MEP.coordonneesTerre(a, b) }; }, l = [[g(-lat, -lon), 'sens'], [g(lat, lon + 20), 'longitude'], [g(lat + (lat > 0 ? -15 : 15), lon), 'latitude'], [g(lat + (lat > 0 ? -15 : 15), lon - 10), 'faux']];
      return l.filter(function (x) { return x[0].globe !== '0;0' && T.comparerPlace(x[0].globe, lat, lon) === x[1]; });
    },
    // Lecture : longitude puis latitude, en degrés, avec les directions.
    champs: function () {
      return { type: 'champs', touches: '1234567890'.split(''), max: 3, champs: { longitude: { etiquette: 'Longitude en degrés' }, eo: { choix: [['E', 'Est'], ['O', 'Ouest']], etiquette: 'Direction de la longitude' }, latitude: { etiquette: 'Latitude en degrés' }, ns: { choix: [['N', 'Nord'], ['S', 'Sud']], etiquette: 'Direction de la latitude' } } };
    },
    phrases: function (champ, nom) { return [T.p(['Longitude ' + nom + ' : ', champ('longitude'), ' ° ', champ('eo')]), T.p(['Latitude ' + nom + ' : ', champ('latitude'), ' ° ', champ('ns')])]; },
    solution: function (lat, lon) { return { longitude: String(Math.abs(lon)), eo: lon < 0 ? 'O' : 'E', latitude: String(Math.abs(lat)), ns: lat < 0 ? 'S' : 'N' }; },
    verifier: function (r, lat, lon) {
      const c = MEP.comparerCoordonneesTerre(r, [lat, lon]);
      return c === 'ecriture' && [r.latitude, r.longitude].some(function (x) { return /^0\d/.test(x); }) ? 'zeros' : c;
    },
    // À 0° (ou 180°), la direction ne sert à rien.
    autresJustes: function (lat, lon) {
      const s = T.solution(lat, lon), l = [];
      if (!lon || Math.abs(lon) === 180) ['E', 'O', ''].forEach(function (x) { l.push(Object.assign({}, s, { eo: x })); });
      if (!lat) ['N', 'S', ''].forEach(function (x) { l.push(Object.assign({}, s, { ns: x })); });
      return l.filter(function (x) { return x.eo !== s.eo || x.ns !== s.ns; });
    },
    fautes: function (r, lat, lon) {
      const s = T.solution(lat, lon), l = [];
      if (r.longitude !== s.longitude) l.push('longitude'); if (lon && lon !== 180 && r.eo !== s.eo) l.push('eo');
      if (r.latitude !== s.latitude) l.push('latitude'); if (lat && r.ns !== s.ns) l.push('ns');
      return l;
    },
    exemples: function (lat, lon) {
      const s = T.solution(lat, lon), a = function (o) { return Object.assign({}, s, o); };
      return [[a({ longitude: s.latitude, latitude: s.longitude }), 'inverse'], [a({ eo: s.eo === 'E' ? 'O' : 'E' }), 'hemisphere'], [a({ ns: s.ns === 'N' ? 'S' : 'N' }), 'hemisphere'], [a({ longitude: '7' }), 'longitude'], [a({ latitude: '7' }), 'latitude'], [a({ longitude: '7', latitude: '8' }), 'faux'], [a({ longitude: '' }), 'incomplet'], [a({ longitude: '0' + s.longitude + '0' }), 'zeros']]
        .filter(function (x) { return T.verifier(x[0], lat, lon) === x[1]; });
    },
    // Globe à lire : tous les points restent visibles, ainsi que le début des graduations.
    globe: function (zone, points, options) {
      const o = options || {}, lon = points.map(function (p) { return p.longitude; }), lat = points.map(function (p) { return p.latitude; }), m = function (l) { return (Math.max.apply(null, l.concat(0)) + Math.min.apply(null, l.concat(0))) / 2; };
      const svg = MEP.svg('svg', { viewBox: '0 0 440 420', 'class': o.classe || 'figure', role: 'img', 'aria-label': 'Globe terrestre, ' + points.map(function (p) { return 'point ' + p.nom; }).join(' et ') });
      zone.append(svg);
      return MEP.dessinerGlobe(svg, { vue: [m(lon) || 5, m(lat) < 0 ? -18 : 18], points: points, lignes: o.lignes !== false });
    },
    aide: function (zone) {
      T.globe(zone, [{ nom: 'K', latitude: 30, longitude: 40 }, { nom: 'R', latitude: -45, longitude: -10 }], { classe: 'schema' });
      ['La longitude se compte à partir du méridien de Greenwich, vers l’Est ou vers l’Ouest. La latitude se compte à partir de l’équateur, vers le Nord ou vers le Sud.', 'Sur ce globe, il y a un méridien tous les 10° et un parallèle tous les 15°. Compte les lignes à partir du méridien de Greenwich et de l’équateur.', 'Exemples : K a pour coordonnées (40° Est ; 30° Nord) et R (10° Ouest ; 45° Sud). On écrit la longitude en premier.'].forEach(function (t) { zone.append(T.p(t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
