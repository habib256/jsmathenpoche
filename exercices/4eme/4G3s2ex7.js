/*
 * 4G3s2ex7.js — « Placer à distance »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas', 'exercices/communs/4G3distances'];
  const ligne = function (q) { return [q.p, q.cap, '(d)']; };
  const bouger = function (q) { return 'Le point ' + q.n.A + ' doit être déplacé !'; };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s2ex7',
      titre: 'Placer à distance',
      questions: 10,
      codes: ['une', 'deux'],
      modules: Q.modules.concat('exercices/communs/4G3distances'),

      remarques: { absent: function (q) { return 'Il faut placer le point ' + q.n.A + ' ! Marque-le avec le crayon, en mode « Point ».'; } },
      tirer: function (numero, alea) {
        const n = { A: alea.un('ABCEFGKLMN'.split('')) }, d = alea.entier(20, 45);
        if (numero === 5) {
          for (;;) {
            const cap = alea.entier(0, 179), e = alea.entier(55, 125), I = [360 + alea.entier(-60, 60), 210 + alea.entier(-20, 20)], k = 3 * d / Math.sin(e * Math.PI / 180), q = { genre: 'sur', n: n, d: d, I: I, cap: cap, cap2: cap + e };
            q.sol = [Q.polaire(I, k, q.cap2), Q.polaire(I, -k, q.cap2)];
            q.depart = Q.polaire(I, alea.signe() * (k + alea.signe() * alea.entier(29, 45)), q.cap2);
            q.rond = Q.polaire(I, alea.signe() * 110, cap);
            q.k = alea.signe() * Math.round(d / 2);
            if (G.dedans(q.sol.concat([q.depart, Q.polaire(q.rond, 3 * d, cap + 90), Q.polaire(q.rond, -3 * d, cap + 90)]), 32)) return q;
          }
        }
        const deux = numero > 7 || numero < 5, droit = numero === 3, l = Q.tirerDroite(alea, d, '(d)', deux);
        if (droit) { l[1] = alea.un([0, 90]); l[0] = [360, 210]; }
        const q = { genre: numero < 3 ? 'placer' : numero < 5 ? 'marquer' : 'parallele', n: n, d: d, p: l[0], cap: l[1] };
        if (numero < 3) {
          do q.depart = [alea.entier(70, 650), alea.entier(60, 360)]; while (Math.abs(Q.ecart(q.depart, l[0], Q.surLigne(l)[1]) - 3 * d) < 20 || Q.ecart(q.depart, l[0], Q.surLigne(l)[1]) < 30);
        }
        if (q.genre === 'parallele') { q.cotes = numero < 8 ? [alea.signe()] : [1, -1]; q.donne = numero < 8; q.n2 = numero === 10; if (q.donne) q.cotes[0] = 1; }
        return q;
      },
      genres: {
        placer: {
          vide: bouger,
          consigne: function (q) { return 'Place le point ' + q.n.A + ' à ' + Q.cm(q.d) + ' de la droite (d).'; },
          mobile: function (q) {
            const a = q.n.A, e = {}, b = { fini: true }, l = ligne(q);
            e[a] = q.depart; b[a] = Q.parallele(l, q.d)[0];
            return Q.mobile({ etat: e, but: b, mobiles: [a], bouger: Q.bougerDans(24),
              points: function (x) { const P = {}; P[a] = x[a]; if (x.fini) { P.s = Q.parallele(l, q.d)[0]; P.t = Q.parallele(l, -q.d)[0]; } return P; },
              lignes: function (P) { return Q.etiqueter([l], [P[a]]).concat(P.s ? [[P.s, q.cap], [P.t, q.cap]] : []); },
              ecarts: function () { return [[a, l[0], Q.surLigne(l)[1], false]]; },
              mesures: function (P) { return [Q.direEcart(a, P[a], l)]; },
              dessin: function () { return { croix: [a], lettres: { s: null, t: null } }; } });
          },
          jugerMobile: function (q, P) { return Math.abs(Q.ecart(P[q.n.A], q.p, Q.surLigne(ligne(q))[1]) - 3 * q.d) <= 1.5 ? 'juste' : 'faux'; },
          etapes: function (q) { return [{ texte: 'Tous les points situés à ' + Q.cm(q.d) + ' de (d) sont sur les deux droites parallèles à (d) qui apparaissent maintenant.' }]; },
          explication: function (q) { return 'La distance de ' + q.n.A + ' à (d) se lit sur la perpendiculaire à (d) qui passe par ' + q.n.A + '.'; }
        },
        marquer: {
          vide: function (q) { return 'Il faut placer le point ' + q.n.A + ' !'; },
          consigne: function (q) { return 'Place un point ' + q.n.A + ' à ' + Q.cm(q.d) + ' de la droite (d). Utilise l’équerre et la règle, puis marque ce point.'; },
          plan: function (q) { return Object.assign({}, Q.OUTILS_DISTANCE, { modes: ['point', 'droite', 'segment'], noms: [q.n.A], objets: Q.donneesDroites([ligne(q)], []) }); },
          point: function (q) { return Q.parallele(ligne(q), q.d)[0]; },
          nomPoint: function (q) { return q.n.A; },
          verifier: function (q, r) {
            if (!r.gestes) return 'vide';
            const p = G.place(r, q.n.A);
            return !p ? 'absent' : Math.abs(Q.ecart(p, q.p, Q.surLigne(ligne(q))[1]) - 3 * q.d) <= 4.5 ? 'juste' : 'faux';
          },
          etapes: function (q) { const e = Q.etapesParallele(ligne(q), q.d).slice(0, 2); e[1] = Object.assign({}, e[1], { texte: 'Sur cette perpendiculaire, on place ' + q.n.A + ' à ' + Q.cm(q.d) + ' de (d).', objets: [Q.point(Q.parallele(ligne(q), q.d)[0], q.n.A)] }); return e; },
          explication: function (q) { return 'Il y a beaucoup de réponses : tous les points des deux droites parallèles à (d), situées à ' + Q.cm(q.d) + ' de (d).'; }
        },
        sur: {
          vide: bouger,
          consigne: function (q) { return 'Place le point ' + q.n.A + ' sur (d2), à ' + Q.cm(q.d) + ' de (d1). Tu peux t’aider de la droite (d3), parallèle à (d1) : déplace-la avec son rond.'; },
          mobile: function (q) {
            const a = q.n.A, e = { k: q.k }, b = { k: q.d }, l1 = [q.I, q.cap, '(d1)'], l2 = [q.I, q.cap2, '(d2)'], u1 = Q.surLigne(l1), u2 = Q.surLigne(l2);
            e[a] = q.depart;
            b[a] = G.distance(Q.polaire(q.rond, 3 * q.d, q.cap + 90), q.sol[0]) && Math.abs(Q.ecart(q.sol[0], Q.polaire(q.rond, 3 * q.d, q.cap + 90), Q.polaire(q.rond, 3 * q.d, q.cap + 90).map(function (v, i) { return v + MEP.polaire(0, 0, 100, q.cap)[i]; }))) < 2 ? q.sol[0] : q.sol[1];
            return Q.mobile({ etat: e, but: b, mobiles: [a, 'x'], noms: { x: 'le rond de (d3)' },
              points: function (s) { const P = {}; P[a] = s[a]; P.x = Q.polaire(q.rond, 3 * s.k, q.cap + 90); return P; },
              bouger: function (s, n, p) {
                const r = Object.assign({}, s);
                if (n === a) {
                  const f = Q.fleche(p, s[a]), w = MEP.polaire(0, 0, 1, q.cap2);
                  r[a] = f ? Q.polaire(s[a], f[0] * w[0] + f[1] * w[1] > 0 ? 1 : -1, q.cap2) : Q.pied(p, u2[0], u2[1]);
                  return G.dedans([r[a]], 22) ? r : null;
                }
                const c = Q.polaire(q.rond, 3 * s.k, q.cap + 90), f = Q.fleche(p, c), w = MEP.polaire(0, 0, 1, q.cap + 90);
                r.k = f ? s.k + (f[0] * w[0] + f[1] * w[1] > 0 ? 1 : -1) : Math.round(((p[0] - q.rond[0]) * w[0] + (p[1] - q.rond[1]) * w[1]) / 3);
                return G.dedans([Q.polaire(q.rond, 3 * r.k, q.cap + 90)], 22) ? r : null;
              },
              lignes: function (P) { return Q.etiqueter([l1, l2, [P.x, q.cap, '(d3)']], [P[a], P.x]); },
              ecarts: function () { return [['x', u1[0], u1[1], false]]; },
              mesures: function (P) { return [Q.direEcart('(d3)', P.x, l1)]; },
              dessin: function () { return { croix: [a], lettres: { x: null } }; } });
          },
          jugerMobile: function (q, P) { const A = P[q.n.A]; return G.distance(A, q.depart) < 1 ? 'vide' : q.sol.some(function (s) { return G.distance(s, A) <= 4.5; }) ? 'juste' : 'faux'; },
          etapes: function (q) { return [{ texte: 'La droite (d3), à ' + Q.cm(q.d) + ' de (d1), coupe (d2) au point cherché. Un autre point convient, de l’autre côté de (d1).' }]; },
          explication: function (q) { return 'Le point ' + q.n.A + ' est à la fois sur (d2) et sur une parallèle à (d1) située à ' + Q.cm(q.d) + ' de (d1).'; }
        },
        parallele: {
          consigne: function (q) {
            const c = Q.cm(q.d);
            return q.donne ? 'Le point ' + q.n.A + ' est à ' + c + ' de la droite (d). Trace l’ensemble des points situés à ' + c + ' de la droite (d), du même côté que ' + q.n.A + '. ' + Q.SEULE :
              q.n2 ? 'Représente l’ensemble des points situés à ' + c + ' de la droite (d). Tu dois tracer deux droites : seules les deux dernières comptent.' : 'Trace une droite située à ' + c + ' de la droite (d). ' + Q.SEULE;
          },
          plan: function (q) { const l = ligne(q), A = Q.parallele(l, q.d)[0]; return Object.assign({}, Q.OUTILS_DISTANCE, { objets: Q.donneesDroites([l], q.donne ? [A] : []).concat(q.donne ? [{ type: 'point', p: A, nom: q.n.A, lettre: Q.polaire([0, 0], 23, q.cap + 90) }] : []) }); },
          cible: function (q) { return { droites: q.cotes.map(function (s) { return Q.parallele(ligne(q), s * q.d); }), n: q.n2 ? 2 : 1 }; },
          etapes: function (q) {
            const l = ligne(q), e = Q.etapesParallele(l, q.d, q.donne ? Q.parallele(l, q.d)[0] : null);
            return q.n2 ? e.concat({ texte: 'On recommence de l’autre côté de (d).' }, Q.etapesParallele(l, -q.d)) : e;
          },
          explication: function (q) { return q.donne ? 'Tous les points de cette droite sont à ' + Q.cm(q.d) + ' de (d), du côté de ' + q.n.A + '.' : 'Deux droites parallèles à (d) sont situées à ' + Q.cm(q.d) + ' de (d) : une de chaque côté.'; }
        }
      },
      aide: function (zone) {
        const s = MEP.svg('svg', { viewBox: '0 0 420 210', 'class': 'schema', role: 'img', 'aria-label': 'Deux droites (p) et (q), parallèles à (d), de chaque côté de (d), à 5 cm' }), P = { H: [170, 105], M: [170, 30], K: [250, 105], N: [170, 180] };
        [105, 30, 180].forEach(function (y, i) { MEP.svg('path', { 'class': i ? 'arc' : 'trait', d: 'M20 ' + y + 'L400 ' + y }, s); });
        G.dessiner(s, { points: P, segments: ['MN'], droits: ['MHK'], lettres: { M: [-14, -14], H: [-16, 18], K: null, N: null } });
        [['(d)', 90], ['(p)', 15], ['(q)', 165]].forEach(function (t) { G.ecrire([385, t[1]], t[0], s); });
        G.ecrire([206, 66], '5 cm', s); G.ecrire([206, 142], '5 cm', s);
        Q.aide(zone, s, 'Pour placer un point M à 5 cm d’une droite (d) :',
          ['Trace une perpendiculaire à (d). Elle coupe (d) en H.', 'Place M sur cette perpendiculaire, à 5 cm de H.', 'Tous les points situés à 5 cm de (d) forment deux droites parallèles à (d), une de chaque côté : (p) et (q).'], 'Cas particulier : un point placé à 0 cm de (d) est un point de (d).');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
