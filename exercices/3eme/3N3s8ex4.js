/*
 * 3N3s8ex4.js — « Application »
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
    id: '3N3s8ex4',
    titre: 'Application',
    questions: 10,
    essais: 1,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux', 'exercices/communs/3N3s7equations'],
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'signe', 'valeur_exacte']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7, l = [], c = [];
      for (let n = 2; n < 50; n++) { const s = R.simple(n); if (s.a === 1) l.push(n); else if (s.b > 1) c.push(n); }
      return { entiers: alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9]), dixiemes: alea.parmi(2, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]), libres: alea.parmi(2, l), autres: alea.parmi(2, c), moins: alea.entier(2, 49) };
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie, q = { numero: numero, ordre: alea.melange([0, 1, 2]) }, virgule = function (n, r) { return MEP.saisi(MEP.reel(n + '/' + Math.pow(10, r))); };
      if (numero < 3) { q.d = String(s.entiers[numero - 1]); q.N = String(q.d * q.d); }
      else if (numero < 5) { const k = s.dixiemes[numero - 3]; q.d = virgule(k, 1); q.N = virgule(k * k, 2); }
      else if (numero === 7) q.N = '0';
      else if (numero === 8) q.N = '−' + s.moins;
      else q.N = String((numero % 2 ? s.libres : s.autres)[numero > 8 ? 1 : 0]);
      return q;
    },
    temps: function (q) {
      const E = MEP.equations3N3s7, o = E.carre(q.d || q.N === '0' || q.N[0] === '−' ? q.N : Number(q.N), q.d);
      o.enonce = ['On veut résoudre l’équation $x² = ' + q.N + '$.'];
      o.ordre = q.ordre; o.virgule = true;
      return E.resoudre(o);
    },
    aide: function (zone) {
      MEP.radicaux3N3s7.aide(zone, ['L’équation $x² = a$ :', '• n’a aucune solution si $a$ est strictement négatif ;', '• a une seule solution, 0, si $a = 0$ ;', '• a deux solutions, $√a$ et $−√a$, si $a$ est strictement positif.',
        'Exemples : $x² = 121$ a pour solutions $11$ et $−11$ ; $x² = 0,0001$ a pour solutions $0,01$ et $−0,01$ ; $x² = 98$ a pour solutions $√(98) = 7√2$ et $−7√2$.', 'Donne toujours l’écriture la plus simple.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
