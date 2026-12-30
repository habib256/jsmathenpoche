/*
 * 3G1s5ex2.js — « D'autres rapports égaux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: '3G1s5ex2',
    titre: 'D’autres rapports égaux',
    questions: 10,
    essais: 2,
    large: true,
    modules: ['exercices/communs/3G1s3egalites'].concat(['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs']),
    remarques: {
      vide: 'Il faut compléter toutes les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !',
      ecriture: 'Le dernier quotient s’écrit avec deux sommes, comme x + y !', connu: 'C’est vrai, mais on le savait déjà : utilise la ligne d’au-dessus !',
      autre: 'C’est vrai, mais il faut un quotient que l’on déduit du produit en croix !'
    },
    messages: {
      rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !',
      croix: 'Faux ! Vérifie le produit en croix !', facteurs: 'Faux ! Vérifie la factorisation !', resultat: 'Faux ! Vérifie le dernier quotient !', plusieurs: 'Faux ! Il y a plusieurs erreurs !'
    },
    // Q1 : échanger deux longueurs dans l'égalité de Thalès ; Q2 : preuve de la propriété ; Q3 : troisième quotient ; Q4 à Q10 : égalités à compléter.
    tirer: function (numero, alea) {
      if (numero === 2) { const l = alea.parmi(4, 'abcdefgh'.split('')); return { numero: 2, a: l[0], b: l[1], c: l[2], d: l[3] }; }
      const q = Object.assign(MEP.thales3G1s3.tirer(alea, { conf: 'papillon', egal: true, fraction: false }), { numero: numero }), G = ['AB', 'AC'], P = ['AI', 'AJ'], S = ['IB', 'JC'];
      const x = alea.entier(0, 1), y = alea.entier(0, 1), u = x ? P : G, v = x ? G : P; // x : premier quotient donné ; y : hauts ou bas donnés
      if (numero === 1) q.autres = [S];
      const t = function (c, haut, bas) { return [c[0], c[1], !!haut, !!bas]; };
      q.t = numero === 1 ? [['AI', 'AJ', true, true], ['AB', 'AC', false, false]] : numero === 3 ? [t(G, 1, 1), t(P, 1, 1), t(S)]
        : numero === 4 ? [t(u, 1, 1), t(v, !y, y), t(S, !y, y)] : numero === 5 ? [t(u, 1, 1), t(v, !y, y), t(S, y, !y)] : numero === 6 ? [t(u, 1, 1), t(v, !y, y), t(S)]
        : numero === 7 ? [t(G, !y, y), t(P, !y, y), t(S, !y, y)] : numero === 8 ? [t(u, 1, 1), t(v), t(S)] : numero === 9 ? [t(G, !y, y), t(P, !y, y), t(S)] : [t(G, !y, y), t(P, y, !y), t(S)];
      return q;
    },
    solution: function (q) {
      if (q.numero === 2) return { p: q.b + q.c, e1: q.d, e2: q.a, e3: q.c, e4: q.c, e5: q.b, e6: q.d, x: q.a + '+' + q.c, y: q.b + '+' + q.d };
      const s = MEP.egalites3G1s3.solution(q), n = function (r) { return MEP.thales3G1s3.nom(q, r); };
      return q.numero === 1 ? Object.assign({ p1: n('AI'), p2: n('AC'), p3: n('AJ'), p4: n('AB') }, s) : s;
    },
    preuve: function (q, r) { // -> { code, fautes } pour la question 2
      const deux = function (u, v, a, b) { return u === a && v === b || u === b && v === a; }, somme = function (t) { return /^[a-z]\+[a-z]$/.test(t); }, f = [], c = [];
      if (!deux(r.p[0], r.p[1], q.b, q.c) || r.p.length !== 2) { f.push('p'); c.push('croix'); }
      const cote = function (l, k, u, v) { return r[l[0]] === k && deux(r[l[1]], r[l[2]], u, v); }, G = ['e1', 'e2', 'e3'], D = ['e4', 'e5', 'e6'];
      const g = function (l) { return cote(l, q.d, q.a, q.c); }, d = function (l) { return cote(l, q.c, q.b, q.d); };
      if (!(g(G) && d(D) || d(G) && g(D))) { f.push.apply(f, (g(G) || d(G) ? [] : G).concat(g(D) || d(D) ? [] : D)); if (g(G) && g(D) || d(G) && d(D)) f.push.apply(f, D); c.push('facteurs'); }
      const vrai = deux(r.x[0], r.x[2], q.a, q.c) && deux(r.y[0], r.y[2], q.b, q.d) && somme(r.x) && somme(r.y);
      if (!vrai) {
        if (r.x === q.a && r.y === q.b || r.x === q.c && r.y === q.d) c.push('connu');
        else if (!somme(r.x) || !somme(r.y)) c.push('ecriture');
        else { f.push('x', 'y'); c.push('resultat'); }
      }
      const faux = c.filter(function (v) { return v !== 'connu' && v !== 'ecriture'; });
      return { code: faux.length > 1 ? 'plusieurs' : faux[0] || c[0] || 'juste', fautes: f };
    },
    analyser: function (q, r) {
      const R = MEP.egalites3G1s3;
      if (q.numero > 2) return R.analyser(q, r);
      const l = Object.keys(exo.solution(q)), vides = l.filter(function (n) { return !r[n]; }).length;
      if (vides) return { code: vides === l.length ? 'vide' : 'incomplet', fautes: [] };
      if (q.numero === 2) return exo.preuve(q, r);
      if (l.some(function (n) { return !R.paire(q, r[n]); })) return { code: 'lettres', fautes: [] };
      const m = MEP.thales3G1s3.meme, n = function (x) { return MEP.thales3G1s3.nom(q, x); }, f = [];
      const est = function (a, b, x, y) { return m(r[a], n(x)) && m(r[b], n(y)) || m(r[a], n(y)) && m(r[b], n(x)); }, u = function (a, b) { return est(a, b, 'AI', 'AC'); }, v = function (a, b) { return est(a, b, 'AJ', 'AB'); };
      if (!(u('p1', 'p2') && v('p3', 'p4') || v('p1', 'p2') && u('p3', 'p4'))) {
        const g = u('p1', 'p2') || v('p1', 'p2'), d = (u('p3', 'p4') || v('p3', 'p4')) && !(u('p1', 'p2') && u('p3', 'p4')) && !(v('p1', 'p2') && v('p3', 'p4'));
        f.push.apply(f, (g ? [] : ['p1', 'p2']).concat(d ? [] : ['p3', 'p4']));
      }
      const a = R.analyser(q, r);
      return { code: f.length ? (a.code === 'juste' || a.code === 'autre' ? 'croix' : 'plusieurs') : a.code, fautes: f.concat(a.fautes) };
    },
    verifier: function (q, r) { return exo.analyser(q, r).code; },
    fautes: function (q, r) { return exo.analyser(q, r).fautes; },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      if (q.numero > 2) return MEP.egalites3G1s3.exemples(q);
      if (q.numero === 1) return MEP.egalites3G1s3.exemples(q).filter(function (e) { return e[1] !== 'double'; }).map(function (e) { return [Object.assign({}, s, e[0]), e[1]]; }).concat([
        [avec({ p1: s.p3, p2: s.p4, p3: s.p2, p4: s.p1 }), 'juste'], [avec({ p2: s.p4, p4: s.p2 }), 'croix'], [avec({ p3: s.p1, p4: s.p2 }), 'croix'], [avec({ p2: s.p4, p4: s.p2, n1: s.d1 === undefined ? s.n2 : s.d1, n2: s.d2, d2: s.n2 }), 'plusieurs'], [avec({ n2: s.p1, d2: s.p3 }), 'double']]);
      return [[avec({ p: q.c + q.b }), 'juste'], [avec({ e1: q.c, e2: q.d, e3: q.b, e4: q.d, e5: q.c, e6: q.a }), 'juste'], [avec({ x: q.c + '+' + q.a }), 'juste'], [avec({ p: q.a + q.d }), 'croix'], [avec({ e1: q.c, e4: q.d }), 'facteurs'], [avec({ e4: s.e1, e5: s.e2, e6: s.e3 }), 'facteurs'],
        [avec({ x: s.y, y: s.x }), 'resultat'], [avec({ x: q.a, y: q.b }), 'connu'], [avec({ x: q.a + q.c }), 'ecriture'], [avec({ p: q.a + q.b, x: s.y, y: s.x }), 'plusieurs'], [avec({ x: '' }), 'incomplet']];
    },
    explication: function (q) {
      const R = MEP.egalites3G1s3, p = MEP.t4.p, F = MEP.fraction;
      if (q.numero === 2) return MEP.html('div', {}, [
        p(['On divise les deux membres de ' + q.d + '(' + q.a + ' + ' + q.c + ') = ' + q.c + '(' + q.b + ' + ' + q.d + ') par ' + q.d + '(' + q.b + ' + ' + q.d + '), qui est différent de zéro.']),
        p(['Propriété prouvée : si a, b, c et d sont quatre nombres relatifs non nuls avec b ≠ −d et si ', R.egalite([['a', 'b'], ['c', 'd']]), ', alors ', R.serre([R.egalite([['a', 'b'], ['c', 'd'], ['a + c', 'b + d']]), '.'])])]);
      const n = function (r) { return MEP.thales3G1s3.nom(q, r); };
      if (q.numero === 1) return p(['On divise les deux produits par ' + n('AJ') + ' × ' + n('AC') + '. L’ordre des facteurs, et celui des deux produits, ne change rien : ' + n('AB') + ' × ' + n('AJ') + ' = ' + n('AC') + ' × ' + n('AI') + ' est juste aussi.']);
      return p([n('A') + ' est entre ' + n('I') + ' et ' + n('B') + ', et entre ' + n('J') + ' et ' + n('C') + ' : ' + n('IB') + ' = ' + n('AB') + ' + ' + n('AI') + ' et ' + n('JC') + ' = ' + n('AC') + ' + ' + n('AJ') + '. Donc ', R.egalite([[n('AB'), n('AC')], [n('AI'), n('AJ')], [n('AB') + ' + ' + n('AI'), n('AC') + ' + ' + n('AJ')], [n('IB'), n('JC')]]), '.']);
    },
    consigne: function (q, champ) {
      const R = MEP.egalites3G1s3, p = MEP.t4.p, S = R.serre, X = ' × ';
      if (q.numero === 2) return [
        p([q.a + ', ' + q.b + ', ' + q.c + ' et ' + q.d + ' sont quatre nombres relatifs non nuls avec ' + q.b + ' ≠ −' + q.d + ', tels que ', S([R.egalite([[q.a, q.b], [q.c, q.d]]), '.'])]),
        p(['En effectuant un produit en croix, on a : ', S([q.a + q.d + ' = ', champ('p')])]),
        p(['et ainsi : ', S(q.a + q.d + ' + ' + q.c + q.d + ' = ' + q.b + q.c + ' + ' + q.c + q.d + '.')]),
        p(['Puis, en factorisant, on obtient : ', S([champ('e1'), ' ( ', champ('e2'), ' + ', champ('e3'), ' ) = ']), ' ', S([champ('e4'), ' ( ', champ('e5'), ' + ', champ('e6'), ' )'])]),
        p(['ce qui donne le résultat : ', S([MEP.fraction(champ('x'), champ('y')), ' = ', MEP.fraction(q.c, q.d), '.'])])];
      const K = MEP.thales3G1s3, n = function (r) { return K.nom(q, r); }, texte = [p(R.donnees(q))], G = [n('AB'), n('AC')], P = [n('AI'), n('AJ')];
      if (q.numero === 1) texte.push(p(['La propriété de Thalès nous donne l’égalité : ', S([R.egalite([[P[0], G[0]], [P[1], G[1]]]), '.'])]), p(['En effectuant un produit en croix, on obtient : ', S([champ('p1'), X, champ('p2')]), ' ', S([' = ', champ('p3'), X, champ('p4')])]), p('d’où on déduit :'), R.suite(q, champ));
      else {
        texte.unshift(R.rappel());
        texte.push(p(q.numero === 3 ? ['D’après la question 1, on a : ', S([R.egalite([G, P]), '.']), ' On obtient alors :'] : 'La propriété de Thalès permettrait de démontrer que :'), R.suite(q, champ));
      }
      return K.page(function (z) { K.figure(q, z); }, texte);
    },
    saisie: function (q) {
      if (q.numero !== 2) {
        const s = MEP.egalites3G1s3.saisie(q);
        if (q.numero === 1) s.champs = Object.assign({ p1: { max: 2, etiquette: 'Premier facteur du premier produit' }, p2: { max: 2, etiquette: 'Second facteur du premier produit' }, p3: { max: 2, etiquette: 'Premier facteur du second produit' }, p4: { max: 2, etiquette: 'Second facteur du second produit' } }, s.champs);
        return s;
      }
      const l = [q.a, q.b, q.c, q.d].sort(), c = { p: { max: 2, etiquette: 'Produit en croix' } };
      ['Facteur commun à gauche', 'Premier terme à gauche', 'Second terme à gauche', 'Facteur commun à droite', 'Premier terme à droite', 'Second terme à droite'].forEach(function (t, i) { c['e' + (i + 1)] = { max: 1, classe: 'chiffre', etiquette: t }; });
      c.x = { max: 3, touches: l.concat('+'), etiquette: 'Numérateur du résultat' }; c.y = { max: 3, touches: l.concat('+'), etiquette: 'Dénominateur du résultat' };
      return { type: 'champs', touches: l, champs: c, avance: true };
    },
    aide: function (zone) {
      const R = MEP.egalites3G1s3, p = MEP.t4.p, f = R.egalite;
      R.aidePapillon(zone);
      zone.append(p(['Produit en croix : si ', f([['x', 'y'], ['z', 't']]), ', alors x × t = y × z. Exemple : ', f([['2', '3'], ['4', '6']]), ' et 2 × 6 = 3 × 4.']),
        p('Factoriser : 5 × 7 + 2 × 7 = 7 × (5 + 2). Le facteur commun s’écrit devant la parenthèse.'),
        p('Sur cette figure, R est entre U et S : US = RU + RS. De même, VT = RV + RT.'),
        p('Dans une suite de quotients égaux, toutes les longueurs du haut sont sur la même droite, et toutes celles du bas sont sur l’autre droite.'),
        p(['Exemple avec des nombres : ', f([['2', '3'], ['4', '6'], ['2 + 4', '3 + 6']]), ', car ', f([['6', '9'], ['2', '3']]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
