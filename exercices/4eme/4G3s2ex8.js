/*
 * 4G3s2ex8.js — « Placer à distance de deux droites parallèles »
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
  const lignes = function (q) { return [[q.p, q.cap, '(d1)'], [MEP.q3.polaire(q.p, 3 * q.e, q.cap + 90), q.cap, '(d2)']]; };
  const cote = function (q) { return q.cas === 'entre' ? q.a : q.a < q.b ? -q.a : q.a; }; // distance à (d1), comptée vers (d2)
  // Cas impossible : [distance la plus courte, sa droite, l'autre distance, l'autre droite].
  const proche = function (q) { return q.a <= q.b ? [q.a, '(d1)', q.b, '(d2)'] : [q.b, '(d2)', q.a, '(d1)']; };
  // Deux points de la droite solution ; cas impossible : un point de chacune des deux droites à la distance la plus courte.
  const solution = function (q) {
    const Q = MEP.q3, L = lignes(q);
    if (q.cas !== 'non') return Q.parallele(L[0], cote(q));
    const p = proche(q), l = p[1] === '(d1)' ? L[0] : L[1];
    return [Q.parallele(l, p[0])[0], Q.parallele(l, -p[0])[0]];
  };
  const reponse = function (q) { return q.cas === 'non' ? 'non' : 'oui'; };
  const commun = function () {
    const Q = MEP.q3;
    return {
      saisie: function () { return { type: 'champs', champs: { reponse: Q.liste(['oui', 'non'], 'Oui ou non') } }; },
      solution: reponse,
      explication: function (q) {
        const n = Q.nombre, s = 'La distance entre (d1) et (d2) est ' + Q.cm(q.e) + '. ', g = Math.max(q.a, q.b), p = Math.min(q.a, q.b);
        return s + (q.cas === 'entre' ? 'On a ' + n(q.a) + ' + ' + n(q.b) + ' = ' + n(q.e) + ' : le point est entre les deux droites.' : q.cas === 'dehors' ? 'On a ' + n(g) + ' − ' + n(p) + ' = ' + n(q.e) + ' : le point est à l’extérieur, du côté de ' + (q.a < q.b ? '(d1)' : '(d2)') + '.' :
          'Ni la somme ' + n(q.a) + ' + ' + n(q.b) + ' = ' + n(q.a + q.b) + ', ni la différence ' + n(g) + ' − ' + n(p) + ' = ' + n(g - p) + ' ne sont égales à cette distance : c’est impossible.');
      }
    };
  };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s2ex8',
      titre: 'Placer à distance de deux droites parallèles',
      questions: 10,
      essais: 1,
      modules: Q.modules.concat('exercices/communs/4G3distances'),

      messages: { trace: 'Faux ! On peut placer le point, mais ta droite n’est pas la bonne.' },
      remarques: { tracer: 'Il faut représenter tous les points solutions !' },
      preparer: function (alea) { // entre : du côté intérieur ; dehors : d'un côté ; non : impossible
        return alea.melange(['entre', 'entre', 'dehors', 'dehors', 'non']).concat(alea.melange(['entre', 'dehors', alea.un(['entre', 'dehors']), 'non', 'non']));
      },
      tirer: function (numero, alea, partie) {
        const cas = partie.serie[numero - 1];
        for (;;) {
          const cap = alea.entier(0, 179), q = { genre: numero < 6 ? 'possible' : 'tracer', cas: cas, cap: cap, n: { A: alea.un('ABCEFGKLMN'.split('')) }, e: alea.entier(28, 46), a: alea.entier(8, 60), b: alea.entier(8, 60) };
          const m = [360 + alea.entier(-40, 40), 210 + alea.entier(-15, 15)], h = alea.entier(-15, 15) * 3;
          if (cas === 'entre') { q.a = alea.entier(8, q.e - 8); q.b = q.e - q.a; }
          if (cas === 'dehors') { q.a = alea.entier(8, 30); q.b = q.a + q.e; if (alea.un([true, false])) { const t = q.a; q.a = q.b; q.b = t; } }
          if (cas === 'non' && [q.a + q.b - q.e, Math.abs(q.a - q.b) - q.e].some(function (v) { return Math.abs(v) < 6; })) continue;
          if (cas === 'non' && Math.min(q.a, q.b) > 30) continue;
          if (q.a === q.b) continue;
          q.p = Q.polaire(m, h - 1.5 * q.e, cap + 90); // (d1) ; (d2) est à q.e millimètres, dans le sens cap + 90
          if (!G.dedans([q.p, Q.polaire(q.p, 3 * q.e, cap + 90)].concat(cas === 'non' ? [] : solution(q)), 34)) continue;
          if (numero < 6) { q.depart = [alea.entier(80, 640), alea.entier(60, 360)]; if ([0, 1].some(function (i) { const u = Q.surLigne(lignes(q)[i]); return Q.ecart(q.depart, u[0], u[1]) < 24 || Math.abs(Q.ecart(q.depart, u[0], u[1]) - 3 * [q.a, q.b][i]) < 15; })) continue; }
          return q;
        }
      },
      genres: {
        possible: Object.assign({
          consigne: function (q, champ) { return ['Le point ' + q.n.A + ' est mobile. On mesure ses distances à (d1) et à (d2), qui sont parallèles. Peut-on placer ' + q.n.A + ' à ' + Q.cm(q.a) + ' de (d1) et à ' + Q.cm(q.b) + ' de (d2) ? ', champ('reponse')]; },
          mobile: function (q) {
            const a = q.n.A, e = {}, b = { fini: true }, L = lignes(q), s = solution(q);
            e[a] = q.depart; b[a] = s[0];
            return Q.mobile({ libre: true, etat: e, but: b, mobiles: [a], bouger: Q.bougerDans(24),
              points: function (x) { const P = {}; P[a] = x[a]; if (x.fini) { P.s = s[0]; if (s[1] && q.cas === 'non') P.t = s[1]; } return P; },
              lignes: function (P) { return Q.etiqueter(L, [P[a]]).concat(P.s ? [[P.s, q.cap]] : [], P.t ? [[P.t, q.cap]] : []); },
              ecarts: function () { return L.map(function (l) { const u = Q.surLigne(l); return [a, u[0], u[1], false]; }); },
              mesures: function (P) { return L.map(function (l) { return Q.direEcart(a, P[a], l); }); },
              dessin: function () { return { croix: [a], lettres: { s: null, t: null } }; } });
          },
          verifier: function (q, r) { return !r.texte ? 'vide' : r.texte === reponse(q) ? 'juste' : 'faux'; },
          ecrits: function (q) { return [[q.cas === 'non' ? 'oui' : 'non', 'faux'], ['', 'vide']]; },
          etapes: function (q) {
            return [{ texte: q.cas === 'non' ? 'Les deux droites tracées en plus réunissent des points situés à ' + Q.cm(proche(q)[0]) + ' de ' + proche(q)[1] + ' : aucun n’est à ' + Q.cm(proche(q)[2]) + ' de ' + proche(q)[3] + '.' :
              'Les points situés à la fois à ' + Q.cm(q.a) + ' de (d1) et à ' + Q.cm(q.b) + ' de (d2) sont tous les points de la droite tracée en plus.' }];
          }
        }, commun()),
        tracer: Object.assign({
          vide: 'Il faut répondre par oui ou par non !',
          consigne: function (q, champ) { return ['Les droites (d1) et (d2) sont parallèles. Peut-on placer un point à ' + Q.cm(q.a) + ' de (d1) et à ' + Q.cm(q.b) + ' de (d2) ? ', champ('reponse'), ' Si oui, trace l’ensemble de tous les points possibles. ' + Q.SEULE]; },
          plan: function (q) { return Object.assign({}, Q.OUTILS_DISTANCE, { objets: Q.donneesDroites(lignes(q), []) }); },
          cible: function (q) { return q.cas === 'non' ? null : { droites: [solution(q)] }; },
          leurre: function (q) { return q.cas === 'non' ? { droites: [solution(q).length > 1 ? [solution(q)[0], Q.polaire(solution(q)[0], 100, q.cap)] : solution(q)], texte: 'oui' } : null; },
          ecrits: function (q) { return q.cas === 'non' ? [['', 'vide']] : [['non', 'faux'], ['', 'vide']]; },
          verifier: function (q, r) {
            if (!r.texte) return 'vide';
            if (r.texte === 'non') return q.cas === 'non' ? 'juste' : 'faux';
            if (!r.objets.some(function (o) { return o.type === 'droite'; })) return 'tracer';
            return q.cas === 'non' ? 'faux' : Q.juger(r, { droites: [solution(q)] }) === 'juste' ? 'juste' : 'trace';
          },
          etapes: function (q) {
            const L = lignes(q);
            if (q.cas !== 'non') { const i = q.a <= q.b ? 0 : 1, k = i ? cote(q) - q.e : cote(q); return Q.etapesParallele(L[i], k); }
            const p = proche(q), l = p[1] === '(d1)' ? L[0] : L[1];
            return [{ texte: 'Les points situés à ' + Q.cm(p[0]) + ' de ' + p[1] + ' sont sur ces deux droites. Aucun n’est à ' + Q.cm(p[2]) + ' de ' + p[3] + '.', objets: [1, -1].map(function (s) { const t = Q.parallele(l, s * p[0]); return G.droite(t[0], t[1]); }) }];
          }
        }, commun())
      },
      aide: function (zone) {
        const s = MEP.svg('svg', { viewBox: '0 0 420 200', 'class': 'schema', role: 'img', 'aria-label': 'Un point H entre deux droites parallèles distantes de 5 cm' }), P = { H: [150, 80], A: [150, 40], B: [150, 140], K: [200, 40], L: [200, 140] };
        [40, 140].forEach(function (y) { MEP.svg('path', { 'class': 'trait', d: 'M20 ' + y + 'L400 ' + y }, s); });
        G.dessiner(s, { points: P, segments: ['AB'], droits: ['HAK', 'HBL'], lettres: { H: [16, 0], A: null, B: null, K: null, L: null } });
        G.ecrire([385, 24], '(d1)', s); G.ecrire([385, 158], '(d2)', s); G.ecrire([134, 62], 'm', s); G.ecrire([134, 112], 'n', s);
        MEP.svg('path', { 'class': 'axe', d: 'M300 40V140' }, s); G.ecrire([332, 90], '5 cm', s);
        Q.aide(zone, s, 'Les droites (d1) et (d2) sont parallèles et la distance entre elles est 5 cm. Un point H est à m cm de (d1) et à n cm de (d2).',
          ['Si H est entre les deux droites, alors m + n = 5.', 'Si H est à l’extérieur, du côté de (d1), alors n − m = 5.', 'Si H est à l’extérieur, du côté de (d2), alors m − n = 5.', 'Dans tous les autres cas, il est impossible de placer H.'], 'Les points situés à une distance donnée d’une droite forment deux droites parallèles à cette droite.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
