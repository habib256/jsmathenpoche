/*
 * 2N8s2ex7.js — « Lecture d’antécédents » : reprend 3N7s2ex7
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const D = function () { return MEP.calculs2N8; };
  const exo = MEP.reprendre({
    id: '2N8s2ex7',
    titre: 'Lecture d’antécédents',
    copie_de: '3N7s2ex7',
    modules: ['repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    toujoursExpliquer: true,
    consigne: function (q) { return F().blocs([q.vague ? 'On donne la représentation graphique d’une fonction $' + q.f + '$ définie ' + D().sur(q) + '.' : D().definie(q), 'Pour la fonction représentée, le nombre ' + F().ecrit(q.y, 1) + ' :']); },
    // Même figure qu'en 3e, mais la droite horizontale est tracée aussi après une réponse juste
    figure: function (q, zone) {
      const v = q.vague, u = v ? function (x) { return (v[0] + v[1] * Math.sin((v[2] * x + v[3]) / 10)) / 10; } : F().js(q.P), y = q.y / 10, de = q.de / 10, a = q.a / 10;
      const l = MEP.creerLecture(zone, { repere: Object.assign(F().cadre(u, de, a, y), { norme: false, titre: 'Courbe représentative de ' + q.f, objets: [['courbe', u, 'C_' + q.f, { de: de, a: a, bornes: true, style: 1 }]] }), mode: 'horizontale', finesse: .1, coordonnees: true });
      return D().tracer(l, function () { return [['horizontale', y, 'y = ' + F().ecrit(q.y, 1)]].concat(F().solutions(u, y, de, a).map(function (x) { return ['point', x / 1000, y]; })); });
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
