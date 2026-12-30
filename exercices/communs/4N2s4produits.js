/*
 * 4N2s4produits.js — produits de fractions relatives à simplifier (4N2, série 4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const p = function (c) { return MEP.html('p', {}, c); };
  // À charger avec « zones », « deroulement », « formules », « nombres-reels » et 4N2s3sommes.
  // Un produit : { nom, l: [[numérateur, dénominateur], …], m: [vrai si un signe − est écrit devant la fraction, …] }.

  const P = MEP.produits4N2 = {
    /* ---------- Réponse : une fraction relative, forme au choix ---------- */

    // n/d : la valeur attendue, entiers non nuls.
    verifier: function (r, n, d) {
      const c = !r ? 'vide' : MEP.incomplet(r) ? 'incomplet' : MEP.comparerFractions(r, MEP.quotient(n, d));
      return c === 'inverse' ? 'faux' : c === 'entier' ? 'non_simplifie' : c;
    },
    reduite: function (n, d) { const S = MEP.sommes4N2, g = S.pgcd(n, d) * (d < 0 ? -1 : 1); return [n / g, d / g]; },
    solution: function (n, d) { const f = P.reduite(n, d); return f[0] < 0 ? '−(' + -f[0] + '/' + f[1] + ')' : f[0] + '/' + f[1]; },
    autresJustes: function (n, d) { const f = P.reduite(n, d); return f[0] < 0 ? ['−' + -f[0] + '/' + f[1]] : []; },
    exemples: function (n, d) {
      const f = P.reduite(n, d), s = MEP.sommes4N2.saisi, e = function (a, b) { return s(a) + '/' + (b < 0 ? '(' + s(b) + ')' : b); };
      return [[e(f[0] + (f[0] < 0 ? -1 : 1), f[1]), 'faux'], [e(-f[0], f[1]), 'signe'], [e(3 * f[0], 3 * f[1]), 'non_simplifie'], [e(-f[0], -f[1]), f[0] < 0 ? 'denominateur' : 'moins_un'], [e(f[0], 0), 'denominateur_nul'], [f[0] + '/…', 'incomplet']];
    },
    forme: { type: 'deroulement:forme', nom: 'res', formes: ['fraction', 'signe-fraction'], invite: 'Choisis la forme de ta réponse :' },
    // Mêmes fonctions, avec la réponse rangée dans { res }.
    dans: function (l) { return l.map(function (c) { return Array.isArray(c) ? [{ res: c[0] }, c[1]] : { res: c }; }); },

    /* ---------- Produit ---------- */

    texte: function (q) {
      const S = MEP.sommes4N2;
      return q.l.map(function (f, i) { const t = S.par(f[0]) + '/' + S.par(f[1]); return !q.m[i] ? t : i ? '(−' + t + ')' : '−' + t; }).join('×');
    },
    total: function (q) { return q.l.reduce(function (a, f, i) { return [a[0] * f[0] * (q.m[i] ? -1 : 1), a[1] * f[1]]; }, [1, 1]); },
    absolu: function (q) { return q.l.map(function (f) { return [Math.abs(f[0]), Math.abs(f[1])]; }); },
    // Nombres simplifiés, barrés deux à deux, avec ce qui reste.
    barre: function (q) {
      const l = P.absolu(q), restes = {}, k = MEP.simplif5.paires(l);
      k.forEach(function (x) { restes['n' + x.n] = String(l[x.n][0] / x.p); restes['d' + x.d] = String(l[x.d][1] / x.p); });
      return MEP.produitBarre(P.texte(q), k.map(function (x) { return ['n' + x.n, 'd' + x.d]; }), { restes: restes });
    },
    expliquer: function (q) {
      const S = MEP.sommes4N2, l = P.absolu(q), k = MEP.simplif5.paires(l), haut = l.map(function (f) { return f[0]; }), bas = l.map(function (f) { return f[1]; }), t = P.total(q), f = P.reduite(t[0], t[1]);
      const moins = q.l.reduce(function (n, x) { return n + (x[0] < 0 ? 1 : 0) + (x[1] < 0 ? 1 : 0); }, 0) + q.m.filter(function (x) { return x; }).length;
      k.forEach(function (x) { haut[x.n] /= x.p; bas[x.d] /= x.p; });
      const signe = f[0] < 0 ? '−' : '';
      return (moins ? [p('Il y a ' + moins + ' signe' + (moins > 1 ? 's' : '') + ' « − » : ce nombre est ' + (moins % 2 ? 'impair, donc le résultat est négatif.' : 'pair, donc le résultat est positif.'))] : [])
        .concat(p(k.map(function (x) { return l[x.n][0] + ' et ' + l[x.d][1] + ' se divisent par ' + x.p; }).join(' ; ') + '. On simplifie avant de multiplier :'), MEP.html('p', {}, P.barre(q)),
          S.lignes(q.nom, [signe + '(' + haut.join('×') + ')/(' + bas.join('×') + ')', signe + Math.abs(f[0]) + '/' + f[1]]));
    },
    consigne: function (q, champ) {
      return [p('Effectue le produit ' + q.nom + ' en donnant le résultat sous la forme d’une fraction simplifiée le plus possible.'),
        MEP.html('p', { 'class': 'calcul5' }, [q.nom + ' = ', champ('aide')]),
        p('Pour t’aider, tu peux barrer des nombres et écrire à côté ce qui reste. Seul le résultat est noté.'), MEP.html('div', {}, [q.nom + ' = ', champ('res')])];
    },
    saisie: function (q) { return [{ type: 'zones:barrer', nom: 'aide', produit: P.texte(q), restes: true, note: false }, P.forme]; },

    /* ---------- Tirages : quatre nombres de 2 à 30 ---------- */

    // genre : 'une' (une seule simplification, complète), 'partielle' (une seule, par un diviseur plus petit), 'deux', 'unite' (les deux numérateurs disparaissent).
    deux: function (alea, genre) {
      const S = MEP.sommes4N2, g = S.pgcd, N = function () { return alea.entier(2, 30); };
      return S.jusqua(function () { return [[N(), N()], [N(), N()]]; }, function (t) {
        const e = t[0][0], f = t[0][1], a = t[1][0], h = t[1][1], x = g(e, h), y = g(a, f), haut = e * a / (x * y), bas = f * h / (x * y);
        if (e === h || f === a || !S.irreductibles(t) || bas > 100 || haut > 100 || bas === 1) return false;
        if (genre === 'deux') return x !== 1 && y !== 1;
        if (genre === 'unite') return x === e && y === a;
        const entier = x === e || x === h || y === a || y === f;
        return (x === 1) !== (y === 1) && entier === (genre === 'une');
      });
    },
    genre: function (numero) { return numero < 4 ? 'une' : numero < 7 ? 'partielle' : 'deux'; },
    signer: function (alea, f, oui) { return oui ? [f[0] * alea.signe(), f[1] * alea.signe()] : f; }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
