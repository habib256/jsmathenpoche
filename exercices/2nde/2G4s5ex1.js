/*
 * 2G4s5ex1.js — « Triangle »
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
    const C = MEP.coordonnees2G4, D = MEP.distances2G4;
    return D.exercice({
      id: '2G4s5ex1',
      titre: 'Triangle',
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // l'original commente aussi une réponse juste
      outils: ['calculatrice-scientifique'],
      preparer: function (alea) { return { l: C.lettres(alea, 4), d: [alea.entier(6, 9), alea.entier(-10, -7)] }; },
      tirer: function (numero, alea, partie) { const s = partie.serie; return { numero: numero, l: s.l, P: [[-9, 12], [-4, -3], [4, 3], [0, 0]].map(function (p) { return D.plus(p, s.d); }) }; },
      page: function (q) {
        const P = D.nommer(q.l, q.P), A = q.l[0], B = q.l[1], K = q.l[2], I = q.l[3], k = q.numero, T = D.nommer(q.l.slice(0, 3), q.P.slice(0, 3)), ABC = A + B + K, noms = [A + B, A + K, B + K], touches = q.l.slice().sort();
        const L = D.longueurs(noms.map(function (s) { return [s, D.d2(P[s[0]], P[s[1]])]; })), debut = 'Le repère est orthonormé. On a ' + D.points(T) + '.', cotes = [A + B, B + K, K + A], fini = D.autour(P, cotes.concat(A + I));
        const milieu = I + ' est le milieu du segment [' + B + K + ']';
        if (k === 1) return { texte: ['Le repère est orthonormé. Avec ' + D.points(T) + ', calcule :'].concat(L.lignes, 'Alors le triangle ' + ABC + ' est {t} en {s}.'), touches: touches.filter(function (n) { return n !== I; }),
          items: [L.item, D.mot('t', 'isocèle'), D.sommet('s', [A, B, K], A)], apres: D.autour(T, cotes),
          exp: D.calculs(noms, P).concat('$' + A + B + ' = ' + A + K + '$ : le triangle est isocèle en ' + A + '.', '[' + A + K + '] est l’un des plus grands côtés, $' + A + K + '² = 250$ et $' + A + B + '²+' + B + K + '² = 250+100 = 350$. Ce n’est pas égal : le triangle n’est pas rectangle.') };
        if (k === 2) return { texte: [debut + ' On a obtenu ' + L.bilan + '.', 'Calcule maintenant les coordonnées du milieu ' + I + ' du segment [' + B + K + '] :', '[[' + I + '({x} ; {y})]]'], items: [D.coordonnees(P[I][0], P[I][1])], fig: D.autour(T, cotes), apres: D.autour(P, cotes), exp: C.calculMilieu(I, P[B], P[K], B + K) };
        const avec = 'Le repère est orthonormé. On a ' + D.points(P) + ' ; ' + milieu + '.';
        if (k === 3) return { texte: [avec, 'Le triangle ' + ABC + ' est isocèle en ' + A + '. D’après la propriété : dans un triangle isocèle, la médiane issue du sommet principal est aussi une hauteur de ce triangle.', 'Donc la droite ({d}) est une hauteur du triangle ' + ABC + '.'],
          items: [D.droite('d', A + I, touches, 'Droite, deux points')], fig: D.autour(P, cotes), apres: fini, exp: ['La médiane issue de ' + A + ' passe par ' + I + ', le milieu de [' + B + K + '] : c’est la droite (' + A + I + ').'] };
        const h = D.longueurs([[A + I, D.d2(P[A], P[I])]]);
        if (k === 4) return { texte: [avec, 'La droite (' + A + I + ') est une hauteur du triangle. Calcule maintenant :'].concat(h.lignes), items: [h.item], fig: fini, apres: fini, exp: D.calculs([A + I], P) };
        return { texte: [avec, 'On a obtenu ' + L.bilan + ', et $' + A + I + ' = 15$. La droite (' + A + I + ') est une hauteur du triangle.', 'Calcule l’aire de ce triangle (l’unité des axes du repère orthonormé est le centimètre) :', '[[Aire(' + ABC + ') = {a} cm²]]'],
          items: [D.groupes([D.nombre('a', 75, 5)], { faux: [['150'], ['50']] })], special: function (r) { return r.a === '150' ? 'moitie' : ''; }, fig: fini, apres: fini,
          exp: ['La hauteur [' + A + I + '] est relative au côté [' + B + K + '] : l’aire est $(' + B + K + '×' + A + I + ')/2 = (10×15)/2 = 75$, donc 75 cm².'] };
      },
      messages: { moitie: 'Tu as oublié de diviser par 2 !' },
      aide: function (zone) {
        D.aideDistance(zone);
        D.puces(zone, [D.TRIANGLES[0], 'Le milieu de [KL] a pour coordonnées [[($(x_K+x_L)/2$ ; $(y_K+y_L)/2$)]].', 'La médiane issue d’un sommet passe par le milieu du côté opposé.', 'L’aire d’un triangle est la moitié du produit d’un côté par la hauteur relative à ce côté.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
