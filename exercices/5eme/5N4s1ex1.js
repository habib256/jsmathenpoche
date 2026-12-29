/*
 * 5N4s1ex1.js — « Calculs et distributivité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Mêmes questions que 5N1s3ex3. Deux temps : une décomposition ou une factorisation, puis la fin du calcul.
  // t1, t2 : questions incomplètes de 5N1calculs.js ({ lignes, sol, autres }).
  const somme = function (a, b) { return [[a, b], [b, a]]; };
  // Toutes les façons de remplir les cases : un choix par groupe de cases, dans l'ordre n1, n2…
  const combiner = function (groupes) {
    return groupes.reduce(function (l, g) { return [].concat.apply([], l.map(function (debut) { return g.map(function (x) { return debut.concat(x); }); })); }, [[]]);
  };
  const cases = function (lignes, groupes) {
    const l = combiner(groupes).map(function (v) { const s = {}; v.forEach(function (x, i) { s['n' + (i + 1)] = String(x); }); return s; });
    return { lignes: lignes, sol: l[0], autres: l.slice(1) };
  };
  // k × (grand ± petit), à développer ; facteur : 'droite', 'gauche' ou 'case' (à écrire aussi)
  const developper = function (k, grand, signe, petit, facteur, inverse) {
    const plus = signe === '+', n = plus ? grand + petit : grand - petit, p = '({n1}' + signe + '{n2})', d = plus ? somme(grand, petit) : [[grand, petit]];
    const produits = plus ? somme(grand, petit) : [[grand, petit]], lignes2 = [];
    produits.forEach(function (x) { combiner([somme(k, x[0]), somme(k, x[1])]).forEach(function (v) { lignes2.push(v); }); });
    return {
      genre: 'developper', expr: inverse ? n + '×' + k : k + '×' + n, bon: grand + signe + petit, nombre: n,
      t1: cases([facteur === 'gauche' ? k + '×' + p : facteur === 'droite' ? p + '×' + k : p + '×{n3}'], facteur === 'case' ? [d, [[k]]] : [d]),
      t2: cases(['{n1}×{n2}' + signe + '{n3}×{n4}', '{n5}' + signe + '{n6}', '{n7}'], [lignes2, plus ? somme(k * grand, k * petit) : [[k * grand, k * petit]], [[k * n]]])
    };
  };
  // expr = k × (termes), à factoriser ; total : 10 ou 100
  const factoriser = function (k, termes, signe, total, expr) {
    let ordres = [termes];
    if (signe === '+') ordres = termes.length === 2 ? somme(termes[0], termes[1]) : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(function (o) { return o.map(function (i) { return termes[i]; }); });
    return {
      genre: 'factoriser', expr: expr, facteur: k, total: total, signe: signe,
      t1: cases([termes.length === 3 ? '{n1}×({n2}+{n3}+{n4})' : '{n1}×({n2}' + signe + '{n3})'], [[[k]], ordres]),
      t2: cases(['{n1}×{n2}', '{n3}'], [somme(k, total), [[k * total]]])
    };
  };

  // Les questions des deux temps, avec la lettre.
  const partieDe = function (q, n) { return Object.assign({ lettre: q.lettre }, q['t' + n]); };
  const nombres = function (r) { return Object.keys(r).map(function (n) { return MEP.calculs.lire(r[n]).valeur; }); };
  // Une décomposition exacte, mais qui n'aide pas : 101 = 51 + 50.
  const exacte = function (q, r) {
    const v = nombres(r), moins = /−/.test(q.t1.lignes[0]), suite = function (l) { return l.reduce(function (a, b) { return moins ? a.moins(b) : a.plus(b); }); };
    const x = q.genre === 'factoriser' ? suite(v.slice(1)).fois(v[0]) : v.length === 3 ? suite(v.slice(0, 2)).fois(v[2]) : suite(v);
    return x.egale(q.genre === 'developper' && v.length === 2 ? q.nombre : MEP.calculs.resultat(q.expr));
  };
  const blocs = function (q, titre, t, champ) {
    return [MEP.html('p', {}, titre)].concat(t.lignes.map(function (l) { return MEP.calculs.ligne(q.lettre + ' = ', l, champ); }));
  };

  const exo = {
    id: '5N4s1ex1',
    titre: 'Calculs et distributivité',
    essais: 2,
    note: 'dernier',
    modules: ['deroulement', 'champs', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: { ecriture: 'Un nombre est mal écrit ! Exemples d’écritures correctes : 1\xa0250 ou 1250.', zeros: 'Supprime les zéros inutiles !', incomplet: 'Ta réponse est incomplète !' },
    preparer: function (alea) {
      const R = alea.entier, d = function (min) { return 10 * R(1, 9) + R(min, min === 1 ? 9 : 8); };
      const plus = function (sens) { // a × b + a × c, avec b + c = 10
        const k = d(2), b = 5 + R(1, 3) * alea.signe(), c = 10 - b, g = function (x) { return k + '×' + x; }, r = function (x) { return x + '×' + k; };
        return factoriser(k, [b, c], '+', 10, sens === 'E' ? g(b) + '+' + g(c) : sens === 'G' ? r(b) + '+' + r(c) : R(0, 1) ? g(b) + '+' + r(c) : r(b) + '+' + g(c));
      };
      const moins = function (sens) { // a × (100 + c) − a × c
        const k = d(1), c = R(2, 9), b = 100 + c, g = function (x) { return k + '×' + x; }, r = function (x) { return x + '×' + k; };
        return factoriser(k, [b, c], '−', 100, sens === 'F' ? g(b) + '−' + g(c) : sens === 'H' ? r(b) + '−' + r(c) : R(0, 1) ? g(b) + '−' + r(c) : r(b) + '−' + g(c));
      };
      const trois = function () {
        const k = d(2), b = 10 * R(4, 7), c = R(2, 9), e = 100 - b - c, sens = alea.un(['ggg', 'ggr', 'rgr', 'grg', 'rrr']);
        return factoriser(k, [b, c, e], '+', 100, [b, c, e].map(function (x, i) { return sens[i] === 'g' ? k + '×' + x : x + '×' + k; }).join('+'));
      };
      let p, k;
      do { p = R(2, 4); k = 10 * R(1, 3) + R(1, 9); } while (p * k >= 100);
      return [developper(d(2), 100, '+', 1, 'gauche'), developper(d(2), 100, '−', 1, 'droite', true), developper(d(2), 1000, '+', 2, 'case', true), developper(k, 1000, '−', p, 'case', true),
        plus('E'), moins('F'), plus('G'), moins('H'), R(0, 1) ? plus('I') : moins('I'), trois()].map(function (q, i) { q.lettre = 'ABCDEFGHIJ'[i]; return q; });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    consigne: function (q) { return MEP.html('p', { 'class': 'bilan' }, q.lettre + ' = ' + MEP.calculs.montrer(q.expr)); },
    temps: function (q) {
      const C = MEP.calculs, un = partieDe(q, 1), deux = partieDe(q, 2), dev = q.genre === 'developper';
      const ecrire = function (t, l) { return l.map(function (x) { return x.replace(/\{(\w+)\}/g, function (m, n) { return t.sol[n]; }); }); };
      const debut = function (r) { return MEP.calculs.noms(deux).filter(function (n) { return n !== dernier; }).every(function (n) { return C.fautes(deux, r).indexOf(n) < 0; }); };
      const dernier = dev ? 'n7' : 'n3';
      return [
        { titre: dev ? 'Décomposer' : 'Factoriser',
          consigne: function (q, champ) { return blocs(q, dev ? 'Complète par des nombres bien choisis pour le calcul mental.' : 'Factorise l’expression ci-dessus.', un, champ); },
          saisie: C.saisie(un),
          remarques: { vide: C.vide(un), autre: 'Ton égalité est juste, mais elle n’aide pas à calculer de tête. Choisis d’autres nombres !' },
          messages: { faux: dev ? 'Faux ! Il faut compléter par des nombres bien choisis !' : 'Faux ! Cherche le facteur commun.' },
          verifier: function (q, r) { const c = C.verifier(un, r); return c === 'faux' && exacte(q, r) ? 'autre' : c; },
          fautes: function (q, r) { return C.fautes(un, r); },
          solution: function () { return C.solution(un); },
          autresJustes: function () { return C.autresJustes(un); },
          explication: function () { return [dev ? C.montrer(String(q.nombre)) + ' = ' + C.montrer(q.bon) + '.' : 'Le facteur commun est ' + q.facteur + '.', C.redaction(q.lettre, [q.expr].concat(ecrire(un, un.lignes)))]; },
          exemples: function () { const s = C.solution(un), b = {}; Object.keys(s).forEach(function (n) { b[n] = s[n]; }); if (dev) { b.n1 = String(Number(un.sol.n1) - 10); b.n2 = String(q.nombre > Number(un.sol.n1) ? Number(un.sol.n2) + 10 : Number(un.sol.n1) - 10 - q.nombre); } else b.n2 = '0,5'; return C.exemples(un).filter(function (e) { return e[1] !== 'juste'; }).concat(dev && Number(b.n2) > 0 ? [[b, 'autre']] : []); } },
        { titre: dev ? 'Développer et calculer' : 'Calculer',
          consigne: function (q, champ) { return blocs(q, dev ? 'Développe ce produit et calcule.' : 'Effectue le calcul.', deux, champ); },
          saisie: C.saisie(deux),
          remarques: { vide: C.vide(deux) },
          messages: { faux: 'Certaines lignes de calcul sont incorrectes ! Reprends-les !', resultat: 'Ton dernier calcul est faux !' },
          verifier: function (q, r) { const c = C.verifier(deux, r); return c === 'faux' && debut(r) ? 'resultat' : c; },
          fautes: function (q, r) { return C.fautes(deux, r); },
          solution: function () { return C.solution(deux); },
          autresJustes: function () { return C.autresJustes(deux); },
          explication: function () { return ['Calcul détaillé :', C.redaction(q.lettre, [q.expr].concat(ecrire(un, un.lignes), ecrire(deux, deux.lignes)))]; },
          exemples: function () { const s = Object.assign({}, C.solution(deux)); s[dernier] = '98765'; return C.exemples(deux).filter(function (e) { return e[1] !== 'juste'; }).concat([[s, 'resultat']]); } }
      ];
    },
    aide: function (zone) {
      MEP.calculs.aide([
        'La multiplication est distributive par rapport à l’addition et à la soustraction : on peut développer un produit ou, dans l’autre sens, factoriser une somme ou une différence.',
        'Développer : on remplace un facteur par une somme ou une différence avec 10, 100 ou 1 000.',
        ['Y', ['43×98', '43×(100−2)', '43×100−43×2', '4300−86', '4214'], '98 est proche de 100.'],
        'Factoriser : quand un même facteur est dans tous les produits, on ne multiplie qu’une fois.',
        ['Z', ['79×822−79×812', '79×(822−812)', '79×10', '790'], 'Le facteur commun est 79.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
