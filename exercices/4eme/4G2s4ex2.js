/*
 * 4G2s4ex2.js — « Coefficient, calculs »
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
    id: '4G2s4ex2',
    titre: 'Coefficient, calculs',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Cette écriture n’est pas correcte !' },
    messages: {
      faux: 'Faux !',
      inverse: 'Faux ! Tu as fait la division dans l’autre sens !',
      reduction: function (q) { return q.type === 'k' ? 'Faux ! C’est une réduction : le coefficient est plus petit que 1 !' : 'Faux ! C’est une réduction : la longueur doit diminuer !'; },
      agrandissement: function (q) { return q.type === 'k' ? 'Faux ! C’est un agrandissement : le coefficient est plus grand que 1 !' : 'Faux ! C’est un agrandissement : la longueur doit augmenter !'; }
    },
    // Q1-2 : un rectangle ; Q3-4 : un triangle isocèle ; Q5 : un triangle rectangle. L[0] : longueur dont on connaît l'image, L[1] : l'autre.
    preparer: function (alea) {
      const T = MEP.t4, sens = !alea.entier(0, 1);
      const coef = function (reduction) { return reduction ? alea.entier(4, 9) : alea.un([alea.entier(11, 19), alea.entier(21, 29)]); };
      const echange = function (l, noms) { return alea.entier(0, 1) ? { L: l, noms: noms } : { L: l.slice().reverse(), noms: noms.slice().reverse() }; };
      const f = [
        Object.assign({ forme: 'rectangle', reduction: sens, k: coef(sens) }, echange([alea.entier(50, 74), alea.entier(27, 38)], ['longueur', 'largeur'])),
        Object.assign({ forme: 'isocele', reduction: !sens, k: coef(!sens), n: T.lettres(alea), haut: alea.signe() }, echange(alea.un([[alea.entier(45, 60), alea.entier(28, 38)], [alea.entier(36, 42), alea.entier(48, 62)]]), ['AC', 'AB'])),
        Object.assign({ forme: 'droit', n: T.lettres(alea), haut: alea.signe() }, echange([alea.entier(48, 74), alea.entier(27, 40)], ['AB', 'AC']))
      ];
      f[2].reduction = !alea.entier(0, 1);
      f[2].k = coef(f[2].reduction);
      return [0, 0, 1, 1, 2].map(function (i, rang) { return Object.assign({ type: rang === 0 || rang === 2 ? 'k' : 'longueur', direct: i === 2 }, f[i]); });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    image: function (q, i) { return MEP.decimal(q.L[i] * q.k, 2); },
    reponse: function (q) { return q.type === 'k' ? MEP.quotient(MEP.decimal(q.k, 1), 1) : MEP.quotient(exo.image(q, 1), 1); },
    lire: function (r) { // un nombre décimal ou un quotient a/b
      const m = r.split('/');
      if (m.length > 2) return null;
      const l = m.map(function (t) { return MEP.lireNombre(t); });
      if (l.some(function (x) { return !x.valeur; }) || l[1] && l[1].valeur.signe() === 0) return null;
      return MEP.quotient(l[0].valeur, l[1] ? l[1].valeur : 1);
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      const v = exo.lire(r), un = MEP.quotient(1, 1);
      if (!v) return 'ecriture';
      const bon = exo.reponse(q);
      if (v.egale(bon)) return 'juste';
      if (q.type === 'k' && v.num > 0 && MEP.t4.proche(MEP.t4.arrondir(v, 3), un.divise(bon), 2)) return 'inverse';
      const c = v.compare(q.type === 'k' ? un : MEP.quotient(q.L[1], 10));
      return q.reduction && c >= 0 ? 'reduction' : !q.reduction && c <= 0 ? 'agrandissement' : 'faux';
    },
    solution: function (q) { return MEP.saisi(q.type === 'k' ? MEP.decimal(q.k, 1) : exo.image(q, 1)); },
    explication: function (q) {
      const T = MEP.t4, k = MEP.decimal(q.k, 1).texte(), nom = 'coefficient ' + (q.reduction ? 'de réduction' : 'd’agrandissement'), a = MEP.decimal(q.L[1], 1).texte();
      const coef = ['Le ' + nom + ' est égal à ', MEP.fraction(exo.image(q, 0).texte(), MEP.decimal(q.L[0], 1).texte()), ' = ' + k + '.'], fin = 'On multiplie l’autre longueur par ce coefficient : ' + a + ' × ' + k + ' = ' + exo.image(q, 1).texte() + ' cm.';
      return q.type === 'k' ? coef : q.direct ? coef.concat(' ' + fin) : 'Le ' + nom + ' est égal à ' + k + '. ' + fin;
    },
    consigne: function (q, champ) {
      const T = MEP.t4, nom = function (i) { return q.noms[i].length > 2 ? 'la ' + q.noms[i] : 'le côté qui correspond à [' + T.nom(q, q.noms[i]) + ']'; };
      const figure = q.forme === 'rectangle' ? 'ce rectangle' : 'le triangle ' + T.nom(q, 'ABC') + (q.forme === 'isocele' ? ', isocèle en ' + T.nom(q, 'C') : ', rectangle en ' + T.nom(q, 'A'));
      const mot = q.reduction ? 'réduit' : 'agrandi';
      const debut = 'On ' + (q.reduction ? 'réduit ' : 'agrandit ') + figure + '.';
      const l = [T.p(debut), T.p('Dans la figure ' + mot + 'e, ' + nom(0) + ' mesure ' + T.mesure(q.L[0] * q.k, 2) + '.')], c = 'coefficient ' + (q.reduction ? 'de réduction' : 'd’agrandissement');
      if (q.type === 'k') l.push(MEP.html('p', {}, ['Le ' + c + ' est égal à ', champ('reponse')]));
      else {
        if (!q.direct) l.push(T.p('Le ' + c + ' est donc égal à ' + MEP.decimal(q.k, 1).texte() + '.'));
        l.push(MEP.html('p', {}, ['Alors ' + nom(1) + ' mesure ', T.unite(champ('reponse'))]));
      }
      return l;
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', '/'), max: 10 },
    autresJustes: function (q) { const k = q.type === 'k'; return k ? [MEP.saisi(exo.image(q, 0)) + '/' + MEP.saisi(MEP.decimal(q.L[0], 1))] : []; },
    exemples: function (q) {
      const l = [['4,', 'ecriture'], ['3/', 'ecriture'], ['3/0', 'ecriture'], [q.reduction ? '99' : '0,1', q.reduction ? 'reduction' : 'agrandissement']], s = MEP.nb(exo.solution(q));
      l.push([MEP.saisi(s.plus(q.reduction ? '-0,01' : '0,01')), undefined]);
      if (q.type === 'k') l.push([MEP.saisi(exo.image(q, 0)) + '/' + MEP.saisi(MEP.decimal(q.L[0], 1)), 'juste'], [MEP.saisi(MEP.decimal(q.L[0], 1)) + '/' + MEP.saisi(exo.image(q, 0)), 'inverse']);
      return l;
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, svg = G.feuille(zone, [0, 0, 600, 400], 'Figure de départ'), u = 4.4, m = {}, L = {};
      q.noms.forEach(function (n, i) { L[n] = q.L[i] * u; m[n] = T.mesure(q.L[i], 1); });
      if (q.forme === 'rectangle') {
        const l = L.longueur / 2, h = L.largeur / 2, P = { A: [300 - l, 200 + h], B: [300 + l, 200 + h], C: [300 + l, 200 - h], D: [300 - l, 200 - h] };
        G.dessiner(svg, { points: P, polygones: ['ABCD'], lettres: false, droits: ['ABC', 'BCD', 'CDA', 'DAB'], mesures: { AB: m.longueur, BC: m.largeur } });
      } else if (q.forme === 'isocele') {
        const b = L.AB / 2, h = Math.sqrt(L.AC * L.AC - b * b) * q.haut / 2, P = { A: [300 - b, 200 + h], B: [300 + b, 200 + h], C: [300, 200 - h] };
        G.dessiner(svg, { points: T.renommer(q, P), polygones: [T.nom(q, 'ABC')], marques: T.renommer(q, { AC: 1, BC: 1 }), mesures: T.renommer(q, { AB: m.AB, AC: m.AC }) });
      } else {
        const b = L.AB / 2, h = L.AC / 2 * q.haut, P = { A: [300 - b, 200 + h], B: [300 + b, 200 + h], C: [300 - b, 200 - h] };
        G.dessiner(svg, { points: T.renommer(q, P), polygones: [T.nom(q, 'ABC')], droits: [T.nom(q, 'BAC')], mesures: T.renommer(q, m) });
      }
    },
    aide: function (zone) {
      const T = MEP.t4, h = MEP.html;
      zone.append(T.p('Quand on agrandit ou réduit une figure, on multiplie toutes ses longueurs par le même coefficient.'),
        h('p', {}, ['Pour trouver ce coefficient, on divise une nouvelle longueur par la longueur de départ qui lui correspond : coefficient = ', MEP.fraction('longueur obtenue', 'longueur de départ')]),
        h('p', {}, ['Exemple : un côté de 8 cm devient un côté de 2 cm. Le coefficient est ', MEP.fraction('2', '8'), ' = 0,25. Un côté de 6 cm devient alors un côté de 6 × 0,25 = 1,5 cm.']),
        T.p('Le coefficient est plus grand que 1 pour un agrandissement, plus petit que 1 pour une réduction.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
