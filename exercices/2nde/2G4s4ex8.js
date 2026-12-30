/*
 * 2G4s4ex8.js — « Quadrilatères »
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
      id: '2G4s4ex8',
      titre: 'Quadrilatères',
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // l'original commente aussi une réponse juste
      remarques: { precis: 'C’est vrai, mais tu peux être plus précis !', preuve: 'C’est vrai, mais les longueurs des quatre côtés ne suffisent pas pour le prouver !', carre: 'C’est vrai, mais alors c’est un…' },
      preparer: function (alea) {
        const l = C.lettres(alea, 16), T = [[[0, 3], [6, -1], [4, -4], [-2, 0]], [[2, 1], [3, -6], [-2, -1], [-3, 6]], [[0, 3], [3, 1], [1, -2], [-2, 0]], [[0, 0], [5, 1], [4, 6], [-1, 5]]];
        const s = T.map(function (t, i) { const d = [alea.entier(1, 7), alea.entier(1, 7)]; return { l: l.slice(4 * i, 4 * i + 4), P: t.map(function (p) { return D.plus(p, d); }) }; });
        return s.concat(s[3]);
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[numero - 1]); },
      page: function (q) {
        const P = D.nommer(q.l, q.P), A = q.l[0], B = q.l[1], K = q.l[2], M = q.l[3], nom = q.l.join(''), diag = [A + K, B + M], k = q.numero, para = ['parallélogramme'];
        const cotes = [null, diag, [A + B, A + M], [A + B, A + M], [A + B, B + K, K + M, M + A], diag][k], L = D.longueurs(cotes.map(function (s) { return [s, D.d2(P[s[0]], P[s[1]])]; }));
        const debut = ['', nom + ' est un parallélogramme avec ', nom + ' est un parallélogramme avec ', nom + ' est un rectangle avec ', nom + ' est un quadrilatère non croisé avec ', 'On a donc un losange ' + nom + ' avec '][k];
        const fin = ['', 'Alors le parallélogramme ' + nom + ' est un {t}.', 'Alors le parallélogramme ' + nom + ' est un {t}.', 'Alors le rectangle ' + nom + ' est un {t}.', 'Donc le quadrilatère ' + nom + ' est un {t}.', 'Alors le losange ' + nom + ' est un {t}.'][k];
        const mot = [null, D.mot('t', 'rectangle', { precis: para }), D.mot('t', 'losange', { precis: para }), D.mot('t', 'carré', { precis: ['losange', 'parallélogramme', 'rectangle'] }), D.mot('t', 'losange', { precis: para, preuve: ['carré', 'rectangle'] }), D.mot('t', 'carré', { carre: ['rectangle'], precis: ['losange', 'parallélogramme'] })][k];
        return {
          texte: ['Le repère est orthonormé. ' + debut + D.points(P) + '. Calcule' + (k === 5 ? ' maintenant' : '') + ' :'].concat(L.lignes, fin), items: [L.item, mot], apres: D.autour(P, [A + B, B + K, K + M, M + A].concat(k === 1 || k === 5 ? diag : [])),
          exp: D.calculs(cotes, P).concat(['', 'C’est un rectangle, car c’est un parallélogramme qui a ses diagonales de même longueur.', 'C’est un losange, car c’est un parallélogramme qui a deux côtés consécutifs de même longueur.', 'Ce rectangle est aussi un losange, car il a deux côtés consécutifs de même longueur : c’est un carré.', 'C’est un losange, car ses quatre côtés ont la même longueur.', 'Ce losange est aussi un rectangle, car il a ses diagonales de même longueur : c’est un carré.'][k])
        };
      },
      aide: function (zone) { D.aideDistance(zone); D.puces(zone, D.QUADRILATERES); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
