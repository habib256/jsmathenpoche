/*
 * 2G4s6ex3.js — « Opérations sur les coordonnées (1) »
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
      id: '2G4s6ex3',
      titre: 'Opérations sur les coordonnées (1)',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      essais: 2,
      modules: ['figure-dynamique'],
      toujoursExpliquer: true, // l'original montre aussi la correction après une réponse juste
      remarques: { orthographe: 'Vérifie l’orthographe de ce mot !' },
      messages: { place: 'Le point est mal placé !' },
      preparer: function (alea) { return { l: C.lettres(alea, 4), P: D.triangle(alea, 9, function (P) { return D.dedans(D.plus(P[1], D.moins(P[2], P[0]))); }) }; },
      tirer: function (numero, alea, partie) { return { numero: numero, l: partie.serie.l, P: partie.serie.P }; },
      page: function (q) {
        const A = q.l[0], B = q.l[1], K = q.l[2], M = q.l[3], k = q.numero, u = D.moins(q.P[1], q.P[0]), v = D.moins(q.P[2], q.P[0]), d = D.plus(q.P[1], v), P = D.nommer(q.l, q.P.concat([d])), T = D.nommer(q.l.slice(0, 3), q.P);
        const r = C.repere([-10, 9], [-6, 8]), fleches = [D.fleche(A + B, P), D.fleche(A + K, P)], nom = A + B + M + K, touches = q.l.slice().sort(), relation = '[[$vec(' + A + M + ') = vec(' + A + B + ')+vec(' + A + K + ')$]]', w = D.plus(u, v), n = C.n, p = C.par;
        const trois = D.dans(r, fleches.concat(D.croix(T))), complet = D.dans(r, fleches.concat([D.fleche(A + M, P)], D.segments([B + M, K + M], P, 'tirets'), D.croix(P)));
        if (k === 1) {
          const R = D.recherche(A + B, P[A], u), nommes = D.dans(r, [['vecteur', P[A][0], P[A][1], P[B][0], P[B][1], 'u'], ['vecteur', P[A][0], P[A][1], P[K][0], P[K][1], 'v']].concat(D.croix(T, [A])));
          return { texte: ['On a ' + D.pt(A, P[A]) + ', ' + D.co('u', u) + ' et ' + D.co('v', v) + ', avec [[$vec(' + A + B + ') = vec(u)$]] et [[$vec(' + A + K + ') = vec(v)$]].', 'On cherche les coordonnées [[($x$ ; $y$)]] du point ' + B + '. Complète :'].concat(R.lignes, 'Or $vec(' + A + B + ') = vec(u)$, d’où :', R.suite), items: [R.item], fig: nommes, apres: trois,
            exp: D.resoudre(P[A], u).concat('Le point est ' + D.pt(B, P[B]) + '. De la même façon, avec $vec(' + A + K + ') = vec(v)$, on trouve ' + D.pt(K, P[K]) + '.') };
        }
        if (k === 2) return { texte: ['On a ' + D.points(T) + '. Place le point ' + M + ' tel que ' + relation + '.'], items: [D.placer({ nom: M, sol: d, depart: [8, 7], de: [A, P[A]], repere: r, objets: fleches.concat(D.croix(T)), correction: [D.fleche(A + M, P)].concat(D.segments([B + M, K + M], P, 'tirets')) })], special: D.place(M, d),
          exp: ['D’après la règle du parallélogramme, ' + nom + ' est un parallélogramme : à partir de ' + B + ', on fait le déplacement de ' + A + ' à ' + K + '.'] };
        if (k === 3) {
          const px = function (a) { return ['point', 360 + 36 * a[0], 252 - 36 * a[1]]; }, objets = {};
          [A, B, K].forEach(function (x) { objets[x] = px(P[x]); });
          objets[M] = ['calcul', function (g) { const a = g.point(A), b = g.point(B), c = g.point(K); return [b[0] + c[0] - a[0], b[1] + c[1] - a[1]]; }];
          Object.assign(objets, { u: ['vecteur', A, B], v: ['vecteur', A, K], w: ['vecteur', A, M], s: ['segment', B, M], t: ['segment', K, M] });
          return { texte: ['Déplace les points ' + D.liste([A, B, K]) + ' : le point ' + M + ' suit, et on a toujours ' + relation + '.', 'Complète : ' + relation + ', donc ' + nom + ' est un {t}.'], items: [D.mot('t', 'parallélogramme', { orthographe: ['parallelograme', 'paralelogramme', 'paralellogramme', 'paralelograme'] })],
            fig: function (zone) { MEP.creerFigure(zone, { titre: 'Repère avec trois points à déplacer et leur parallélogramme', pas: 36, mobiles: [A, B, K], objets: objets, dessin: function (g, svg) { D.grille(svg, 36, [360, 252]); } }); }, exp: ['C’est la règle du parallélogramme : [' + A + M + '] est une diagonale de ' + nom + '.'] };
        }
        if (k === 4) {
          const R = D.recherche(B + M, P[B], v);
          return { texte: [nom + ' est un parallélogramme. On a ' + D.co(A + B, u) + ', ' + D.co(A + K, v) + ' et ' + D.pt(B, P[B]) + '. On cherche les coordonnées [[($x$ ; $y$)]] du point ' + M + '. Complète :'].concat(R.lignes, 'Or [[$vec(' + B + M + ') = $ {z}]] (vecteur), d’où :', R.suite), touches: touches,
            items: [R.item, D.vecteur('z', A + K, touches)], fig: complet, apres: complet, exp: [nom + ' est un parallélogramme, donc $vec(' + B + M + ') = vec(' + A + K + ')$.'].concat(D.resoudre(P[B], v), 'Le point est ' + D.pt(M, d) + '.') };
        }
        return { texte: ['On a ' + D.pt(A, P[A]) + ', ' + D.pt(M, d) + ', ' + D.co(A + B, u) + ' et ' + D.co(A + K, v) + '. Complète :', '$vec(' + A + M + ')$[[(${a}−{b}$]] ; [[${c}−{d}$)]], soit [[$vec(' + A + M + ')$({e} ; {f})]]', '[[$vec(' + A + B + ')+vec(' + A + K + ')$]] a pour coordonnées [[(${g}+{h}$]] ; [[${i}+{j}$)]], soit [[({k} ; {l})]]', 'Les coordonnées de $vec(' + A + M + ')$ sont les {s} des {t} des vecteurs $vec(' + A + B + ')$ et $vec(' + A + K + ')$.'],
          items: [D.groupes([D.difference(['a', 'b'], d[0], P[A][0]), D.difference(['c', 'd'], d[1], P[A][1]), D.nombre('e', w[0]), D.nombre('f', w[1]), D.paire(['g', 'h'], n(u[0]), n(v[0])), D.paire(['i', 'j'], n(u[1]), n(v[1])), D.nombre('k', w[0]), D.nombre('l', w[1])], { parentheses: ['b', 'd', 'h', 'j'] }),
            D.mot('s', ['sommes', 'additions', 'somme', 'addition']), D.mot('t', ['coordonnées', 'coordonnée'])], fig: complet, apres: complet,
          exp: ['$x_' + M + '−x_' + A + ' = ' + n(d[0]) + '−' + p(P[A][0]) + ' = ' + n(w[0]) + '$ et $y_' + M + '−y_' + A + ' = ' + n(d[1]) + '−' + p(P[A][1]) + ' = ' + n(w[1]) + '$.', 'On additionne les abscisses, $' + n(u[0]) + '+' + p(v[0]) + ' = ' + n(w[0]) + '$, et les ordonnées, $' + n(u[1]) + '+' + p(v[1]) + ' = ' + n(w[1]) + '$ : on trouve les mêmes coordonnées.'] };
      },
      aide: function (zone) {
        D.aideTranslation(zone);
        D.aideInconnue(zone);
        D.puces(zone, ['Règle du parallélogramme : si $vec(RT) = vec(RS)+vec(RK)$, alors RSTK est un parallélogramme.', 'Pour additionner deux vecteurs, on additionne leurs abscisses, puis leurs ordonnées.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
