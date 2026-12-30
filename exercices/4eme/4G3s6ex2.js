/*
 * 4G3s6ex2.js — « Cercles exinscrits »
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
  const loin = function (a, b) { return [2 * b[0] - a[0], 2 * b[1] - a[1]]; }; // point du prolongement de [ab] au-delà de b
  const figure = function (q) { // les trois droites et les sommets
    const G = MEP.g3, P = q.P, c = G.centre([P.A, P.B, P.C]);
    return [G.droite(P.A, P.B), G.droite(P.B, P.C), G.droite(P.A, P.C)].concat('ABC'.split('').map(function (n) { const v = MEP.direction(c, P[n]); return { type: 'point', p: P[n], nom: q.n[n], lettre: MEP.q3.polaire([0, 0], 26, v) }; }));
  };
  const exterieures = function (q, s) { // bissectrices des angles extérieurs, de chaque côté du côté opposé à s
    const Q = MEP.q3, P = q.P, t = 'ABC'.replace(s, '').split('');
    return [].concat.apply([], t.map(function (n, i) { return Q.etapesBissectrice(P[n], P[t[1 - i]], loin(P[s], P[n]), 'Bissectrice extérieure en ' + q.n[n], 'droite', 45, i === 1); }));
  };
  const finir = function (q, s) {
    const Q = MEP.q3, P = q.P, k = Q.exinscrit(P, s), t = 'ABC'.replace(s, '');
    return [Q.etapePied(k.c, P[t[0]], P[t[1]], 'Le rayon est la distance du centre à la droite (' + Q.dire(q, t) + ') : l’équerre donne le point de contact.'), Q.etapeCercle(k.c, Q.pied(k.c, P[t[0]], P[t[1]]), 'On trace le cercle : il est tangent aux trois droites.')];
  };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s6ex2',
      titre: 'Cercles exinscrits',
      questions: 5,
      codes: ['une', 'deux', 'centre', 'rayon'],
      messages: { meme: 'Faux ! C’est le cercle de la question précédente : il y en a d’autres.', inscrit: 'Faux ! C’est le cercle inscrit, à l’intérieur du triangle.' },
      preparer: function (alea) { return { P: Q.triangleExinscrit(alea), n: Q.nommer('ABC', Q.noms(alea, 3)) }; }, // même triangle pour les trois premières questions
      tirer: function (numero, alea, partie) {
        const f = numero < 4 ? partie.serie : { P: Q.triangleExinscrit(alea), n: Q.nommer('ABC', Q.noms(alea, 3)) };
        return { genre: ['bissectrices', 'premier', 'autre', 'autre', 'autre'][numero - 1], P: f.P, n: f.n, sommets: numero === 3 ? ['B', 'C'] : ['A', 'B', 'C'], second: numero === 3 };
      },
      genres: {
        bissectrices: {
          consigne: function (q) { return 'Deux angles extérieurs du triangle ' + Q.dire(q, 'ABC') + ' sont marqués. Trace leurs bissectrices : on les appelle bissectrices extérieures. Seules les deux dernières droites tracées comptent.'; },
          plan: function (q) { const P = q.P; return { objets: figure(q).concat(Q.arcAngle(P.B, P.C, loin(P.A, P.B), 20), Q.arcAngle(P.C, P.B, loin(P.A, P.C), 20), Q.arcAngle(P.C, P.B, loin(P.A, P.C), 25)) }; },
          cible: function (q) { const J = Q.exinscrit(q.P, 'A').c; return { droites: [[q.P.B, J], [q.P.C, J]], n: 2 }; },
          etapes: function (q) { return exterieures(q, 'A'); },
          explication: function (q) { return 'Ces deux bissectrices se coupent en un point situé à égale distance des droites (' + Q.dire(q, 'AB') + '), (' + Q.dire(q, 'AC') + ') et (' + Q.dire(q, 'BC') + ').'; }
        },
        premier: {
          consigne: function (q) { return 'Les deux bissectrices extérieures se coupent en J. Trace le cercle de centre J tangent aux droites (' + Q.dire(q, 'AB') + '), (' + Q.dire(q, 'AC') + ') et (' + Q.dire(q, 'BC') + '). On l’appelle cercle exinscrit au triangle. ' + Q.DERNIER; },
          plan: function (q) { const J = Q.exinscrit(q.P, 'A').c; return { outils: ['crayon', 'gomme', 'equerre', 'compas'], modes: ['droite', 'segment'], objets: figure(q).concat(G.droite(q.P.B, J), G.droite(q.P.C, J), Q.point(J, 'J', q.P.A)) }; },
          cible: function (q) { return { cercles: [Q.exinscrit(q.P, 'A')] }; },
          etapes: function (q) { return finir(q, 'A'); },
          explication: function () { return 'Le point J est à égale distance des trois droites : le cercle est tangent à ces trois droites.'; }
        },
        autre: {
          consigne: function (q) { return (q.second ? 'Trace un deuxième cercle exinscrit au triangle ' + Q.dire(q, 'ABC') + ', différent de celui de la question précédente.' : 'Trace un cercle exinscrit au triangle ' + Q.dire(q, 'ABC') + ', au choix.') + ' ' + Q.DERNIER; },
          plan: function (q) { return { outils: ['crayon', 'gomme', 'equerre', 'compas'], modes: ['droite', 'segment'], objets: figure(q) }; },
          cible: function (q) { return { cercles: q.sommets.map(function (s) { return Q.exinscrit(q.P, s); }) }; },
          verifier: function (q, r) {
            const c = Q.juger(r, { cercles: q.sommets.map(function (s) { return Q.exinscrit(q.P, s); }) });
            if (c !== 'centre') return c;
            if (q.second && Q.juger(r, { cercles: [Q.exinscrit(q.P, 'A')] }) === 'juste') return 'meme';
            return Q.juger(r, { cercles: [Q.inscrit(q.P)] }) === 'juste' ? 'inscrit' : c;
          },
          etapes: function (q) { const s = q.sommets[0]; return exterieures(q, s).concat(finir(q, s)); },
          explication: function () { return 'Un triangle a trois cercles exinscrits. Le centre de chacun est à l’intersection de deux bissectrices extérieures.'; }
        }
      },
      aide: function (zone) {
        const s = MEP.svg('svg', { viewBox: '0 0 420 230', 'class': 'schema', role: 'img', 'aria-label': 'Un cercle exinscrit au triangle EFG touche le côté [FG] et les prolongements des deux autres côtés' }), P = { E: [40, 115], F: [165, 60], G: [150, 170] }, k = Q.exinscrit({ A: P.E, B: P.F, C: P.G }, 'A');
        const prolonge = function (a, b, t) { MEP.svg('path', { 'class': 'trait', d: 'M' + a.join(' ') + 'L' + [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])].join(' ') }, s); };
        prolonge(P.E, P.F, 2.6); prolonge(P.E, P.G, 2.9); prolonge(P.F, P.G, 1.4); prolonge(P.G, P.F, 1.4);
        ['F', 'G'].forEach(function (n) { MEP.svg('path', { 'class': 'axe', d: 'M' + P[n].join(' ') + 'L' + [P[n][0] + 1.3 * (k.c[0] - P[n][0]), P[n][1] + 1.3 * (k.c[1] - P[n][1])].join(' ') }, s); });
        MEP.svg('circle', { 'class': 'arc', cx: k.c[0].toFixed(1), cy: k.c[1].toFixed(1), r: k.r.toFixed(1) }, s);
        MEP.croix(k.c[0], k.c[1], s);
        [['E', -16, 0], ['F', -10, -16], ['G', -18, 8]].forEach(function (l) { MEP.lettre(P[l[0]][0] + l[1], P[l[0]][1] + l[2], l[0], s); });
        MEP.lettre(k.c[0] + 4, k.c[1] - 20, 'J', s);
        Q.aide(zone, s, 'Un cercle exinscrit à un triangle est à l’extérieur du triangle. Il est tangent à un côté et aux prolongements des deux autres côtés.',
          ['Trace les bissectrices de deux angles extérieurs, de part et d’autre d’un même côté. Elles se coupent en J.', 'Avec l’équerre, trace la perpendiculaire à un côté passant par J : elle donne le point de contact.', 'Trace le cercle de centre J qui passe par ce point.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
