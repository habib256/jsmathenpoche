/*
 * 6G5s2ex1.js — « Dans un quadrillage »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5;
    const exo = g5.pointGrille({
      id: '6G5s2ex1',
      titre: 'Dans un quadrillage',
      // Q1-2 : axe vertical ; Q3-5 : horizontal ; Q6 : diagonal ; Q7-8 : diagonal, avec un axe vertical en trop ; Q9-10 : trois axes
      tirer: function (numero, alea) {
        const l = alea.lettres(2), C = g5.COLONNES, H = g5.LIGNES, q = { noms: l, cible: 0 };
        if (numero < 3) {
          const ecart = alea.signe() * alea.entier(2, 6), x = alea.entier(1 + Math.abs(ecart), C - 1 - Math.abs(ecart)), y = alea.entier(1, H - 1);
          q.A = [x + ecart, y];
          q.axes = [{ a: [x, 0], b: [x, H] }];
        } else if (numero < 6) {
          const ecart = alea.signe() * alea.entier(2, 4), y = alea.entier(1 + Math.abs(ecart), H - 1 - Math.abs(ecart)), x = alea.entier(1, C - 2);
          q.A = [x, y + ecart];
          q.axes = [{ a: [0, y], b: [C, y] }];
        } else { // l'axe demandé descend vers la droite et passe par le nœud m ; A est sur la perpendiculaire en m
          const m = [alea.entier(6, 10), 5], k = alea.signe() * alea.entier(1, 4), diagonale = { a: m, b: [m[0] + 1, m[1] + 1] };
          const vertical = { a: [m[0] + alea.signe() * alea.entier(1, 3), 0] };
          vertical.b = [vertical.a[0], H];
          q.A = [m[0] + k, m[1] - k];
          q.axes = [diagonale];
          if (numero > 6) q.axes.unshift(vertical);
          if (numero > 8) { const p = m[0] + alea.signe() * alea.entier(1, 2); q.axes.splice(1, 0, { a: [p, m[1]], b: [p + 1, m[1] - 1] }); }
          q.cible = q.axes.length - 1;
        }
        q.axes.forEach(function (d, i) { d.nom = g5.AXES[i]; });
        q.S = g5.sym(q.A, q.axes[q.cible]);
        return q;
      },
      consigne: function (q) { return 'Le point ' + q.noms[1] + ' est le symétrique du point ' + q.noms[0] + ' par rapport à l’axe ' + q.axes[q.cible].nom + '. Place-le dans le quadrillage.'; },
      aide: function (zone) {
        g5.dessinAide(zone, 9, 4, 'E et F sont chacun à trois carreaux de l’axe vertical', [{ a: [4, 0], b: [4, 4], nom: '(m)' }], [{ p: [1, 3], nom: 'E' }, { p: [7, 3], nom: 'F' }], [[[1, 3], [7, 3]]]);
        g5.puces(zone, ['Pars du point et va vers l’axe, perpendiculairement à lui. Compte les carreaux.', 'Continue tout droit, de l’autre côté de l’axe, en comptant le même nombre de carreaux.', 'Ici, E est à 3 carreaux de l’axe (m), donc F aussi.']);
        g5.dessinAide(zone, 10, 6, 'G et H sont chacun à deux diagonales de carreau de l’axe oblique', [{ a: [5, 3], b: [6, 4], nom: '(n)' }], [{ p: [7, 1], nom: 'G' }, { p: [3, 5], nom: 'H' }], [[[7, 1], [3, 5]]]);
        g5.puces(zone, ['Si l’axe suit les diagonales des carreaux, la perpendiculaire suit les autres diagonales. Compte les diagonales de carreaux.', 'Ici, G est à 2 diagonales de l’axe (n), donc H aussi.', 'S’il y a plusieurs axes, relis bien le nom de celui qui est demandé.']);
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
