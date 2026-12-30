/*
 * 2G2s1ex3.js — « Isométriques ou pas ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations', 'exercices/communs/2G2s1isometries']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, I = MEP.isometries2G2, sin = function (d) { return Math.sin(d * Math.PI / 180); }, cos = function (d) { return Math.cos(d * Math.PI / 180); };
    // Triangle : côté c = AB, angles A et B en degrés
    const parAngles = function (c, A, B) { const b = c * sin(B) / sin(A + B); return [[0, 0], [c, 0], [b * cos(A), -b * sin(A)]]; };
    // Triangle : AB = c, AC = b, angle A
    const parCotes = function (c, b, A) { return [[0, 0], [c, 0], [b * cos(A), -b * sin(A)]]; };
    const OUI = { 1: 1, 4: 1, 5: 1, 6: 1, 9: 1 };
    // Codage des deux triangles ; copie : le second est superposable au premier
    const CODES = {
      1: [{ AB: 1, BC: 2, B: 1 }, { DE: 1, EF: 2, E: 1 }], 2: [{ A: 1, B: 2, C: 3 }, { D: 1, E: 2, F: 3 }], 3: [{ AB: 2, AC: 1, A: 1 }, { DE: 2, DF: 1, F: 1 }], 4: [{ AB: 1, BC: 2, AC: 3 }, { DE: 1, EF: 2, DF: 3 }],
      5: [{ AB: 1, A: 1, B: 2 }, { DE: 1, D: 1, E: 2 }], 6: [{ AB: 2, B: 1, C: 2 }, { DE: 2, E: 1, F: 2 }], 7: [{ AB: 2, BC: 1, A: 1 }, { DE: 2, DF: 1, F: 1 }], 8: [{ BC: 2, A: 1, B: 2 }, { DF: 2, D: 1, E: 2 }],
      9: [{ AB: 2, AC: 1, A: 1 }, { TS: 2, TR: 1, T: 1 }], 10: [{ AC: 2, B: 1, C: 2 }, { SR: 2, S: 1, T: 2 }]
    };
    const TIRAGES = { // coordonnées de l'original, en centièmes de centimètre
      1: [[-300, -200, -300, -200], [-500, -400, 200, 300], [-200, -100, -100, 0]], 2: [[-600, -500, -400, -300], [-200, -100, 150, 250], [-100, 0, -200, -100]],
      4: [[-400, -300, 200, 300], [-500, -400, -350, -250], [-100, 0, -200, -100]], 5: [[-400, -300, 200, 300], [-500, -400, -300, -200], [-200, -100, -200, -100]]
    };
    const deuxTriangles = function (c, alea) {
      if (TIRAGES[c]) { const t = TIRAGES[c].map(function (z) { return [.3 * alea.entier(z[0], z[1] - 1), -.3 * alea.entier(z[2], z[3] - 1)]; }); return [t, t]; }
      if (c === 3) return [parCotes(110.5, 150, 40), [[0, 0], [150 * cos(40) + Math.sqrt(110.5 * 110.5 - Math.pow(150 * sin(40), 2)), 0], [150 * cos(40), -150 * sin(40)]]].map(function (t, i) { return i ? [t[2], t[1], t[0]] : t; });
      if (c === 6) { const t = parAngles(149, 60, 35); return [t, t]; }
      if (c === 7) return [[120.3, 118.5], [118.5, 120.3]].map(function (l, i) { const x = l[0] * cos(40) + Math.sqrt(l[1] * l[1] - Math.pow(l[0] * sin(40), 2)), P = [0, 0], loin = [x, 0], haut = [l[0] * cos(40), -l[0] * sin(40)]; return i ? [haut, loin, P] : [P, haut, loin]; });
      if (c === 8) { const t = parAngles(157.8, 48, 52), bc = R.distance(t[1], t[2]); return [t, parAngles(bc * sin(80) / sin(52), 48, 52)]; }
      if (c === 9) { const t = parCotes(127.9, 87.8, 73.5); return [t, [t[2], t[1], t[0]]]; }
      const t = parAngles(130, 48, 52), ac = R.distance(t[1], t[2]), s = parAngles(ac * sin(80) / sin(52), 48, 52); // t : B, C, A
      return [[t[2], t[0], t[1]], [s[2], s[0], s[1]]];
    };
    const angles = function (t) { return [0, 1, 2].map(function (i) { const a = R.distance(t[i], t[(i + 1) % 3]), b = R.distance(t[i], t[(i + 2) % 3]), c = R.distance(t[(i + 1) % 3], t[(i + 2) % 3]); return Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI; }); };
    const POURQUOI = {
      1: I.CAS.deuxCotes, 9: I.CAS.deuxCotes, 4: I.CAS.troisCotes, 5: I.CAS.unCote,
      2: 'Il ne suffit pas que deux triangles aient leurs angles respectivement de même mesure pour qu’ils soient isométriques. Il faut de plus que deux côtés homologues aient la même longueur.',
      3: 'Dans un des deux triangles, les deux côtés codés ne sont pas tous les deux adjacents à l’angle codé. On ne peut donc pas affirmer que les triangles sont isométriques.',
      6: 'La somme des angles d’un triangle vaut 180°, donc les angles non codés ont eux aussi la même mesure. ' + I.CAS.unCote,
      7: 'Dans les deux triangles, l’angle codé n’est pas compris entre les deux côtés codés. On ne peut donc pas affirmer que les triangles sont isométriques.'
    };
    const rienNeProuve = function (l) { return 'Les triangles ont deux angles respectivement de même mesure, mais les côtés codés ne sont pas homologues : rien ne prouve l’une des trois égalités ' + l + '.'; };
    POURQUOI[8] = rienNeProuve('AB = DE, AC = DF, BC = EF');
    POURQUOI[10] = rienNeProuve('AB = RS, AC = RT, BC = ST');
    return R.exercice({
      id: '2G2s1ex3',
      titre: 'Isométriques ou pas ?',
      questions: 10, essais: 1,
      tirer: function (numero, alea, partie) {
        if (!partie.ordre) partie.ordre = alea.melange([1, 2, 3, 4, 5, 6, 7, 8]);
        const c = numero > 8 ? numero : partie.ordre[numero - 1];
        return R.jusque(function () {
          const l = deuxTriangles(c, alea), a = I.poser(l[0], 15 * alea.entier(0, 23), false, [185, 205]), b = I.poser(l[1], 15 * alea.entier(0, 23), c !== 2 && alea.entier(0, 1) === 1, [535, 205]);
          if ([a, b].some(function (t) { return t.taille[0] > 280 || t.taille[1] > 320 || Math.min.apply(0, angles(t)) < 28; })) return null;
          const net = function (t) { return t.map(function (p) { return p.map(function (x) { return Math.round(x * 100) / 100; }); }); };
          return { numero: numero, cas: c, t1: net(a), t2: net(b) };
        });
      },
      page: function (q) {
        const c = q.cas, n = q.numero > 8 ? 'RST' : 'DEF', o = Object.assign(I.objets('ABC', q.t1, CODES[c][0]), I.objets(n, q.t2, CODES[c][1]));
        return {
          texte: ['D’après le codage, peut-on affirmer que les triangles ABC et ' + n + ' sont isométriques ?', '{a}'],
          att: { a: R.liste(OUI[c] ? 'oui' : 'non', R.OUI, { boutons: true }) },
          fig: { objets: o, mobiles: [], titre: 'Deux triangles codés, ABC et ' + n },
          exp: POURQUOI[c]
        };
      },
      toujoursExpliquer: true,
      remarques: { vide: 'Il faut choisir « Oui » ou « Non » !' },
      aide: function (zone) { I.aideCas(zone); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
