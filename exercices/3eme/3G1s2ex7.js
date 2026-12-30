/*
 * 3G1s2ex7.js — « Avec une inconnue »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; }, U = function () { return MEP.thales3G1; };
  const exo = {
    id: '3G1s2ex7',
    titre: 'Avec une inconnue',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales', 'exercices/communs/3G1s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Une expression est mal écrite !', approche: 'Tu y es presque : écris la valeur exacte !', ailleurs: 'C’est vrai, mais écris une égalité avec x et l’expression de l’autre côté en fonction de x !' },
    messages: {
      egalite: 'Faux ! Cette égalité n’est pas celle de Thalès !',
      autre: function (q) { return 'Faux ! Regarde bien l’ordre des points sur la droite (' + MEP.t4.nom(q, exo.roles(q).r) + ') !'; },
      resultat: 'Faux ! Vérifie ton calcul !'
    },
    // Questions 1 et 2 : même figure (triangles emboîtés) ; 3 et 4 : même figure (papillon) ; 5 : un autre papillon.
    nouvelle: function (alea, papillon) {
      for (;;) {
        const q = U().tirer(alea, papillon);
        q.cote = alea.entier(0, 1); // 0 : on cherche AI ; 1 : on cherche AJ
        const o = exo.roles(q);
        if (q.L[o.p] !== q.L[o.r] && q.L[o.g] !== q.L[o.r]) return q;
      }
    },
    preparer: function (alea) { return [exo.nouvelle(alea, false), exo.nouvelle(alea, true)]; },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, numero < 5 ? partie.serie[numero < 3 ? 0 : 1] : exo.nouvelle(alea, true)); },
    // x cherché, X l'autre longueur depuis A, r la longueur donnée sur la même droite ; p et g les longueurs connues sur l'autre droite, m leur somme ou leur différence.
    roles: function (q) { return q.cote ? { x: 'AJ', X: 'AC', r: 'JC', p: 'AI', g: 'AB', m: 'IB' } : { x: 'AI', X: 'AB', r: 'IB', p: 'AJ', g: 'AC', m: 'JC' }; },
    nb: function (q, r) { return MEP.saisi(MEP.decimal(q.L[r], 2)); },
    ecrit: function (q) { return q.numero === 1 || q.numero === 3; },
    places: function (q) { return [{ genre: 'resultat', nom: 'r1', vaut: q.L[exo.roles(q).x] }]; },
    grand: function (q) { const r = exo.nb(q, exo.roles(q).r); return q.papillon ? r + '−x' : 'x+' + r; },
    solution: function (q) { const o = exo.roles(q); return exo.ecrit(q) ? { n1: 'x', d1: exo.grand(q), n2: exo.nb(q, o.p), d2: exo.nb(q, o.g) } : H().solution(q, exo.places(q)); },
    juger: function (q, r) { // n1/d1 = n2/d2 : toutes les formes de l'égalité (renversée, membres échangés, moyens échangés)
      const o = exo.roles(q), v = function (x) { return exo.nb(q, x); }, E = { p: v(o.p), g: v(o.g), m: v(o.m), x: 'x', X: exo.grand(q), r: v(o.r), Y: q.papillon ? 'x+' + v(o.r) : v(o.r) + '−x' }, noms = ['n1', 'd1', 'n2', 'd2'];
      if (noms.some(function (n) { return MEP.lireFormule(r[n]).code; })) return { code: 'ecriture', fautes: [] };
      const est = function (nom, cle) { return MEP.comparerExpressions(r[nom], E[cle]).code === 'juste'; }, suite = function (l) { return noms.every(function (n, i) { return est(n, l[i]); }); };
      const formes = function (a, b, c, d) { return [[a, b, c, d], [c, d, a, b], [b, a, d, c], [d, c, b, a], [a, c, b, d], [b, d, a, c], [c, a, d, b], [d, b, c, a]]; };
      if (formes('p', 'g', 'x', 'X').some(suite)) return { code: 'juste', fautes: [] };
      if (formes('p', 'm', 'x', 'r').concat(formes('g', 'm', 'X', 'r')).some(suite)) return { code: 'ailleurs', fautes: [] };
      const f = formes('p', 'g', 'x', 'X').map(function (s) { return noms.filter(function (n, i) { return !est(n, s[i]); }); }).sort(function (a, b) { return a.length - b.length; })[0];
      return { code: formes('p', 'g', 'x', 'Y').some(suite) ? 'autre' : 'egalite', fautes: f };
    },
    verifier: function (q, r) {
      if (!exo.ecrit(q)) return H().verifier(q, exo.places(q), r);
      const vides = ['n1', 'd1', 'n2', 'd2'].filter(function (n) { return !r[n]; }).length;
      return vides ? (vides === 4 ? 'vide' : 'incomplet') : exo.juger(q, r).code;
    },
    fautes: function (q, r) { return exo.ecrit(q) ? exo.juger(q, r).fautes : H().fautes(q, exo.places(q), r); },
    exemples: function (q) {
      if (!exo.ecrit(q)) return H().exemples(q, exo.places(q));
      const s = exo.solution(q), o = exo.roles(q), v = function (r) { return exo.nb(q, r); }, avec = function (x) { return Object.assign({}, s, x); };
      return [[{ n1: s.d2, d1: s.n2, n2: s.d1, d2: 'x' }, 'juste'], [{ n1: s.n2, d1: 'x', n2: s.d2, d2: s.d1 }, 'juste'], [avec({ d1: q.papillon ? '−x+' + v(o.r) : v(o.r) + '+x' }), 'juste'],
        [{ n1: 'x', d1: v(o.r), n2: s.n2, d2: v(o.m) }, 'ailleurs'], [avec({ d1: q.papillon ? 'x+' + v(o.r) : v(o.r) + '−x' }), 'autre'], [avec({ d1: v(o.r) }), 'egalite'], [avec({ n2: s.d2, d2: s.n2 }), 'egalite'], [avec({ d1: 'x+' }), 'ecriture'], [avec({ n1: '' }), 'incomplet']];
    },
    explication: function (q) {
      const o = exo.roles(q), T = MEP.t4, f = MEP.fraction, n = function (r) { return T.nom(q, r); }, v = function (r) { return H().nombre(q.L[r]); }, produit = MEP.decimal(q.L[o.p] * q.L[o.r], 4).texte(), s = q.papillon ? ' − ' : ' + ';
      const lien = n('A') + ' est entre ', grand = q.papillon ? v(o.r) + ' − x' : 'x + ' + v(o.r);
      const debut = (q.papillon ? lien + n(o.X[1]) + ' et ' + n(o.x[1]) : n(o.x[1]) + ' est entre ' + n('A') + ' et ' + n(o.X[1])) + ', donc ' + n(o.X) + ' = ' + (q.papillon ? n(o.r) + ' − ' + n(o.x) : n(o.x) + ' + ' + n(o.r)) + ' = ' + grand + '.';
      if (exo.ecrit(q)) return [debut + ' On remplace dans ', MEP.html('span', { style: 'white-space:nowrap' }, [f(n(o.x), n(o.X)), ' = ', f(n(o.p), n(o.g)), '.'])];
      const l = ['Les produits en croix sont égaux : ' + v(o.g) + ' × x = ' + v(o.p) + ' × (' + grand + ').', v(o.g) + 'x = ' + v(o.p) + ' × ' + v(o.r) + s + v(o.p) + 'x, donc ' + v(o.m) + 'x = ' + produit + '.', 'x = ' + produit + ' ÷ ' + v(o.m) + ' = ' + v(o.x) + '. Donc ' + n(o.x) + ' = ' + H().mesure(q, o.x) + '.'];
      if (!q.papillon) l[1] = v(o.g) + 'x = ' + v(o.p) + 'x + ' + v(o.p) + ' × ' + v(o.r) + ', donc ' + v(o.m) + 'x = ' + produit + '.';
      return H().lignes(q.numero === 5 ? ['On pose ' + n(o.x) + ' = x. ' + debut].concat(l) : l);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, f = MEP.fraction, h = MEP.html, n = function (r) { return T.nom(q, r); }, v = function (r) { return H().nombre(q.L[r]); }, o = exo.roles(q), x = function () { return h('i', {}, 'x'); }, serre = function (l) { return h('span', { style: 'white-space:nowrap' }, l); };
      const m = [T.p(H().donnees(q, [o.p, o.g, o.r]))].concat(U().situation(q, champ), T.p(['Donc, d’après la propriété de Thalès, on a : ', U().egaux(q), '.']));
      if (q.numero === 5) return m.concat(T.p('Calcule ' + n(o.x) + '.'), U().libres(q, champ, [o.x]));
      if (exo.ecrit(q)) return m.concat(T.p(['On pose ' + n(o.x) + ' = ', x(), '. Écris une égalité de deux quotients avec ', x(), ' et les longueurs données :']), h('p', {}, MEP.rapports(2, champ)));
      return m.concat(T.p(['En posant ' + n(o.x) + ' = ', x(), ', on obtient : ', serre([f(x(), q.papillon ? [v(o.r) + ' − ', x()] : [x(), ' + ' + v(o.r)]), ' = ', f(v(o.p), v(o.g))]), '. Résous cette équation.']), U().libres(q, champ, [o.x]));
    },
    figure: function (q, zone) { U().figure(q, zone); },
    aide: function (zone) {
      const T = MEP.t4, f = MEP.fraction;
      U().aide(zone, ['US n’est pas le côté d’un des deux triangles. On pose RU = x, puis on écrit RS en fonction de x, en regardant bien l’ordre des points.']);
      zone.append(T.p(['Figure de gauche, avec RV = 2 cm, RT = 5 cm et US = 6 cm : RS = x + 6, donc ', f('x', 'x + 6'), ' = ', f('2', '5'), '. Alors 5x = 2(x + 6), 5x = 2x + 12, 3x = 12 et x = 4.']),
        T.p(['Figure de droite, avec RV = 2 cm, RT = 3 cm et US = 10 cm : RS = 10 − x, donc ', f('x', '10 − x'), ' = ', f('2', '3'), '. Alors 3x = 2(10 − x), 3x = 20 − 2x, 5x = 20 et x = 4.']));
    },
    saisie: function (q) {
      if (!exo.ecrit(q)) return H().saisie(q, exo.places(q));
      const c = {};
      ['n1', 'd1', 'n2', 'd2'].forEach(function (n) { c[n] = { max: 9, etiquette: (n[0] === 'n' ? 'Numérateur ' : 'Dénominateur ') + n[1] }; });
      return { type: 'expressions', lettres: ['x'], touches: MEP.t4.DECIMAL.concat('x', '+', '−'), champs: c };
    },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
