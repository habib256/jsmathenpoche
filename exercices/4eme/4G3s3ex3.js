/*
 * 4G3s3ex3.js — « Positionner le cercle inscrit »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas'];

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s3ex3',
      titre: 'Positionner le cercle inscrit',
      questions: 5,
      messages: { place: 'Faux ! Le cercle inscrit touche les trois côtés du triangle, sans les traverser.', petit: 'Faux ! Ton cercle est trop petit : il ne touche pas les côtés.', grand: 'Faux ! Ton cercle est trop grand : il traverse les côtés.' },
      tirer: function (numero, alea) {
        const P = Q.triangleInscrit(alea, numero === 1 || numero === 3 ? 'quelconque' : alea.un(['quelconque', 'rectangle', 'isocele'])), k = Q.inscrit(P), q = { genre: numero < 3 ? 'centre' : 'rayon', n: Q.nommer('ABC', Q.noms(alea, 3)), P: P };
        if (numero < 3) { do q.depart = Q.polaire(k.c, alea.entier(50, 110), alea.entier(0, 359)); while (!G.dedans([q.depart], 45)); } else q.depart = Math.round(k.r * alea.un([0.45, 0.6, 1.4, 1.55]));
        return q;
      },
      genres: {
        centre: {
          vide: 'Il faut déplacer le cercle !',
          consigne: function (q) { return 'Déplace le cercle, par son centre O, pour qu’il soit inscrit dans le triangle ' + Q.dire(q, 'ABC') + '. Son rayon est déjà le bon.'; },
          mobile: function (q) {
            const k = Q.inscrit(q.P), T = Q.nomme(q, q.P);
            return Q.mobile({ etat: { O: q.depart }, but: { O: k.c }, mobiles: ['O'], bouger: Q.bougerDans(24),
              points: function (e) { return Object.assign({}, T, { O: e.O }); },
              dessin: function (P) { return { polygones: [Q.dire(q, 'ABC')], cercles: [[P.O, [P.O[0] + k.r, P.O[1]]]], croix: ['O'] }; } });
          },
          jugerMobile: function (q, P) { return G.distance(P.O, Q.inscrit(q.P).c) <= 4 ? 'juste' : 'place'; },
          etapes: function () { return [{ texte: 'Le centre du cercle inscrit est à égale distance des trois côtés : c’est le point commun aux trois bissectrices.' }]; },
          explication: function () { return 'Le cercle inscrit est tangent aux trois côtés du triangle.'; }
        },
        rayon: {
          vide: 'Il faut modifier le rayon du cercle !',
          consigne: function (q) { return 'Le centre O est bien placé. Modifie le rayon du cercle, avec le rond posé dessus, pour qu’il soit inscrit dans le triangle ' + Q.dire(q, 'ABC') + '.'; },
          mobile: function (q) {
            const k = Q.inscrit(q.P), T = Q.nomme(q, q.P);
            return Q.mobile({ etat: { r: q.depart }, but: { r: k.r }, mobiles: ['Z'], noms: { Z: 'le rond du cercle' },
              bouger: function (e, n, p) { return { r: Math.round(Math.max(15, Math.min(190, G.distance(p, k.c))) * 100) / 100 }; },
              points: function (e) { return Object.assign({}, T, { O: k.c, Z: [k.c[0] + e.r, k.c[1]] }); },
              dessin: function (P) { return { polygones: [Q.dire(q, 'ABC')], cercles: [[P.O, P.Z]], croix: ['O'], lettres: { Z: null } }; } });
          },
          jugerMobile: function (q, P, e) { const d = e.r - Q.inscrit(q.P).r; return Math.abs(d) <= 3 ? 'juste' : d < 0 ? 'petit' : 'grand'; },
          etapes: function (q) { return [{ texte: 'Le rayon du cercle inscrit est la distance de O à chaque côté : ' + Q.lu(Q.inscrit(q.P).r) + '.' }]; },
          explication: function () { return 'Le cercle inscrit est tangent aux trois côtés du triangle.'; }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.inscrit(), 'Le cercle inscrit dans un triangle est à l’intérieur du triangle et tangent à ses trois côtés : il touche chaque côté en un seul point.',
          ['Son centre est à égale distance des trois côtés : c’est le point commun aux trois bissectrices.', 'Son rayon est la distance de son centre à un côté : IH sur le dessin, avec (IH) perpendiculaire au côté.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
