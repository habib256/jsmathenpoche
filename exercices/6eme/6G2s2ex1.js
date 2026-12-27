/*
 * 6G2s2ex1.js — « Construction de la perpendiculaire en 1 point (avec l’équerre) »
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
    // Questions 6 à 10 : polygone, côtés dessinés, point et côté (ou diagonale) demandés. À partir de la 8, le pied est hors du segment.
    const AIGU = { A: [330, 110], B: [170, 310], C: [540, 310] }, OBTUS = { A: [190, 80], B: [330, 260], C: [570, 260] };
    const FIGURES = {
      6: { points: AIGU, cotes: ['AB', 'BC', 'CA'], point: 'A', droite: 'BC' },
      7: { points: AIGU, cotes: ['AB', 'BC', 'CA'], point: 'B', droite: 'AC' },
      8: { points: OBTUS, cotes: ['AB', 'BC', 'CA'], point: 'A', droite: 'BC' },
      9: { points: OBTUS, cotes: ['AB', 'BC', 'CA'], point: 'C', droite: 'AB' },
      10: { points: { A: [150, 260], B: [160, 90], C: [503, 178], D: [330, 230] }, cotes: ['AB', 'BC', 'CD', 'DA', 'BD'], point: 'C', droite: 'BD' }
    };

    const exo = {
      id: '6G2s2ex1',
      titre: 'Construction de la perpendiculaire en 1 point (avec l’équerre)',
      modules: MODULES.concat('instruments'),
      messages: {
        outil: 'Il faut utiliser l’équerre pour le tracé !',
        trace: 'Erreur de tracé, car l’équerre est bien placée !',
        mal: 'Ta perpendiculaire est correcte, mais l’équerre est mal utilisée !',
        faux: 'Faux !'
      },
      tirer: function (numero, alea) {
        const g2 = MEP.g2, geo = MEP.geo, miroir = alea.entier(0, 1), m = function (p) { return miroir ? [720 - p[0], p[1]] : p; };
        const q = { outils: ['crayon', 'gomme', 'equerre'] };
        if (numero < 6) { // une droite (d) et un point A, à 90 unités (3 cm) de la droite, ou dessus à la question 3
          const cap = [0, 90, alea.signe() * 60, alea.entier(15, 75), -alea.entier(15, 75)][numero - 1], cote = numero === 1 ? 1 : alea.signe();
          const A = numero === 1 ? [alea.entier(300, 420), 270] : [360 + alea.entier(-40, 40), 210], c = numero === 3 ? A : geo.polaire(A, 90, cap - 90 * cote);
          const a = g2.arrondi(geo.polaire(c, 60, cap + 180)), b = g2.arrondi(geo.polaire(c, 60, cap));
          q.demandes = [{ rel: 'perp', P: A, a: a, b: b, point: 'A', droite: '(d)' }];
          q.lignes = [[a, b]];
          q.objets = g2.objetsPlan({ A: A }, [{ a: a, b: b, nom: '(d)' }]);
          return q;
        }
        const f = FIGURES[numero], P = {};
        Object.keys(f.points).forEach(function (n) { P[n] = m(f.points[n]); });
        const cotes = f.cotes.map(function (c) { return { type: 'segment', a: P[c[0]], b: P[c[1]] }; });
        q.demandes = [{ rel: 'perp', P: P[f.point], a: P[f.droite[0]], b: P[f.droite[1]], point: f.point, droite: '(' + f.droite + ')' }];
        q.lignes = cotes.map(function (c) { return [c.a, c.b]; });
        q.objets = g2.objetsPlan(P, cotes);
        if (numero > 7) q.outils.splice(2, 0, 'regle');
        return q;
      },
      aide: function (zone) {
        MEP.g2.schemaPerpendiculaire(zone);
        zone.append(MEP.html('p', {}, 'Si la droite est trop courte sur la figure, prolonge-la d’abord : une droite n’a pas de bout.'));
        exo.regles(zone);
      }
    };
    Object.assign(exo, MEP.g2.exerciceTracer('equerre', exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
