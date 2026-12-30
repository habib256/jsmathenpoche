/*
 * 2G3s1ex2.js — « Image d’un point »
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
    const V = MEP.vecteurs2G3, G = MEP.g3, PAS = 30, TOL = 8;
    const plus = function (p, u, k) { return [p[0] + (k || 1) * u[0], p[1] + (k || 1) * u[1]]; };
    const carreaux = function (n, un, deux) { n = Math.round(n / PAS); return n ? Math.abs(n) + ' carreau' + (Math.abs(n) > 1 ? 'x' : '') + ' vers ' + (n > 0 ? un : deux) : ''; };
    const exo = G.construire({
      id: '2G3s1ex2',
      titre: 'Image d’un point',
      modules: ['nombres', 'instruments', 'formules', 'formules-reponses', 'exercices/communs/6G2figures', 'exercices/communs/6G2tracer', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', V.COMMUN],
      remarques: { vide: function (q) { return 'Il faut placer le point ' + (q ? q.l[3] : 'demandé') + ' !'; } },
      messages: {
        sens: function (q) { return 'Faux ! La translation se fait dans le sens de ' + q.l[0] + ' vers ' + q.l[1] + ', pas le contraire !'; },
        arcs: 'Le point est bien placé, mais tes arcs de cercle sont mal tracés ou il en manque !',
        croisement: function (q) { return 'Faux ! Les deux arcs se coupent en deux points : ' + q.l[0] + q.l[1] + q.l[3] + q.l[2] + ' doit être un parallélogramme.'; },
        faux: 'Faux !'
      },
      // Q1 à 3 : sur un quadrillage (vecteur horizontal, vertical, oblique) ; Q4 et 5 : sur feuille blanche, au compas (horizontal ou vertical, puis oblique)
      tirer: function (numero, alea) {
        const q = { numero: numero, l: V.lettres(alea, 4), grille: numero < 4 };
        const signe = function (a, b) { return alea.signe() * alea.entier(a, b); }, dedans = function (l, m) { return l.every(function (p) { return p[0] >= m && p[0] <= 720 - m && p[1] >= m && p[1] <= 420 - m; }); };
        for (;;) {
          let u, A, C;
          if (q.grille) {
            u = [numero === 2 ? 0 : PAS * signe(3, 8), numero === 1 ? 0 : PAS * signe(2, 4)];
            A = [PAS * alea.entier(2, 22), PAS * alea.entier(2, 12)];
            C = [PAS * alea.entier(2, 22), PAS * alea.entier(2, 12)];
            if (A[0] === C[0] || A[1] === C[1]) continue;
          } else {
            const couche = alea.entier(0, 1);
            u = numero === 5 ? [signe(60, 190), signe(50, 150)] : couche ? [signe(120, 220), 0] : [0, signe(110, 170)];
            A = [alea.entier(60, 660), alea.entier(60, 360)];
            C = [alea.entier(60, 660), alea.entier(60, 360)];
          }
          const B = plus(A, u), D = plus(C, u), E = plus(C, u, -1), w = [C[0] - A[0], C[1] - A[1]], long = Math.hypot(u[0], u[1]), autre = Math.hypot(w[0], w[1]), aire = Math.abs(u[0] * w[1] - u[1] * w[0]);
          if (!dedans([A, B, C, D, E], q.grille ? 60 : 55) || aire < 0.45 * long * autre) continue;
          if (!q.grille && (long < 110 || long > 260 || autre < 110 || autre > 260 || Math.abs(long - autre) < 25)) continue;
          const l = [A, B, C, D, E];
          if (l.some(function (p, i) { return l.some(function (r, j) { return i < j && G.distance(p, r) < 55; }); })) continue;
          q.P = [A, B, C, D];
          return q;
        }
      },
      places: function (q) { const P = {}; q.l.forEach(function (n, i) { P[n] = q.P[i]; }); return P; },
      plan: function (q) {
        const objets = G.donnes(exo.places(q), q.l.slice(0, 3), G.centre(q.P));
        return q.grille ? { outils: ['crayon', 'gomme'], modes: ['point'], noms: [q.l[3]], actif: 'crayon', objets: objets } : { outils: ['crayon', 'gomme', 'regle', 'compas'], modes: ['point', 'segment', 'droite'], noms: [q.l[3]], objets: objets };
      },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, exo.plan(q));
        if (q.grille) {
          const calque = plan.svg.querySelector('.calque-donnees'), g = MEP.svg('g', { 'aria-hidden': 'true' });
          V.quadrille(24, 14, PAS, q.numero === 3)(g);
          calque.parentNode.insertBefore(g, calque);
        }
        return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      verifier: function (q, r) {
        const A = q.P[0], B = q.P[1], C = q.P[2], D = q.P[3], X = r && r.gestes && G.place(r, q.l[3]);
        if (!X) return 'vide';
        const pres = function (p) { return G.distance(X, p) <= TOL; };
        if (pres(plus(C, [B[0] - A[0], B[1] - A[1]], -1))) return 'sens';
        if (!pres(D)) { // l'autre croisement des deux arcs : le symétrique de D par rapport à (BC)
          const d = [C[0] - B[0], C[1] - B[1]], k = ((D[0] - B[0]) * d[0] + (D[1] - B[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
          return !q.grille && pres([2 * (B[0] + k * d[0]) - D[0], 2 * (B[1] + k * d[1]) - D[1]]) ? 'croisement' : 'faux';
        }
        const arc = function (centre, rayon) { return r.objets.some(function (o) { return o.type === 'arc' && G.distance(o.centre, centre) <= 5 && Math.abs(o.rayon - rayon) <= 5; }); };
        return q.grille || arc(B, G.distance(A, C)) && arc(C, G.distance(A, B)) ? 'juste' : 'arcs';
      },
      etapes: function (q) {
        const n = q.l, A = q.P[0], B = q.P[1], C = q.P[2], D = q.P[3], point = G.point(D, n[3]), tour = [G.seg(A, B), G.seg(B, D), G.seg(D, C), G.seg(C, A)], nom = n[0] + n[1] + n[3] + n[2];
        if (q.grille) return [{ texte: 'À partir de ' + n[2] + ', on fait le même déplacement que de ' + n[0] + ' à ' + n[1] + '.', objets: [point] }, { texte: nom + ' est un parallélogramme.', objets: tour }];
        return [{ texte: 'On prend l’écartement ' + n[0] + n[2] + ' avec le compas.', instruments: { compas: G.compas(A, C) } }, { texte: 'Pointe en ' + n[1] + ', on trace un arc.', instruments: { compas: G.compas(B, D) }, objets: [G.arc(B, D)] },
          { texte: 'On prend l’écartement ' + n[0] + n[1] + '.', instruments: { compas: G.compas(A, B) } }, { texte: 'Pointe en ' + n[2] + ', on trace un arc.', instruments: { compas: G.compas(C, D) }, objets: [G.arc(C, D)] },
          { texte: 'Les deux arcs se coupent en ' + n[3] + '.', objets: [point] }, { texte: nom + ' est un parallélogramme.', objets: tour }];
      },
      consigne: function (q) {
        const n = q.l, t = [V.p('Place le point ' + n[3] + ', image du point ' + n[2] + ' dans la translation qui transforme ' + n[0] + ' en ' + n[1] + '.')];
        return q.grille ? t : t.concat(V.p('Utilise le compas et laisse visibles les deux arcs de cercle qui se coupent en ' + n[3] + '.'));
      },
      explication: function (q) {
        const n = q.l, nom = n[0] + n[1] + n[3] + n[2], u = [q.P[1][0] - q.P[0][0], q.P[1][1] - q.P[0][1]];
        return q.grille ? 'De ' + n[0] + ' à ' + n[1] + ', on avance de ' + [carreaux(u[0], 'la droite', 'la gauche'), carreaux(u[1], 'le bas', 'le haut')].filter(Boolean).join(' et ') + '. On fait le même déplacement à partir de ' + n[2] + ' : ' + nom + ' est un parallélogramme.'
          : nom + ' doit être un parallélogramme : ' + n[1] + n[3] + ' = ' + n[0] + n[2] + ' et ' + n[2] + n[3] + ' = ' + n[0] + n[1] + '. On trace un arc de centre ' + n[1] + ' et de rayon ' + n[0] + n[2] + ', puis un arc de centre ' + n[2] + ' et de rayon ' + n[0] + n[1] + '.';
      },
      aide: function (zone) {
        V.aideDessin(zone, { fleches: ['RS', 'UT'], titre: 'Parallélogramme RSTU, flèches de R vers S et de U vers T' });
        G.liseAide(zone, 'T est l’image de U dans la translation qui transforme R en S : RSTU est un parallélogramme.', ['Sur un quadrillage : compte les carreaux pour aller de R à S, puis fais le même déplacement à partir de U.', 'Au compas : dans un parallélogramme, les côtés opposés ont la même longueur. Donc ST = RU et UT = RS : cela donne deux arcs, l’un de centre S, l’autre de centre U.', 'Les deux arcs se coupent en deux points : garde celui qui donne un parallélogramme, dans le bon sens.'], G.PRATIQUE);
      }
    });
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '2G3s1vecteurs'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/2G3s1vecteurs.js
