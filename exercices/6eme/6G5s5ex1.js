/*
 * 6G5s5ex1.js — « Dans un quadrillage »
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
      id: '6G5s5ex1',
      titre: 'Dans un quadrillage',
      // Q1-2 : axe vertical ; Q3-5 : horizontal ; Q6 : oblique ; Q7-8 : oblique et vertical ; Q9-10 : trois axes qui se coupent au même nœud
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
        } else { // A est à dx et dy du nœud m ; l'axe est perpendiculaire à (Am) en m
          let dx, dy;
          do { dx = alea.entier(2, 6); dy = alea.entier(2, 4); } while (numero > 8 && dx === dy || dx > 3 * dy);
          const m = [alea.entier(dx + 1, C - 1 - dx), alea.entier(dy + 1, H - 1 - dy)];
          dx *= alea.signe(); dy *= alea.signe();
          q.A = [m[0] + dx, m[1] + dy];
          q.axes = [{ a: m, b: [m[0] - dy, m[1] + dx] }];
          if (numero > 8) q.axes.unshift({ a: m, b: [m[0] + dy, m[1] + dx] });
          if (numero > 6) q.axes.unshift({ a: m, b: [m[0], m[1] + 1] });
          q.cible = q.axes.length - 1;
        }
        q.axes.forEach(function (d, i) { d.nom = g5.AXES[i]; });
        q.S = [2 * g5.pied(q.A, q.axes[q.cible])[0] - q.A[0], 2 * g5.pied(q.A, q.axes[q.cible])[1] - q.A[1]].map(Math.round);
        return q;
      },
      consigne: function (q) { return 'Place, dans le quadrillage, le point ' + q.noms[1] + ', symétrique du point ' + q.noms[0] + ' par rapport à la droite ' + q.axes[q.cible].nom + '.'; },
      aide: function (zone) {
        g5.dessinAide(zone, 9, 4, 'E et F sont chacun à trois carreaux de l’axe vertical', [{ a: [4, 0], b: [4, 4], nom: '(m)' }], [{ p: [1, 3], nom: 'E' }, { p: [7, 3], nom: 'F' }], [[[1, 3], [7, 3]]]);
        g5.puces(zone, ['La droite qui joint les deux points est perpendiculaire à l’axe.', 'Les deux points sont à la même distance de l’axe, de chaque côté.']);
        g5.dessinAide(zone, 9, 6, 'L’axe avance d’un carreau quand il descend de trois ; de G à l’axe on avance de trois carreaux et on monte d’un ; de l’axe à H aussi',
          [{ a: [4, 3], b: [5, 6], nom: '(n)' }], [{ p: [1, 4], nom: 'G' }, { p: [7, 2], nom: 'H' }], [[[1, 4], [7, 2]]]);
        g5.puces(zone, ['Axe oblique : regarde comment il avance. Ici, quand (n) descend de 3 carreaux, il avance de 1 carreau.', 'La perpendiculaire fait l’échange : quand elle avance de 3 carreaux, elle monte de 1 carreau.', 'De G à l’axe, on avance de 3 et on monte de 1. On refait le même chemin après l’axe pour trouver H.']);
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
