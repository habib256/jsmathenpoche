/*
 * 2G4s6ex4.js — « Opérations sur les coordonnées (2) »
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
      id: '2G4s6ex4',
      titre: 'Opérations sur les coordonnées (2)',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // l'original montre aussi la correction après une réponse juste
      remarques: { orthographe: 'Vérifie l’orthographe de ce mot !' },
      messages: { place1: 'L’extrémité du premier vecteur est mal placée !', place2: 'Le premier symétrique est mal placé !', place3: 'Le deuxième symétrique est mal placé !' },
      preparer: function (alea) { return { l: C.lettres(alea, 5), P: D.triangle(alea, 4, function (P) { const d = D.moins(D.plus(P[0], P[0]), P[2]); return D.dedans(d) && D.dedans(D.moins(D.plus(P[1], P[1]), d)); }) }; },
      tirer: function (numero, alea, partie) { return { numero: numero, l: partie.serie.l, P: partie.serie.P }; },
      page: function (q) {
        const A = q.l[0], B = q.l[1], K = q.l[2], M = q.l[3], E = q.l[4], k = q.numero, a = q.P[0], b = q.P[1], c = q.P[2], u = D.moins(b, a), d = D.moins(D.plus(a, a), c), e = D.moins(D.plus(b, b), d), P = D.nommer(q.l, [a, b, c, d, e]), T = D.nommer(q.l.slice(0, 3), q.P);
        const w = D.moins(e, c), v = D.moins(a, c), n = C.n, p = C.par, r = C.repere([-10, 9], [-6, 8]), traits = D.segments([K + M, M + E], P, 'tirets'), complet = D.dans(r, traits.concat([D.fleche(A + B, P), D.fleche(K + E, P)], D.croix(P)));
        const image = E + ' est l’image de ' + K + ' par la composée de la symétrie de centre ' + A + ' suivie de la symétrie de centre ' + B;
        if (k === 1) {
          const noms = [B, M, E], sol = [b, d, e].map(function (x) { return MEP.pointRepere(x); }), depart = {};
          [[A, a], [K, c], [B, [-8, 8]], [M, [-2, 8]], [E, [8, 8]]].forEach(function (x) { depart[x[0]] = x[1]; });
          return { texte: ['On a ' + D.pt(A, a) + ', ' + D.pt(K, c) + ' et ' + D.co('u', u) + '. Place :', '– le point ' + B + ' tel que $vec(' + A + B + ') = vec(u)$ ;', '– le point ' + M + ', symétrique de ' + K + ' par rapport à ' + A + ' ;', '– le point ' + E + ', symétrique de ' + M + ' par rapport à ' + B + '.'],
            items: [{ genre: 'point', champs: noms, sol: sol, justes: [], faux: [], juger: function (l) { const f = noms.filter(function (x, i) { return l[i] !== sol[i]; }); return f.length ? { code: 'faux', nombre: f.length, fautes: f } : 'juste'; },
              composant: C.points(noms, { repere: r, depart: depart, liens: [['vecteur', A, B], ['segment', K, M], ['segment', M, E]], correction: traits.concat([D.fleche(A + B, P)]) }) }],
            special: function (x) { return ['place1', 'place2', 'place3'].filter(function (t, i) { return x[noms[i]] !== sol[i]; })[0] || ''; },
            exp: ['On trouve ' + D.liste(noms.map(function (x) { return D.pt(x, P[x]); })) + '.', A + ' est le milieu de [' + K + M + '] et ' + B + ' est le milieu de [' + M + E + '].'] };
        }
        if (k === 2) {
          const R = D.recherche(A + M, a, v), touches = [A, B, K, M].sort();
          return { texte: ['On a ' + D.points(T) + '. ' + image + '.', 'On cherche les coordonnées [[($x$ ; $y$)]] du point ' + M + ', image de ' + K + ' par la symétrie de centre ' + A + '. Complète :', '[[$vec(' + A + M + ') = $ {z}]] (vecteur), de coordonnées [[({m} ; {n})]]'].concat(R.lignes, 'D’où :', R.suite), touches: touches,
            items: [D.vecteur('z', K + A, touches), D.groupes([D.nombre('m', v[0]), D.nombre('n', v[1])]), R.item], fig: complet, apres: complet,
            exp: [A + ' est le milieu de [' + K + M + '], donc $vec(' + A + M + ') = vec(' + K + A + ')$ : ' + D.co(K + A, v) + '.'].concat(D.resoudre(a, v), 'Le point est ' + D.pt(M, d) + '. De la même façon, avec $vec(' + B + E + ') = vec(' + M + B + ')$, on trouve ' + D.pt(E, e) + '.') };
        }
        if (k === 3) return { texte: ['On a ' + D.pt(K, c) + ' et ' + D.pt(E, e) + '. Calcule les coordonnées de $vec(' + K + E + ')$ :', '$vec(' + K + E + ')$[[(${a}−{b}$]] ; [[${c}−{d}$)]], soit [[$vec(' + K + E + ')$({e} ; {f})]]'],
          items: [D.groupes([D.difference(['a', 'b'], e[0], c[0]), D.difference(['c', 'd'], e[1], c[1]), D.nombre('e', w[0]), D.nombre('f', w[1])], { parentheses: ['b', 'd'] })], fig: complet, apres: complet, exp: C.calculVecteur(K + E, c, e) };
        if (k === 4) return { texte: ['On a ' + D.co(A + B, u) + ' et ' + D.co(K + E, w) + '. ' + image + '.', 'Complète : la composée de deux symétries centrales est une [[{t},]]', 'et [[$vec(' + K + E + ') = $ {m}$vec(' + A + B + ')$]].'], items: [D.mot('t', 'translation', { orthographe: ['translacion', 'translassion'] }), D.groupes([D.nombre('m', 2)])], fig: complet, apres: complet,
          exp: ['$' + n(w[0]) + ' = 2×' + p(u[0]) + '$ et $' + n(w[1]) + ' = 2×' + p(u[1]) + '$, donc $vec(' + K + E + ') = 2vec(' + A + B + ')$.', 'La composée des symétries de centres ' + A + ' et ' + B + ' est la translation de vecteur $2vec(' + A + B + ')$.'] };
        return { texte: ['On a ' + D.co(A + B, u) + ', ' + D.pt(K, c) + ', ' + D.pt(E, e) + ' et $vec(' + K + E + ') = 2vec(' + A + B + ')$. Complète :', '$2vec(' + A + B + ')$ a pour coordonnées [[($2×{a}$ ; $2×{b}$)]], et on a [[$vec(' + K + E + ')$({c} ; {d})]].', 'Les coordonnées de $vec(' + K + E + ')$ sont les {t} des coordonnées de $vec(' + A + B + ')$ par {m}.'],
          items: [D.groupes([D.nombre('a', u[0]), D.nombre('b', u[1]), D.nombre('c', w[0]), D.nombre('d', w[1]), D.nombre('m', 2)], { parentheses: ['a', 'b'] }), D.mot('t', ['produits', 'produit', 'multiplications', 'multiplication'])], fig: complet, apres: complet,
          exp: ['$2×' + p(u[0]) + ' = ' + n(w[0]) + '$ et $2×' + p(u[1]) + ' = ' + n(w[1]) + '$ : pour multiplier un vecteur par 2, on multiplie ses deux coordonnées par 2.'] };
      },
      aide: function (zone) {
        D.aideTranslation(zone);
        D.aideInconnue(zone);
        D.puces(zone, ['T est le symétrique de R par rapport à S quand S est le milieu de [RT] : $vec(ST) = vec(RS)$.', 'Pour multiplier un vecteur par un nombre, on multiplie ses deux coordonnées par ce nombre : si [[$vec(KL)$(5 ; −1)]], alors $3vec(KL)$ a pour coordonnées [[(15 ; −3)]].']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
