/*
 * 4G2s3ex10.js — « Toutes les mesures d’un triangle rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Triangles rectangles à côtés entiers : AB (hypoténuse), AC, BC. Toutes les méthodes de calcul donnent les mêmes arrondis (vérifié).
  const COTES = [[5, 4, 3], [10, 8, 6], [17, 15, 8], [26, 24, 10], [37, 35, 12], [13, 12, 5], [20, 16, 12], [29, 21, 20], [25, 24, 7], [34, 30, 16], [41, 40, 9], [50, 48, 14], [40, 32, 24]];
  // Ce qui est donné à chaque question
  const DONNES = [['AB', 'AC'], ['AC', 'BC'], ['AB', 'a'], ['AC', 'a'], ['BC', 'a']];
  const TOUT = ['AB', 'AC', 'BC', 'a', 'b'], ANGLES = { a: 'BAC', b: 'ABC' };

  const exo = {
    id: '4G2s3ex10',
    titre: 'Toutes les mesures d’un triangle rectangle',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    remarques: { vide: 'Il faut compléter les mesures !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { nombre: function (q, r) { return MEP.g3.erreurs(exo.juger(q, r).fautes.length); } },
    preparer: function (alea) {
      for (;;) { const l = alea.parmi(5, COTES); if (l[4][0] < 41) return l; } // 41 et 50 : à la question 5, l’angle arrondi donnerait une autre hypoténuse (51 au lieu de 50)
    },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, c = partie.serie[numero - 1], q = { rang: numero, n: T.lettres(alea, []), v: { AB: c[0], AC: c[1], BC: c[2] } };
      q.v.a = Number(MEP.saisi(MEP.arrondiReel('acos(' + c[1] + '/' + c[0] + ')', 0)));
      q.v.b = 90 - q.v.a;
      q.tour = alea.entier(-3, 3) * 10 + alea.un([0, 180]);
      q.cote = alea.signe();
      return q;
    },
    cherches: function (q) { return TOUT.filter(function (k) { return DONNES[q.rang - 1].indexOf(k) < 0; }); },
    juger: function (q, r) {
      const a = {};
      exo.cherches(q).forEach(function (k) { a[k] = { calcul: String(q.v[k]), rang: 0 }; });
      return MEP.t4.controler(r, a);
    },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    verifier: function (q, r) { const j = exo.juger(q, r); return j.code === 'faux' ? 'nombre' : j.code; },
    solution: function (q) { const s = {}; exo.cherches(q).forEach(function (k) { s[k] = String(q.v[k]); }); return s; },
    exemples: function (q) {
      const s = exo.solution(q), c = exo.cherches(q), un = {}, l = [];
      un[c[0]] = String(q.v[c[0]] + 1);
      l.push([Object.assign({}, s, un), 'nombre']);
      const tous = {}; c.forEach(function (k) { tous[k] = String(q.v[k] + 2); });
      l.push([tous, 'nombre']);
      const manque = {}; manque[c[1]] = '';
      return l.concat([[Object.assign({}, s, manque), 'incomplet']]);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, n = T.nom(q, 'ABC');
      return [T.p('Le triangle ' + n + ' est rectangle en ' + q.n.C + '. Complète les mesures de ce triangle, arrondies à l’unité.')].concat(exo.cherches(q).map(function (k) {
        return MEP.html('p', {}, ANGLES[k] ? T.f('ang(' + T.nom(q, ANGLES[k]) + ') = {' + k + '}"°"', champ) : T.f(T.nom(q, k) + ' = {' + k + '} "cm"', champ));
      }));
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3,
      champs: function (q) { const c = {}; exo.cherches(q).forEach(function (k) { c[k] = { etiquette: ANGLES[k] ? 'Mesure de l’angle ' + MEP.t4.nom(q, ANGLES[k]) : 'Longueur ' + MEP.t4.nom(q, k) }; }); return c; } },
    explication: function (q) {
      const T = MEP.t4, v = q.v, n = function (s) { return T.nom(q, s); }, A = 'ang(' + n('BAC') + ')', B = 'ang(' + n('ABC') + ')', l = [];
      const pyth = function (cherche, x, y, signe) { return n(cherche) + '² = ' + n(x) + '²' + signe + n(y) + '² = ' + v[x] + '²' + signe + v[y] + '² = ' + v[cherche] * v[cherche]; };
      const angles = [[A, 'AC', 'a'], [B, 'BC', 'b']].map(function (x) { return T.f('cos(' + x[0] + ') = ' + n(x[1]) + '/' + n('AB') + ' = ' + v[x[1]] + '/' + v.AB) ; });
      if (q.rang < 3) {
        l.push(['Théorème de Pythagore : ', T.f(q.rang === 1 ? pyth('BC', 'AB', 'AC', '−') : pyth('AB', 'AC', 'BC', '+')), ', donc ', T.f(q.rang === 1 ? n('BC') + ' = ' + v.BC : n('AB') + ' = ' + v.AB), '.']);
        l.push([angles[0], ', donc ', T.f(A + ' ≈ ' + v.a + '"°"'), '.'], [angles[1], ', donc ', T.f(B + ' ≈ ' + v.b + '"°"'), '.']);
      } else {
        l.push([T.f(B + ' = 90 − ' + v.a + ' = ' + v.b), ' (en degrés).']);
        const produit = function (c, k) { return [T.f(n(c) + ' = ' + n('AB') + '×cos(' + v[k] + ') ≈ ' + v[c]), '.']; };
        if (q.rang === 4) l.push([T.f(n('AB') + ' = ' + n('AC') + '/cos(' + v.a + ') = ' + v.AC + '/cos(' + v.a + ') ≈ ' + v.AB), '.'], produit('BC', 'b'));
        else if (q.rang === 5) l.push([T.f(n('AB') + ' = ' + n('BC') + '/cos(' + v.b + ') = ' + v.BC + '/cos(' + v.b + ') ≈ ' + v.AB), '.'], produit('AC', 'a'));
        else l.push(produit('AC', 'a'), produit('BC', 'b'));
      }
      return l.map(T.ligne);
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, v = q.v, svg = G.feuille(zone, [0, 0, 600, 400], 'Triangle ' + T.nom(q, 'ABC') + ' rectangle en ' + q.n.C);
      const P = T.cadrer(T.tourner({ A: [v.AC, 0], B: [0, v.BC * q.cote], C: [0, 0] }, q.tour), [], [75, 70, 450, 260]).P, c = G.centre([P.A, P.B, P.C]), d = DONNES[q.rang - 1];
      G.dessiner(svg, { points: T.renommer(q, P), polygones: [T.nom(q, 'ABC')], droits: [T.nom(q, 'ACB')] });
      ['AB', 'AC', 'BC'].forEach(function (k) { if (d.indexOf(k) >= 0) T.cotePlace(svg, P[k[0]], P[k[1]], c, T.enCm(v[k])); });
      if (d.indexOf('a') >= 0) T.angle(svg, P.B, P.A, P.C, v.a + '°');
    },
    aide: function (zone) {
      const T = MEP.t4, G = MEP.g3, P = { R: [40, 150], S: [300, 40], T: [300, 150] }, svg = G.feuille(zone, [0, 0, 360, 190], 'Triangle RST rectangle en T', 'schema');
      G.dessiner(svg, { points: P, polygones: ['RST'], droits: ['RTS'] });
      zone.append(T.p('Le triangle RST est rectangle en T. Son hypoténuse est [RS].'), MEP.html('ul', {}, [
        ['Deux longueurs connues : théorème de Pythagore, ', T.f('RS² = RT²+TS²'), '.'],
        ['Cosinus d’un angle aigu : ', T.f('cos(ang(TRS)) = RT/RS'), ' (côté adjacent sur hypoténuse).'],
        ['Avec la calculatrice, la touche cos⁻¹ donne l’angle quand on connaît son cosinus.'],
        ['Les deux angles aigus sont complémentaires : leur somme est égale à 90°.']].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
