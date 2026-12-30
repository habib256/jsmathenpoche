/*
 * 2G4s5ex3.js — « Translaté sur un triangle »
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
      id: '2G4s5ex3',
      titre: 'Translaté sur un triangle',
      questions: 5,
      essais: 2,
      outils: ['calculatrice-scientifique'],
      messages: Object.assign({ place: 'Le point est mal placé !', sens: D.SENS }, D.MESSAGES),
      preparer: function (alea) {
        const a = [alea.entier(-8, -6), alea.entier(2, 6)];
        return { l: C.lettres(alea, 5), P: [a, D.plus(a, [alea.entier(1, 3), alea.entier(-6, -4)]), D.plus(a, [alea.entier(8, 11), alea.entier(-4, -2)])] };
      },
      tirer: function (numero, alea, partie) { return { numero: numero, l: partie.serie.l, P: partie.serie.P }; },
      page: function (q) {
        const A = q.l[0], B = q.l[1], K = q.l[2], M = q.l[3], I = q.l[4], k = q.numero, u = D.moins(q.P[1], q.P[0]), d = D.plus(q.P[2], u), P = D.nommer(q.l.slice(0, 4), q.P.concat([d])), T = D.nommer(q.l.slice(0, 3), q.P);
        const r = C.repere([-10, 10], [-10, 9]), cotes = D.segments([A + B, B + K, K + A], P), complet = D.dans(r, cotes.concat(D.segments([B + M, M + K], P), [D.fleche(A + B, P), D.fleche(K + M, P)], D.croix(P)));
        const debut = 'Le repère est orthonormé. On a ' + D.points(T) + '.', image = 'Le point ' + M + ' est l’image du point ' + K + ' par la translation de vecteur $vec(' + A + B + ')$.', nom = A + B + M + K, touches = [A, B, K, M].sort();
        const xy = '[[$vec(' + A + B + ')$(' + C.n(u[0]) + ' ; ' + C.n(u[1]) + ')]]';
        if (k === 1) return { texte: [debut, 'Construis l’image ' + M + ' du point ' + K + ' par la translation de vecteur $vec(' + A + B + ')$.'],
          items: [D.placer({ nom: M, sol: d, depart: [9, 8], de: [K, P[K]], repere: r, objets: cotes.concat([D.fleche(A + B, P)], D.croix(T)), correction: [D.fleche(K + M, P)] })], special: D.place(M, d, P[K], u),
          exp: ['Pour aller de ' + A + ' à ' + B + ', on se déplace de ' + u[0] + ' vers la droite et de ' + -u[1] + ' vers le bas. On fait le même déplacement à partir de ' + K + '.'] };
        if (k === 2) return { texte: [image, 'On a donc $vec(' + A + B + ') = $ {v} (vecteur).', 'Donc ' + nom + ' est un {t}.'], touches: touches, items: [D.vecteur('v', K + M, touches), D.mot('t', 'parallélogramme')], fig: complet, apres: complet,
          exp: ['L’image de ' + K + ' est ' + M + ', donc $vec(' + A + B + ') = vec(' + K + M + ')$. Deux vecteurs égaux : ' + nom + ' est un parallélogramme.'] };
        if (k === 3) return { texte: [debut, nom + ' est un parallélogramme. Calcule les coordonnées du centre ' + I + ' de ce parallélogramme :', '[[' + I + '({x} ; {y})]]'], items: [D.coordonnees(C.demi(P[B][0] + P[K][0]), C.demi(P[B][1] + P[K][1]))], fig: complet, apres: complet,
          exp: ['Le centre d’un parallélogramme est le milieu de ses diagonales, donc le milieu de [' + B + K + '].'].concat(C.calculMilieu(I, P[B], P[K], B + K)) };
        if (k === 4) return { texte: [debut, nom + ' est un parallélogramme. Calcule les coordonnées du point ' + M + ' :', '[[' + M + '({x} ; {y})]]'], items: [D.coordonnees(d[0], d[1])], fig: complet, apres: complet,
          exp: ['$vec(' + K + M + ') = vec(' + A + B + ')$ et on a ' + xy + ', donc :', '$x_' + M + ' = ' + C.n(P[K][0]) + '+' + C.par(u[0]) + ' = ' + C.n(d[0]) + '$ et $y_' + M + ' = ' + C.n(P[K][1]) + '+' + C.par(u[1]) + ' = ' + C.n(d[1]) + '$.'] };
        const n = [D.d2(P[A], P[B]), D.d2(P[A], P[K])], L = D.longueurs([[A + B, n[0]], [A + K, n[1]]]), somme = '2×√(' + n[0] + ')+2×√(' + n[1] + ')';
        return { texte: [debut, nom + ' est un parallélogramme. Calcule :'].concat(L.lignes, '[[Périmètre(' + nom + ') ≈ {p}]] (arrondi au dixième)'), items: [L.item, D.arrondi('p', somme)], special: function (r) { return L.item.sol.every(function (v, i) { return r['l' + (i + 1)] === v; }) ? D.precis('p', somme)(r) : ''; }, fig: complet, apres: complet,
          exp: D.calculs([A + B, A + K], P).concat('Les côtés opposés d’un parallélogramme ont la même longueur : le périmètre est $2×' + A + B + '+2×' + A + K + ' = 2' + (D.racine(n[0]) ? '×' : '') + D.valeur(n[0]) + '+2' + D.valeur(n[1]) + ' ≈ ' + C.n(MEP.arrondiReel(somme, 1)) + '$.') };
      },
      aide: function (zone) {
        D.aideTranslation(zone);
        D.puces(zone, ['Le centre d’un parallélogramme est le milieu de ses diagonales. Le milieu de [KL] a pour coordonnées [[($(x_K+x_L)/2$ ; $(y_K+y_L)/2$)]].', 'Les coordonnées de $vec(KL)$ sont [[($x_L−x_K$ ; $y_L−y_K$)]]. Deux vecteurs égaux ont les mêmes coordonnées.', '$KL² = (x_L−x_K)²+(y_L−y_K)²$ dans un repère orthonormé.', 'On n’arrondit qu’à la fin du calcul.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
