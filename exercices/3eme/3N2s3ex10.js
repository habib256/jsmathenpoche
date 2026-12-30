/*
 * 3N2s3ex10.js — « Associer un développement à une expression factorisée »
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
    id: '3N2s3ex10',
    titre: 'Associer un développement à une expression factorisée',
    questions: 5,
    essais: 2,
    modules: ['etiquettes', 'formules', 'expressions', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    remarques: { vide: 'Il faut placer les étiquettes !', incomplet: 'Il reste une place à remplir !' },
    messages: { faux: function (q, r) { const n = exo.fautes(q, r).length; return n === 1 ? 'Une étiquette est mal placée !' : n + ' étiquettes sont mal placées !'; } },
    // Les questions 1 et 2 emploient les mêmes expressions, les questions 3 et 4 aussi.
    preparer: function (alea) {
      const couple = function (bon) { return MEP.identites3N2.jusqua(function () { return [alea.entier(2, 7), alea.entier(2, 5)]; }, bon); }, un = function (t) { return t[0] > t[1]; };
      const u = couple(un);
      return [u, couple(function (t) { return t[0] !== t[1] && t[0] !== t[1] * t[1]; }), couple(function (t) { return un(t) && (t[0] !== u[0] || t[1] !== u[1]); })];
    },
    // Expressions : identifiant, écriture ; f… : factorisées, d… : développées, l… : leurres
    expressions: function (serie, a, b) {
      const e = {}, x = a + 'x', y = b + 'x';
      e.f1 = '(' + x + '+' + b + ')²'; e.f2 = '(' + x + '+' + b + ')(' + x + '−' + b + ')'; e.f3 = '(' + y + '−' + a + ')²';
      e.d1 = a * a + 'x²+' + 2 * a * b + 'x+' + b * b; e.d2 = a * a + 'x²−' + b * b; e.d3 = b * b + 'x²−' + 2 * a * b + 'x+' + a * a;
      if (serie === 'B') { e.f2 = '(' + x + '−' + b + ')(' + x + '+' + b + ')'; e.f4 = a + '(' + y + '²−' + a + ')'; e.d4 = a * b + 'x²−' + a * a; e.d1 = a * a + 'x²+' + b * b; }
      else { e.f4 = '(' + x + '+' + b + ')(' + y + '−' + a + ')'; e.d4 = MEP.developper(e.f4); e.l1 = a + 'x²+' + 2 * a * b + 'x+' + b * b; e.l2 = a + 'x²−' + b * b; e.l3 = b * b + 'x²−' + a * b + 'x+' + a * a; e.l4 = a * b + 'x²−' + a * b; }
      return e;
    },
    tirer: function (numero, alea, partie) {
      const k = [0, 0, 1, 1, 2][numero - 1], t = partie.serie[k], serie = k === 1 ? 'B' : 'A', classer = numero === 1 || numero === 3, m = function (l) { return alea.melange(l); }, F = ['f1', 'f2', 'f3', 'f4'], D = ['d1', 'd2', 'd3', 'd4'];
      return { serie: serie, a: t[0], b: t[1], classer: classer, textes: exo.expressions(serie, t[0], t[1]), rangs: classer ? [] : m(F), jetons: classer ? m(F.concat(D)) : numero === 5 ? m(D.concat(['l1', 'l2', 'l3', 'l4'])) : m(D).concat(numero === 4 ? ['rien'] : []) };
    },
    places: function (q) { return q.classer ? ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4'] : ['p1', 'p2', 'p3', 'p4']; },
    // Série B : (ax+b)² n'a pas de développement parmi les étiquettes.
    attendu: function (q, n) { const f = q.rangs[Number(n[1]) - 1]; return q.serie === 'B' && f === 'f1' ? 'rien' : f.replace('f', 'd'); },
    fautes: function (q, r) { return exo.places(q).filter(function (n) { return q.classer ? r[n][0] !== (n[0] === 'a' ? 'f' : 'd') : r[n] !== exo.attendu(q, n); }); },
    verifier: function (q, r) {
      const l = exo.places(q), n = l.filter(function (p) { return r[p]; }).length;
      return !n ? 'vide' : n < l.length ? 'incomplet' : exo.fautes(q, r).length ? 'faux' : 'juste';
    },
    solution: function (q) { return exo.places(q).reduce(function (o, n) { o[n] = q.classer ? (n[0] === 'a' ? 'f' : 'd') + n[1] : exo.attendu(q, n); return o; }, {}); },
    autresJustes: function (q) { // l'ordre des étiquettes dans une colonne est libre
      const s = exo.solution(q), l = exo.places(q), t = [];
      if (q.classer) l.forEach(function (u, i) { l.slice(i + 1).forEach(function (v) { if (u[0] === v[0]) { const o = Object.assign({}, s); o[u] = s[v]; o[v] = s[u]; t.push(o); } }); });
      return t;
    },
    exemples: function (q) {
      const s = exo.solution(q), e = function (u, v) { const o = Object.assign({}, s); o[u] = s[v]; o[v] = s[u]; return o; }, v = Object.assign({}, s, q.classer ? { b4: '' } : { p4: '' });
      return q.classer ? [[e('a1', 'b1'), 'faux'], [v, 'incomplet']] : [[e('p1', 'p2'), 'faux'], [v, 'incomplet']];
    },
    consigne: function (q, champ) {
      const I = MEP.identites3N2, h = MEP.html, colonne = function (titre, l) { return h('div', { style: 'flex:1 1 210px;margin:0 8px 8px 0;padding:6px;border:2px solid #1f4e79;border-radius:6px' }, [h('p', { style: 'margin:0 0 6px;font-weight:bold' }, titre)].concat(l.map(function (n) { return h('div', { style: 'margin:4px 0' }, champ(n)); }))); };
      if (q.classer) return [I.p('Place chaque étiquette dans la colonne qui convient. $x$ désigne un nombre quelconque.'), h('div', { style: 'display:flex;flex-wrap:wrap' }, [colonne('Forme factorisée', ['a1', 'a2', 'a3', 'a4']), colonne('Forme développée', ['b1', 'b2', 'b3', 'b4'])])];
      return [I.p('Place en face de chaque expression factorisée l’expression développée qui lui est égale. $x$ désigne un nombre quelconque.' + (q.jetons.indexOf('rien') >= 0 ? ' S’il n’y en a pas, place l’étiquette « aucune ».' : ''))]
        .concat(q.rangs.map(function (f, i) { return h('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;margin:6px 0' }, [h('span', { style: 'min-width:190px;margin-right:8px' }, [MEP.formule(q.textes[f]), q.jetons.indexOf('rien') >= 0 ? ' : ' : ' = ']), champ('p' + (i + 1))]); }));
    },
    saisie: function (q) {
      const cibles = {};
      exo.places(q).forEach(function (n) { cibles[n] = { etiquette: q.classer ? (n[0] === 'a' ? 'Forme factorisée ' : 'Forme développée ') + n[1] : 'Forme développée de l’expression ' + n[1] }; });
      return { type: 'etiquettes', cibles: cibles, etiquettes: q.jetons.map(function (j) { return [j, j === 'rien' ? 'aucune' : MEP.formule(q.textes[j])]; }) };
    },
    explication: function (q) {
      const I = MEP.identites3N2, t = q.textes;
      if (q.classer) return [I.p('Une forme factorisée est un produit, par exemple $' + t.f2 + '$ ou $' + t.f1 + '$. Une forme développée est une somme de termes sans parenthèses à développer, par exemple $' + t.d2 + '$ ou $' + t.d3 + '$.')];
      return [I.p('On développe chaque produit :'), MEP.lignesFormules(q.rangs.map(function (f) { return [null, t[f] + ' = ' + MEP.developper(t[f])]; }))].concat(q.serie === 'B' ? I.p('$' + t.f1 + '$ n’est égale à aucune des expressions proposées : $' + t.d1 + '$ n’a pas de double produit.') : []);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Une expression factorisée est un produit : $(n+8)²$, $(n+8)(n−8)$ ou $8(n²−1)$. Une expression développée est une somme de termes, sans parenthèses à développer : $n²+16n+64$ ou $8n²−8$.', 'Pour associer deux formes, développe la forme factorisée :', [[null, '(a+b)² = a²+2ab+b²'], [null, '(a−b)² = a²−2ab+b²'], [null, '(a+b)(a−b) = a²−b²'], [null, '(a+b)(c+d) = ac+ad+bc+bd']], 'Pour choisir vite, compare d’abord le terme en $x²$ et le nombre seul, puis le terme en $x$.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
