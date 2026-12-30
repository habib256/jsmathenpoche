/*
 * 4G3s2ex6.js — « Distance entre deux parallèles »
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

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s2ex6',
      titre: 'Distance entre deux parallèles',
      questions: 10,
      modules: Q.modules.concat('exercices/communs/4G3distances'),

      messages: { sens: 'Faux ! Les droites ne sont pas parallèles !' },
      tirer: function (numero, alea) {
        if (numero === 5) return { genre: 'definition', cap: alea.entier(-20, 20), d: alea.entier(30, 45), ordre: alea.melange(['parallèles', 'perpendiculaires', 'sécantes']) };
        if (numero === 6 || numero === 7) {
          const e = alea.entier(4, 14), vertical = numero === 6, a = alea.entier(3, (vertical ? 38 : 24) - e);
          return { genre: 'grille', vertical: vertical, a: a, e: e, inverse: alea.un([true, false]) };
        }
        for (;;) {
          const q = { genre: numero < 5 ? 'tourner' : 'mesure', cap: alea.entier(0, 179), d: alea.entier(25, 52), A: [360 + alea.entier(-60, 60), 210 + alea.entier(-60, 60)], n: { A: alea.un('ABCEFGKLM'.split('')) }, trois: numero < 3 };
          q.B = Q.polaire(q.A, 3 * q.d * alea.signe(), q.cap + 90);
          q.angle = alea.signe() * alea.entier(12, 30);
          if (!G.dedans([q.A, q.B], 60)) continue;
          if (numero > 7) return q;
          if (!G.dedans([Q.polaire(q.A, 130, q.cap), Q.polaire(q.A, -130, q.cap), Q.polaire(q.B, 120, q.cap), Q.polaire(q.B, -120, q.cap)], 24)) continue;
          return q;
        }
      },
      genres: {
        tourner: {
          consigne: function (q, champ) { return ['Fais tourner la droite (d2), avec le rond, pour qu’elle soit parallèle à (d1) : ' + (q.trois ? 'des angles droits apparaissent' : 'un angle droit apparaît') + ' alors sur (d2). Quelle est la distance entre ces deux droites ? ', champ('reponse'), ' cm.']; },
          saisie: function () { return { type: 'champs', touches: Q.PAVE, max: 5 }; },
          solution: function (q) { return MEP.decimal(q.d, 1).texte(); },
          ecrits: function (q) { const t = function (mm) { return MEP.decimal(mm, 1).texte(); }; return [[t(q.d + 6), 'faux'], [t(q.d + 1), 'juste'], ['', 'vide'], [',,', 'ecriture']]; },
          verifier: function (q, r) { const c = Q.jugerNombre(r.texte, q.d * 10, 11); return c === 'vide' || c === 'ecriture' ? c : r.etat.a !== 0 ? 'sens' : c; },
          mobile: function (q) {
            const n = q.n.A;
            return Q.mobile({ etat: { a: q.angle }, but: { a: 0 }, mobiles: ['x'], noms: { x: 'le rond de (d2)' },
              points: function (e) { const P = { x: Q.polaire(q.A, 125, q.cap + e.a) }; P[n] = q.A; if (q.trois) { P.u = Q.polaire(q.A, 70, q.cap + e.a); P.v = Q.polaire(q.A, -95, q.cap + e.a); }
                if (e.a === 0) [n].concat(q.trois ? ['u', 'v'] : []).forEach(function (k, i) { P['rst'[i]] = Q.pied(P[k], q.B, Q.polaire(q.B, 100, q.cap)); }); // pieds des perpendiculaires, quand (d2) est parallèle à (d1)
                return P; },
              bouger: function (e, m, p) {
                const c = Q.polaire(q.A, 125, q.cap + e.a), f = Q.fleche(p, c), t = (q.cap + e.a + 90) * Math.PI / 180;
                const v = f ? e.a + (f[0] * Math.cos(t) + f[1] * Math.sin(t) > 0 ? 1 : -1) : Math.round(MEP.geo.ecartAngle(q.cap, MEP.direction(q.A, p)));
                return { a: Math.max(-40, Math.min(40, v)) };
              },
              lignes: function (P) { return Q.etiqueter([[q.B, q.cap, '(d1)'], [q.A, MEP.direction(q.A, P.x), '(d2)']], [q.A, P.x]); },
              dessin: function (P) { const k = [n].concat(q.trois ? ['u', 'v'] : []); return { croix: k, droits: P.r ? k.map(function (c, i) { return 'rst'[i] + c + 'x'; }) : [], lettres: { x: null, u: null, v: null, r: null, s: null, t: null } }; },
              ecarts: function () { const u = Q.surLigne([q.B, q.cap]); return (q.trois ? ['u', 'v'] : []).concat(n).map(function (k) { return [k, u[0], u[1]]; }); } });
          },
          etapes: function (q) { return [{ texte: 'Quand les droites sont parallèles, tous les points de (d2) sont à la même distance de (d1) : ' + Q.cm(q.d) + '.' }]; },
          explication: function (q) { return 'La distance de ' + q.n.A + ' à (d1) est la distance entre les deux droites parallèles.'; }
        },
        definition: {
          consigne: function (q, champ) { return ['Complète : « La distance entre deux droites ', champ('reponse'), ' est la distance d’un point d’une des droites à l’autre droite. »']; },
          saisie: function (q) { return { type: 'champs', champs: { reponse: Q.liste(q.ordre) } }; },
          solution: function () { return 'parallèles'; },
          ecrits: function () { return [['sécantes', 'faux'], ['perpendiculaires', 'faux'], ['', 'vide']]; },
          verifier: function (q, r) { return Q.jugerMots({ reponse: 'parallèles' }, r.texte); },
          plan: function (q) { const l = [[Q.polaire([360, 210], 1.5 * q.d, q.cap - 90), q.cap, '(d1)'], [Q.polaire([360, 210], 1.5 * q.d, q.cap + 90), q.cap, '(d2)']]; return { outils: [], modes: [], objets: Q.donneesDroites(l, []) }; },
          etapes: function (q) { return [{ texte: 'Quand deux droites sont parallèles, tous les points de l’une sont à la même distance de l’autre.', objets: [-90, 0, 90].map(function (k) { const m = Q.polaire([360, 210], k, q.cap); return G.seg(Q.polaire(m, 1.5 * q.d, q.cap - 90), Q.polaire(m, 1.5 * q.d, q.cap + 90)); }) }]; },
          explication: function () { return 'Deux droites sécantes se rapprochent jusqu’à se couper : on ne parle pas de leur distance.'; }
        },
        grille: {
          consigne: function (q, champ) { return ['À l’aide du quadrillage, donne la distance entre les droites parallèles (d1) et (d2) : ', champ('reponse'), ' cm.']; },
          saisie: function () { return { type: 'champs', touches: Q.PAVE, max: 5 }; },
          solution: function (q) { return MEP.decimal(q.e * 5, 1).texte(); },
          ecrits: function (q) { return [[String(q.e), 'faux'], [MEP.decimal(q.e * 5 + 5, 1).texte(), 'faux'], ['', 'vide']]; },
          verifier: function (q, r) { return Q.jugerNombre(r.texte, q.e * 50, 0); },
          plan: function (q) {
            const p = [q.a, q.a + q.e].map(function (k) { return q.vertical ? [15 * k, 210] : [360, 15 * k]; }), cap = q.vertical ? 90 : 0, n = q.inverse ? ['(d2)', '(d1)'] : ['(d1)', '(d2)'];
            return { outils: [], modes: [], objets: Q.donneesDroites([[p[0], cap, n[0]], [p[1], cap, n[1]]], []) };
          },
          decor: function (q, sous, sur) { Q.grille(sous); Q.echelle(sur, q.vertical ? [600, 395] : [600, 395]); },
          etapes: function (q) {
            const s = q.vertical ? [[15 * q.a, 210], [15 * (q.a + q.e), 210]] : [[360, 15 * q.a], [360, 15 * (q.a + q.e)]];
            return [{ texte: 'On compte ' + q.e + ' carreaux entre les deux droites. Deux carreaux font 1 cm : la distance est ' + Q.cm(q.e * 5) + '.', objets: [G.seg(s[0], s[1])] }];
          },
          explication: function () { return 'La distance se compte sur une ligne du quadrillage perpendiculaire aux deux droites.'; }
        },
        mesure: {
          consigne: function (q, champ) { return ['Les droites (d1) et (d2) sont parallèles. Mesure la distance entre ces deux droites : ', champ('reponse'), ' cm.']; },
          saisie: function () { return { type: 'champs', touches: Q.PAVE, max: 5 }; },
          solution: function (q) { return MEP.decimal(q.d, 1).texte(); },
          ecrits: function (q) { const t = function (mm) { return MEP.decimal(mm, 1).texte(); }; return [[t(q.d + 3), 'faux'], [t(q.d - 3), 'faux'], [t(q.d + 1), 'juste'], ['', 'vide']]; },
          verifier: function (q, r) { return Q.jugerNombre(r.texte, q.d * 10, 16); },
          plan: function (q) { return Object.assign({}, Q.OUTILS_DISTANCE, { objets: Q.donneesDroites([[q.B, q.cap, '(d1)'], [q.A, q.cap, '(d2)']], []) }); },
          etapes: function (q) { const l = [q.B, q.cap, '(d1)'], e = Q.etapesMesure(q.A, l, '(d2)', q.d); e[0].texte = 'Avec l’équerre, on trace une perpendiculaire à (d1). Elle est aussi perpendiculaire à (d2).'; return e; },
          explication: function () { return 'La distance entre deux droites parallèles se mesure sur une perpendiculaire à ces droites.'; }
        }
      },
      aide: function (zone) {
        const s = MEP.svg('svg', { viewBox: '0 0 420 170', 'class': 'schema', role: 'img', 'aria-label': 'Une droite perpendiculaire à deux parallèles les coupe en M et en N' }), P = { M: [180, 35], N: [180, 135], K: [250, 135], L: [250, 35] };
        [35, 135].forEach(function (y) { MEP.svg('path', { 'class': 'trait', d: 'M20 ' + y + 'L400 ' + y }, s); });
        G.dessiner(s, { points: P, segments: ['MN'], droits: ['MNK', 'NML'], lettres: { M: [-14, -16], N: [-14, 18], K: null, L: null } });
        G.ecrire([380, 18], '(d1)', s); G.ecrire([380, 154], '(d2)', s);
        Q.aide(zone, s, 'Deux droites sont parallèles quand elles sont perpendiculaires à une même droite. Tous les points de l’une sont alors à la même distance de l’autre.',
          ['Trace une droite perpendiculaire à (d1) : elle est aussi perpendiculaire à (d2).', 'Elle coupe les deux droites en M et en N.', 'La distance entre (d1) et (d2) est la longueur MN.'], 'Sur un quadrillage, regarde l’échelle : combien de carreaux font 1 cm ?');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
