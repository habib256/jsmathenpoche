/*
 * 6G6s5ex1.js — « Médiatrices d’un triangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const exo = {
      id: '6G6s5ex1',
      titre: 'Médiatrices d’un triangle',
      questions: 5,
      essais: 2,
      modules: ['nombres', 'rapporteur', 'instruments', 'exercices/communs/6G6construire', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer'],
      styles: ['instruments'],
      saisie: [],
      remarques: {
        vide: function (q) { return q.mobile ? 'Déplace les sommets du triangle avant de valider !' : 'Il faut tracer la médiatrice du segment !'; },
        aucune: 'Il faut tracer la médiatrice du segment ! Trace-la avec le crayon.', trop: 'Tu as tracé plusieurs droites : efface celles qui ne servent pas !', plat: 'Ton triangle est presque plat : écarte ses sommets !'
      },
      messages: Object.assign({ sommet: 'Faux ! Ton triangle est isocèle, mais pas en A.', isocele: 'Faux ! AB et AC n’ont pas la même longueur.', equilateral: 'Faux ! Les trois côtés n’ont pas la même longueur.' }, MEP.g6.messagesCompas),
      // Un seul triangle, quelconque, pour les trois premières questions.
      preparer: function (alea) {
        const geo = MEP.geo;
        for (;;) {
          const T = { A: [alea.entier(200, 520), alea.entier(70, 150)], B: [alea.entier(150, 330), alea.entier(270, 350)], C: [alea.entier(390, 570), alea.entier(270, 350)] };
          const c = [geo.distance(T.A, T.B), geo.distance(T.C, T.B), geo.distance(T.A, T.C)].sort(function (a, b) { return a - b; });
          const angles = [geo.angle(T.B, T.A, T.C), geo.angle(T.A, T.B, T.C), geo.angle(T.A, T.C, T.B)];
          const croisements = ['AB', 'CB', 'AC'].reduce(function (l, s) { return l.concat(MEP.g6.croiser({ a: T[s[0]], b: T[s[1]] }, 80)); }, []);
          if (c[0] > 150 && c[2] < 300 && c[1] - c[0] > 20 && c[2] - c[1] > 20 && Math.min.apply(null, angles) > 38 && Math.max.apply(null, angles) < 84 && croisements.every(function (p) { return p[0] > 12 && p[0] < 708 && p[1] > 12 && p[1] < 408; })) return T;
        }
      },
      tirer: function (numero, alea, partie) {
        const T = partie.serie, s = ['AB', 'CB', 'AC'][numero - 1];
        return s ? { T: T, rang: numero, a: T[s[0]], b: T[s[1]], noms: s.split('') } : { T: T, rang: numero, mobile: true };
      },
      solution: function () { return ''; },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        if (q.mobile) {
          const geo = MEP.geo, e = r.etat, ab = geo.distance(e.A, e.B), ac = geo.distance(e.A, e.C), bc = geo.distance(e.B, e.C), egal = function (x, y) { return Math.abs(x - y) <= 5; };
          if (Math.min(ab, ac, bc) < 40 || Math.min(geo.distanceDroite(e.A, e.B, e.C), geo.distanceDroite(e.B, e.A, e.C), geo.distanceDroite(e.C, e.A, e.B)) < 25) return 'plat';
          if (q.rang === 5) return egal(ab, ac) && egal(ab, bc) && egal(ac, bc) ? 'juste' : 'equilateral';
          return egal(ab, ac) ? 'juste' : egal(ab, bc) || egal(ac, bc) ? 'sommet' : 'isocele';
        }
        const n = r.objets.filter(function (o) { return o.type === 'droite'; }).length;
        return n === 0 ? 'aucune' : n > 1 ? 'trop' : MEP.g6.jugerCompas(q, r);
      },
      // Figure des deux dernières questions : les trois médiatrices suivent les sommets.
      mobile: function (q) {
        const but = q.rang === 5 ? { A: [360, 120], B: [270, 275.88], C: [450, 275.88] } : { A: [360, 120], B: [298.44, 289.14], C: [421.56, 289.14] };
        return {
          etat: q.T, but: but, mobiles: ['A', 'B', 'C'], points: function (e) { return e; },
          bouger: function (e, n, p) { return p[0] > 24 && p[0] < 696 && p[1] > 24 && p[1] < 396 ? Object.assign({}, e, { [n]: p.map(function (v) { return Math.round(v * 100) / 100; }) }) : null; },
          dessin: function (P) {
            return { polygones: ['ABC'], droites: [['A', 'B'], ['B', 'C'], ['A', 'C']].map(function (s) { const a = P[s[0]], b = P[s[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return [m, [m[0] - (b[1] - a[1]) - .01, m[1] + b[0] - a[0]]]; }) };
          }
        };
      },
      etapes: function (q) { return q.mobile ? [{ texte: 'Voici un triangle qui convient.' }] : MEP.g6.etapesCompas(q, 80); },
      figure: function (q, zone) {
        if (q.mobile) { const f = MEP.g3.deplacer(zone, exo.mobile(q)); return { lire: f.lire, corriger: function () { f.corriger(exo.etapes(q)); }, bloquer: f.bloquer }; }
        const T = q.T, geo = MEP.geo, c = [0, 1].map(function (i) { return (T.A[i] + T.B[i] + T.C[i]) / 3; });
        const objets = ['AB', 'CB', 'AC'].slice(0, q.rang - 1).map(function (s) { const k = MEP.g6.croiser({ a: T[s[0]], b: T[s[1]] }, 80); return { type: 'droite', a: k[0], b: k[1] }; })
          .concat(['AB', 'CB', 'AC'].map(function (s) { return { type: 'segment', a: T[s[0]], b: T[s[1]] }; }), 'ABC'.split('').map(function (n) { const l = geo.polaire([0, 0], 22, geo.cap(c, T[n])); return { type: 'point', p: T[n], nom: n, lettre: l.map(Math.round) }; }));
        const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'compas'], modes: ['droite'], objets: objets });
        return { lire: function () { return plan.lire(); }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      consigne: function (q) {
        if (q.mobile) return 'Déplace les sommets du triangle ABC pour qu’il soit ' + (q.rang === 5 ? 'équilatéral' : 'isocèle en A') + '. Les droites en pointillés sont les médiatrices de ses côtés.';
        return 'Avec le compas, trace la médiatrice du segment [' + q.noms.join('') + '].' + (q.rang > 1 ? ' Les médiatrices déjà tracées restent sur la figure.' : ' Laisse tes arcs : ils montrent ta construction.');
      },
      explication: function (q) {
        return { 3: 'Les trois médiatrices d’un triangle se coupent en un même point.', 4: 'Dans un triangle isocèle en A, la médiatrice de [BC] passe par A.', 5: 'Dans un triangle équilatéral, chaque médiatrice passe par un sommet.' }[q.rang] || 'Deux points équidistants des extrémités suffisent pour tracer la médiatrice.';
      },
      aide: function (zone) {
        MEP.g6.aideCompas(zone);
        zone.append(MEP.html('p', {}, 'Pour les triangles : un triangle EFG est isocèle en G si G est à la même distance de E et de F. Alors G est sur la médiatrice de [EF]. Dans un triangle équilatéral, c’est vrai pour les trois sommets.'));
      }
    };
    return Object.assign(exo, exo);
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
