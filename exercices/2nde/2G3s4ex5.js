/*
 * 2G3s4ex5.js — « Vecteurs de même origine »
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
    return S.placer({
      id: '2G3s4ex5',
      titre: 'Vecteurs de même origine',
      tirer: function (numero, alea) {
        const compas = numero > 6, max = compas ? 10.5 : 13;
        const t = S.jusque(function () {
          const p = [0, 1, 2].map(function () { return [alea.entier(2, 21), alea.entier(1, 8)]; }), A = p[0], B = p[1], C = p[2];
          const bon = function (a, b) { const d = S.distance(a, b); return d >= 4 && d <= max && a[0] !== b[0] && a[1] !== b[1]; };
          if (!bon(A, B) || !bon(A, C) || !bon(B, C)) return null;
          if (numero === 4) { B[1] = C[1] = A[1]; if (Math.abs(B[0] - C[0]) < 3 || Math.abs(A[0] - B[0]) < 3 || Math.abs(A[0] - C[0]) < 3) return null; }
          else if (S.ecart(C, A, B) < 1 || compas && !S.reportable(A, B, C)) return null;
          const D = S.plus(B, S.vers(A, C));
          return S.dans(D, 1, 22, 2, 9) && S.loin(D, A) && [B, C].every(function (m) { return S.distance(m, D) >= 2; }) && { A: A, B: B, C: C, D: D };
        });
        Object.keys(t).forEach(function (n) { t[n] = S.plus(t[n], [0, 1]); });
        return Object.assign(t, { numero: numero, grille: !compas, fleches: numero <= 4 || numero === 7 || numero === 8, l: V.lettres(alea, 4) });
      },
      nom: function (q) { return q.l[3]; },
      but: function (q) { return q.D; },
      donnees: function (q) { const P = {}; P[q.l[0]] = q.A; P[q.l[1]] = q.B; P[q.l[2]] = q.C; return { points: P, vecteurs: q.fleches ? [{ de: q.A, vers: q.B }, { de: q.A, vers: q.C }] : [] }; },
      fin: function (q) { return (q.fleches ? [] : [[q.A, q.B, null, S.COULEURS[0]], [q.A, q.C, null, S.COULEURS[1]]]).concat([[q.B, q.D, null, S.COULEURS[1]], [q.C, q.D, null, S.COULEURS[0]], [q.A, q.D]]); },
      confusions: function (q) { return q.numero === 4 ? {} : { ordre: [S.plus(q.C, S.vers(q.B, q.A)), S.plus(q.B, S.vers(q.C, q.A))] }; },
      messages: {
        faux: 'Faux !',
        ordre: function (q) { return 'Faux ! ' + q.l[3] + ' doit être le sommet opposé à ' + q.l[0] + ' dans le parallélogramme.'; },
      },
      consigne: function (q) {
        const v = function (i, j) { return 'vec(' + q.l[i] + q.l[j] + ')'; }, somme = v(0, 1) + '+' + v(0, 2);
        return V.ps(['Place le point ' + q.l[3] + ' tel que $' + (q.numero % 2 ? somme + ' = ' + v(0, 3) : v(0, 3) + ' = ' + somme) + '$.'].concat(q.grille ? [] : ['Utilise le compas.']));
      },
      explication: function (q) {
        const n = function (t) { return V.n(q, t); }, l = [n('On remplace $vec(13)$ par un vecteur égal qui part de 2 : $vec(24) = vec(13)$. Alors $vec(12)+vec(13) = vec(12)+vec(24) = vec(14)$.') + (q.numero === 4 ? '' : n(' Le quadrilatère 1243 est un parallélogramme.'))];
        if (q.grille) l.push(n('Le chemin de 1 vers 3 est : ') + S.chemin(S.vers(q.A, q.C)) + n('. On fait le même chemin à partir de 2.'));
        return V.ps(l);
      },
      etapes: function (q) {
        const n = function (t) { return V.n(q, t); }, fin = { type: 'point', p: S.xy(q.D), nom: q.l[3] };
        if (q.grille) return [{ texte: n('À partir de 2, on fait le même chemin que de 1 vers 3 : ') + S.chemin(S.vers(q.A, q.C)) + '.', objets: [fin] }];
        return S.reporter(q.A, q.B, q.C, { long: n('l’écartement 12'), D: q.l[2], Q: q.l[1], cote: n('l’écartement 13') })
          .concat({ texte: n('Les arcs se coupent en 4 : 1243 est un parallélogramme.'), objets: [fin] });
      },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [60, 100], S: [190, 25], U: [170, 160], T: [300, 85] }, taille: [390, 185], fleches: ['RS', 'RU', 'RT'], teintes: [0, 1, 2], tirets: ['ST', 'UT'], titre: 'Parallélogramme RSTU et sa diagonale RT' });
        V.dire(zone, 'Règle du parallélogramme : si $vec(RS)+vec(RU) = vec(RT)$, alors RSTU est un parallélogramme. La somme de deux vecteurs de même origine est portée par la diagonale qui part de cette origine.');
        V.puces(zone, ['Sur un quadrillage : à partir de S, on fait le même chemin que de R vers U.', 'Au compas : un arc de centre S et d’écartement RU, un arc de centre U et d’écartement RS.', 'Si R, S et U sont alignés, il n’y a plus de parallélogramme, mais $vec(ST) = vec(RU)$ reste vrai.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
