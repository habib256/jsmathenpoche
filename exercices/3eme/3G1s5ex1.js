/*
 * 3G1s5ex1.js — « Partages d’un segment »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const pgcd = function (a, b) { return b ? pgcd(b, a % b) : a; };
  const PAS = 24; // espace entre deux croix, dans l'unité de la feuille (30 = 1 cm)
  const definir = function () {
    const T = MEP.t4, G = MEP.g3;
    const exo = G.construire({
      id: '3G1s5ex1',
      titre: 'Partages d’un segment',
      modules: T.instruments,
      remarques: {
        vide: function (q) { return !q ? 'Il faut placer le point demandé !' : exo.deux(q) ? 'Il faut placer les deux points !' : 'Il faut placer le point ' + q.n.M + ' !'; },
        absent: function (q) { return !q || exo.deux(q) ? 'Il faut placer les deux points, avec le crayon en mode « Point » !' : 'Il faut placer le point ' + q.n.M + ', avec le crayon en mode « Point » !'; },
        dehors: function (q) { return !q ? 'Le point doit être sur la droite !' : exo.deux(q) ? 'Les points doivent être sur (' + T.nom(q, 'AB') + ') !' : 'Le point ' + q.n.M + ' doit être sur [' + T.nom(q, 'AB') + '] !'; },
        confondus: 'Les deux points doivent être distincts !'
      },
      messages: {
        faux: 'Faux !',
        bout: function (q) { return 'Faux ! Regarde bien à partir de quelle extrémité il faut compter : ' + q.n.A + ' ou ' + q.n.B + ' ?'; },
        inverse: 'Faux ! Tu as inversé le numérateur et le dénominateur !',
        un: 'Faux ! Un seul des deux points est bien placé !'
      },
      deux: function (q) { return q.rang > 2; },
      // Q1 : une demi-droite d'origine A est déjà tracée ; Q2 : rien ; Q3-4 : deux parallèles avec des croix régulières ; Q5 : les parallèles seules.
      tirer: function (numero, alea) {
        const l = alea.parmi(2, ['A', 'B', 'D', 'E', 'F']), m = alea.parmi(2, ['L', 'M', 'N', 'P', 'R', 'S', 'T']), q = { rang: numero, n: { A: l[0], B: l[1], M: m[0], N: m[1] } };
        let a, b;
        const tour = alea.entier(0, 1), place = function (p) { return G.arrondi(tour ? [720 - p[0], p[1]] : p); }, vers = function (p, d, c) { const x = MEP.polaire(0, 0, d, c); return [p[0] + x[0], p[1] + x[1]]; };
        if (numero < 3) {
          do { b = alea.entier(3, 7); a = alea.entier(1, b - 1); } while (2 * a === b);
          const p = pgcd(a, b), sens = alea.signe(), ab = alea.entier(330, 480), c = sens * alea.entier(2, 10), u = Math.min(58, Math.floor(alea.entier(300, 380) / (b / p))), d = c - sens * alea.entier(28, 40);
          q.num = a / p; q.den = b / p; q.u = u;
          const A = [alea.entier(70, 110), sens > 0 ? alea.entier(270, 300) : alea.entier(120, 150)];
          q.P = { A: place(A), B: place(vers(A, ab, c)), H: place(vers(A, u * q.num, d)), K: place(vers(A, u * q.den, d)), C: place(vers(A, 420, d)) };
          q.G = []; for (let i = 0; i <= q.den; i++) q.G.push(place(vers(A, u * i, d)));
          q.P.M = G.arrondi(T.sur(q.P.A, q.P.B, q.num / q.den));
          return q;
        }
        let long, ab;
        do {
          b = alea.entier(3, 5); a = alea.entier(1, 5); long = alea.entier(400, 590); ab = long * Math.abs(b - a) / Math.max(a, b);
        } while (a === b || 2 * a === b || ab < 105 || ab > 340);
        const p = pgcd(a, b), c = alea.signe() * alea.entier(2, 7), d = c + 90 + alea.entier(-10, 10), x0 = 360 - long / 2, r = Math.PI / 180, y0 = 210 - Math.tan(c * r) * long / 2;
        q.num = a / p; q.den = b / p;
        const X = [x0, y0], Y = vers(X, long * Math.cos(0), c), petit = q.num < q.den; // X : le point extérieur
        const autre = vers(X, long - ab, c), A = petit ? autre : Y, B = petit ? Y : autre;
        q.P = { A: place(A), B: place(B), N: place(X) }; q.P.M = G.arrondi(T.sur(q.P.A, q.P.B, q.num / (q.num + q.den)));
        q.GA = {}; q.GB = {};
        for (let i = -5; i <= 5; i++) { q.GA[i] = place(vers(A, i * PAS, d)); q.GB[i] = place(vers(B, i * PAS, d)); }
        return q;
      },
      donnees: function (q) {
        const P = q.P, lettre = function (r, v) { return { type: 'point', p: P[r], nom: T.nom(q, r), lettre: v }; };
        if (!exo.deux(q)) {
          const bas = P.C[1] < P.B[1] ? 20 : -20, o = [G.seg(P.A, P.B), lettre('A', [P.A[0] < P.B[0] ? -14 : 14, bas]), lettre('B', [0, bas])];
          return q.rang === 1 ? [{ type: 'demi-droite', a: P.A, b: P.C }].concat(o, { type: 'point', p: P.C, nom: 'C', lettre: [0, -bas] }) : o;
        }
        const o = [G.droite(P.A, P.B), G.droite(q.GA[-5], q.GA[5]), G.droite(q.GB[-5], q.GB[5])];
        if (q.rang < 5) [q.GA, q.GB].forEach(function (g) { for (let i = -5; i <= 5; i++) if (i) o.push({ type: 'point', p: g[i] }); });
        return o.concat(lettre('A', [26, 15]), lettre('B', [26, 15]));
      },
      plan: function (q) { return { outils: ['crayon', 'gomme', 'compas', 'requerre'], modes: ['point', 'segment', 'demi-droite', 'droite'], actif: 'crayon', noms: exo.deux(q) ? [q.n.M, q.n.N] : [q.n.M], objets: exo.donnees(q) }; },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const geo = MEP.geo, P = q.P, pts = (exo.deux(q) ? ['M', 'N'] : ['M']).map(function (x) { return T.place(q, r, x); }), pres = function (p, k) { return G.distance(p, T.sur(P.A, P.B, k)) <= 5; };
        if (pts.some(function (p) { return !p; })) return 'absent';
        if (!exo.deux(q)) {
          const M = pts[0];
          if (geo.distanceObjet({ type: 'segment', a: P.A, b: P.B }, M) > 3) return 'dehors';
          return pres(M, q.num / q.den) ? 'juste' : pres(M, 1 - q.num / q.den) ? 'bout' : 'faux';
        }
        if (G.distance(pts[0], pts[1]) <= 5) return 'confondus';
        if (pts.some(function (p) { return geo.distanceDroite(p, P.A, P.B) > 3; })) return 'dehors';
        const bon = function (p, a, b) { return pres(p, a / (a + b)) ? 1 : pres(p, a / (a - b)) ? 2 : 0; }, tous = function (a, b) { const x = bon(pts[0], a, b), y = bon(pts[1], a, b); return x && y && x !== y; };
        if (tous(q.num, q.den)) return 'juste';
        if (tous(q.den, q.num)) return 'inverse';
        return bon(pts[0], q.num, q.den) || bon(pts[1], q.num, q.den) ? 'un' : 'faux';
      },
      etapes: function (q) {
        const P = q.P, n = function (r) { return T.nom(q, r); }, a = q.num, b = q.den, nomme = function (nom, p) { return { type: 'point', p: p, nom: nom }; };
        if (!exo.deux(q)) {
          const l = q.rang === 2 ? [{ texte: 'On trace une demi-droite d’origine ' + n('A') + ', qui ne passe pas par ' + n('B') + '.', objets: [{ type: 'demi-droite', a: P.A, b: P.C }] }] : [];
          l.push({ texte: 'Avec le compas, pointe en ' + n('A') + ', on marque un premier arc sur la demi-droite.', instruments: { compas: G.compas(q.G[0], q.G[1]) }, objets: [G.arc(q.G[0], q.G[1], 8)] });
          l.push({ texte: 'Avec le même écartement, on reporte cette longueur : on obtient ' + b + ' segments de même longueur. K est au bout du dernier' + (a > 1 ? ', H au bout du ' + a + 'e.' : ', H au bout du premier.'), objets: q.G.slice(2).map(function (p, i) { return G.arc(q.G[i + 1], p, 8); }).concat(nomme('H', P.H), nomme('K', P.K)) });
          l.push({ texte: 'On trace la droite (K' + n('B') + ').', instruments: { compas: G.compas(q.G[b - 1], q.G[b]) }, objets: [G.droite(P.K, P.B)] });
          return T.suite(l.concat(T.etapesParallele(P.H, P.K, P.B, '(K' + n('B') + ')', 'H', { texte: 'Elle coupe [' + n('AB') + '] en ' + n('M') + '.', objets: [T.point(q, 'M')] })));
        }
        const l = [], parts = function (k, o) { return k > 1 ? k + ' ' + o + 's' : 'une ' + o; };
        if (q.rang === 5) {
          const arcs = function (g, k, s) { const o = []; for (let i = 1; i <= k; i++) o.push(G.arc(g[s * (i - 1)], g[s * i], 14)); return o; };
          l.push({ texte: 'Avec le compas, pointe en ' + n('A') + ', on reporte ' + (a > 1 ? a + ' fois la même longueur' : 'une longueur') + ' sur la droite qui passe par ' + n('A') + '.', instruments: { compas: G.compas(q.GA[0], q.GA[1]) }, objets: arcs(q.GA, a, 1) });
          l.push({ texte: 'Avec le même écartement, on reporte ' + b + ' fois cette longueur sur l’autre droite, de chaque côté de ' + n('B') + '.', objets: arcs(q.GB, b, 1).concat(arcs(q.GB, b, -1)) });
        }
        const ouvert = q.rang === 5 ? { instruments: { compas: G.compas(q.GB[1 - b], q.GB[-b]) } } : {};
        l.push(Object.assign(ouvert, { texte: 'On compte ' + parts(a, 'longueur') + ' à partir de ' + n('A') + ' (point H) et ' + b + ' longueurs à partir de ' + n('B') + ', de l’autre côté de (' + n('AB') + ') (point K). La droite (HK) coupe (' + n('AB') + ') en ' + n('M') + '.', objets: [nomme('H', q.GA[a]), nomme('K', q.GB[-b]), G.droite(q.GA[a], q.GB[-b]), T.point(q, 'M')] }));
        l.push({ texte: 'On compte ' + b + ' longueurs à partir de ' + n('B') + ', du même côté que H (point J). La droite (HJ) coupe (' + n('AB') + ') en ' + n('N') + '.', objets: [nomme('J', q.GB[b]), G.droite(q.GA[a], q.GB[b]), T.point(q, 'N')] });
        return T.suite(l);
      },
      consigne: function (q) {
        const n = function (r) { return T.nom(q, r); }, h = MEP.html, f = MEP.fraction, k = f(q.num, q.den), serre = function (l) { return h('span', { style: 'white-space:nowrap' }, l); };
        const mode = function (t) { return h('p', { 'class': 'mode' }, t); };
        if (!exo.deux(q)) return [h('p', {}, ['Place le point ' + n('M') + ' sur [' + n('AB') + '] de façon que ', serre([f(n('AM'), n('AB')), ' = ', k, '.'])]),
          mode((q.rang === 1 ? 'Sers-toi de la demi-droite [' + n('A') + 'C). ' : '') + 'La règle n’est pas graduée. Le premier point que tu marques s’appelle ' + n('M') + ' : trace d’abord ta construction.')];
        return [h('p', {}, ['Place les points ' + n('M') + ' et ' + n('N') + ' sur (' + n('AB') + ') de façon que ', serre([f(n('MA'), n('MB')), ' = ', f(n('NA'), n('NB')), ' = ', k, '.'])]),
          h('p', {}, 'Les droites qui passent par ' + n('A') + ' et par ' + n('B') + ' sont parallèles.' + (q.rang < 5 ? ' Les croix y sont toutes régulièrement espacées de la même longueur.' : '')),
          mode('Les points se nomment dans l’ordre où tu les marques : ' + n('M') + ', puis ' + n('N') + '. Trace d’abord ta construction.')];
      },
      expliquer: function (q) {
        const n = function (r) { return T.nom(q, r); }, h = MEP.html, f = MEP.fraction, k = function () { return f(q.num, q.den); }, egal = function (l) { return h('span', { style: 'white-space:nowrap' }, [].concat.apply([], l.map(function (x, i) { return [i ? ' = ' : '', x]; }))); };
        if (!exo.deux(q)) return h('p', {}, ['Les droites (H' + n('M') + ') et (K' + n('B') + ') sont parallèles. D’après la propriété de Thalès : ', egal([f(n('AM'), n('AB')), f(n('A') + 'H', n('A') + 'K'), k()]), '.']);
        return h('p', {}, ['Les droites (' + n('A') + 'H) et (' + n('B') + 'K) sont parallèles. D’après la propriété de Thalès : ', egal([f(n('MA'), n('MB')), f(n('A') + 'H', n('B') + 'K'), k()]), ' et ', egal([f(n('NA'), n('NB')), f(n('A') + 'H', n('B') + 'J'), k()]), '. ' + n('M') + ' est entre ' + n('A') + ' et ' + n('B') + ', ' + n('N') + ' est à l’extérieur de [' + n('AB') + '].']);
      },
      aide: function (zone) {
        const h = MEP.html, f = MEP.fraction, p = T.p, svg = G.feuille(zone, [0, 0, 400, 170], 'Demi-droite d’origine R partagée en trois segments de même longueur', 'schema'), R = [30, 140], S = [360, 140], g = [1, 2, 3].map(function (i) { return [30 + 80 * i, 140 - 38 * i]; }), U = [140, 140];
        G.dessiner(svg, { points: { R: R, S: S, U: U, V: g[0], W: g[2] }, segments: ['RS', 'RW', 'WS', 'VU'], marques: { RV: 1 }, lettres: { R: [-14, 0], S: [16, 0], U: [0, 17], V: [-6, -18], W: [14, -10] } });
        MEP.croix(g[1][0], g[1][1], svg);
        zone.append(p(['Pour placer un point sur un segment : on reporte trois fois la même longueur sur une demi-droite d’origine R. (VU) est parallèle à (WS), donc ', f('RU', 'RS'), ' = ', f('RV', 'RW'), ' = ', f('1', '3'), '.']),
          h('p', {}, 'Avec deux droites parallèles qui passent par les extrémités d’un segment : une droite qui coupe les deux parallèles et le segment forme deux triangles. Compte des longueurs égales sur chacune des parallèles, puis utilise la propriété de Thalès.'),
          h('p', {}, 'Deux points de la droite conviennent : l’un est entre les deux extrémités, l’autre est à l’extérieur du segment. Pour les obtenir, compte sur l’une des parallèles d’un côté, puis de l’autre.'),
          h('p', {}, 'Dans la feuille : règle le compas avec « écarter », trace avec « tracer ». Le crayon s’accroche aux croix et aux croisements des traits.'));
      }
    });
    exo.explication = exo.expliquer; // un paragraphe avec des fractions, pas un simple texte
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G2figures', '6G2tracer', '4G2', '4G2construire'].reduce(function (avant, f) {
    return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); });
  }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/4G2.js, exercices/communs/4G2construire.js
