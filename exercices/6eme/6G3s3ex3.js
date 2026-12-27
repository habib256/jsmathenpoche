/*
 * 6G3s3ex3.js — « Figures possibles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Croquis : premier sommet en haut, deuxième à droite, troisième en bas à gauche.
  const PLACES = [[121, 34], [242, 129], [50, 151]];

  const exo = {
    id: '6G3s3ex3',
    titre: 'Figures possibles',
    essais: 2,
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Touche une des quatre figures !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const libres = MEP.g3.lettres(alea, 3, 3), l = [libres, libres, ['A', 'E', 'O'], ['U', 'I', 'E'], ['O', 'A', 'B'], ['O', 'A', 'T'], libres, libres, libres, libres][numero - 1];
      const G = l[0] + l[2], D = l[0] + l[1], B = l[1] + l[2], nom = l.join(''); // côtés gauche, droit et du bas
      const cm = function (n) { return MEP.g3.cm(n, 1); }, deg = function (n) { return n + '°'; };
      const tirerQuatre = function (min, max, permis) {
        for (;;) { const v = [0, 0, 0, 0].map(function () { return alea.entier(min, max); }); if (v.every(function (x, i) { return v.indexOf(x) === i; }) && permis(v)) return v; }
      };
      const existe = function (a, b, c) { return a + b > c + 4 && a + c > b + 4 && b + c > a + 4; };
      const figure = function (cotes, angles, marques, droit) { // cotes [gauche, droit, bas], angles [haut, droite, gauche]
        const f = { mesures: {}, angles: {}, marques: {}, droits: droit ? [droit] : [] };
        [G, D, B].forEach(function (c, i) { if (cotes[i]) f.mesures[c] = cm(cotes[i]); if (marques && marques[i]) f.marques[c] = 1; });
        [l[2] + l[0] + l[1], l[0] + l[1] + l[2], l[0] + l[2] + l[1]].forEach(function (a, i) { if (angles[i]) f.angles[a] = { texte: deg(angles[i]) }; });
        return f;
      };
      let v, condition, figures, bonne;
      const non = [];
      if (numero <= 2) {
        v = tirerQuatre(9, 198, function (t) { return existe(t[0], t[1], t[2]) && existe(t[0], t[2], t[3]); });
        const bas = numero === 1 ? v[1] : v[2], gauche = numero === 1 ? v[2] : v[1];
        condition = D + ' = ' + cm(v[0]) + ', ' + B + ' = ' + cm(bas) + ' et ' + G + ' = ' + cm(gauche);
        figures = [figure([v[0], v[1], v[2]], non), figure([v[2], v[0], v[1]], non), figure(numero === 1 ? [v[2], v[0], v[3]] : [v[3], v[0], v[2]], non), figure([v[1], v[0], v[2]], non)];
        bonne = numero === 1 ? 1 : 3;
      } else if (numero <= 4) {
        v = tirerQuatre(20, 100, function (t) { return t[0] + t[1] + t[2] === 180 && 180 - t[0] - t[3] >= 20; });
        condition = '^' + G[1] + l[0] + l[1] + '^ = ' + deg(v[0]) + ', ^' + l[0] + l[1] + l[2] + '^ = ' + deg(v[1]) + ' et ^' + l[1] + l[2] + l[0] + '^ = ' + deg(v[2]);
        figures = [figure(non, [v[0], v[2], v[1]]), figure(non, [v[0], v[3], 180 - v[0] - v[3]]), figure(non, [v[0], v[1], v[2]]), figure(non, [v[1], v[0], v[2]])];
        if (numero === 4) figures.splice(1, 2, figures[2], figures[1]);
        bonne = numero === 3 ? 2 : 1;
      } else if (numero <= 6) {
        const a = tirerQuatre(15, 80, function (t) { return t[2] === 15; }), c = alea.entier(9, 198); // la somme de deux angles reste inférieure à 180°
        const haut = '^' + l[1] + l[0] + l[2] + '^ = ', droite = '^' + l[0] + l[1] + l[2] + '^ = ';
        const h = numero === 5 ? a[0] : a[1], d = numero === 5 ? a[1] : a[0];
        condition = (numero === 5 ? haut + deg(h) + ', ' + droite + deg(d) : droite + deg(d) + ', ' + haut + deg(h)) + ' et ' + l[2] + l[0] + ' = ' + cm(c);
        const juste = figure([c], [h, d]), base = figure([0, 0, c], [h, d]), autre = figure([c], [h, a[3]]), echange = figure([c], [d, h]);
        figures = numero === 5 ? [juste, base, autre, echange] : [echange, base, autre, juste];
        bonne = numero === 5 ? 0 : 3;
      } else if (numero <= 8) {
        v = tirerQuatre(9, 198, function (t) { return t[2] < 2 * t[0] - 4 && t[3] < 2 * t[0] - 4 && t[0] < 2 * t[2] - 4; });
        condition = nom + ' est isocèle en ' + l[0] + ', ' + D + ' = ' + cm(v[0]) + ' et ' + B + ' = ' + cm(v[2]);
        const enHaut = [1, 1, 0], enBas = [1, 0, 1];
        figures = numero === 7 ? [figure([v[0], 0, v[2]], non, enHaut), figure([v[0], v[2]], non, enBas), figure([0, v[0], v[3]], non, enHaut), figure([0, v[0]], non, enBas)]
          : [figure([v[2], 0, v[0]], non, enHaut), figure([0, v[0], v[2]], non, enBas), figure([v[0], 0, v[2]], non, enHaut), figure([0, v[0]], non, enBas)];
        bonne = numero === 7 ? 0 : 2;
      } else {
        v = tirerQuatre(9, 198, function (t) { return t[2] > t[0] + 4; }); // l'hypoténuse de la figure 3 est le plus grand côté
        condition = nom + ' est rectangle en ' + l[0] + ', ' + D + ' = ' + cm(v[0]) + ' et ' + G + ' = ' + cm(v[2]);
        const enA = l[1] + l[0] + l[2], enB = l[0] + l[1] + l[2], code = figure([v[2], v[0]], non, null, enA), nu = figure([v[2], v[0]], non);
        figures = [figure([v[0], v[2]], non, null, enA), numero === 9 ? code : nu, figure([v[2], v[0]], non, null, enB), numero === 9 ? nu : code];
        bonne = numero === 9 ? 1 : 3;
      }
      const ordre = alea.melange([0, 1, 2, 3]);
      return { nom: nom, lettres: l, condition: condition, figures: ordre.map(function (i) { return figures[i]; }), bonne: String(ordre.indexOf(bonne) + 1) };
    },
    saisie: { type: 'choix', choix: function () { return MEP.g3.numeros; }, colonnes: 2 },
    verifier: function (q, r) { return !r ? 'vide' : r === q.bonne ? 'juste' : 'faux'; },
    solution: function (q) { return q.bonne; },
    explication: function (q) { return 'Sur la figure ' + q.bonne + ', chaque mesure et chaque codage est à la bonne place. Sur chacune des autres, il y a au moins une différence avec l’énoncé.'; },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Touche le triangle ' + q.nom + ' qui vérifie, d’après les codages :')].concat(q.condition.split(/, | et /).map(function (c) { return MEP.g3.phrase(c, champ); })); },
    figure: function (q, zone, champ) {
      const points = {};
      q.lettres.forEach(function (n, i) { points[n] = PLACES[i]; });
      MEP.g3.croquis(zone, champ('reponse'), [-12, 0, 316, 182], q.figures.map(function (f) { return Object.assign({ points: points, polygones: [q.nom] }, f); }));
      MEP.g3.avertissement(zone, 'Attention : ces figures sont des croquis, elles ne sont pas en vraie grandeur.');
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 640, 185], 'Deux croquis du triangle JKL', 'schema');
      [[0, { JL: 1, JK: 1 }], [320, { JL: 1, KL: 1 }]].forEach(function (d) {
        MEP.g3.dessiner(svg, { croquis: true, points: { J: [d[0] + 140, 34], K: [d[0] + 260, 129], L: [d[0] + 68, 151] }, polygones: ['JKL'], marques: d[1], mesures: { JK: '5 cm' } });
      });
      zone.append(h('p', {}, 'Procède par élimination : prends les informations de l’énoncé une par une, et élimine les figures qui ne conviennent pas.'),
        h('p', {}, 'Exemple : on cherche JKL isocèle en J avec JK = 5 cm. Les deux croquis donnent JK = 5 cm. Isocèle en J veut dire JK = JL : seul le croquis de gauche convient. Celui de droite est isocèle en L.'),
        h('p', {}, 'Ne te fie pas à l’allure du dessin : seuls les nombres et les codages comptent.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
