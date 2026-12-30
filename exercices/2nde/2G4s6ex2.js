/*
 * 2G4s6ex2.js — « Thalès »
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
      id: '2G4s6ex2',
      titre: 'Thalès',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // l'original commente aussi une réponse juste
      remarques: { accord: 'C’est le bon mot, mais il manque un « s » à la fin !' },
      preparer: function (alea) { return { l: C.lettres(alea, 5), d: [alea.entier(0, 4), alea.entier(0, 4)] }; },
      tirer: function (numero, alea, partie) { return { numero: numero, l: partie.serie.l, d: partie.serie.d }; },
      page: function (q) {
        const l = q.l, A = l[0], B = l[1], K = l[2], M = l[3], E = l[4], k = q.numero, P = D.nommer(l, [[1, 3], [2.5, 1], [-3.5, 9], [4, 7], [-8, -9]].map(function (p) { return D.plus(p, q.d); })); // demis : exacts
        const ecrit = function (n) { return D.pt(n, P[n].map(function (v) { return C.demi(2 * v); })); }, n = function (v) { return C.n(v % 1 ? C.demi(2 * v) : v); }, par = function (v) { return v < 0 ? '(' + n(v) + ')' : n(v); }, carre = function (v) { const x = 4 * v * v, e = Math.floor(x / 4); return e + ['', ',25', ',5', ',75'][x % 4]; };
        const r = C.repere([-9, 9], [-10, 14]), dessin = function (segments, noms) { return D.dans(r, D.segments(segments, P).concat(D.croix(P, noms))); };
        const longueurs = function (noms, vals) { const a = {}; noms.forEach(function (s, i) { a['l' + (i + 1)] = vals[i]; }); return { lignes: noms.map(function (s, i) { return '[[$' + s + ' = {l' + (i + 1) + '}$]]'; }), item: C.nombres(a, { virgule: true, max: 5 }), exp: noms.map(function (s, i) {
          const a = P[s[0]], b = P[s[1]], u = D.moins(b, a), t = u[0] * u[0] + u[1] * u[1];
          return '$' + s + '² = (' + n(b[0]) + '−' + par(a[0]) + ')²+(' + n(b[1]) + '−' + par(a[1]) + ')² = ' + par(u[0]) + '²+' + par(u[1]) + '² = ' + carre(u[0]) + '+' + carre(u[1]) + ' = ' + (t % 1 ? Math.floor(t) + ',' + { '0.25': '25', '0.5': '5', '0.75': '75' }[t % 1] : t) + '$, donc [[$' + s + ' = ' + C.n(vals[i]) + '$]].';
        }) }; };
        const un = [A + K, A + B, K + B], deux = [A + E, A + M, M + E], v1 = [C.demi(15), C.demi(5), 10], v2 = [15, 5, 20], debut = 'Le repère est orthonormé. Avec ', aligne = D.mot('t', 'alignés', { accord: ['aligné'] });
        const L = k === 1 ? longueurs(un, v1) : longueurs(deux, v2), f1 = dessin([K + B], [A, B, K]), f2 = dessin([K + B, E + M], l), fin = dessin([K + B, E + M, B + M, K + E], l);
        if (k === 1) return { texte: [debut + D.liste([ecrit(A), ecrit(B), ecrit(K)]) + ', calcule :'].concat(L.lignes), items: [L.item], fig: dessin([], [A, B, K]), apres: f1, exp: L.exp };
        if (k === 2) return { texte: ['On a obtenu [[$' + A + K + ' = 7,5$]], [[$' + A + B + ' = 2,5$]] et [[$' + K + B + ' = 10$]].', 'Les points ' + A + ', ' + B + ' et ' + K + ' sont {t}.'], items: [aligne], fig: dessin([], [A, B, K]), apres: f1, exp: ['$' + A + B + '+' + A + K + ' = 2,5+7,5 = 10$, donc $' + K + B + ' = ' + A + B + '+' + A + K + '$ : les points sont alignés, et ' + A + ' est entre ' + B + ' et ' + K + '.'] };
        if (k === 3) return { texte: [debut + D.liste([ecrit(A), ecrit(M), ecrit(E)]) + ', calcule :'].concat(L.lignes), items: [L.item], fig: dessin([K + B], l), apres: f2, exp: L.exp };
        if (k === 4) return { texte: ['On a obtenu [[$' + A + E + ' = 15$]], [[$' + A + M + ' = 5$]] et [[$' + M + E + ' = 20$]].', 'Les points ' + A + ', ' + M + ' et ' + E + ' sont {t}.'], items: [aligne], fig: dessin([K + B], l), apres: f2, exp: ['$' + A + M + '+' + A + E + ' = 5+15 = 20$, donc $' + M + E + ' = ' + A + M + '+' + A + E + '$ : les points sont alignés, et ' + A + ' est entre ' + M + ' et ' + E + '.'] };
        return { texte: ['Les points ' + K + ', ' + A + ', ' + B + ' d’une part, et ' + E + ', ' + A + ', ' + M + ' d’autre part, sont alignés dans le même ordre. On a [[$' + A + K + ' = 7,5$]], [[$' + A + B + ' = 2,5$]], [[$' + A + E + ' = 15$]] et [[$' + A + M + ' = 5$]].', 'Calcule : [[$' + A + K + '/' + A + B + ' = $ {a}]] et [[$' + A + E + '/' + A + M + ' = $ {b}]]', 'D’après la réciproque du théorème de Thalès, les droites (' + B + M + ') et (' + K + E + ') sont {t}.'],
          items: [C.nombres({ a: 3, b: 3 }, { virgule: true, max: 4 }), D.mot('t', 'parallèles', { accord: ['parallèle'] })], fig: fin, apres: fin, exp: ['$' + A + K + '/' + A + B + ' = 7,5/2,5 = 3$ et $' + A + E + '/' + A + M + ' = 15/5 = 3$ : les rapports sont égaux.', 'Les points étant alignés dans le même ordre, les droites (' + B + M + ') et (' + K + E + ') sont parallèles d’après la réciproque du théorème de Thalès.'] };
      },
      aide: function (zone) { D.aideDistance(zone); D.puces(zone, ['Si $RS+ST = RT$, alors S est sur le segment [RT] : les points R, S et T sont alignés.', 'Réciproque du théorème de Thalès : les points R, S, T et les points K, S, L sont alignés dans le même ordre. Si $SR/ST = SK/SL$, alors les droites (RK) et (TL) sont parallèles.']); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
