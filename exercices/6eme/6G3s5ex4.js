/*
 * 6G3s5ex4.js — « Construction de triangles particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const G = MEP.g3;
    // Hypoténuse et côtés de l'angle droit, en millimètres : longueurs exactes.
    const RECTANGLES = [[45, 27, 36], [73, 55, 48], [65, 33, 56], [37, 35, 12], [53, 45, 28]];
    const genre = ['equilateral', 'isocele', 'rectangle', 'hypotenuse', 'rectangleIsocele'];
    return G.placerTout({
      id: '6G3s5ex4',
      titre: 'Construction de triangles particuliers',
      // n : lettres ; n[0] sommet principal ou sommet de l'angle droit ; le triangle s'appelle n[1] n[0] n[2]
      tirer: function (numero, alea) {
        const g = genre[numero - 1], n = alea.lettres(3), P = {}, l = {}, cote = alea.entier(20, 69), c = 360;
        if (numero < 3) {
          let base = cote;
          while (numero === 2 && (Math.abs(base - cote) < 4 || base > 1.7 * cote || base < 0.5 * cote)) base = alea.entier(20, 69);
          P[n[1]] = [c - base * 1.5, 310];
          P[n[2]] = [c + base * 1.5, 310];
          P[n[0]] = G.sommet(P[n[1]], P[n[2]], cote * 3, cote * 3, -1);
          l[n[0] + n[1]] = l[n[0] + n[2]] = cote;
          l[n[1] + n[2]] = base;
          return { genre: g, n: n, noms: [n[1], n[2], n[0]], P: P, l: l };
        }
        const r = alea.un(RECTANGLES), a = g === 'hypotenuse' ? r[1] : cote, b = g === 'hypotenuse' ? r[2] : g === 'rectangle' ? alea.entier(20, 69) : cote;
        P[n[0]] = [c - b * 1.5, 320];
        P[n[1]] = [c - b * 1.5, 320 - a * 3];
        P[n[2]] = [c + b * 1.5, 320];
        l[n[0] + n[1]] = a;
        l[n[0] + n[2]] = b;
        return { genre: g, n: n, noms: n, P: P, l: l, droit: n[1] + n[0] + n[2] };
      },
      etapes: function (q) {
        const n = q.n, P = q.P;
        if (!q.droit) return [G.etapeSegment(P, n[1], n[2])].concat(G.etapesTriangle(P, n[1], n[2], n[0]));
        return [G.etapeSegment(P, n[0], n[2]),
          { texte: 'Avec l’équerre, on trace la perpendiculaire à [' + n[0] + n[2] + '] passant par ' + n[0] + '.', instruments: { equerre: G.equerre(P[n[0]], P[n[2]], P[n[1]]) }, objets: [G.droite(P[n[0]], P[n[1]], 'equerre')] },
          { texte: 'À la règle graduée, on place ' + n[1] + ' à ' + G.mesure(P[n[0]], P[n[1]]) + ' de ' + n[0] + ', puis on trace [' + n[1] + n[2] + '].', instruments: { regle: G.regle(P[n[0]], P[n[1]]) }, objets: [G.point(P[n[1]], n[1]), G.seg(P[n[1]], P[n[2]])] }];
      },
      explication: function (q) {
        if (q.genre === 'equilateral') return 'Les trois côtés d’un triangle équilatéral ont la même longueur.';
        if (q.genre === 'isocele') return 'Le sommet principal ' + q.n[0] + ' est à la même distance des deux autres sommets.';
        return 'L’angle droit a pour sommet ' + q.n[0] + '. Ses côtés portent les longueurs ' + q.n[0] + q.n[1] + ' et ' + q.n[0] + q.n[2] + '.';
      },
      consigne: function (q) {
        const n = q.n, nom = n[1] + n[0] + n[2], ab = n[0] + n[1], ac = n[0] + n[2], bc = n[1] + n[2], L = function (s) { return G.cm(q.l[s], 1); };
        const t = q.genre === 'equilateral' ? 'du triangle équilatéral ' + nom + ' de côté ' + L(ab)
          : q.genre === 'isocele' ? 'du triangle ' + nom + ' isocèle en ' + n[0] + ' tel que ' + ab + ' = ' + ac + ' = ' + L(ab) + ' et ' + bc + ' = ' + L(bc)
          : q.genre === 'rectangle' ? 'du triangle ' + nom + ' rectangle en ' + n[0] + ' tel que ' + ab + ' = ' + L(ab) + ' et ' + ac + ' = ' + L(ac)
          : q.genre === 'hypotenuse' ? 'du triangle rectangle ' + nom + ', d’hypoténuse [' + bc + '], tel que ' + ab + ' = ' + L(ab) + ' et ' + ac + ' = ' + L(ac)
          : 'du triangle ' + nom + ', rectangle et isocèle en ' + n[0] + ', tel que ' + ab + ' = ' + L(ab);
        return ['Place les trois sommets ' + t + '.', MEP.html('p', {}, G.ordre(q.noms))];
      },
      plan: function (q) { return { noms: q.noms, outils: ['crayon', 'gomme', 'regle', 'equerre', 'compas'], modes: ['point', 'segment', 'droite'] }; },
      aide: function (zone) {
        G.liseAide(zone, 'Commence par un croquis à main levée : code les longueurs égales et l’angle droit.', [
          'Triangle équilatéral : ses trois côtés ont la même longueur.',
          'Triangle isocèle en E : EF = EG. Trace d’abord la base [FG], puis cherche E avec le compas.',
          'Triangle rectangle en E : l’angle droit a pour sommet E. Trace [EF], puis la perpendiculaire à [EF] passant par E avec l’équerre.',
          'L’hypoténuse est le côté opposé à l’angle droit. Si l’hypoténuse est [FG], l’angle droit est en E.']);
        G.dessiner(G.feuille(zone, [0, 0, 420, 160], 'Croquis codés : triangle isocèle en E et triangle rectangle en E', 'schema'),
          { croquis: true, points: { E: [100, 30], F: [50, 125], G: [150, 125] }, polygones: ['EFG'], marques: { EF: 1, EG: 1 } });
        G.dessiner(zone.lastChild, { croquis: true, points: { E: [250, 125], F: [250, 40], G: [370, 125] }, polygones: ['EFG'], droits: ['FEG'] });
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js
