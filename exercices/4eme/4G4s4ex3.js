/*
 * 4G4s4ex3.js — « Losange, rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  // Rectangles dont la diagonale est un nombre entier : diagonale, longueur, largeur.
  const TRIPLETS = [[26, 24, 10], [37, 35, 12], [13, 12, 5], [20, 16, 12], [29, 21, 20], [25, 24, 7], [34, 30, 16], [41, 40, 9]];
  const exo = {
    id: '4G4s4ex3',
    titre: 'Losange, rectangle',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    // Rectangle ABCD (questions 1, 3 et 5) ; losange ABCD de centre E (questions 2 et 4).
    tirer: function (numero, alea) {
      const K = MEP.cos4G4, v = { rang: numero, n: K.noms(alea, numero % 2 ? 4 : 5) };
      if (numero === 1) { const c = K.quotient(alea, 2, 22, 40); v.adj = c.a; v.hyp = c.h; v.att = { x: K.resultat('acos(' + c.a + '/' + c.h + ')', 0) }; }
      if (numero === 2 || numero === 3) {
        for (;;) {
          v.hyp = alea.entier(4, 23); v.m = numero === 2 ? alea.entier(40, 82) : K.angle(alea, 25, 65);
          if (v.m === 60 || v.m === 30) continue;
          const d = MEP.saisi(MEP.decimal(v.m * 5, 1)), e = MEP.saisi(MEP.decimal(900 - v.m * 5, 1)); // demi-angle et son complémentaire
          v.att = numero === 2 ? { x: K.resultat('2×' + v.hyp + '×cos(' + d + ')', 1, 'Première diagonale'), y: K.resultat('2×' + v.hyp + '×cos(' + e + ')', 1, 'Seconde diagonale') }
            : { x: K.resultat(v.hyp + '×cos(' + v.m + ')', 1, 'Première dimension'), y: K.resultat(v.hyp + '×cos(' + (90 - v.m) + ')', 1, 'Seconde dimension') };
          if (K.net(v.att.x.calcul, 1) && K.net(v.att.y.calcul, 1)) break;
        }
      }
      if (numero === 4) {
        for (;;) {
          v.bd = alea.entier(4, 22); v.ac = alea.entier(v.bd + 1, 30);
          const c = '2×acos(' + v.ac + '/√(' + v.ac + '²+' + v.bd + '²))';
          if (v.bd / v.ac < .4 || K.pgcd(v.bd, v.ac) > 1 || !K.net(c, 0)) continue;
          v.att = { x: K.resultat(c, 0) };
          break;
        }
      }
      if (numero === 5) { v.c = alea.un(TRIPLETS); v.att = { x: K.resultat('acos(' + v.c[1] + '/' + v.c[0] + ')', 0) }; }
      return K.pose(v, alea);
    },
    verifier: function (q, r) { return MEP.cos4G4.verifier(q, r); },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { return MEP.cos4G4.exemples(q); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    consigne: function (q, champ) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, cm = ' cm', los = 'Le losange ' + n('ABCD') + ' de centre ' + n('E') + ' est tel que ', rec = 'Le rectangle ' + n('ABCD') + ' est tel que ', deux = function (a, b) { return [K.p(K.f(n(a) + ' ≈ {x} "cm"', champ)), K.p(K.f(n(b) + ' ≈ {y} "cm"', champ))]; };
      const angle = function (a) { return [K.p('Trouve la mesure de l’angle ', MEP.chapeau(n(a)), '.'), K.p(K.f(K.ang(q, a) + ' ≈ {x}"°"', champ), K.auDegre)]; };
      if (q.rang === 1) return [K.p(rec + n('AB') + ' = ' + q.adj + cm + ' et ' + n('AC') + ' = ' + q.hyp + cm + '.')].concat(angle('BAC'));
      if (q.rang === 2) return [K.p(los + n('AB') + ' = ' + q.hyp + cm + ' et ', K.f(K.ang(q, 'BAD') + ' = ' + q.m + '"°"'), '.'), K.p('Trouve la longueur des diagonales [' + n('AC') + '] et [' + n('BD') + '], au millimètre près.')].concat(deux('AC', 'BD'));
      if (q.rang === 3) return [K.p(rec + n('AC') + ' = ' + q.hyp + cm + ' et ', K.f(K.ang(q, 'BAC') + ' = ' + q.m + '"°"'), '.'), K.p('Trouve les dimensions de ce rectangle, au millimètre près.')].concat(deux('AB', 'BC'));
      if (q.rang === 4) return [K.p(los + n('AC') + ' = ' + q.ac + cm + ' et ' + n('BD') + ' = ' + q.bd + cm + '.')].concat(angle('BAD'));
      return [K.p(rec + n('AB') + ' = ' + q.c[1] + cm + ' et ' + n('BC') + ' = ' + q.c[2] + cm + '.')].concat(angle('BAC'));
    },
    explication: function (q) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, s = K.solution(q);
      if (q.rang === 1) return K.lignes(K.expliquer(q, 'CAB', { adj: q.adj, hyp: q.hyp }, s.x));
      if (q.rang === 3) return K.lignes(K.expliquer(q, 'CAB', { m: q.m, hyp: q.hyp }, s.x).concat([['L’autre angle aigu mesure 90° − ' + q.m + '° = ' + (90 - q.m) + '° : ', K.f(n('BC') + ' = ' + q.hyp + '×cos(' + (90 - q.m) + ') ≈ ' + s.y), '.']]));
      if (q.rang === 5) return K.lignes([['Théorème de Pythagore : ', K.f(n('AC') + '² = ' + q.c[1] + '²+' + q.c[2] + '² = ' + q.c[0] * q.c[0]), ', donc ', K.f(n('AC') + ' = ' + q.c[0]), '.']].concat(K.expliquer(q, 'CAB', { adj: q.c[1], hyp: q.c[0] }, s.x)));
      const debut = ['Les diagonales d’un losange sont perpendiculaires, se coupent en leur milieu et sont des bissectrices de ses angles : le triangle ' + n('ABE') + ' est rectangle en ' + n('E') + '.'];
      if (q.rang === 2) {
        const d = MEP.saisi(MEP.decimal(q.m * 5, 1)), e = MEP.saisi(MEP.decimal(900 - q.m * 5, 1));
        return K.lignes([debut, [K.f(K.ang(q, 'BAE') + ' = ' + q.m + '/2 = ' + d), ' (en degrés), donc ', K.f(n('AC') + ' = 2×' + n('AE') + ' = 2×' + q.hyp + '×cos(' + d + ') ≈ ' + s.x), '.'], [K.f(K.ang(q, 'ABE') + ' = 90−' + d + ' = ' + e), ', donc ', K.f(n('BD') + ' = 2×' + n('BE') + ' = 2×' + q.hyp + '×cos(' + e + ') ≈ ' + s.y), '.']]);
      }
      const ae = MEP.saisi(MEP.decimal(q.ac * 5, 1)), be = MEP.saisi(MEP.decimal(q.bd * 5, 1)), c = K.demi(q.ac, q.bd);
      return K.lignes([debut, ['Théorème de Pythagore : ', K.f(n('AB') + '² = ' + ae + '²+' + be + '² = ' + c), ', donc ', K.f(n('AB') + ' = √(' + c + ')'), '.'], [K.f('cos(' + K.ang(q, 'BAE') + ') = ' + ae + '/√(' + c + ')'), '. On calcule ', K.ang2(q, 'BAE'), ' avec la touche cos⁻¹, puis on double sans arrondir avant : ', K.f(K.ang(q, 'BAD') + ' ≈ ' + s.x + '"°"'), '.']]);
    },
    figure: function (q, zone) {
      const K = MEP.cos4G4, r = Math.PI / 180, f = { tour: q.tour, cote: q.cote, polygones: ['ABCD'], mesures: [], angles: [] };
      if (q.rang % 2) {
        const h = q.hyp || q.c[0], m = q.m || Math.acos((q.adj || q.c[1]) / h) / r, l = h * Math.cos(m * r), k = h * Math.sin(m * r);
        Object.assign(f, { titre: 'Rectangle ' + MEP.t4.nom(q, 'ABCD') + ' et sa diagonale', points: { A: [0, 0], B: [l, 0], C: [l, k], D: [0, k] }, segments: ['AC'], droits: ['ABC', 'BCD', 'CDA', 'DAB'], angles: [['BAC', q.m ? q.m + '°' : '?', 46]] });
        if (q.adj || q.c) f.mesures.push(['AB', K.cm(q.adj || q.c[1]), 'C']);
        if (q.c) f.mesures.push(['BC', K.cm(q.c[2]), 'A']);
        if (q.hyp) f.mesures.push(['AC', K.cm(q.hyp), 'B']);
      } else {
        const x = q.ac ? q.ac / 2 : q.hyp * Math.cos(q.m * r / 2), y = q.bd ? q.bd / 2 : q.hyp * Math.sin(q.m * r / 2);
        Object.assign(f, { titre: 'Losange ' + MEP.t4.nom(q, 'ABCD') + ' et ses diagonales', points: { A: [-x, 0], B: [0, y], C: [x, 0], D: [0, -y], E: [0, 0] }, segments: ['AC', 'BD'], marques: { AB: 2, BC: 2, CD: 2, DA: 2 }, angles: [['BAD', q.m ? q.m + '°' : '?', 40, true]], lettres: { E: K.tourner([20, 18], q.tour) } });
        if (q.hyp) f.mesures.push(['AB', K.cm(q.hyp), 'D']);
      }
      K.figure(zone, q, f);
    },
    aide: function (zone) {
      const K = MEP.cos4G4, G = MEP.g3, f = function (svg, P, o) { G.dessiner(svg, Object.assign({ points: P, segments: ['RT'] }, o)); };
      const h = MEP.html('div', { style: 'display:flex;flex-wrap:wrap' }); zone.append(h);
      f(G.feuille(h, [0, 0, 260, 170], 'Rectangle RSTU et sa diagonale [RT]', 'schema'), { R: [40, 135], S: [220, 135], T: [220, 35], U: [40, 35] }, { polygones: ['RSTU'], droits: ['RST', 'STU', 'TUR', 'URS'] });
      f(G.feuille(h, [0, -10, 260, 190], 'Losange RSTU de centre I', 'schema'), { R: [30, 85], S: [130, 25], T: [230, 85], U: [130, 145], I: [130, 85] }, { polygones: ['RSTU'], segments: ['RT', 'SU'], droits: ['RIS'], lettres: { I: [14, 16] } });
      K.liste(zone, [
        ['Un rectangle a quatre angles droits : le triangle RST est rectangle en S, et ', K.f('cos(ang(SRT)) = RS/RT'), '.'],
        ['Les diagonales d’un losange sont perpendiculaires, se coupent en leur milieu et sont des bissectrices de ses angles : le triangle RSI est rectangle en I, RT = 2 × RI, et l’angle de sommet R du losange est le double de ', MEP.chapeau('SRI'), '.'],
        'Quand on connaît les deux côtés de l’angle droit, le théorème de Pythagore donne l’hypoténuse.',
        'N’arrondis qu’à la fin du calcul.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
