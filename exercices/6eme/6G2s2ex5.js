/*
 * 6G2s2ex5.js — « Construction de parallèles et de perpendiculaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2tracer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const exo = {
      id: '6G2s2ex5',
      titre: 'Construction de parallèles et de perpendiculaires',
      questions: 5,
      modules: MODULES.concat('instruments'),
      remarques: { vide: 'Il faut tracer les deux droites demandées !', aucune: 'Il faut tracer les deux droites demandées !', incomplet: 'Il faut tracer les deux droites demandées !', trop: 'Tu as tracé trop de droites : efface celles qui ne servent pas !' },
      messages: { une: 'Une seule droite est acceptable !', faux: 'Faux !' },
      tirer: function (numero, alea) {
        const g2 = MEP.g2, geo = MEP.geo, points = {}, lignes = [], demandes = [], coin = function (p, c1, q, c2) { return g2.croisement({ a: p, b: geo.polaire(p, 100, c1) }, { a: q, b: geo.polaire(q, 100, c2) }).map(function (v) { return Math.round(v * 100) / 100; }); };
        const demander = function (rel, point, l) { demandes.push({ rel: rel, P: points[point], a: l.a, b: l.b, point: point, droite: l.nomme }); };
        const rels = alea.melange(['par', 'perp']);
        if (numero === 1) { // un point et deux droites (d) et (d')
          points.A = [370, 220];
          [-60, 50].forEach(function (cap, i) {
            const c = geo.polaire(points.A, i ? 90 : 110, cap + (i ? 90 : -90)), nom = i ? '(d’)' : '(d)';
            lignes.push({ a: g2.arrondi(geo.polaire(c, 60, cap + 180)), b: g2.arrondi(geo.polaire(c, 60, cap)), nom: nom, nomme: nom });
          });
          demander(rels[0], 'A', lignes[0]);
          demander(rels[1], 'A', lignes[1]);
        } else if (numero === 2) { // cinq droites autour du point O
          const l = alea.melange('ABCDEFGHJKLMNPRST'.split('')).slice(0, 5);
          points.O = [360, 212];
          l.forEach(function (n, i) { points[n] = geo.polaire(points.O, 128, -90 + 3 + 72 * i).map(function (v) { return Math.round(v * 100) / 100; }); });
          l.forEach(function (n, i) { const m = l[(i + 1) % 5]; lignes.push({ a: points[n], b: points[m], nomme: '(' + n + m + ')' }); });
          const d = alea.parmi(2, lignes);
          demander(rels[0], 'O', d[0]);
          demander(rels[1], 'O', d[1]);
        } else {
          const l = alea.lettres(3);
          if (numero < 5) { points[l[0]] = [170, 150]; points[l[1]] = [370, 150]; points[l[2]] = coin([170, 150], 30, [370, 150], 60); }
          else { points[l[1]] = [300, 300]; points[l[0]] = geo.polaire([300, 300], 190, -130).map(function (v) { return Math.round(v * 100) / 100; }); points[l[2]] = geo.polaire([300, 300], 190, -20).map(function (v) { return Math.round(v * 100) / 100; }); }
          const ligne = function (u, v) { const o = { a: points[l[u]], b: points[l[v]], nomme: '(' + l[u] + l[v] + ')' }; lignes.push(o); return o; };
          if (numero < 5) { // un triangle : deux parallèles, puis deux perpendiculaires aux côtés opposés
            const c = [ligne(1, 2), ligne(2, 0), ligne(0, 1)], rel = numero === 3 ? 'par' : 'perp';
            alea.parmi(2, [0, 1, 2]).forEach(function (i) { demander(rel, l[i], c[i]); });
          } else { // une même droite : sa parallèle par un point, sa perpendiculaire par un autre point de la figure
            const c = [ligne(0, 1), ligne(1, 2)], k = alea.entier(0, 1);
            demander('par', l[k ? 0 : 2], c[k]);
            demander('perp', l[k ? 2 : 0], c[k]);
          }
        }
        return { outils: ['crayon', 'gomme', 'equerre', 'requerre'], lignes: lignes.map(function (l) { return [l.a, l.b]; }), objets: g2.objetsPlan(points, lignes), demandes: demandes };
      },
      aide: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Tu dois tracer deux droites, l’une après l’autre. Emploie les méthodes des exercices précédents.'), h('p', {}, h('strong', {}, 'Une perpendiculaire, avec l’équerre :')));
        MEP.g2.schemaPerpendiculaire(zone);
        zone.append(h('p', {}, h('strong', {}, 'Une parallèle, avec la règle-équerre :')));
        MEP.g2.schemaParallele(zone, false);
        exo.regles(zone);
      }
    };
    Object.assign(exo, MEP.g2.exerciceTracer('libre', exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
