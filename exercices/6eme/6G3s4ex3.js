/*
 * 6G3s4ex3.js — « Figures possibles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Croquis : haut gauche, haut droite, bas droite, bas gauche.
  const PLACES = [[88, 62], [204, 34], [258, 146], [50, 166]];

  const exo = {
    id: '6G3s4ex3',
    titre: 'Figures possibles',
    essais: 2,
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Touche une des quatre figures !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const l = numero === 5 || numero === 6 ? ['A', 'O', 'U', 'I'] : MEP.g3.lettres(alea, 4, 4);
      const n = function (s) { return s.replace(/[ABCD]/g, function (c) { return l['ABCD'.indexOf(c)]; }); }, cm = function (v) { return MEP.g3.cm(v, 1); }, deg = function (v) { return v + '°'; };
      // tour : lettres en partant du haut à gauche ; cotes et marques [haut, droite, bas, gauche] ; angles et droits par sommet.
      const figure = function (tour, d) {
        const t = n(tour), f = { nom: t, mesures: {}, marques: {}, angles: {}, droits: [] };
        for (let i = 0; i < 4; i++) {
          const cote = t[i] + t[(i + 1) % 4], angle = t[(i + 3) % 4] + t[i] + t[(i + 1) % 4];
          if (d.cotes && d.cotes[i]) f.mesures[cote] = cm(d.cotes[i]);
          if (d.marques && d.marques[i]) f.marques[cote] = d.marques[i];
          if (d.angles) f.angles[angle] = { texte: deg(d.angles[i]) };
          if (d.droits && d.droits[i]) f.droits.push(angle);
        }
        return f;
      };
      let nom, genre = 'quadrilatère', condition = '', figures, bonne;
      if (numero <= 4) {
        let v;
        const ferme = function (t) { return 2 * Math.max.apply(null, t) + 4 < t.reduce(function (s, x) { return s + x; }, 0); }; // le quadrilatère existe
        do { v = [0, 0, 0, 0, 0].map(function () { return alea.entier(9, 198); }); }
        while (!v.every(function (x, i) { return v.indexOf(x) === i; }) || !ferme(v.slice(0, 4)) || !ferme(numero < 3 ? [v[0], v[1], v[4], v[3]] : [v[4], v[1], v[2], v[0]]));
        const c = function (a, b, d, e) { return { cotes: [a, b, d, e].map(function (i) { return v[i - 1]; }) }; };
        const dire = function (liste) { return n(liste.map(function (s, i) { return s + ' = ' + cm(v[i]); }).slice(0, 3).join(', ')) + ' et ' + n(liste[3]) + ' = ' + cm(v[3]); };
        nom = ['ABCD', 'ACBD', 'CBAD', 'ADBC'][numero - 1];
        condition = dire([['AB', 'BC', 'CD', 'AD'], ['AC', 'BC', 'AD', 'BD'], ['AD', 'DC', 'BC', 'AB'], ['AD', 'DB', 'BC', 'CA']][numero - 1]);
        figures = numero < 3 ? [figure('ABCD', c(2, 1, 3, 4)), figure('ACBD', c(1, 2, 4, 3)), figure('ABCD', c(1, 2, 3, 4)), figure('ACBD', c(1, 2, 5, 4))]
          : numero === 3 ? [figure('ABCD', c(4, 3, 2, 1)), figure('ACBD', c(4, 2, 3, 1)), figure('ABCD', c(1, 2, 3, 4)), figure('ACBD', c(5, 2, 3, 1))]
            : [figure('ABCD', c(4, 3, 2, 1)), figure('ACBD', c(4, 3, 2, 1)), figure('ABCD', c(1, 2, 3, 4)), figure('ACBD', c(4, 2, 3, 1))];
        bonne = [2, 1, 0, 1][numero - 1];
      } else if (numero <= 6) { // angles d'un quadrilatère convexe : leur somme est 360°
        let v;
        do { const a = alea.entier(100, 160), b = alea.entier(50, 89); v = [a, b, 370 - a - 2 * b, b - 10]; } while (v[2] < 60 || v[2] > 165 || v[2] === v[0] || v[2] === v[1] || v[2] === v[3]);
        const g = function (a, b, d, e) { return { angles: [a, b, d, e].map(function (i) { return v[i - 1]; }) }; };
        nom = numero === 5 ? 'BDAC' : 'CDAB'; // OIAU et UIAO
        condition = (numero === 5 ? ['OIA', 'IAU', 'AUO', 'UOI'] : ['UIA', 'IAO', 'IUO', 'AOU']).map(function (s, i) { return (i === 3 ? ' et ' : i ? ', ' : '') + '^' + s + '^ = ' + deg(v[i]); }).join('');
        figures = [figure('ABCD', g(2, 3, 4, 1)), figure('ACBD', g(1, 3, 4, 2)), figure('ABCD', g(2, 4, 3, 1)), figure('ACBD', g(2, 3, 4, 1))];
        bonne = numero === 5 ? 3 : 2;
      } else if (numero === 7) {
        const v = alea.entier(9, 198), quatre = [1, 1, 1, 1], trois = [0, 1, 1, 1];
        nom = 'ABCD'; genre = 'losange'; condition = n('AB') + ' = ' + cm(v);
        figures = [figure('ABCD', { marques: trois, cotes: [v] }), figure('ABCD', { marques: quatre, cotes: [v] }), figure('ADBC', { marques: trois, cotes: [v] }), figure('ADBC', { cotes: [v, v, v, v] })];
        bonne = 1;
      } else if (numero === 8) {
        const a = alea.entier(40, 80), v = alea.entier(9, 198), code = { angles: [180 - a, a, 180 - a, a], marques: [1, 1, 0, 0] };
        nom = 'DABC'; genre = 'losange';
        figures = [figure('ABCD', code), figure('ABCD', { marques: [1, 1, 1, 0] }), figure('ADBC', code), figure('ADBC', { cotes: [v, v, v, v] })];
        bonne = 0;
      } else if (numero === 9) {
        nom = 'DCAB'; genre = 'rectangle';
        figures = [figure('ABCD', { marques: [1, 2, 1, 2] }), figure('ABDC', { droits: [1, 1, 1, 0] }), figure('ABCD', { droits: [1, 1, 0, 0] }), figure('ABDC', { droits: [1, 0, 1, 0] })];
        bonne = 1;
      } else {
        nom = 'DBAC'; genre = 'carré';
        figures = [figure('ABCD', { marques: [1, 1, 1, 1] }), figure('ACDB', { marques: [1, 1, 1, 1], droits: [1, 0, 0, 0] }), figure('ABCD', { droits: [1, 1, 1, 1] }), figure('ACDB', { droits: [1, 0, 0, 0] })];
        bonne = 1;
      }
      const ordre = alea.melange([0, 1, 2, 3]);
      return { nom: n(nom), genre: genre, condition: condition, figures: ordre.map(function (i) { return figures[i]; }), bonne: String(ordre.indexOf(bonne) + 1) };
    },
    saisie: { type: 'choix', choix: function () { return MEP.g3.numeros; }, colonnes: 2 },
    verifier: function (q, r) { return !r ? 'vide' : r === q.bonne ? 'juste' : 'faux'; },
    solution: function (q) { return q.bonne; },
    explication: function (q) {
      const debut = 'Sur la figure ' + q.bonne + ', les sommets se suivent dans l’ordre du nom ' + q.nom;
      return debut + (q.genre === 'quadrilatère' ? ' et chaque mesure est à la bonne place.' : { losange: ' et le codage montre que les quatre côtés ont la même longueur.', rectangle: ' et trois angles droits suffisent pour un rectangle.', 'carré': ', les quatre côtés ont la même longueur et un angle est droit : c’est un carré.' }[q.genre]);
    },
    consigne: function (q, champ) {
      if (!q.condition) return 'Touche la figure qui est, d’après son codage, le ' + q.genre + ' ' + q.nom + '. Il faut en être sûr !';
      return [MEP.html('p', {}, q.genre === 'losange' ? 'Touche la figure qui est, d’après son codage, le losange ' + q.nom + ' tel que :' : 'Touche le quadrilatère ' + q.nom + ' qui vérifie :')].concat(q.condition.split(/, | et /).map(function (c) { return MEP.g3.phrase(c, champ); }));
    },
    figure: function (q, zone, champ) {
      MEP.g3.croquis(zone, champ('reponse'), [-14, 8, 330, 184], q.figures.map(function (f) {
        const points = {};
        f.nom.split('').forEach(function (c, i) { points[c] = PLACES[i]; });
        return Object.assign({ points: points, polygones: [f.nom] }, f);
      }));
      MEP.g3.avertissement(zone, 'Attention : ces figures sont des croquis, elles ne sont pas en vraie grandeur.');
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 8, 640, 184], 'Deux croquis avec les sommets R, L, F et A', 'schema');
      ['RLFA', 'RFLA'].forEach(function (nom, k) {
        const points = {};
        nom.split('').forEach(function (c, i) { points[c] = [PLACES[i][0] + 10 + 310 * k, PLACES[i][1]]; });
        MEP.g3.dessiner(svg, { croquis: true, points: points, polygones: [nom] });
      });
      zone.append(h('p', {}, 'Vérifie d’abord l’ordre des sommets. Pour RLFA, on fait le tour en lisant R, L, F, A : le croquis de gauche convient. Celui de droite est RFLA : on l’élimine.'),
        h('p', {}, 'Prends ensuite les informations une par une et élimine les figures qui ne conviennent pas.'),
        h('p', {}, 'Losange : quatre côtés de même longueur. Rectangle : au moins trois angles droits. Carré : les deux à la fois. Si le codage ne suffit pas pour en être sûr, élimine la figure.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
