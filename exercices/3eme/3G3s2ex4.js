/*
 * 3G3s2ex4.js — « Repérage terrestre (découverte) »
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
    id: '3G3s2ex4',
    titre: 'Repérage terrestre (découverte)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'solides', 'nombres', 'champs', 'exercices/communs/3G3s1terre'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’écriture du nombre est incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { equateur: 'Faux ! Le point B doit rester sur l’équateur !', meridien: 'Faux ! Le point M doit rester sur le méridien du point B !', faux: 'Faux !', sens: 'Faux ! Tu t’es trompé de sens !', hemisphere: 'Les degrés sont justes, mais tu t’es trompé de sens !', inverse: 'Tu as échangé la longitude et la latitude !', latitude: 'La longitude est juste, mais pas la latitude !', longitude: 'La latitude est juste, mais pas la longitude !' },
    // Longitude puis latitude, avec les intervalles de l'original : 20 à 60° Est ou 10 à 40° Ouest ; 30 à 60° Nord ou 15 à 45° Sud.
    preparer: function (alea) {
      const lon = function () { return alea.un([alea.entier(2, 6), -alea.entier(1, 4)]) * 10; }, lat = function () { return alea.un([alea.entier(2, 4), -alea.entier(1, 3)]) * 15; }, a = lon(), b = lat(), c = [];
      do { c[0] = alea.un([alea.entier(0, 4), -alea.entier(0, 3)]) * 10 || 0; c[1] = alea.un([alea.entier(0, 2), -alea.entier(0, 2)]) * 15 || 0; } while (!c[0] && !c[1]);
      return [{ lon: a, lat: 0 }, { lon: a, lat: b }, { lon: a, lat: b }, { lon: lon(), lat: lat() }, { lon: c[0], lat: c[1] }];
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[numero - 1]); },
    temps: function (q) { Object.assign(T, MEP.terre3G3); return [exo.pages[q.numero - 1]]; },
    aide: function (zone) { MEP.terre3G3.aide(zone); }
  };
  const T = {}; // MEP.terre3G3, copié à la première question : le module n'est pas encore lu ici
  const vers = function (v, plus, moins) { return Math.abs(v) + '° vers ' + (v > 0 ? plus : moins); };
  const placer = function (options) {
    return {
      figure: function (q, zone, champ) { zone.append(champ('globe')); },
      consigne: options.consigne,
      saisie: options.saisie,
      verifier: function (q, r) { const c = T.comparerPlace(r.globe, q.lat, q.lon); return options.codes[c] || c; },
      solution: function (q) { return { globe: MEP.coordonneesTerre(q.lat, q.lon) }; },
      exemples: function (q) { return T.exemplesPlace(q.lat, q.lon).map(function (x) { return [x[0], options.codes[x[1]] || x[1]]; }); },
      explication: options.explication
    };
  };
  const TERRE = 'La Terre est assimilée à une boule de centre O et de rayon 6 400 km. Un méridien est un demi-grand cercle qui joint les pôles. Un parallèle est un cercle.';
  exo.pages = [
    placer({ codes: { latitude: 'equateur', longitude: 'faux' },
      consigne: function (q) { return [T.p(TERRE), T.p(T.ESPACES), T.p('Le point B est placé en A, où l’équateur coupe le méridien de Greenwich. Déplace B sur l’équateur de ' + vers(q.lon, 'l’Est', 'l’Ouest') + ' : c’est la mesure de l’angle AOB.')]; },
      saisie: { type: 'solides:globe', point: 'B', affiche: false, points: [{ nom: 'A', latitude: 0, longitude: 0, style: 'p2' }] },
      explication: function (q) { return 'De A à B, il y a ' + Math.abs(q.lon) / 10 + ' intervalle' + (Math.abs(q.lon) > 10 ? 's' : '') + ' de 10° vers ' + (q.lon > 0 ? 'l’Est' : 'l’Ouest') + '.'; } }),
    placer({ codes: { longitude: 'meridien', latitude: 'faux' },
      consigne: function (q) { return [T.p(T.ESPACES), T.p('Le point M est placé en B, sur l’équateur. Déplace M sur le méridien du point B de ' + vers(q.lat, 'le Nord', 'le Sud') + ' : c’est la mesure de l’angle BOM.')]; },
      saisie: function (q) { return { type: 'solides:globe', point: 'M', affiche: false, depart: '0;' + q.lon, points: [{ nom: 'A', latitude: 0, longitude: 0, style: 'p2' }, { nom: 'B', latitude: 0, longitude: q.lon, style: 'p2' }] }; },
      explication: function (q) { return 'De B à M, il y a ' + Math.abs(q.lat) / 15 + ' intervalle' + (Math.abs(q.lat) > 15 ? 's' : '') + ' de 15° vers ' + (q.lat > 0 ? 'le Nord' : 'le Sud') + '.'; } }),
    { observer: true,
      figure: function (q, zone) { T.globe(zone, [{ nom: 'M', latitude: q.lat, longitude: q.lon }, { nom: 'B', latitude: 0, longitude: q.lon, style: 'p2' }, { nom: 'A', latitude: 0, longitude: 0, style: 'p2' }]); },
      consigne: function (q) { return [T.p('Pour repérer un point sur la sphère terrestre, on utilise des coordonnées définies par deux mesures d’angles :'), T.p('• la longitude, Est ou Ouest, repérée par rapport au méridien de Greenwich ;'), T.p('• la latitude, Nord ou Sud, repérée par rapport à l’équateur.'),
        T.p('Par exemple, le point M de la figure a pour longitude ' + MEP.ecrireLongitude(q.lon) + ' (l’angle AOB mesure ' + Math.abs(q.lon) + '°) et pour latitude ' + MEP.ecrireLatitude(q.lat) + ' (l’angle BOM mesure ' + Math.abs(q.lat) + '°).')]; } },
    { figure: function (q, zone) { T.globe(zone, [{ nom: 'M', latitude: q.lat, longitude: q.lon }]); },
      consigne: function (q, champ) { return [T.p(T.ESPACES), T.p('Complète les phrases suivantes.')].concat(T.phrases(champ, 'du point M')); },
      saisie: function () { return T.champs(); },
      verifier: function (q, r) { return T.verifier(r, q.lat, q.lon); }, fautes: function (q, r) { return T.fautes(r, q.lat, q.lon); },
      solution: function (q) { return T.solution(q.lat, q.lon); }, exemples: function (q) { return T.exemples(q.lat, q.lon); },
      explication: function (q) { return 'La longitude du point M est ' + MEP.ecrireLongitude(q.lon) + ' et sa latitude est ' + MEP.ecrireLatitude(q.lat) + '.'; } },
    placer({ codes: {},
      consigne: function (q) { return [T.p(T.ESPACES), T.p('Le point M a pour longitude ' + MEP.ecrireLongitude(q.lon) + ' et pour latitude ' + MEP.ecrireLatitude(q.lat) + '.'), T.p('Place le point M : son méridien et son parallèle apparaissent en couleur.')]; },
      saisie: { type: 'solides:globe', point: 'M', affiche: false, lignes: true, depart: '45;-60' },
      explication: function (q) { return 'Le point M est à l’intersection du méridien de longitude ' + MEP.ecrireLongitude(q.lon) + ' et du parallèle de latitude ' + MEP.ecrireLatitude(q.lat) + '.'; } })
  ];

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
