/*
 * 4G2s4ex1.js — « Calculer les longueurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = ['x', 'y', 'z'];
  // [nom de la figure, article, une dimension par champ : [début de phrase, nom court]]
  const FORMES = {
    cercle: { nom: 'cercle', dims: [['Le rayon du cercle', 'rayon']] },
    carre: { nom: 'carré', dims: [['Le côté du carré', 'côté']] },
    equilateral: { nom: 'triangle équilatéral', dims: [['Chaque côté du triangle', 'côté']] },
    rectangle: { nom: 'rectangle', dims: [['La longueur du rectangle', 'longueur'], ['La largeur du rectangle', 'largeur']] },
    triangle: { nom: 'triangle' }
  };

  const exo = {
    id: '4G2s4ex1',
    titre: 'Calculer les longueurs',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut saisir toutes les réponses !', ecriture: 'Un nombre est mal écrit !' },
    messages: {
      faux: 'Faux !',
      reduction: 'Faux ! Dans une réduction, toutes les longueurs diminuent !',
      agrandissement: 'Faux ! Dans un agrandissement, toutes les longueurs augmentent !',
      nombre: function (q, r) { return 'Faux ! ' + MEP.g3.erreurs(exo.fautes(q, r).length); }
    },
    preparer: function (alea) { return alea.melange(['cercle', 'carre', 'equilateral']).concat('rectangle', 'triangle'); },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, forme = partie.serie[numero - 1], q = { forme: forme, reduction: !alea.entier(0, 1) };
      q.k = q.reduction ? alea.entier(4, 9) : alea.un([alea.entier(11, 19), alea.entier(21, 29)]); // en dixièmes
      if (forme === 'cercle') q.L = [alea.entier(17, 38)];
      else if (forme === 'carre' || forme === 'equilateral') q.L = [alea.entier(37, 65)];
      else if (forme === 'rectangle') q.L = [alea.entier(50, 74), alea.entier(27, 38)];
      else { // AB, AC, BC
        q.L = T.cotes(alea, 40, 78, 1);
        q.n = T.lettres(alea);
        q.P = T.triangle(alea, q.L[0], q.L[1], q.L[2], [100, 60, 400, 280]);
      }
      return q;
    },
    dims: function (q) { return q.n ? ['AB', 'AC', 'BC'].map(function (c) { const s = '[' + MEP.t4.nom(q, c) + ']'; return ['Le côté ' + s, s]; }) : FORMES[q.forme].dims; },
    valeurs: function (q) { return q.L.map(function (l) { return MEP.decimal(l * q.k, 2); }); },
    lus: function (q, r) { return q.L.map(function (l, i) { return MEP.lireNombre(r[NOMS[i]] || ''); }); },
    fautes: function (q, r) { const v = exo.valeurs(q), l = exo.lus(q, r); return NOMS.slice(0, v.length).filter(function (c, i) { return !l[i].valeur || !l[i].valeur.egale(v[i]); }); },
    verifier: function (q, r) {
      const l = exo.lus(q, r || {}), vides = l.filter(function (x) { return x.code === 'vide'; }).length;
      if (vides) return vides === l.length ? 'vide' : 'incomplet';
      if (l.some(function (x) { return !x.valeur; })) return 'ecriture';
      const n = exo.fautes(q, r).length;
      if (!n) return 'juste';
      if (l.some(function (x, i) { const c = x.valeur.compare(MEP.decimal(q.L[i], 1)); return q.reduction ? c >= 0 : c <= 0; })) return q.reduction ? 'reduction' : 'agrandissement';
      return l.length > 1 ? 'nombre' : 'faux';
    },
    solution: function (q) { const s = {}; exo.valeurs(q).forEach(function (v, i) { s[NOMS[i]] = MEP.saisi(v); }); return s; },
    explication: function (q) {
      const k = MEP.decimal(q.k, 1).texte();
      return 'On multiplie ' + (q.L.length > 1 ? 'chaque longueur' : 'la longueur') + ' par le coefficient ' + k + ' : ' +
        MEP.t4.liste(exo.valeurs(q).map(function (v, i) { return MEP.decimal(q.L[i], 1).texte() + ' × ' + k + ' = ' + v.texte() + ' cm'; })) + '.';
    },
    consigne: function (q, champ) {
      const T = MEP.t4, f = FORMES[q.forme], nom = f.nom + (q.n ? ' ' + T.nom(q, 'ABC') : ''), mot = q.reduction ? 'réduit' : 'agrandi';
      return [T.p('On souhaite ' + (q.reduction ? 'réduire' : 'agrandir') + ' ' + (q.n ? 'le ' : 'ce ') + nom + '. Le coefficient ' + (q.reduction ? 'de réduction' : 'd’agrandissement') + ' vaut ' + MEP.decimal(q.k, 1).texte() + '.'), T.p('Sur la figure ' + mot + 'e :')]
        .concat(exo.dims(q).map(function (d, i) { return MEP.html('p', {}, [d[0].charAt(0).toLowerCase() + d[0].slice(1) + ' mesure ', T.unite(champ(NOMS[i]))]); }));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 6,
      champs: function (q) { const c = {}; exo.dims(q).forEach(function (d, i) { c[NOMS[i]] = { etiquette: d[0] }; }); return c; } },
    exemples: function (q) {
      const s = exo.solution(q), l = [], tous = function (f) { const r = {}; q.L.forEach(function (x, i) { r[NOMS[i]] = f(x, i); }); return r; };
      l.push([tous(function (x) { return MEP.saisi(MEP.decimal(x, 1)); }), q.reduction ? 'reduction' : 'agrandissement']);
      l.push([tous(function (x, i) { return MEP.saisi(exo.valeurs(q)[i].plus(q.reduction ? '-0,01' : '0,01')); }), q.L.length > 1 ? 'nombre' : 'faux']);
      l.push([Object.assign({}, s, { x: '4,' }), 'ecriture']);
      if (q.L.length > 1) l.push([Object.assign({}, s, { y: '' }), 'incomplet']);
      return l;
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, svg = G.feuille(zone, [0, 0, 600, 400], 'Figure de départ'), m = q.L.map(function (l) { return T.mesure(l, 1); }), u = 44; // 1 cm = 44 unités
      if (q.forme === 'cercle') {
        const r = q.L[0] * u / 10;
        MEP.svg('circle', { 'class': 'trait', cx: 300, cy: 200, r: r.toFixed(1), fill: 'none' }, svg);
        MEP.croix(300, 200, svg);
        MEP.svg('path', { 'class': 'trait', d: 'M300 200H' + (300 + r).toFixed(1) }, svg);
        G.ecrire([300 + r / 2, 182], m[0], svg);
      } else if (q.forme === 'triangle') {
        G.dessiner(svg, { points: T.renommer(q, q.P), polygones: [T.nom(q, 'ABC')], mesures: T.renommer(q, { AB: m[0], AC: m[1], BC: m[2] }) });
      } else if (q.forme === 'equilateral') {
        const c = q.L[0] * u / 10, h = c * Math.sqrt(3) / 2, P = { A: [300 - c / 2, 200 + h / 2], B: [300 + c / 2, 200 + h / 2], C: [300, 200 - h / 2] };
        G.dessiner(svg, { points: P, polygones: ['ABC'], lettres: false, marques: { AB: 1, BC: 1, AC: 1 }, mesures: { AB: m[0] } });
      } else {
        const l = q.L[0] * u / 10, h = (q.L[1] || q.L[0]) * u / 10, P = { A: [300 - l / 2, 200 + h / 2], B: [300 + l / 2, 200 + h / 2], C: [300 + l / 2, 200 - h / 2], D: [300 - l / 2, 200 - h / 2] };
        G.dessiner(svg, { points: P, polygones: ['ABCD'], lettres: false, droits: ['ABC', 'BCD', 'CDA', 'DAB'], marques: q.L.length < 2 ? { AB: 1, BC: 1, CD: 1, DA: 1 } : {}, mesures: q.L.length < 2 ? { AB: m[0] } : { AB: m[0], BC: m[1] } });
      }
    },
    aide: function (zone) {
      const T = MEP.t4;
      zone.append(T.p('Agrandir ou réduire une figure, c’est multiplier toutes ses longueurs par un même nombre : le coefficient d’agrandissement ou de réduction.'),
        MEP.html('ul', {}, ['Si le coefficient est plus grand que 1, c’est un agrandissement.', 'S’il est compris entre 0 et 1, c’est une réduction.'].map(function (t) { return MEP.html('li', {}, t); })),
        T.p('Exemple : une longueur de 5,2 cm, multipliée par le coefficient 0,3, devient 5,2 × 0,3 = 1,56 cm. Avec le coefficient 3, elle devient 5,2 × 3 = 15,6 cm.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
