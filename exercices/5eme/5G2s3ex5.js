/*
 * 5G2s3ex5.js — « Synthèse »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const v = function (x) { return MEP.decimal(x, 1).texte(); };
  const PAIRES = ['01', '02', '12'];
  const nommer = function (q, s) { return s.replace(/[012]/g, function (c) { return q.lettres[c]; }); };
  const ranger = function (q) { return [0, 1, 2].sort(function (a, b) { return q.l[b] - q.l[a]; }); };

  const exo = {
    id: '5G2s3ex5',
    titre: 'Synthèse',
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const l = ['triangle', 'alignes', 'impossible']; return alea.melange(l.concat(l, l, alea.un(l))); },
    tirer: function (numero, alea, partie) { // longueurs en millimètres
      const cas = partie.serie[numero - 1];
      for (;;) {
        let l = [alea.entier(1, 100), alea.entier(1, 100), alea.entier(1, 100)];
        if (cas === 'alignes') { const a = alea.entier(1, 50), b = alea.entier(1, 50); l = alea.melange([a, b, a + b]); }
        const t = l.slice().sort(function (a, b) { return b - a; }), d = t[1] + t[2] - t[0];
        if (cas === 'alignes' || (cas === 'triangle' ? d > 0 : d < 0)) return { cas: cas, l: l, lettres: MEP.g3.lettres(alea, 3, 3) };
      }
    },
    saisie: function (q) {
      return { type: 'choix', choix: [['triangle', nommer(q, '012 est un vrai triangle.')], ['alignes', nommer(q, 'Les trois points 0, 1 et 2 sont alignés.')], ['impossible', nommer(q, 'Il est impossible de placer les trois points 0, 1 et 2.')]] };
    },
    verifier: function (q, r) { return !r ? 'vide' : r === q.cas ? 'juste' : 'faux'; },
    solution: function (q) { return q.cas; },
    explication: function (q) {
      const o = ranger(q), m = PAIRES[o[0]], a = PAIRES[o[1]], b = PAIRES[o[2]], signe = { triangle: ' < ', alignes: ' = ', impossible: ' > ' }[q.cas], s = q.l[o[1]] + q.l[o[2]];
      return nommer(q, 'La plus grande distance est ' + m + '. ') + v(q.l[o[1]]) + ' + ' + v(q.l[o[2]]) + ' = ' + v(s) + ' et ' + v(q.l[o[0]]) + signe + v(s) + ' : ' +
        nommer(q, m + signe + a + ' + ' + b + '. ' + { triangle: 'Les trois points forment un triangle.', alignes: 'Les trois points sont alignés.', impossible: 'On ne peut pas placer ces trois points.' }[q.cas]);
    },
    consigne: function (q) {
      const cm = function (i) { return MEP.g3.cm(q.l[i], 1); };
      return [MEP.html('p', {}, nommer(q, '0, 1 et 2 sont trois points tels que :')), MEP.html('p', {}, nommer(q, '01 = ') + cm(0) + nommer(q, ' ; 02 = ') + cm(1) + nommer(q, ' et 12 = ') + cm(2) + '.'), MEP.html('p', {}, 'Que peut-on dire ?')];
    },
    aide: function (zone) {
      ['Repère la plus grande des trois distances, puis calcule la somme des deux autres.', 'La plus grande est plus petite que la somme : les trois points forment un triangle. Exemple : 4 cm, 5 cm et 7 cm, car 7 < 9.',
        'La plus grande est égale à la somme : les trois points sont alignés. Exemple : 4 cm, 5 cm et 9 cm, car 9 = 4 + 5.', 'La plus grande est plus grande que la somme : c’est impossible. Exemple : 4 cm, 5 cm et 12 cm, car 12 > 9.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
