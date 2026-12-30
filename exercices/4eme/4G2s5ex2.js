/*
 * 4G2s5ex2.js — « D’autres rapports de longueurs égaux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; };
  const exo = {
    id: '4G2s5ex2',
    titre: 'D’autres rapports de longueurs égaux',
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales'],
    remarques: { oppose: 'C’est vrai aussi, mais garde les soustractions dans l’ordre de l’énoncé !', autre: 'C’est vrai, mais ce n’est pas ce que l’on déduit du calcul !', vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', ailleurs: 'C’est vrai, mais ce ne sont pas les points ou les triangles demandés !' },
    messages: { produits: 'Faux ! Vérifie les produits en croix !', calcul: 'Faux ! Vérifie ton calcul avec les lettres !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    // Les trois premières questions gardent la même figure ; ensuite, une nouvelle figure à chaque fois.
    preparer: function (alea) { return H().tirer(alea); },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero, cas: alea.entier(0, 1), sens: alea.entier(0, 1), abc: alea.parmi(4, 'abcdkmnp'.split('')) }, numero < 4 ? partie.serie : H().tirer(alea)); },
    places: function (q) {
      const G = ['AB', 'AC'], P = ['AI', 'AJ'], R = ['IB', 'JC'], c = q.cas, base = c ? [P, G, R] : [G, P, R], k = q.numero;
      if (k === 1) return [{ genre: 'rapports', pose: [P, G], fixes: ['n1', 'd1'], vrais: [R] }];
      const f = k === 3 ? ['n1', 'd1', 'n2', 'd2'] : k === 4 ? ['n1', 'd1'].concat(q.sens ? ['d2', 'd3'] : ['n2', 'n3']) : k === 5 ? ['n1', 'd1'].concat(q.sens ? ['d2', 'n3'] : ['n2', 'd3']) : k === 6 ? ['n1', 'd1', q.sens ? 'd2' : 'n2'] : k === 7 ? (q.sens ? ['d1', 'd2', 'd3'] : ['n1', 'n2', 'n3']) : k === 8 ? ['n1', 'd1'] : k === 9 ? (q.sens ? ['d1', 'd2'] : ['n1', 'n2']) : q.sens ? ['d1', 'n2'] : ['n1', 'd2'];
      return [{ genre: 'rapports', pose: k < 4 || k === 7 || k > 8 ? [G, P, R] : base, fixes: f }];
    },
    // Question 1 : deux produits ; question 2 : calcul avec des lettres, places m, e1 à e6, u et v.
    lettres: function (q) { const a = q.abc[0], b = q.abc[1], c = q.abc[2], d = q.abc[3]; return { m: b + c, e1: d, e2: a, e3: c, e4: c, e5: b, e6: d, u: a + '−' + c, v: b + '−' + d }; },
    solution: function (q) { return q.numero === 2 ? exo.lettres(q) : Object.assign(q.numero === 1 ? exo.produits(q) : {}, H().solution(q, exo.places(q))); },
    produits: function (q) { const n = function (r) { return MEP.t4.nom(q, r); }; return { p1: n('AI'), p2: n('AC'), p3: n('AJ'), p4: n('AB') }; },
    jugerProduits: function (q, r) {
      const n = function (x) { return MEP.t4.nom(q, x); }, l = ['p1', 'p2', 'p3', 'p4'], pareil = MEP.g3.memesLettres;
      if (l.some(function (x) { return r[x].length < 2 || r[x][0] === r[x][1]; })) return { code: 'lettres', fautes: [] };
      const est = function (x, y, a, b) { return pareil(r[x], n(a)) && pareil(r[y], n(b)) || pareil(r[x], n(b)) && pareil(r[y], n(a)); };
      if (est('p1', 'p2', 'AI', 'AC') && est('p3', 'p4', 'AJ', 'AB') || est('p1', 'p2', 'AJ', 'AB') && est('p3', 'p4', 'AI', 'AC')) return { code: 'juste', fautes: [] };
      const bon = function (x, y) { return est(x, y, 'AI', 'AC') || est(x, y, 'AJ', 'AB'); };
      const f = (bon('p1', 'p2') ? [] : ['p1', 'p2']).concat(bon('p3', 'p4') ? [] : ['p3', 'p4']);
      return { code: 'produits', fautes: f.length ? f : ['p3', 'p4'] };
    },
    jugerLettres: function (q, r) {
      const s = exo.lettres(q), a = q.abc[0], b = q.abc[1], c = q.abc[2], d = q.abc[3], net = function (t) { return String(t).replace(/[\s×]/g, '').replace(/-/g, '−'); }, f = [], v = {};
      Object.keys(s).forEach(function (n) { v[n] = net(r[n]); });
      if (v.m !== b + c && v.m !== c + b) f.push('m');
      const e = [1, 2, 3, 4, 5, 6].map(function (i) { return v['e' + i]; }), t = e.join(' '), fr = v.u + '/' + v.v;
      const ok = [[d, a, c, c, b, d], [c, b, d, d, a, c]].map(function (l) { return l.join(' '); }), oppose = [[d, c, a, c, d, b], [c, d, b, d, c, a]].map(function (l) { return l.join(' '); });
      let doux = '';
      if (oppose.indexOf(t) >= 0 || fr === c + '−' + a + '/' + d + '−' + b) doux = 'oppose';
      if (ok.indexOf(t) < 0 && oppose.indexOf(t) < 0) { const w = ok.map(function (o) { const l = o.split(' '); return e.reduce(function (z, x, i) { return x === l[i] ? z : z.concat('e' + (i + 1)); }, []); }); f.push.apply(f, w[1].length < w[0].length ? w[1] : w[0]); }
      if (fr === a + '/' + b || fr === c + '/' + d) doux = doux || 'autre';
      else if (fr !== a + '−' + c + '/' + b + '−' + d && fr !== c + '−' + a + '/' + d + '−' + b) { if (v.u !== s.u) f.push('u'); if (v.v !== s.v) f.push('v'); }
      return { code: f.length > 1 ? 'plusieurs' : f.length ? 'calcul' : doux || 'juste', fautes: f };
    },
    verifier: function (q, r) {
      const l = Object.keys(exo.solution(q)), vides = l.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === l.length ? 'vide' : 'incomplet';
      if (q.numero === 2) return exo.jugerLettres(q, r).code;
      const c = H().verifier(q, exo.places(q), r);
      if (q.numero > 1) return c;
      const p = exo.jugerProduits(q, r).code;
      return p === 'lettres' || c === 'lettres' ? 'lettres' : p === 'juste' ? c : c === 'juste' || c === 'ailleurs' ? p : 'plusieurs';
    },
    fautes: function (q, r) { return q.numero === 2 ? exo.jugerLettres(q, r).fautes : (q.numero === 1 ? exo.jugerProduits(q, r).fautes : []).concat(H().fautes(q, exo.places(q), r)); },
    exemples: function (q) {
      const s = exo.solution(q), n = function (r) { return MEP.t4.nom(q, r); }, avec = function (o) { return Object.assign({}, s, o); }, a = q.abc[0], b = q.abc[1], c = q.abc[2], d = q.abc[3], k = q.numero;
      if (k === 1) return [[avec({ p1: n('AJ'), p2: n('AB'), p3: n('AC'), p4: n('AI') }), 'juste'], [avec({ p2: n('AB'), p4: n('AC') }), 'produits'], [avec({ n2: n('IB'), d2: n('JC') }), 'ailleurs'], [avec({ n2: n('AC'), d2: n('AB') }), 'renverse'], [avec({ n2: n('AI'), d2: n('AJ') }), 'double'], [avec({ p2: n('AB'), p4: n('AC'), n2: n('AC'), d2: n('AB') }), 'plusieurs'], [avec({ p1: 'AA' }), 'lettres'], [avec({ p1: '' }), 'incomplet']];
      if (k === 2) return [[avec({ m: c + b, e1: c, e2: b, e3: d, e4: d, e5: a, e6: c }), 'juste'], [avec({ m: c + d }), 'calcul'], [avec({ e1: a, e4: b }), 'plusieurs'], [avec({ e2: c, e3: a, e5: d, e6: b }), 'oppose'], [avec({ u: c + '−' + a, v: d + '−' + b }), 'oppose'], [avec({ u: a, v: b }), 'autre'], [avec({ v: '' }), 'incomplet']];
      const l = [], faux = Object.keys(s)[0], z = {};
      z[faux] = n('BC'); l.push([avec(z), 'rapports']);
      if (k === 8) l.push([avec({ n3: s.n2, d3: s.d2 }), 'double']);
      return l.concat(H().exemples(q, exo.places(q)));
    },
    explication: function (q) {
      const n = function (r) { return MEP.t4.nom(q, r); }, a = q.abc[0], b = q.abc[1], c = q.abc[2], d = q.abc[3];
      if (q.numero === 1) return 'Les produits en croix de l’égalité donnée sont égaux. On écrit ensuite chaque longueur prise sur [' + n('AB') + '] au-dessus de celle qui lui correspond sur [' + n('AC') + '].';
      if (q.numero === 2) return 'On vient de démontrer la propriété : si a, b, c et d sont quatre nombres non nuls avec b ≠ d et si a/b = c/d, alors a/b = c/d = (a − c)/(b − d). Ici, on obtient (' + a + ' − ' + c + ')/(' + b + ' − ' + d + ').';
      return 'Les numérateurs sont des longueurs du côté [' + n('AB') + '], les dénominateurs les longueurs correspondantes du côté [' + n('AC') + ']. De plus, ' + n('AB') + ' − ' + n('AI') + ' = ' + n('IB') + ' et ' + n('AC') + ' − ' + n('AJ') + ' = ' + n('JC') + '.';
    },
    rappel: function () { const f = MEP.fraction, s = function (l) { return MEP.html('span', { style: 'white-space:nowrap' }, l); }; return MEP.t4.p(['Rappel : si a, b, c et d sont quatre nombres non nuls avec b ≠ d et si ', s([f('a', 'b'), ' = ', f('c', 'd')]), ', alors on a aussi ', s([f('a', 'b'), ' = ', f('c', 'd'), ' = ', f('a − c', 'b − d')]), '.']); },
    consigne: function (q, champ) {
      const T = MEP.t4, f = MEP.fraction, h = MEP.html, n = function (r) { return T.nom(q, r); }, k = q.numero, s = function (l) { return h('span', { style: 'white-space:nowrap' }, l); }, l = exo.places(q);
      const donnees = T.p('Données : ' + n('I') + ' est sur [' + n('AB') + '], ' + n('J') + ' est sur [' + n('AC') + ']. (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.');
      if (k === 1) return [donnees, T.p(['La propriété de Thalès donne l’égalité : ', s([f(n('AI'), n('AB')), ' = ', f(n('AJ'), n('AC'))]), '.']), T.p(['Les produits en croix sont égaux : ', s([champ('p1'), ' × ', champ('p2'), ' =']), ' ', s([champ('p3'), ' × ', champ('p4')])]), T.p('On en déduit :'), H().rapports(q, l[0], champ)];
      if (k === 2) {
        const a = q.abc[0], b = q.abc[1], c = q.abc[2], d = q.abc[3], lettre = function (x) { const e = champ(x), c = e && e.querySelector && e.querySelector('.champ') || e; if (c && c.style) c.style.minWidth = '64px'; return e; }; // sinon la ligne dépasse le cadre
        return [T.p([T.liste(q.abc) + ' sont quatre nombres non nuls, avec ' + b + ' ≠ ' + d + ', tels que ', s([f(a, b), ' = ', f(c, d)]), '.']), T.p(['Les produits en croix sont égaux : ', s([a + d + ' = ', champ('m')])]), T.p(['On soustrait ' + c + d + ' à chaque membre : ', s(a + d + ' − ' + c + d + ' = ' + b + c + ' − ' + c + d)]),
          T.p(['On factorise chaque membre : ', s([lettre('e1'), ' (', lettre('e2'), ' − ', lettre('e3'), ')']), ' = ', s([lettre('e4'), ' (', lettre('e5'), ' − ', lettre('e6'), ')'])]), T.p(['On obtient donc : ', s([f(c, d), ' = ', f(champ('u'), champ('v'))])])];
      }
      return [exo.rappel(), donnees, T.p(k === 3 ? 'D’après la question 1, les deux premiers quotients sont égaux. On obtient alors :' : 'La propriété de Thalès et le rappel permettent de démontrer que :'), H().rapports(q, l[0], champ)];
    },
    figure: function (q, zone) {
      if (q.numero !== 2) return H().figure(q, zone);
      zone.append(MEP.html('p', { style: 'text-align:center;font-size:1.4em' }, [MEP.fraction(q.abc[0], q.abc[1]), ' = ', MEP.fraction(q.abc[2], q.abc[3])]));
    },
    aide: function (zone) {
      const T = MEP.t4, f = MEP.fraction;
      H().aide(zone);
      zone.append(T.p(['Produits en croix : si ', f('2', '3'), ' = ', f('8', '12'), ', alors 2 × 12 = 3 × 8.']), T.p('Factoriser : 5r + 5s = 5(r + s) ; rs − ts = s(r − t).'), T.p(['Si deux quotients sont égaux, on garde la même valeur en soustrayant les numérateurs entre eux et les dénominateurs entre eux : ', f('8', '12'), ' = ', f('2', '3'), ' = ', f('8 − 2', '12 − 3'), ' = ', f('6', '9'), '.']), T.p('Dans le triangle RST, les longueurs prises sur [RS] vont toutes au même étage, et celles prises sur [RT] à l’autre étage.'));
    },
    saisie: function (q) {
      const o = H().saisie(q, exo.places(q)), c = {};
      if (q.numero === 1) { ['p1', 'p2', 'p3', 'p4'].forEach(function (p) { c[p] = { max: 2, etiquette: 'Longueur' }; }); return Object.assign(o, { champs: Object.assign(c, o.champs) }); }
      if (q.numero !== 2) return o;
      Object.keys(exo.lettres(q)).forEach(function (p) { c[p] = { max: p === 'm' || p === 'u' || p === 'v' ? 3 : 1, etiquette: p === 'u' ? 'Numérateur' : p === 'v' ? 'Dénominateur' : p === 'm' ? 'Produit' : 'Lettre' }; });
      return { type: 'champs', touches: q.abc.slice().sort().concat('−', '×'), minuscules: true, champs: c };
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
