/*
 * 6G3s1ex2.js — « Vocabulaire des triangles particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { isocele: ['isocèle'], rectangle: ['rectangle'], hypotenuse: ['hypoténuse'], base: ['base'], quelconque: ['quelconque'], equilateral: ['équilatéral'], principal: ['sommet principal'] };

  const exo = {
    id: '6G3s1ex2',
    titre: 'Vocabulaire des triangles particuliers',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'etiquettes', 'exercices/communs/6G3figures'],
    get remarques() { return MEP.g3.remarques; },
    messages: { faux: function (q, r) { return MEP.g3.direErreurs(q, r); } },
    tirer: function (numero, alea) {
      const l = MEP.g3.lettres(alea, 3, 3), A = l[0], B = l[1], C = l[2], nom = l.join('');
      let x, y;
      // Longueurs de 2 cm à 9,9 cm ; le triangle isocèle doit exister : la base est plus petite que la somme des deux autres côtés.
      do { x = alea.entier(20, 99); y = alea.entier(20, 99); } while (x === y || x >= 2 * y - 2);
      const cm = function (n) { return MEP.g3.cm(n, 1); };
      const q = [
        { donnees: A + B + ' = ' + B + C + ' = ' + A + C + ' = ' + cm(x) + '.', texte: 'C’est un triangle {a}.', attendu: { a: 'equilateral' }, vague: { a: ['isocele'] } },
        { donnees: A + B + ' = ' + cm(x) + ' et ' + B + C + ' = ' + A + C + ' = ' + cm(y) + '.', texte: 'C’est un triangle {a}.', attendu: { a: 'isocele' } },
        { donnees: A + B + ' = ' + B + C + ' = ' + cm(y) + ' et ' + A + C + ' = ' + cm(x) + '.', texte: 'C’est un triangle {a}. Son {b} est ' + B + ', sa {c} est [' + A + C + '].', attendu: { a: 'isocele', b: 'principal', c: 'base' } },
        { donnees: A + B + ' = ' + cm(x) + ', ' + B + C + ' = ' + cm(y) + ' et ^' + nom + '^ = 90°.', texte: 'C’est un triangle {a}. On dit qu’il est {b} en ' + B + ', son {c} est [' + A + C + '].', attendu: { a: 'rectangle', b: 'rectangle', c: 'hypotenuse' } },
        { donnees: A + B + ' = ' + B + C + ' = ' + cm(x) + ' et ^' + nom + '^ = 90°.', texte: 'C’est un triangle {a} et {b} en ' + B + '.', attendu: { a: 'isocele', b: 'rectangle' }, echange: [['a', 'b']] }
      ][numero - 1];
      return Object.assign(q, { numero: numero, nom: nom, ordre: alea.melange(Object.keys(NOMS)) });
    },
    verifier: function (q, r) { return MEP.g3.juger(q, r); },
    autresJustes: function (q) { return MEP.g3.autresJustes(q); },
    solution: function (q) { return q.attendu; },
    explication: function (q) {
      const B = q.nom[1], base = '[' + q.nom[0] + q.nom[2] + ']';
      return ['Ses trois côtés ont la même longueur.', 'Il a deux côtés de même longueur.', 'Il a deux côtés de même longueur, qui se rejoignent en ' + B + '. Le côté opposé, ' + base + ', est la base.',
        'Il a un angle droit en ' + B + '. Le côté opposé à l’angle droit, ' + base + ', est l’hypoténuse.', 'Il a deux côtés de même longueur et un angle droit.'][q.numero - 1];
    },
    consigne: function (q, champ) {
      return [MEP.g3.phrase('Le triangle ' + q.nom + ' est tel que : ' + q.donnees, champ), MEP.g3.phrase(q.texte, champ)];
    },
    saisie: function (q) { return MEP.g3.saisieEtiquettes(q, NOMS, { plusieurs: true }); }, // « rectangle » sert deux fois à la question 4
    exemples: function (q) { return MEP.g3.exemplesEtiquettes(q); },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, -12, 494, 178], 'Un triangle isocèle, un triangle équilatéral et un triangle rectangle', 'schema');
      MEP.g3.dessiner(svg, { points: { K: [75, 25], L: [30, 130], M: [120, 130] }, polygones: ['KLM'], marques: { KL: 1, KM: 1 } });
      MEP.g3.dessiner(svg, { points: { R: [235, 39], S: [182, 130], T: [288, 130] }, polygones: ['RST'], marques: { RS: 2, ST: 2, RT: 2 } });
      MEP.g3.dessiner(svg, { points: { U: [345, 30], V: [345, 130], W: [455, 130] }, polygones: ['UVW'], droits: ['UVW'] });
      zone.append(h('p', {}, 'KLM est isocèle : il a deux côtés de même longueur. Ils se rejoignent au sommet principal K. Le côté opposé, [LM], est la base.'),
        h('p', {}, 'RST est équilatéral : ses trois côtés ont la même longueur.'),
        h('p', {}, 'UVW est rectangle en V : il a un angle droit en V. Le côté opposé à l’angle droit, [UW], est l’hypoténuse.'),
        h('p', {}, 'Un triangle qui n’est rien de tout cela est quelconque.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
