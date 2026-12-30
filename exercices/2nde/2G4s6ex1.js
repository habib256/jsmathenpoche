/*
 * 2G4s6ex1.js — « Problème de synthèse »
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
      id: '2G4s6ex1',
      titre: 'Problème de synthèse',
      questions: 10,
      essais: 2,
      toujoursExpliquer: true, // l'original commente aussi une réponse juste
      messages: { place: 'Le point est mal placé !', sens: D.SENS },
      remarques: { precis: 'Tu peux être plus précis !' },
      preparer: function (alea) { return { l: C.lettres(alea, 7), d: [alea.entier(0, 3), alea.entier(0, 3)] }; },
      tirer: function (numero, alea, partie) { return { numero: numero, l: partie.serie.l, d: partie.serie.d }; },
      page: function (q) {
        const l = q.l, A = l[0], B = l[1], K = l[2], M = l[3], E = l[4], F = l[5], H = l[6], k = q.numero, touches = l.slice(0, 4).sort();
        const P = D.nommer(l, [[4, -5], [-6, 0], [-2, 3], [0, -8], [-1, -2.5], [2, 6], [3, .5]].map(function (p) { return D.plus(p, q.d); })), avec = function (n) { return D.nommer(l.slice(0, n), l.slice(0, n).map(function (x) { return P[x]; })); };
        const r = C.repere([-8, 9], [-9, 10]), cotes = D.segments([A + B, B + K, K + A], P), rect = D.segments([A + K, K + B, B + M, M + A], P), diag = D.segments([A + B, K + M], P, 'tirets'), fig = function (objets, n) { return D.dans(r, objets.concat(D.croix(avec(n)))); };
        const noms = [A + B, A + K, K + B], L = D.longueurs(noms.map(function (s) { return [s, D.d2(P[s[0]], P[s[1]])]; })), debut = 'Le repère est orthonormé. On a ' + D.points(avec(3)) + '.', nom = A + K + B + M, u = [4, 3], n = C.n, ABC = A + B + K;
        const image = 'Le point ' + M + ' est l’image du point ' + A + ' par la translation de vecteur $vec(' + K + B + ')$.', centre = E + ' est le centre du rectangle ' + nom, coE = D.pt(E, P[E].map(function (v) { return C.demi(2 * v); }));
        if (k === 1) return { texte: ['Le repère est orthonormé. Avec ' + D.points(avec(3)) + ', calcule :'].concat(L.lignes), items: [L.item], fig: fig(cotes, 3), apres: fig(cotes, 3), exp: D.calculs(noms, P) };
        if (k === 2) return { texte: [debut + ' On a obtenu ' + L.bilan + '.', 'Quelle est la nature du triangle ' + ABC + ' ?', 'Le triangle ' + ABC + ' est {t} en {s}.'], touches: [A, B, K].sort(), items: [D.mot('t', 'rectangle'), D.sommet('s', [A, B, K], K)], fig: fig(cotes, 3), apres: fig(cotes, 3),
          exp: ['$' + A + B + '² = 125$ et $' + A + K + '²+' + K + B + '² = 100+25 = 125$ : c’est égal. D’après la réciproque du théorème de Pythagore, le triangle est rectangle en ' + K + '.'] };
        if (k === 3) return { texte: [debut, 'Construis l’image ' + M + ' du point ' + A + ' par la translation de vecteur $vec(' + K + B + ')$.'],
          items: [D.placer({ nom: M, sol: P[M], depart: [8, 9], de: [A, P[A]], repere: r, objets: cotes.concat([D.fleche(K + B, P)], D.croix(avec(3))), correction: [D.fleche(A + M, P)] })], special: D.place(M, P[M], P[A], [-4, -3]),
          exp: ['Pour aller de ' + K + ' à ' + B + ', on se déplace de 4 vers la gauche et de 3 vers le bas. On fait le même déplacement à partir de ' + A + '.'] };
        if (k === 4) return { texte: [image, 'On a donc $vec(' + K + B + ') = $ {v} (vecteur).', 'Donc ' + nom + ' est un {t}.'], touches: touches, items: [D.vecteur('v', A + M, touches), D.mot('t', 'parallélogramme')], fig: fig(rect, 4), apres: fig(rect, 4),
          exp: ['L’image de ' + A + ' est ' + M + ', donc $vec(' + K + B + ') = vec(' + A + M + ')$. Deux vecteurs égaux : ' + nom + ' est un parallélogramme.'] };
        if (k === 5) return { texte: ['Le triangle ' + ABC + ' est rectangle en ' + K + ', donc le parallélogramme ' + nom + ' a un angle droit.', 'Donc ' + nom + ' est un {t}.'], items: [D.mot('t', 'rectangle', { precis: ['parallélogramme'] })], fig: fig(rect, 4), apres: fig(rect, 4),
          exp: ['Un parallélogramme qui a un angle droit est un rectangle.', 'Ce n’est pas un carré, car $' + A + K + ' = 10$ et $' + K + B + ' = 5$.'] };
        if (k === 6) return { texte: [debut, image, 'Calcule les coordonnées de ' + M + ' :', '[[' + M + '({x} ; {y})]]'], items: [D.coordonnees(P[M][0], P[M][1])], fig: fig(rect, 4), apres: fig(rect, 4),
          exp: ['$vec(' + A + M + ') = vec(' + K + B + ')$ et on a [[$vec(' + K + B + ')$(−4 ; −3)]], donc :', '$x_' + M + ' = ' + n(P[A][0]) + '+(−4) = ' + n(P[M][0]) + '$ et $y_' + M + ' = ' + n(P[A][1]) + '+(−3) = ' + n(P[M][1]) + '$.'] };
        if (k === 7) return { texte: ['Le repère est orthonormé. On a ' + D.points(avec(4)) + '.', nom + ' est un rectangle. Calcule les coordonnées de son centre ' + E + ' :', '[[' + E + '({x} ; {y})]]'], items: [D.coordonnees(C.demi(2 * P[E][0]), C.demi(2 * P[E][1]))], fig: fig(rect, 4), apres: fig(rect.concat(diag), 5),
          exp: ['Le centre d’un rectangle est le milieu de ses diagonales, donc le milieu de [' + A + B + '].'].concat(C.calculMilieu(E, P[A], P[B], A + B)) };
        if (k === 8) {
          const calcul = function (x, i) { return '$' + x + '_' + F + ' = ' + n(P[K][i]) + '+' + C.par(u[i]) + ' = ' + n(P[F][i]) + '$'; };
          return { texte: ['Le repère est orthonormé. On a ' + D.pt(B, P[B]) + ' et ' + D.pt(K, P[K]) + '. Calcule les coordonnées du point ' + F + ', symétrique de ' + B + ' par rapport à ' + K + ' :', '[[' + F + '({x} ; {y})]]'],
            items: [D.coordonnees(P[F][0], P[F][1])], fig: fig(rect, 5), apres: fig(rect.concat(D.segments([K + F], P, 'tirets')), 6),
            exp: [K + ' est le milieu de [' + B + F + '], donc $vec(' + K + F + ') = vec(' + B + K + ')$ et on a [[$vec(' + B + K + ')$(4 ; 3)]], donc :', calcul('x', 0) + ' et ' + calcul('y', 1) + '.'] };
        }
        if (k === 9) return { texte: ['On a ' + D.points(avec(3)) + '. Le centre du rectangle est ' + coE + '.', 'Place le point ' + H + ' tel que $vec(' + E + H + ') = vec(' + E + K + ')+vec(' + E + A + ')$.'],
          items: [D.placer({ nom: H, sol: P[H], depart: [8, 9], de: [E, P[E]], finesse: .5, repere: r, objets: rect.concat([D.fleche(E + K, P), D.fleche(E + A, P)], D.croix(avec(5))), correction: [D.fleche(E + H, P)].concat(D.segments([K + H, H + A], P, 'tirets')) })], special: D.place(H, P[H]),
          exp: ['D’après la règle du parallélogramme, ' + H + ' est le point tel que ' + A + E + K + H + ' est un parallélogramme.', 'À partir de ' + E + ', on suit $vec(' + E + K + ')$, puis un vecteur égal à $vec(' + E + A + ')$ : on arrive au point ' + D.pt(H, P[H].map(function (v) { return C.demi(2 * v); })) + '.'] };
        const fin = D.dans(r, rect.concat(D.segments([A + E, E + K, K + H, H + A], P), D.croix(avec(5)), [['point', P[H][0], P[H][1], H]]));
        return { texte: [centre + ' et $vec(' + E + H + ') = vec(' + E + K + ')+vec(' + E + A + ')$.', 'Quelle est la nature du quadrilatère ' + A + E + K + H + ' ?', 'C’est un {t}.'], items: [D.mot('t', 'losange', { precis: ['parallélogramme'] })], fig: fin, apres: fin,
          exp: ['$vec(' + E + H + ') = vec(' + E + K + ')+vec(' + E + A + ')$, donc ' + A + E + K + H + ' est un parallélogramme.', E + ' est le centre du rectangle ' + nom + ' et les diagonales d’un rectangle ont la même longueur, donc $' + E + K + ' = ' + E + A + '$. Un parallélogramme qui a deux côtés consécutifs de même longueur est un losange.'] };
      },
      aide: function (zone) {
        D.aideTranslation(zone);
        D.puces(zone, ['$KL² = (x_L−x_K)²+(y_L−y_K)²$ dans un repère orthonormé.', D.TRIANGLES[2], 'Un parallélogramme qui a un angle droit est un rectangle.', D.QUADRILATERES[1], 'Le milieu de [KL] a pour coordonnées [[($(x_K+x_L)/2$ ; $(y_K+y_L)/2$)]].', 'Règle du parallélogramme : si $vec(RT) = vec(RS)+vec(RK)$, alors RSTK est un parallélogramme.', 'T est le symétrique de R par rapport à S quand S est le milieu de [RT].']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
