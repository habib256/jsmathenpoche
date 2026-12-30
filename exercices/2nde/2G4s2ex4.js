/*
 * 2G4s2ex4.js — « Tracer avec les coordonnées »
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
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s2ex4',
      titre: 'Tracer avec les coordonnées',
      questions: 10,
      essais: 2,
      remarques: { vide: function (q) { return q.numero < 6 ? 'Tu n’as pas bougé le point B !' : 'Tu n’as bougé ni le point A ni le point B !'; } },
      preparer: function (alea) {
        const l = [], n = [];
        for (let i = -4; i < 7; i++) { l.push(i); if (i) n.push(i); }
        return { g: alea.melange(l), h: alea.melange(l), e: alea.melange(n), f: alea.melange(n) };
      },
      tirer: function (numero, alea, partie) { const s = partie.serie, k = numero - 1; return { numero: numero, a: numero < 6 ? [s.g[k], s.h[k]] : null, v: [s.e[k], numero === 8 ? 0 : s.f[k]] }; },
      page: function (q) {
        const a = q.a || [2, 1], depart = q.a ? { A: q.a, B: [-9, 10] } : { A: [-11, 10], B: [-9, 5] }, b = [a[0] + q.v[0], a[1] + q.v[1]], noms = q.a ? ['B'] : ['A', 'B'], co = '(' + C.n(q.v[0]) + ' ; ' + C.n(q.v[1]) + ')';
        const lieu = function (r, n) { return r && r[n] ? C.place(r[n]) : depart[n]; }, sol = q.a ? { B: MEP.pointRepere(b) } : { A: MEP.pointRepere(a), B: MEP.pointRepere(b) };
        const juger = function (r) { if (noms.every(function (n) { return !r[n]; })) return 'vide'; const A = lieu(r, 'A'), B = lieu(r, 'B'); return B[0] - A[0] === q.v[0] && B[1] - A[1] === q.v[1] ? 'juste' : 'faux'; };
        const sens = function (n, p, m) { return n ? Math.abs(n) + (Math.abs(n) > 1 ? ' unités' : ' unité') + ' vers ' + (n > 0 ? p : m) : ''; };
        return { texte: ['Déplace ' + (q.a ? 'le point B' : 'les points A et B') + ' pour que les coordonnées du vecteur $vec(AB)$ soient ' + co + '.'],
          brut: { saisie: function () { return C.points(noms, { repere: C.repere(C.GRAND[0], C.GRAND[1]), depart: depart, liens: [['vecteur', 'A', 'B', 'AB']] }); }, verifier: juger, solution: function () { return sol; }, fautes: function () { return noms; }, autresJustes: function () { return []; },
            figure: function (zone, champ) { zone.append(champ('repere')); return {}; } },
          exp: ['Pour aller de A vers B : ' + [sens(q.v[0], 'la droite', 'la gauche'), sens(q.v[1], 'le haut', 'le bas')].filter(Boolean).join(', puis ') + '.', (q.a ? 'Avec ' : 'Par exemple, avec ') + C.pt('A', a[0], a[1]) + ', on place ' + C.pt('B', b[0], b[1]) + '.' + (q.a ? '' : ' Beaucoup d’autres positions conviennent.')] };
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:440px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerRepere(d, C.repere([-6, 6], [-4, 4], { objets: [['segment', 3, 3, -5, 3, '', { style: 'tirets' }], ['segment', -5, 3, -5, -2, '', { style: 'tirets' }], ['vecteur', 3, 3, -5, -2, 'EF'], ['point', 3, 3, 'E'], ['point', -5, -2, 'F']] }));
        C.dire(zone, 'La première coordonnée donne le déplacement horizontal (positif : vers la droite ; négatif : vers la gauche). La deuxième donne le déplacement vertical (positif : vers le haut ; négatif : vers le bas).', 'Pour [[$vec(EF)$(−8 ; −5)]] : à partir de E, 8 unités vers la gauche, puis 5 unités vers le bas.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
