/*
 * 4G2s3ex7.js — « Constructions »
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
    const T = MEP.t4, G = MEP.g3;
    const pgcd = function (a, b) { while (b) { const r = a % b; a = b; b = r; } return a; };
    const exo = G.construire({
      id: '4G2s3ex7',
      titre: 'Constructions',
      questions: 10,
      modules: T.instruments,
      remarques: {
        vide: function (q) { return 'Il faut placer le point' + (q ? ' ' + q.n.M : '') + ' !'; },
        absent: function (q) { return 'Il faut placer le point ' + q.n.M + ' ! Marque-le avec le crayon, en mode « Point ».'; },
        hors: function (q) { return 'Le point ' + q.n.M + ' doit être sur [' + T.nom(q, 'AB') + '] !'; }
      },
      messages: { bout: function (q) { return 'Faux ! À partir de quelle extrémité faut-il compter : ' + q.n.A + ' ou ' + q.n.B + ' ?'; }, faux: 'Faux !' },
      // Q1-5 : sur un quadrillage, sans instrument ; Q6-7 : une demi-droite graduée ; Q8 : une demi-droite ; Q9-10 : le segment seul
      tirer: function (numero, alea) {
        const q = { rang: numero, n: T.lettres(alea), grille: numero < 6 };
        if (q.grille) {
          const horizontal = alea.entier(0, 1) === 1, entier = function (v) { return v % 30 === 0; };
          for (;;) {
            const a = [135 + 15 * alea.entier(0, 10), 45 + 15 * alea.entier(0, 22)], b = [585 - 15 * alea.entier(0, 10), 45 + 15 * alea.entier(0, 22)], dx = b[0] - a[0], dy = Math.abs(b[1] - a[1]);
            if (dx < 180 || dx > 345 || dy < 130 || dy > 285 || (horizontal ? !entier(dx) : entier(dx) || !entier(dy))) continue;
            const n = (horizontal ? dx : dy) / 30, k = alea.entier(2, n - 3);
            if (2 * k === n) continue;
            const V = alea.un(['A', 'B']), P = { A: a, B: b }, W = V === 'A' ? 'B' : 'A';
            P.C = horizontal ? [P[W][0], P[V][1]] : [P[V][0], P[W][1]]; // [VC] suit une ligne du quadrillage
            Object.assign(q, { V: V, k: k, d: n });
            P.N = T.sur(P[V], P.C, k / n); P.M = T.sur(P[V], P[W], k / n);
            q.P = P;
            return q;
          }
        }
        let k, d;
        do { d = alea.entier(3, 7); k = alea.entier(1, d - 1); } while (2 * k === d || pgcd(k, d) > 1);
        q.V = 'A'; q.k = k; q.d = d;
        q.P = T.centrer(function () {
          const s = alea.signe(), cap = alea.entier(-12, 12), pas = 3 * alea.entier(Math.ceil(66 / d), Math.floor(96 / d)), A = [0, 0];
          const B = MEP.polaire(0, 0, 3 * alea.entier(80, 110), cap), C = MEP.polaire(0, 0, pas * d, cap + s * alea.entier(28, 48));
          if (G.distance(B, C) < 110) return null;
          return { A: A, B: B, C: C, N: T.sur(A, C, k / d), M: T.sur(A, B, k / d) };
        }, 50);
        return q;
      },
      plan: function (q) {
        const P = q.P, noms = { noms: [q.n.M] };
        if (q.grille) return Object.assign(noms, { outils: ['crayon', 'gomme'], modes: ['point'], actif: 'crayon', objets: T.donnees(q, ['A', 'B'], ['AB']) });
        const o = [];
        if (q.rang < 9) o.push({ type: 'demi-droite', a: P.A, b: P.C });
        if (q.rang < 8) for (let i = 1; i <= q.d; i++) { const p = T.sur(P.A, P.C, i / q.d), v = MEP.polaire(0, 0, 8, MEP.direction(P.A, P.C) + 90); o.push(G.seg([p[0] - v[0], p[1] - v[1]], [p[0] + v[0], p[1] + v[1]])); }
        return Object.assign(noms, { outils: ['crayon', 'gomme'].concat(q.rang < 8 ? ['regle', 'equerre', 'compas'] : ['compas', 'equerre', 'requerre']), modes: ['point', 'segment', 'demi-droite', 'droite'],
          objets: o.concat(T.donnees(q, q.rang < 8 ? ['A', 'B', 'C'] : ['A', 'B'], ['AB'])) });
      },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, exo.plan(q));
        if (q.grille) T.quadriller(plan);
        return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const M = T.place(q, r, 'M'), points = r.objets.filter(function (o) { return o.type === 'point'; }), tol = q.grille ? 3 : 5, dernier = points.length && points[points.length - 1].p, P = q.P, W = q.V === 'A' ? 'B' : 'A';
        if (!M) return 'absent';
        if ([M, dernier].some(function (p) { return G.distance(p, P.M) <= tol; })) return 'juste'; // le dernier point marqué compte aussi : les premiers ont pu servir à la construction
        if (MEP.geo.distanceObjet({ type: 'segment', a: P.A, b: P.B }, M) > tol) return 'hors';
        return G.distance(M, T.sur(P[W], P[q.V], q.k / q.d)) <= 6 ? 'bout' : 'faux';
      },
      etapes: function (q) {
        const P = q.P, n = function (r) { return T.nom(q, r); }, W = q.V === 'A' ? 'B' : 'A', k = q.k + (q.k > 1 ? ' carreaux' : ' carreau');
        if (q.grille) return [
          { texte: 'On trace le triangle ' + n('ABC') + ' rectangle en ' + n('C') + ' : [' + n(q.V + 'C') + '] mesure ' + q.d + ' carreaux.', objets: [T.point(q, 'C'), G.seg(P[q.V], P.C), G.seg(P.C, P[W])] },
          { texte: 'On place ' + n('N') + ' sur [' + n(q.V + 'C') + '], à ' + k + ' de ' + n(q.V) + '.', objets: [T.point(q, 'N')] },
          { texte: 'La parallèle à (' + n('C' + W) + ') passant par ' + n('N') + ' coupe [' + n('AB') + '] en ' + n('M') + '.', objets: [G.seg(P.N, P.M), T.point(q, 'M')] }];
        const l = [], fin = { texte: 'Elle coupe [' + n('AB') + '] en ' + n('M') + '.', objets: [T.point(q, 'M')] }, sur = function (i) { return G.arrondi(T.sur(P.A, P.C, i / q.d)); };
        if (q.rang < 8) {
          const p = MEP.g2.poseDeux({ P: P.N, a: P.C, b: P.B }), c = MEP.direction(P.C, P.B);
          return [{ texte: 'On trace la droite (' + n('BC') + ').', instruments: { regle: G.regle(P.C, P.B) }, objets: [G.droite(P.C, P.B, 'regle')] },
            { texte: 'On trace la parallèle à (' + n('BC') + ') passant par la graduation ' + q.k + ' : l’équerre se pose sur (' + n('BC') + '), la règle contre l’équerre.', instruments: { equerre: p.depart, regle: p.regle } },
            { texte: 'L’équerre glisse le long de la règle, jusqu’à la graduation ' + q.k + '.', instruments: { equerre: p.arrivee } },
            { texte: 'On trace la parallèle. ' + fin.texte, objets: [G.droite(P.N, MEP.polaire(P.N[0], P.N[1], 100, c), 'equerre'), T.point(q, 'M')] }];
        }
        if (q.rang > 8) l.push({ texte: 'On trace une demi-droite d’origine ' + n('A') + '.', instruments: { requerre: T.longer(P.A, P.A, P.C) }, objets: [{ type: 'demi-droite', a: P.A, b: P.C, bord: 'requerre' }] });
        for (let i = 0; i < q.d; i++) l.push({ texte: 'Au compas, avec un écartement quelconque, on reporte ' + q.d + ' fois la même longueur à partir de ' + n('A') + ' : ' + (i + 1) + '.', cacher: ['requerre'], instruments: { compas: G.compas(sur(i), sur(i + 1)) }, objets: [G.arc(sur(i), sur(i + 1), 9)] });
        l.push({ texte: 'On joint le dernier point, ' + n('C') + ', au point ' + n('B') + '.', cacher: ['compas'], instruments: { requerre: T.longer(P.C, P.C, P.B) }, objets: [G.droite(P.C, P.B, 'requerre'), T.point(q, 'C')] });
        return l.concat(T.etapesParallele(P.N, P.C, P.B, '(' + n('BC') + ')', n('N') + ' (report n° ' + q.k + ')', { texte: fin.texte, objets: [T.point(q, 'N')].concat(fin.objets) }));
      },
      consigne: function (q) {
        const n = function (r) { return T.nom(q, r); }, W = q.V === 'A' ? 'B' : 'A', p = pgcd(q.k, q.d);
        const l = [T.p('Place le point ' + n('M') + ' sur [' + n('AB') + '] pour avoir l’égalité :'), MEP.html('p', {}, [MEP.fraction(n(q.V + 'M'), n(q.V + W)), ' = ', MEP.fraction(String(q.k / p), String(q.d / p))])];
        l.push(T.p(q.grille ? 'Sers-toi du quadrillage : ici, tu n’as pas d’instrument.' : q.rang < 8 ? 'Remarque : le segment [' + n('AC') + '] a été partagé en ' + q.d + ' segments de même longueur.' : 'La règle-équerre n’est pas graduée : utilise le compas et des droites parallèles.'));
        return l.concat(MEP.html('p', { 'class': 'mode' }, 'Le premier point que tu marques avec le crayon s’appelle ' + n('M') + '.' + (q.grille ? '' : ' Si tu marques des points pour ta construction, termine par ce point.')));
      },
      dire: function (q) {
        const n = function (r) { return T.nom(q, r); }, W = q.V === 'A' ? 'B' : 'A', p = pgcd(q.k, q.d), f = function (a, b) { return MEP.fraction(a, b); };
        return [n('N') + ' est sur [' + n(q.V + 'C') + '], ' + n('M') + ' est sur [' + n(q.V + W) + '] et (' + n('MN') + ') est parallèle à (' + n('C' + W) + '). D’après la propriété de Thalès : ', f(n(q.V + 'M'), n(q.V + W)), ' = ', f(n(q.V + 'N'), n(q.V + 'C')), ' = ', f(String(q.k), String(q.d))].concat(p > 1 ? [' = ', f(String(q.k / p), String(q.d / p))] : [], '.');
      },
      aide: function (zone) {
        const P = { R: [40, 170], S: [340, 170], T: [280, 30] }, svg = G.feuille(zone, [0, 0, 400, 200], 'Triangle RST ; [RT] est partagé en 4 parts égales ; V est à la troisième et (UV) est parallèle à (ST)', 'schema');
        P.V = T.sur(P.R, P.T, 0.75); P.U = T.sur(P.R, P.S, 0.75);
        G.dessiner(svg, { points: P, polygones: ['RST'], segments: ['UV'], lettres: { R: [-16, 6], S: [18, 6], T: [14, -10], V: [-14, -14], U: [0, 18] } });
        T.graduer(svg, P.R, P.T, 4);
        zone.append(MEP.html('p', {}, ['V est sur [RT], U est sur [RS] et (UV) est parallèle à (ST), donc ', MEP.fraction('RU', 'RS'), ' = ', MEP.fraction('RV', 'RT'), ' = ', MEP.fraction('3', '4'), '.']));
        G.liseAide(zone, 'Pour partager un segment dans un rapport donné :', ['Sur un quadrillage, compte les carreaux le long d’une ligne qui part de la bonne extrémité, puis suis l’autre ligne jusqu’au segment.',
          'Sans quadrillage, prends une demi-droite partagée en parts égales (au compas, reporte plusieurs fois la même longueur).', 'Joins la dernière graduation à l’autre extrémité du segment, puis trace la parallèle passant par la bonne graduation.'],
        'Le crayon s’accroche aux croisements des droites et des arcs. La fraction de l’énoncé peut être simplifiée : pense aux fractions égales.');
      }
    });
    exo.explication = exo.dire; // avec des fractions
    const etapes = exo.etapes;
    exo.etapes = function (q) { return T.suite(etapes(q)); };
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G2figures', '6G2tracer', '4G2', '4G2construire'].reduce(function (avant, f) {
    return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); });
  }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/4G2.js, exercices/communs/4G2construire.js
