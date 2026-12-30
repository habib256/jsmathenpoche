/*
 * 2G5s2ex2.js — « Sens »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, T = [[0, 0], [62.5, 0], [0, -37.5]];
    const POS = [-36, 36, 144, 216]; // place de la flèche, en degrés, autour du centre de la feuille
    const triangle = function (p, a) { return T.map(function (t) { const q = R.tourner(t, [0, 0], a); return [p[0] + q[0], p[1] + q[1]]; }); };
    const milieu = function (l) { return [(l[0][0] + l[1][0] + l[2][0]) / 3, (l[0][1] + l[1][1] + l[2][1]) / 3]; };
    const icone = function (sens) { const s = R.svg(null, sens > 0 ? 'Flèche courbe, première proposition' : 'Flèche courbe, seconde proposition', 120, 76); s.setAttribute('style', 'width:120px;height:76px'); MEP.dessinerRotation(s, [60, 62], sens > 0 ? [100, 62] : [20, 62], 150, R.nomSens(sens), { rayon: 42, texte: false }); return s; };
    return {
      id: '2G5s2ex2',
      titre: 'Sens',
      questions: 10,
      essais: 1,
      modules: R.MODULES,
      remarques: { vide: 'Il faut choisir une réponse !' },
      messages: { faux: 'Faux !' },
      preparer: function (alea) { // la flèche change de place à chaque question, comme dans l'original
        return [0, 1].reduce(function (l) { const a = alea.un([0, 3]), c = alea.un([1, 2]); return l.concat([a, 3 - a, c, 3 - c, c]); }, []);
      },
      tirer: function (numero, alea, partie) {
        const cap = POS[partie.serie[numero - 1]];
        return R.jusque(function () {
          const O = R.centre(alea), A = R.dansZone(alea), a = R.angle(alea), B = R.tourner(A, O, a), F = MEP.polaire(360, 210, 200, cap);
          if (!R.dansCadre(B, 50, 360, 50, 280)) return null;
          const l = triangle(A, 0).concat(triangle(B, a));
          return l.every(function (p) { return R.distance(p, F) > 95 && p[0] > 20 && p[0] < 700 && p[1] > 20 && p[1] < 400; }) && { numero: numero, O: O, A: A, angle: a, cap: cap };
        });
      },
      figure: function (q, zone) {
        const s = R.svg(zone, 'Deux triangles numérotés 1 et 2, et une flèche courbe qui indique le sens de la rotation'), t1 = triangle(q.A, 0), t2 = triangle(R.tourner(q.A, q.O, q.angle), q.angle);
        MEP.tracerFormes(s, [['polygone', t1], ['polygone', t2]]);
        MEP.tracerFormes(s, [['texte', milieu(t1), '1'], ['texte', milieu(t2), '2']]);
        R.fleche(s, q.angle > 0 ? 1 : -1, q.cap, { ouverture: 40 });
      },
      consigne: function () { return 'La figure 2 est l’image de la figure 1 par une rotation. Choisis le sens de cette rotation, indiqué par la flèche.'; },
      saisie: function (q) { return { type: 'choix', colonnes: q.numero > 5 ? 1 : 2, choix: q.numero > 5 ? [['direct', 'Sens contraire des aiguilles d’une montre (sens direct ou positif)'], ['indirect', 'Sens des aiguilles d’une montre (sens indirect ou négatif)']] : [['direct', icone(1)], ['indirect', icone(-1)]] }; },
      verifier: function (q, r) { return !r ? 'vide' : r === exoSolution(q) ? 'juste' : 'faux'; },
      solution: function (q) { return exoSolution(q); },
      explication: function (q) { return 'La flèche tourne dans le ' + R.sens(q.angle) + '.'; },
      aide: function (zone) { R.aideSens(zone); }
    };
    function exoSolution(q) { return R.nomSens(q.angle); }
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
