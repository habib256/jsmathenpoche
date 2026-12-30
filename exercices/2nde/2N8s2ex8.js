/*
 * 2N8s2ex8.js — « Lecture d’image et d’antécédent » : reprend 3N7s2ex8 avec dix questions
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
    id: '2N8s2ex8',
    titre: 'Lecture d’image et d’antécédent',
    copie_de: '3N7s2ex8',
    questions: 10,
    modules: ['champs', 'deroulement', 'repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    toujoursExpliquer: true,
    preparer: function (alea) { return alea.melange(['affine', 'affine', 'deux', 'deux', 'aucun', 'aucun', 'trois', 'trois', 'seul', 'seul']); },
    consigne: function (q, champ) { return F().blocs([D().definie(q), 'Complète :', 'L’image de ' + F().ecrit(q.x, 1) + ' par $' + q.f + '$ est : {im}', 'Le nombre ' + F().ecrit(q.y, 1) + ' admet :', '{nb}', '{zone:selon}', '(On donnera des valeurs approchées à 0,1 près.)'], champ); },
    // Même figure qu'en 3e, mais les lectures sont tracées aussi après une réponse juste
    figure: function (q, zone) {
      const u = F().js(q.P), y = q.y / 10, x = q.x / 10, de = q.de / 10, a = q.a / 10, c = F().cadre(u, de, a, y);
      c.x.petit = .1; c.y.pas = 1;
      const l = MEP.creerLecture(zone, { repere: Object.assign(c, { norme: false, titre: 'Courbe représentative de ' + q.f, objets: [['courbe', u, 'C_' + q.f, { de: de, a: a, bornes: true, style: 1 }]] }), mode: ['point', 'horizontale'], finesse: .1 });
      return D().tracer(l, function () { return [['horizontale', y, 'y = ' + F().ecrit(q.y, 1)], ['point', x, u(x)], ['pointilles', x, u(x)]].concat(q.xs.reduce(function (o, s) { return o.concat([['point', s / 10, y], ['pointilles', s / 10, y, { vers: 'x' }]]); }, [])); });
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
