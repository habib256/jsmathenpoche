/*
 * 2G4s5ex4.js — « Translaté sur un triangle (bis) »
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
      id: '2G4s5ex4',
      titre: 'Translaté sur un triangle (bis)',
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // l'original commente aussi une réponse juste
      messages: { place: 'Le point est mal placé !', sens: D.SENS },
      preparer: function (alea) {
        const a = [alea.entier(-2, -1), alea.entier(2, 4)], u = [alea.entier(2, 5), alea.entier(-6, -4)];
        return { l: C.lettres(alea, 4), P: [a, D.plus(a, u), D.plus(a, [u[1], -u[0]])] };
      },
      tirer: function (numero, alea, partie) { return { numero: numero, l: partie.serie.l, P: partie.serie.P }; },
      page: function (q) {
        const A = q.l[0], B = q.l[1], K = q.l[2], M = q.l[3], k = q.numero, u = D.moins(q.P[1], q.P[0]), d = D.plus(q.P[2], u), P = D.nommer(q.l, q.P.concat([d])), T = D.nommer(q.l.slice(0, 3), q.P);
        const r = C.repere([-10, 10], [-10, 8]), cotes = D.segments([A + B, B + K, K + A], P), triangle = D.dans(r, cotes.concat(D.croix(T))), complet = D.dans(r, cotes.concat(D.segments([B + M, M + K], P), D.croix(P)));
        const noms = [A + B, A + K, B + K], n = noms.map(function (s) { return D.d2(P[s[0]], P[s[1]]); }), L = D.longueurs(noms.map(function (s, i) { return [s, n[i]]; })), debut = 'Le repère est orthonormé. On a ' + D.points(T) + '.', nom = A + B + M + K, touches = q.l.slice().sort(), ABC = A + B + K;
        if (k === 1) return { texte: ['Le repère est orthonormé. Avec ' + D.points(T) + ', calcule :'].concat(L.lignes), items: [L.item], fig: triangle, apres: triangle, exp: D.calculs(noms, P) };
        if (k === 2) return { texte: [debut + ' On a obtenu ' + L.bilan + '.', 'Le triangle ' + ABC + ' est {s} et {t} en {p}.'], touches: [A, B, K].sort(), items: [D.deuxMots(['s', 't'], ['rectangle', 'isocèle']), D.sommet('p', [A, B, K], A)], fig: triangle, apres: triangle,
          exp: ['$' + A + B + ' = ' + A + K + '$ : le triangle est isocèle en ' + A + '.', '$' + B + K + '² = ' + n[2] + '$ et $' + A + B + '²+' + A + K + '² = ' + n[0] + '+' + n[1] + ' = ' + n[2] + '$ : c’est égal. D’après la réciproque du théorème de Pythagore, il est rectangle en ' + A + '.'] };
        if (k === 3) return { texte: [debut, 'Construis l’image ' + M + ' du point ' + K + ' par la translation de vecteur $vec(' + A + B + ')$.'],
          items: [D.placer({ nom: M, sol: d, depart: [8, 7], de: [K, P[K]], repere: r, objets: cotes.concat([D.fleche(A + B, P)], D.croix(T)), correction: [D.fleche(K + M, P)] })], special: D.place(M, d, P[K], u),
          exp: ['Pour aller de ' + A + ' à ' + B + ', on se déplace de ' + u[0] + ' vers la droite et de ' + -u[1] + ' vers le bas. On fait le même déplacement à partir de ' + K + '.'] };
        if (k === 4) return { texte: ['Le point ' + M + ' est l’image du point ' + K + ' par la translation de vecteur $vec(' + A + B + ')$.', 'On a donc $vec(' + A + B + ') = $ {v} (vecteur).', 'Donc ' + nom + ' est un {t}.'], touches: touches, items: [D.vecteur('v', K + M, touches), D.mot('t', 'parallélogramme')], fig: complet, apres: complet,
          exp: ['L’image de ' + K + ' est ' + M + ', donc $vec(' + A + B + ') = vec(' + K + M + ')$. Deux vecteurs égaux : ' + nom + ' est un parallélogramme.'] };
        return { texte: ['Le triangle ' + ABC + ' est rectangle et isocèle en ' + A + '. Le parallélogramme ' + nom + ' a de plus un angle droit et deux côtés consécutifs de même longueur.', 'Donc ' + nom + ' est à la fois un {s} et un {t}.', 'Donc finalement, ' + nom + ' est un {p}.'], items: [D.deuxMots(['s', 't'], ['rectangle', 'losange']), D.mot('p', 'carré')], fig: complet, apres: complet,
          exp: ['Un parallélogramme qui a un angle droit est un rectangle. Un parallélogramme qui a deux côtés consécutifs de même longueur est un losange. Un quadrilatère à la fois rectangle et losange est un carré.'] };
      },
      aide: function (zone) {
        D.aideTranslation(zone);
        D.puces(zone, ['$KL² = (x_L−x_K)²+(y_L−y_K)²$ dans un repère orthonormé.', D.TRIANGLES[0], D.TRIANGLES[2], 'Un parallélogramme qui a un angle droit est un rectangle.', D.QUADRILATERES[1], D.QUADRILATERES[3]]);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
