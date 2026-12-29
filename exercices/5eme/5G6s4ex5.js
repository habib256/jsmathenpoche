/*
 * 5G6s4ex5.js — « Volume d’un prisme (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Dix sortes de bases, dans l'ordre de l'original. a, b, c : longueurs écrites ; h : hauteur du prisme.
  // aire(a, b, c) : double de l'aire de la base ; calcul : comment on la trouve ; ecrit : longueurs données sur la figure.
  const BASES = [
    { nom: 'triangle rectangle', triplet: true, aire: function (a, b) { return a * b; }, calcul: function (a, b) { return a + ' × ' + b + ' ÷ 2'; }, moitie: true,
      figure: function (a, b, c, t) { return { base: [[0, 0], [b, 0], [0, a]], droits: [0], cotes: [[0, t(b)], [1, t(c)], [2, t(a)]] }; } },
    { nom: 'triangle', ok: function (a, b) { return a > b; }, aire: function (a, b) { return a * b; }, calcul: function (a, b) { return a + ' × ' + b + ' ÷ 2'; }, moitie: true,
      figure: function (a, b, c, t) { return { base: [[0, 0], [a, 0], [a * .35, b]], cotes: [[0, t(a)]], traits: [{ a: [a * .35, b], b: [a * .35, 0], droit: [a, 0], texte: t(b) }] }; } },
    { nom: 'parallélogramme', ok: function (a, b) { return a > b; }, aire: function (a, b) { return 2 * a * b; }, calcul: function (a, b) { return a + ' × ' + b; },
      figure: function (a, b, c, t) { const x = Math.min(b * .5, a * .4); return { base: [[0, 0], [a, 0], [a + x, b], [x, b]], cotes: [[0, t(a)]], traits: [{ a: [x, b], b: [x, 0], droit: [a, 0], texte: t(b) }] }; } },
    { nom: 'trapèze', ok: function (a, b, c) { return a < b && c < b; }, aire: function (a, b, c) { return (a + b) * c; }, calcul: function (a, b, c) { return '(' + a + ' + ' + b + ') × ' + c + ' ÷ 2'; }, moitie: true,
      figure: function (a, b, c, t) { const x = (b - a) * .3; return { base: [[0, 0], [b, 0], [x + a, c], [x, c]], cotes: [[0, t(b)], [2, t(a)]], traits: [{ a: [x, c], b: [x, 0], droit: [b, 0], texte: t(c) }] }; } },
    { nom: 'trapèze rectangle', grand: true, ok: function (a, b) { return a < b; }, aire: function (a, b) { return (a + b) * a; }, calcul: function (a, b) { return '(' + a + ' + ' + b + ') × ' + a + ' ÷ 2'; }, moitie: true, marques: true,
      figure: function (a, b, c, t) { return { base: [[0, 0], [b, 0], [b, a], [b - a, a]], droits: [1], codes: { 1: 1, 2: 1 }, cotes: [[0, t(b)], [2, t(a)]] }; } },
    { nom: 'losange', ok: function (a, b, c, h) { return a > b && h > a; }, aire: function (a, b) { return a * b; }, calcul: function (a, b) { return a + ' × ' + b + ' ÷ 2'; }, moitie: true,
      figure: function (a, b, c, t) { return { base: [[b / 2, 0], [b, a / 2], [b / 2, a], [0, a / 2]], codes: { 0: 1, 1: 1, 2: 1, 3: 1 }, traits: [{ a: [b / 2, a], b: [b / 2, 0], texte: t(a), dehors: true, tirets: true }, { a: [0, a / 2], b: [b, a / 2], texte: t(b), dehors: true, tirets: true }] }; } },
    { nom: 'triangle', ok: function (a, b, c, h) { return a > b && a > h && b < h; }, aire: function (a, b) { return a * b; }, calcul: function (a, b) { return a + ' × ' + b + ' ÷ 2'; }, moitie: true,
      figure: function (a, b, c, t) { return { base: [[0, 0], [a, 0], [a * .7, b]], cotes: [[0, t(a)]], traits: [{ a: [a * .7, b], b: [a * .7, 0], droit: [0, 0], texte: t(b) }] }; } },
    { nom: 'octogone', grand: true, double: true, aire: function (a, b) { return 2 * (a * b + 3 * b * b); }, calcul: function (a, b) { return a + ' × ' + b + ' + ' + 3 * b + ' × ' + b; }, marques: true,
      figure: function (a, b, c, t, P) { return { base: P.te(b), droits: [0, 1, 3, 4, 5, 6], codes: { 0: 1, 2: 1, 3: 1, 5: 1, 6: 1, 1: 2, 7: 2 }, cotes: [[[1, 7], t(a)], [[3, 6], t(b)]] }; } },
    { nom: 'pentagone', ok: function (a, b, c) { return a > b && b < c && a < c; }, aire: function (a, b, c) { return 2 * a * b + (c - b) * a; }, calcul: function (a, b, c) { return a + ' × ' + b + ' + ' + a + ' × ' + (c - b) + ' ÷ 2'; }, marques: true,
      figure: function (a, b, c, t) { return { base: [[0, 0], [a, 0], [a, b], [a * .4, c], [0, b]], droits: [0, 1], codes: { 1: 1, 4: 1 }, cotes: [[0, t(a)], [1, t(b)]], traits: [{ a: [a * .4, c], b: [a * .4, 0], droit: [a, 0], texte: t(c) }] }; } },
    { nom: 'hexagone', ok: function (a, b, c, h) { return h > a; }, aire: function (a) { return 6 * a * a; }, calcul: function (a) { return '3 × ' + a + ' × ' + a; }, marques: true,
      figure: function (a, b, c, t, P) { return { base: P.equerre(2 * a, 2 * a, a), droits: [0, 1, 2, 4, 5], codes: { 1: 1, 2: 1, 3: 1, 4: 1 }, cotes: [[4, t(a)]] }; } }
  ];
  const DECOUPE = {
    7: function (d) { return 'La base se découpe en deux rectangles : l’un mesure ' + d[0] + ' sur ' + d[1] + ', l’autre ' + 3 * d[1] + ' sur ' + d[1] + '. '; },
    8: function (d) { return 'La base se découpe en un rectangle de ' + d[0] + ' sur ' + d[1] + ' et un triangle de base ' + d[0] + ' et de hauteur ' + d[2] + ' − ' + d[1] + ' = ' + (d[2] - d[1]) + '. '; },
    9: function (d) { return 'La base se découpe en trois carrés de côté ' + d[0] + '. '; }
  };

  const exo = {
    id: '5G6s4ex5',
    titre: 'Volume d’un prisme (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/6G7solides', 'exercices/communs/5G6prismes'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', moitie: 'Relis la formule de l’aire de la base !', aire: 'C’est l’aire de la base, pas le volume !' },
    // Les sept premières bases dans le désordre, puis l'octogone, le pentagone et l'hexagone.
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6]).concat(7, 8, 9); },
    tirer: function (numero, alea, partie) {
      const k = partie.serie[numero - 1], b = BASES[k], e = function () { return alea.entier(2, 10); }, c = alea.entier(1, 5);
      let d, h;
      do {
        h = b.grand ? alea.entier(10, 18) : e();
        d = b.triplet ? [3 * c, 4 * c, 5 * c] : [e(), e(), e()];
        if (b.double) d[0] = 2 * d[1];
      } while (b.ok && !b.ok(d[0], d[1], d[2], h));
      return { base: k, d: d, h: h, unite: alea.entier(1, 4) };
    },
    aire: function (q) { return MEP.decimal(5 * BASES[q.base].aire(q.d[0], q.d[1], q.d[2]), 1); }, // moitié exacte
    attendu: function (q) { return exo.aire(q).fois(q.h); },
    pieges: function (q) { return (BASES[q.base].moitie ? [[exo.attendu(q).fois(2), 'moitie']] : []).concat([[exo.aire(q), 'aire']]); },
    verifier: function (q, r) { return MEP.prismes5.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const P = MEP.prismes5, b = BASES[q.base], d = q.d, u = P.UNITES[q.unite], a = P.t(exo.aire(q)), v = P.t(exo.attendu(q));
      return (DECOUPE[q.base] ? DECOUPE[q.base](d) : '') + 'Aire de la base : ' + b.calcul(d[0], d[1], d[2]) + ' = ' + a + ', donc ' + a + ' ' + u + '². Volume = aire de la base × hauteur = ' + a + ' × ' + q.h + ' = ' + v + '. Le volume est ' + v + ' ' + u + '³.';
    },
    consigne: function (q, champ) {
      const P = MEP.prismes5, b = BASES[q.base];
      return [P.p('Un prisme droit a pour base un ' + b.nom + '. Calcule son volume.')].concat(b.marques ? [P.p('Les côtés qui portent la même marque ont la même longueur.', 'mode')] : [],
        P.p(['Le volume de ce prisme est : ', champ('reponse'), ' ' + P.UNITES[q.unite] + '³']));
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 11 },
    outils: ['calculatrice'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    figure: function (q, zone) {
      const P = MEP.prismes5, b = BASES[q.base], t = function (n) { return n + ' ' + P.UNITES[q.unite]; };
      P.dessiner(zone, Object.assign(b.figure(q.d[0], q.d[1], q.d[2], t, P), { hauteur: q.h, debout: b.triplet || b.debout, angle: 40, haut: t(q.h), titre: 'Prisme droit ; sa base est un ' + b.nom }));
    },
    aide: function (zone) {
      const P = MEP.prismes5;
      P.aideVolume(zone);
      zone.append(P.p('Pour trouver l’aire de la base :'));
      P.aideAires(zone);
      zone.append(P.p('Si la base n’est pas une de ces figures, découpe-la en rectangles, en carrés ou en triangles, puis ajoute leurs aires.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
