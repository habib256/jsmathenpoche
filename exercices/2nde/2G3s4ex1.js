/*
 * 2G3s4ex1.js — « Image d’un point »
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
    const S = MEP.sommes2G3, V = MEP.vecteurs2G3;
    const vecteur = function (q) { return q.genre === 'u' ? 'u' : q.l[0] + q.l[1]; }, depart = function (q) { return q.genre === 'B' ? q.l[1] : q.l[2]; };
    const du = function (q) { return S.vers(q.A, q.B); };
    return S.placer({
      id: '2G3s4ex1',
      titre: 'Image d’un point',
      tirer: function (numero, alea) {
        const compas = numero > 5, genre = numero % 5 === 0 ? 'B' : numero % 5 < 3 ? 'u' : 'AB', dedans = function (p) { return S.dans(p, 1, 20, 1, 5); };
        const t = S.jusque(function () {
          const A = [alea.entier(2, 21), alea.entier(2, 6)], B = [alea.entier(2, 21), alea.entier(2, 6)], d = S.vers(A, B), C = genre === 'B' ? B : [alea.entier(2, 21), alea.entier(0, 4)], D = S.plus(C, d);
          if (!S.loin(A, B) || !dedans(D) || !S.loin(D, B) || !S.loin(D, A) || S.distance(A, B) > (compas ? 10.5 : 12)) return null;
          if (genre !== 'B' && (!dedans(C) || !S.loin(A, C) || !S.loin(B, C, 3) || S.distance(A, C) > (compas ? 10.5 : 12))) return null;
          return (!compas || genre === 'B' || S.reportable(A, B, C)) && { A: A, B: B, C: C, D: D };
        });
        Object.keys(t).forEach(function (n) { t[n] = S.plus(t[n], [1, 2]); });
        return Object.assign(t, { numero: numero, grille: !compas, genre: genre, l: V.lettres(alea, 4) });
      },
      nom: function (q) { return q.l[3]; },
      but: function (q) { return q.D; },
      donnees: function (q) {
        const P = {};
        if (q.genre !== 'u') { P[q.l[0]] = q.A; P[q.l[1]] = q.B; }
        if (q.genre !== 'B') P[q.l[2]] = q.C;
        return { points: P, vecteurs: q.genre === 'u' ? [{ nom: 'u', de: q.A, vers: q.B }] : [] };
      },
      fin: function (q) { return (q.genre === 'u' ? [] : [[q.A, q.B]]).concat([[q.C, q.D]]); },
      confusions: function (q) { return q.genre === 'B' ? { sur: [q.A] } : { sens: [S.plus(q.C, du(q), -1)] }; },
      messages: { faux: 'Faux !', sens: 'Faux ! Attention au sens du vecteur !', sur: 'Faux ! Tu es revenu au point de départ : attention au sens du vecteur !' },
      consigne: function (q) { return V.ps(['Place le point ' + q.l[3] + ', image du point ' + depart(q) + ' dans la translation de vecteur $vec(' + vecteur(q) + ')$.'].concat(q.grille ? [] : [q.genre === 'B' ? 'Utilise la règle et le compas.' : 'Utilise le compas.'])); },
      explication: function (q) {
        const d = depart(q), D = q.l[3], l = ['Le point ' + D + ' est l’image de ' + d + ' : cela veut dire que $vec(' + d + D + ') = vec(' + vecteur(q) + ')$.'];
        if (q.genre === 'AB') l[0] += ' Donc ' + q.l[0] + q.l[1] + D + q.l[2] + ' est un parallélogramme.';
        if (q.genre === 'B') l[0] += ' Donc ' + q.l[1] + ' est le milieu de [' + q.l[0] + D + '].';
        if (q.grille) l.push('Le chemin du vecteur $vec(' + vecteur(q) + ')$ est : ' + S.chemin(du(q)) + '. On fait le même chemin à partir de ' + d + '.');
        return V.ps(l);
      },
      etapes: function (q) {
        const D = q.l[3], fin = { type: 'point', p: S.xy(q.D), nom: D }, geo = MEP.geo;
        if (q.grille) return [{ texte: 'À partir de ' + depart(q) + ' : ' + S.chemin(du(q)) + '.', objets: [fin] }];
        if (q.genre === 'B') {
          const A = S.xy(q.A), B = S.xy(q.B), cap = geo.cap(A, B), r = geo.distance(A, B);
          return [
            { texte: 'La règle passe par ' + q.l[0] + ' et ' + q.l[1] + ' : on trace la droite.', instruments: { regle: { x: A[0], y: A[1], rotation: cap } }, objets: [{ type: 'droite', a: A, b: B, bord: 'regle' }] },
            { texte: 'Le compas prend l’écartement ' + q.l[0] + q.l[1] + '.', instruments: { compas: { x: A[0], y: A[1], ecart: r, rotation: cap } } },
            { texte: 'On le reporte à partir de ' + q.l[1] + ', dans le même sens.', instruments: { compas: { x: B[0], y: B[1], ecart: r, rotation: cap - 13 } }, objets: [{ type: 'arc', centre: B, rayon: r, depart: cap - 13, balayage: 26 }] },
            { texte: 'Le point ' + D + ' est à l’intersection de l’arc et de la droite.', objets: [fin] }
          ];
        }
        const u = q.genre === 'u';
        return S.reporter(q.A, q.B, q.C, { long: u ? 'la longueur du vecteur u' : 'l’écartement ' + q.l[0] + q.l[1], D: q.l[2], Q: u ? 'l’extrémité du vecteur u' : q.l[1], cote: u ? 'l’écartement entre l’origine du vecteur u et ' + q.l[2] : 'l’écartement ' + q.l[0] + q.l[2] })
          .concat({ texte: 'Le point ' + D + ' est à l’intersection des deux arcs.', objets: [fin] });
      },
      aide: function (zone) {
        V.dire(zone, 'Dans la translation de vecteur $vec(RS)$, le point U a pour image T si $vec(UT) = vec(RS)$, c’est-à-dire si RSTU est un parallélogramme.');
        S.aideCompas(zone);
        S.aideCarreaux(zone);
        V.dire(zone, 'Si U est le point S lui-même, son image est sur la droite (RS), de l’autre côté de S et à la même distance.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
