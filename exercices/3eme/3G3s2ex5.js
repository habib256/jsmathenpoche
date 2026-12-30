/*
 * 3G3s2ex5.js — « Lecture de coordonnées géographiques »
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
    id: '3G3s2ex5',
    titre: 'Lecture de coordonnées géographiques',
    essais: 2,
    modules: ['deroulement', 'solides', 'nombres', 'champs', 'exercices/communs/3G3s1terre'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’écriture du nombre est incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { meme: 'Faux ! C’est le point donné, pas celui que l’on cherche !', difference: 'Faux ! Les deux points sont de part et d’autre de la ligne de départ !', faux: 'Faux !', sens: 'Faux ! Tu t’es trompé de sens !', hemisphere: 'Les degrés sont justes, mais tu t’es trompé de sens !', inverse: 'Tu as échangé la longitude et la latitude !', latitude: 'La longitude est juste, mais pas la latitude !', longitude: 'La latitude est juste, mais pas la longitude !' },
    // Questions 1, 3, 5 : lire ; 2, 4, 6 : placer. Les cinq sortes de points de l'original sont mélangées après la première.
    preparer: function (alea) {
      const m = function (a, b) { return 10 * alea.entier(a, b); }, p = function (a, b) { return 15 * alea.entier(a, b); }, s = alea.signe();
      const sortes = alea.melange([[m(1, 6), -p(1, 2)], [-m(1, 4), p(1, 3)], [-m(1, 4), -p(1, 3)], [alea.un([m(1, 6), -m(1, 4)]), 0], [0, s * p(1, 3)]]);
      const l = [[m(1, 6), p(1, 3)]].concat(sortes).map(function (c) { return { lon: c[0], lat: c[1] }; });
      l.push({ lon: alea.un([m(1, 6), -m(1, 4)]), lat: alea.signe() * p(1, 3) });                       // antipodes
      l.push({ lon: alea.un([m(1, 6), -m(1, 4)]), lat: p(1, 3), lat2: -p(1, 3) });                      // écart de latitude
      l.push({ lon: m(1, 6), lon2: -m(1, 4), lat: alea.signe() * p(1, 3) });                             // écart de longitude
      const t = alea.signe(), a = t > 0 ? m(1, 6) : -m(1, 4), b = t > 0 ? -m(1, 4) : m(1, 6);
      l.push({ lon: a, lat: p(1, 3), lon2: b, lat2: -p(1, 3) });                                         // même parallèle, même méridien
      return l;
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[numero - 1]); },
    genre: function (q) { return q.numero > 6 ? ['antipode', 'latitudes', 'longitudes', 'croisement'][q.numero - 7] : q.numero % 2 ? 'lire' : 'placer'; },
    ecart: function (q) { const g = exo.genre(q); return g === 'latitudes' ? q.lat - q.lat2 : g === 'longitudes' ? q.lon - q.lon2 : null; },
    // Point cherché : [latitude, longitude].
    but: function (q) { const g = exo.genre(q); return g === 'antipode' ? [-q.lat, q.lon > 0 ? q.lon - 180 : q.lon + 180] : g === 'croisement' ? [q.lat, q.lon2] : [q.lat, q.lon]; },
    verifier: function (q, r) {
      const T = MEP.terre3G3, b = exo.but(q), e = exo.ecart(q), g = exo.genre(q);
      if (g === 'placer') return T.comparerPlace(r.globe, b[0], b[1]);
      if (e !== null) {
        if (!r.ecart) return 'vide';
        if (/^0\d/.test(r.ecart)) return 'zeros';
        const autre = Math.abs(g === 'latitudes' ? q.lat + q.lat2 : q.lon + q.lon2);
        return Number(r.ecart) === e ? 'juste' : Number(r.ecart) === autre ? 'difference' : 'faux';
      }
      const c = T.verifier(r, b[0], b[1]);
      return c !== 'juste' && g !== 'lire' && ((T.verifier(r, q.lat, q.lon) === 'juste') || g === 'croisement' && T.verifier(r, q.lat2, q.lon2) === 'juste') ? 'meme' : c;
    },
    fautes: function (q, r) { const b = exo.but(q), g = exo.genre(q); return g === 'placer' ? ['globe'] : exo.ecart(q) !== null ? ['ecart'] : MEP.terre3G3.fautes(r, b[0], b[1]); },
    solution: function (q) { const b = exo.but(q), e = exo.ecart(q); return exo.genre(q) === 'placer' ? { globe: MEP.coordonneesTerre(b[0], b[1]) } : e !== null ? { ecart: String(e) } : MEP.terre3G3.solution(b[0], b[1]); },
    autresJustes: function (q) { const b = exo.but(q); return exo.genre(q) === 'placer' || exo.ecart(q) !== null ? [] : MEP.terre3G3.autresJustes(b[0], b[1]); },
    exemples: function (q) {
      const T = MEP.terre3G3, b = exo.but(q), e = exo.ecart(q), g = exo.genre(q);
      let l;
      if (g === 'placer') l = T.exemplesPlace(b[0], b[1]);
      else if (e !== null) { const d = Math.abs(g === 'latitudes' ? q.lat + q.lat2 : q.lon + q.lon2); l = [[{ ecart: String(d) }, 'difference'], [{ ecart: '7' }, 'faux'], [{ ecart: '0' + e }, 'zeros']]; }
      else { l = T.exemples(b[0], b[1]); if (g !== 'lire') l.push([T.solution(q.lat, q.lon), 'meme']); }
      return l.filter(function (x) { return exo.verifier(q, x[0]) === x[1]; });
    },
    consigne: function (q, champ) {
      const T = MEP.terre3G3, g = exo.genre(q), rouge = 'Le point R est repéré par le couple ' + T.couple(q.lat, q.lon) + '.', vert = 'Le point V est repéré par le couple ' + T.couple(q.lat2 === undefined ? q.lat : q.lat2, q.lon2 === undefined ? q.lon : q.lon2) + '.';
      if (g === 'lire') return [T.p('Lis les coordonnées géographiques de la ville représentée par le point V. ' + T.ESPACES)].concat(T.phrases(champ, 'de V'));
      if (g === 'placer') return [T.p('Le point M a pour longitude ' + MEP.ecrireLongitude(q.lon) + ' et pour latitude ' + MEP.ecrireLatitude(q.lat) + '.'), T.p(T.ESPACES + ' Place le point M : son méridien et son parallèle apparaissent en couleur.')];
      if (g === 'antipode') return [T.p(rouge), T.p('Deux points sont aux antipodes l’un de l’autre quand ils sont diamétralement opposés.'), T.p('Quelles sont les coordonnées du point situé aux antipodes de R ?')].concat(T.phrases(champ, 'de ce point'));
      if (g === 'croisement') return [T.p('Quelles sont les coordonnées géographiques du point situé sur le même parallèle que R et sur le même méridien que V ? ' + T.ESPACES)].concat(T.phrases(champ, 'de ce point'));
      return [T.p(rouge), T.p(vert), T.p(['Quel est l’écart de ' + (g === 'latitudes' ? 'latitude' : 'longitude') + ' entre ces deux points ? ', champ('ecart'), ' °'])];
    },
    saisie: function (q) {
      const g = exo.genre(q);
      return g === 'placer' ? { type: 'solides:globe', point: 'M', affiche: false, lignes: true, depart: q.lat === 60 ? '0;80' : '60;80' } : exo.ecart(q) !== null ? { type: 'champs', touches: '1234567890'.split(''), max: 3, champs: { ecart: { etiquette: 'Écart en degrés' } } } : MEP.terre3G3.champs();
    },
    figure: function (q, zone, champ) {
      const T = MEP.terre3G3, g = exo.genre(q), R = { nom: 'R', latitude: q.lat, longitude: q.lon }, V = { nom: 'V', latitude: q.lat2 === undefined ? q.lat : q.lat2, longitude: q.lon2 === undefined ? q.lon : q.lon2 };
      if (g === 'placer') { zone.append(champ('globe')); return; }
      if (g === 'lire') { T.globe(zone, [{ nom: 'V', latitude: q.lat, longitude: q.lon }]); return; }
      if (g === 'antipode') { T.globe(zone, [R]); return; }
      T.globe(zone, [R, V]);
    },
    explication: function (q) {
      const T = MEP.terre3G3, g = exo.genre(q), b = exo.but(q), e = exo.ecart(q);
      if (g === 'latitudes') return 'Les deux points sont de part et d’autre de l’équateur : on ajoute. ' + q.lat + '° + ' + -q.lat2 + '° = ' + e + '°.';
      if (g === 'longitudes') return 'Les deux points sont de part et d’autre du méridien de Greenwich : on ajoute. ' + q.lon + '° + ' + -q.lon2 + '° = ' + e + '°.';
      if (g === 'antipode') return 'La latitude garde la même mesure mais change d’hémisphère : ' + MEP.ecrireLatitude(b[0]) + '. Pour la longitude, 180° − ' + Math.abs(q.lon) + '° = ' + Math.abs(b[1]) + '°, de l’autre côté de Greenwich : ' + MEP.ecrireLongitude(b[1]) + '.';
      if (g === 'croisement') return 'Même parallèle que R : latitude ' + MEP.ecrireLatitude(b[0]) + '. Même méridien que V : longitude ' + MEP.ecrireLongitude(b[1]) + '.';
      return 'Coordonnées du point : ' + T.couple(b[0], b[1]) + '.';
    },
    aide: function (zone) {
      const T = MEP.terre3G3;
      T.aide(zone);
      ['Un point de l’équateur a pour latitude 0°. Un point du méridien de Greenwich a pour longitude 0°.', 'Écart de longitude entre K et R : ils sont de part et d’autre de Greenwich, 40 + 10 = 50°. Écart de latitude : ils sont de part et d’autre de l’équateur, 30 + 45 = 75°.', 'Le point aux antipodes de K a pour coordonnées (140° Ouest ; 30° Sud) : 180 − 40 = 140, et l’on change les deux directions.', 'Tous les points d’un parallèle ont la même latitude. Tous les points d’un méridien ont la même longitude.'].forEach(function (t) { zone.append(T.p(t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
