/*
 * 4G3s1ex1.js — « Inégalité triangulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G3commun', 'exercices/communs/4G3schemas'];
  const paires = function (q) { const n = q.noms; return [n[0] + n[1], n[1] + n[2], n[0] + n[2]]; };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return {
      id: '4G3s1ex1',
      titre: 'Inégalité triangulaire',
      questions: 5,
      modules: ['nombres', 'choix'],
      remarques: { vide: 'Il faut cocher une case !' },
      messages: { egalite: 'Non ! Calcule la somme des deux plus petites longueurs, puis compare-la à la plus grande.', faux: 'Non !' },
      // Sur cinq questions : deux triangles, un cas de points alignés, deux cas impossibles. Longueurs en millimètres.
      preparer: function (alea) { return alea.melange(['triangle', 'triangle', 'alignes', 'impossible', 'impossible']); },
      tirer: function (numero, alea, partie) {
        const cas = partie.serie[numero - 1];
        for (;;) {
          const a = cas === 'impossible' ? alea.entier(10, 30) : alea.entier(20, 50), b = alea.entier(20, 50), c = cas === 'alignes' ? a + b : alea.entier(60, 100);
          if (cas === 'triangle' && a + b < c + 5 || cas === 'impossible' && (a + b > c - 5 || b <= a) || a === b) continue;
          return { cas: cas, noms: alea.parmi(3, 'ABCDEF'.split('')).sort(), l: alea.melange([a, b, c]) };
        }
      },
      consigne: function (q) {
        const n = q.noms;
        return [MEP.html('p', {}, n[0] + ', ' + n[1] + ' et ' + n[2] + ' sont trois points tels que :'), MEP.html('p', {}, paires(q).map(function (p, i) { return p + ' = ' + Q.cm(q.l[i]); }).join(' ; ') + '.'), MEP.html('p', {}, 'Sélectionne la bonne réponse :')];
      },
      saisie: { type: 'choix', choix: function (q) {
        const n = q.noms, trois = n[0] + ', ' + n[1] + ' et ' + n[2];
        return [['triangle', n.join('') + ' est un triangle.'], ['alignes', 'Les trois points ' + trois + ' sont alignés.'], ['impossible', 'Il est impossible de placer les trois points ' + trois + '.']];
      } },
      verifier: function (q, r) { return !r ? 'vide' : r === q.cas ? 'juste' : q.cas === 'alignes' || r === 'alignes' ? 'egalite' : 'faux'; },
      solution: function (q) { return q.cas; },
      exemples: function (q) { return ['triangle', 'alignes', 'impossible'].filter(function (c) { return c !== q.cas; }).map(function (c) { return [c, q.cas === 'alignes' || c === 'alignes' ? 'egalite' : 'faux']; }); },
      explication: function (q) {
        const n = MEP.decimal, t = q.l.slice().sort(function (a, b) { return a - b; }), s = n(t[0], 1).texte() + ' + ' + n(t[1], 1).texte() + ' = ' + n(t[0] + t[1], 1).texte(), g = n(t[2], 1).texte(), p = paires(q)[q.l.indexOf(t[2])];
        if (q.cas === 'alignes') return 'La plus grande longueur est ' + p + ' = ' + Q.cm(t[2]) + '. On a ' + s + ' : la somme des deux autres est égale à la plus grande, donc les trois points sont alignés.';
        const fin = { triangle: ' : c’est un triangle.', impossible: ' : c’est impossible.' }[q.cas];
        return 'La plus grande longueur est ' + p + ' = ' + Q.cm(t[2]) + '. On a ' + s + ' et ' + g + { triangle: ' < ', impossible: ' > ' }[q.cas] + n(t[0] + t[1], 1).texte() + fin;
      },
      figure: function (q, zone) { zone.hidden = true; },
      aide: function (zone) {
        const s = MEP.svg('svg', { viewBox: '0 0 420 150', 'class': 'schema', role: 'img', 'aria-label': 'Un triangle EFG, et trois points E, F, G alignés' });
        G.dessiner(s, { points: { E: [30, 110], F: [90, 40], G: [180, 110] }, polygones: ['EFG'] });
        G.dessiner(s, { points: { E: [230, 90], F: [300, 90], G: [395, 90] }, segments: ['EG'], centre: [310, 140] });
        MEP.croix(300, 90, s);
        G.liseAide(zone, 'On connaît les trois distances entre des points E, F et G. On suppose que EG est la plus grande. On calcule la somme des deux autres : EF + FG.', ['Si EG = EF + FG, alors les points E, F et G sont alignés.', 'Si EG < EF + FG, alors EFG est un triangle.', 'EG > EF + FG est impossible : on ne peut pas placer les trois points.']);
        zone.insertBefore(s, zone.firstChild);
      }
    };
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
