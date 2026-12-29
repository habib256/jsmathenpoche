/*
 * tests/demos/demo110.js — toucher un côté, un sommet, un angle ou une diagonale d’un quadrilatère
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
    id: 'demo110',
    titre: 'Éléments d’un quadrilatère',
    essais: 2,
    modules: ['zones'],
    remarques: { vide: 'Il faut toucher un élément de la figure !', manque: 'Ce n’est pas fini : il en manque !' },
    messages: { consecutif: 'Tu confonds « opposé » et « consécutif » !', oppose: 'Tu confonds « consécutif » et « opposé » !', genre: 'Regarde bien ce qui est demandé : côté, sommet, angle ou diagonale !', trop: 'Il y en a trop !' },
    tirer: function (numero, alea) {
      const n = alea.lettres(4), d = function () { return alea.entier(-25, 25); }, p = [[170 + d(), 90 + d()], [560 + d(), 80 + d()], [590 + d(), 335 + d()], [140 + d(), 340 + d()]], i = alea.entier(0, 3);
      const genre = ['cote', 'sommet', 'angle', 'cote2', 'sommets', 'cotes', 'diagonales'][numero <= 7 ? numero - 1 : alea.entier(0, 3)];
      const c = [0, 1, 2, 3].map(function (k) { return n[k] + n[(k + 1) % 4]; }), v = function (k) { return (i + k) % 4; };
      const q = { nom: n.join(''), points: p, lettres: n, cotes: c, i: i, genre: genre };
      q.demande = { cote: 'le côté opposé au côté [' + c[i] + ']', sommet: 'le sommet opposé au sommet ' + n[i], angle: 'l’angle opposé à l’angle de sommet ' + n[i], cote2: 'un côté consécutif au côté [' + c[i] + ']',
        sommets: 'les quatre sommets', cotes: 'les quatre côtés', diagonales: 'les deux diagonales' }[genre];
      q.bonnes = { cote: [[c[v(2)]]], sommet: [[n[v(2)]]], angle: [['a' + n[v(2)]]], cote2: [[c[v(1)]], [c[v(3)]]], sommets: [n], cotes: [c], diagonales: [[n[0] + n[2], n[1] + n[3]]] }[genre];
      q.piege = genre === 'cote' ? c[v(1)] : genre === 'sommet' ? n[v(1)] : genre === 'angle' ? 'a' + n[v(1)] : genre === 'cote2' ? c[v(2)] : '';
      return q;
    },
    consigne: function (q) { return 'Touche ' + q.demande + ' du quadrilatère ' + q.nom + '.'; },
    saisie: function (q) {
      const p = q.points, n = q.lettres, zones = [];
      n.forEach(function (l, k) { zones.push({ id: 'a' + l, forme: ['angle', p[(k + 3) % 4], p[k], p[(k + 1) % 4]], etiquette: 'angle de sommet ' + l, rayon: 80 }); });
      q.cotes.forEach(function (c, k) { zones.push({ id: c, forme: ['segment', p[k], p[(k + 1) % 4]], etiquette: 'segment ' + c }); });
      [[0, 2], [1, 3]].forEach(function (d) { zones.push({ id: n[d[0]] + n[d[1]], forme: ['segment', p[d[0]], p[d[1]]], etiquette: 'segment ' + n[d[0]] + n[d[1]], coche: [p[d[0]][0] * .7 + p[d[1]][0] * .3, p[d[0]][1] * .7 + p[d[1]][1] * .3] }); });
      n.forEach(function (l, k) { zones.push({ id: l, forme: ['point', p[k]], etiquette: 'point ' + l }); });
      return { type: 'zones', zones: zones, nombre: /s$/.test(q.genre) ? 'libre' : 1, dessus: function (g) {
        n.forEach(function (l, k) { MEP.lettre(p[k][0] + (k % 3 ? 30 : -30), p[k][1] + (k < 2 ? -22 : 24), l, g); });
      } };
    },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    verifier: function (q, r) {
      const code = MEP.comparerZones(r, q.bonnes);
      if (code !== 'faux') return code;
      if (r.zones === q.piege) return q.genre === 'cote2' ? 'oppose' : 'consecutif';
      const genre = function (id) { return id.length === 1 ? 'sommet' : id[0] === 'a' ? 'angle' : q.cotes.indexOf(id) < 0 ? 'diagonale' : 'cote'; }, voulu = genre(q.bonnes[0][0]);
      return r.zones.split(' ').some(function (id) { return genre(id) !== voulu; }) ? 'genre' : 'faux';
    },
    solution: function (q) { return { zones: q.bonnes[0].slice().sort(function (a, b) { return exo.ordre(q, a) - exo.ordre(q, b); }).join(' ') }; },
    ordre: function (q, id) { return exo.saisie(q).zones.map(function (z) { return z.id; }).indexOf(id); },
    autresJustes: function (q) { return q.bonnes.slice(1).map(function (l) { return { zones: l.join(' ') }; }); },
    explication: function (q) { return 'On demandait ' + q.demande + '.'; },
    exemples: function (q) { return (q.piege ? [[{ zones: q.piege }, q.genre === 'cote2' ? 'oppose' : 'consecutif']] : [[{ zones: q.bonnes[0][0] }, 'manque']]).concat([[{ zones: q.genre === 'sommet' ? q.cotes[0] : q.genre === 'sommets' ? 'a' + q.lettres[0] : q.lettres[0] }, 'genre']]); },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Deux côtés consécutifs ont un sommet commun. Deux côtés opposés n’en ont pas.'), MEP.html('p', {}, 'Une diagonale joint deux sommets opposés.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
