/*
 * 2G4s4ex7.js — « Triangles »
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
      id: '2G4s4ex7',
      titre: 'Triangles',
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // l'original commente aussi une réponse juste
      outils: ['calculatrice-scientifique'],
      remarques: { precis: 'C’est vrai, mais tu peux être plus précis !' },
      preparer: function (alea) {
        const l = C.lettres(alea, 15), k = function () { return alea.entier(1, 3); }, a = 6 + 2 * alea.entier(0, 3), x = alea.entier(1, 7), y = alea.entier(4, 7);
        const T = function (i, p, n, u, v) { return { l: l.slice(3 * i, 3 * i + 3), P: [p, D.plus(p, [n * u[0], n * u[1]]), D.plus(p, [n * v[0], n * v[1]])] }; };
        return [{ l: l.slice(0, 3), cote: a, P: [[x, y], [x + a, y]] }, T(1, [alea.entier(7, 10), alea.entier(-10, -5)], k(), [1, 3], [3, 1]), T(2, [alea.entier(-10, -7), alea.entier(5, 10)], k(), [3, 2], [-2, -3]),
          T(3, [alea.entier(7, 10), alea.entier(5, 10)], k(), [1, -1], [3, 1]), T(4, [alea.entier(-10, -7), alea.entier(-10, -5)], k(), [-1, 3], [6, 2])];
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[numero - 1]); },
      page: function (q) {
        const A = q.l[0], B = q.l[1], K = q.l[2], avec = 'Le repère est orthonormé. Avec ', noms = q.l.slice().sort();
        if (q.numero === 1) {
          const c = q.cote, L = D.longueurs([[A + B, c * c], [A + K, c * c], [B + K, c * c]]), m = q.P[0][0] + c / 2, y = q.P[0][1], h = c / 2, haut = y + '+' + h + '√3';
          return { texte: [avec + D.pt(A, q.P[0]) + ', ' + D.pt(B, q.P[1]) + ' et [[' + K + '(' + m + ' ; $' + haut + '$)]], calcule :'].concat(L.lignes, 'Alors le triangle ' + A + B + K + ' est {t}.'), items: [L.item, D.mot('t', 'équilatéral', { precis: ['isocèle'] })],
            exp: ['$' + A + B + '² = ' + C.par(c) + '²+0² = ' + c * c + '$, donc $' + A + B + ' = ' + c + '$.', '$' + A + K + '² = ' + h + '²+(' + h + '√3)² = ' + h * h + '+' + 3 * h * h + ' = ' + c * c + '$, donc $' + A + K + ' = ' + c + '$. De même, $' + B + K + '² = (−' + h + ')²+(' + h + '√3)² = ' + c * c + '$, donc $' + B + K + ' = ' + c + '$.', 'Les trois côtés ont la même longueur : le triangle est équilatéral.'] };
        }
        const P = D.nommer(q.l, q.P), rect = q.numero > 3, S = q.numero === 4 ? B : A, autres = q.l.filter(function (n) { return n !== S; }), base = autres.join(''), k = [S + autres[0], S + autres[1]];
        const cotes = q.numero === 2 ? [A + B, B + K, A + K] : q.numero === 4 ? [B + A, K + B, A + K] : [B + A, B + K, A + K], ordre = q.numero === 2 || q.numero === 4 ? [A, B, K] : [B, A, K], O = {};
        ordre.forEach(function (n) { O[n] = P[n]; });
        const L = D.longueurs(cotes.map(function (s) { return [s, D.d2(P[s[0]], P[s[1]])]; })), d = function (s) { return D.d2(P[s[0]], P[s[1]]); }, grand = q.numero === 2 ? A + K : base, petits = q.numero === 2 ? [A + B, B + K] : k;
        const somme = '$' + petits[0] + '²+' + petits[1] + '² = ' + d(petits[0]) + '+' + d(petits[1]) + ' = ' + (d(petits[0]) + d(petits[1])) + '$', carre = '$' + grand + '² = ' + d(grand) + '$', fig = D.autour(P, [A + B, B + K, K + A]);
        return {
          texte: [avec + D.points(O) + ', calcule :'].concat(L.lignes, 'Alors le triangle ' + A + B + K + ' est {t} en {s}.'), touches: noms,
          items: [L.item, D.mot('t', rect ? 'rectangle' : 'isocèle'), D.sommet('s', noms, S)], apres: fig,
          exp: D.calculs(cotes, P).concat(rect ? [carre + ' et ' + somme + ' : c’est égal. D’après la réciproque du théorème de Pythagore, le triangle est rectangle en ' + S + '.']
            : ['$' + k[0] + ' = ' + k[1] + '$ : le triangle est isocèle en ' + S + '.', 'Ce triangle n’est pas rectangle : [' + grand + '] est ' + (q.numero === 2 ? 'l’un des plus grands côtés' : 'le plus grand côté') + ', ' + carre + ' et ' + somme + '. Ce n’est pas égal.'])
        };
      },
      aide: function (zone) { D.aideDistance(zone, ['Pour trouver la nature d’un triangle, compare ses côtés :']); D.puces(zone, D.TRIANGLES); C.dire(zone, 'Rappel : [[$(5√3)² = 5²×3 = 75$]].'); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
