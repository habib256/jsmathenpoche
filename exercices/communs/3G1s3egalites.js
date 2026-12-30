/*
 * exercices/communs/3G1s3egalites.js — suites de rapports égaux à compléter : troisième, puis sixième rapport de Thalès (3G1s5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const R = MEP.egalites3G1s3 = MEP.egalites3G1s3 || {};
  const K = function () { return MEP.thales3G1s3; };
  R.modules = ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs', 'exercices/communs/3G1s3egalites'];

  // Suite de quotients : q.t = [[haut, bas, haut donné, bas donné], …]. Champs n1, d1, n2, d2…
  R.solution = function (q) {
    const s = {};
    q.t.forEach(function (x, i) { if (!x[2]) s['n' + (i + 1)] = K().nom(q, x[0]); if (!x[3]) s['d' + (i + 1)] = K().nom(q, x[1]); });
    return s;
  };
  R.paire = function (q, v) { return /^..$/.test(v) && v[0] !== v[1] && v.split('').every(function (l) { return R.lettres(q).indexOf(l) >= 0; }); };
  // Code et champs faux. Les quotients entièrement vides au départ s'écrivent dans n'importe quel ordre.
  R.analyser = function (q, r) {
    const s = R.solution(q), l = Object.keys(s), m = K().meme, nom = function (x) { return K().nom(q, x); };
    const vides = l.filter(function (c) { return !r[c]; }).length;
    if (vides) return { code: vides === l.length ? 'vide' : 'incomplet', fautes: [] };
    if (l.some(function (c) { return !R.paire(q, r[c]); })) return { code: 'lettres', fautes: [] };
    // Quotients égaux aux autres, mais pas ceux que l'énoncé demande (q.autres = [[haut, bas], …]) : remarque gratuite si le reste est juste.
    const fautes = [], codes = [], vus = {}, libres = q.t.filter(function (x) { return !x[2] && !x[3]; });
    q.t.forEach(function (x, i) {
      const n = 'n' + (i + 1), d = 'd' + (i + 1);
      if (x[2] && x[3]) return;
      if (x[2] || x[3]) { const c = x[2] ? d : n; if (!m(r[c], s[c])) { fautes.push(c); codes.push('faux'); } return; }
      const est = function (y, a, b) { return m(r[a], nom(y[0])) && m(r[b], nom(y[1])); };
      const bon = libres.filter(function (y) { return est(y, n, d); })[0];
      if (bon && !vus[bon[0]]) { vus[bon[0]] = true; return; }
      fautes.push(n, d);
      codes.push((q.autres || []).some(function (y) { return est(y, n, d); }) ? 'autre' : q.t.some(function (y) { return est(y, n, d); }) ? 'double' : q.t.some(function (y) { return est(y, d, n); }) ? 'renverse' : 'faux');
    });
    const graves = codes.filter(function (c) { return c !== 'autre'; });
    return { code: !codes.length ? 'juste' : !graves.length ? 'autre' : graves.indexOf('faux') >= 0 ? 'rapports' : graves[0], fautes: graves.length ? fautes : [] };
  };
  R.remarques = { vide: 'Il faut compléter toutes les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !' };
  R.messages = { rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !' };
  R.exemples = function (q) {
    const s = R.solution(q), l = Object.keys(s), avec = function (o) { return Object.assign({}, s, o); }, u = {}, e = [], n = function (x) { return K().nom(q, x); };
    const retourner = {}; l.forEach(function (c) { retourner[c] = s[c][1] + s[c][0]; }); e.push([retourner, 'juste']);
    u[l[0]] = n('BC'); e.push([avec(u), 'rapports']);
    const v = {}; v[l[0]] = s[l[0]][0] + s[l[0]][0]; e.push([avec(v), 'lettres']);
    if (l.length > 1) { const w = {}; w[l[0]] = ''; e.push([avec(w), 'incomplet']); }
    const libres = []; q.t.forEach(function (x, i) { if (!x[2] && !x[3]) libres.push(i + 1); });
    libres.forEach(function (i) {
      const o = {}; o['n' + i] = s['d' + i]; o['d' + i] = s['n' + i]; e.push([avec(o), 'renverse']);
      const y = q.t.filter(function (x, j) { return j + 1 !== i; })[0], p = {}; p['n' + i] = n(y[0]); p['d' + i] = n(y[1]); e.push([avec(p), 'double']);
    });
    if (q.autres) { const o = {}; o['n' + libres[0]] = n(q.autres[0][0]); o['d' + libres[0]] = n(q.autres[0][1]); e.push([avec(o), 'autre']); }
    if (libres.length > 1) { const a = libres[0], b = libres[1], o = {}; ['n', 'd'].forEach(function (c) { o[c + a] = s[c + b]; o[c + b] = s[c + a]; }); e.push([avec(o), 'juste']); }
    return e;
  };
  R.serre = function (l) { return MEP.html('span', { style: 'white-space:nowrap' }, l); };
  R.suite = function (q, champ) { // champ absent : tout est écrit
    return MEP.html('p', { style: 'line-height:3.4' }, [].concat.apply([], q.t.map(function (x, i) {
      const c = function (r, cle, donne) { return champ && !donne ? champ(cle + (i + 1)) : K().nom(q, r); };
      return [R.serre([MEP.fraction(c(x[0], 'n', x[2]), c(x[1], 'd', x[3])), i + 1 < q.t.length ? ' = ' : '']), ' '];
    })));
  };
  R.egalite = function (l) { // [['a', 'b'], …]
    return R.serre([].concat.apply([], l.map(function (x, i) { return [i ? ' = ' : '', MEP.fraction(x[0], x[1])]; })));
  };
  R.saisie = function (q) {
    const champs = {};
    Object.keys(R.solution(q)).forEach(function (c) { champs[c] = { max: 2, etiquette: (c[0] === 'n' ? 'Numérateur' : 'Dénominateur') + ' du quotient ' + c.slice(1) }; });
    return { type: 'champs', touches: R.lettres(q), majuscules: true, champs: champs, avance: true };
  };
  R.lettres = function (q) { return Object.keys(q.n).filter(function (r) { return !q.seuls || r !== 'D' && r !== 'E'; }).map(function (r) { return q.n[r]; }).sort(); };
  // Rappel de la propriété ; moins : avec la différence en plus.
  R.rappel = function (moins) {
    const h = MEP.html, ab = ['a', 'b'], cd = ['c', 'd'], M = String.fromCharCode(8722);
    const l = [h('p', {}, [h('strong', {}, 'Rappel : '), 'si a, b, c et d sont quatre nombres relatifs non nuls avec b ≠ ' + M + 'd et si ', R.egalite([ab, cd]), ', alors on a aussi : ', R.serre([R.egalite([ab, cd, ['a + c', 'b + d']]), '.'])])];
    if (moins) l.push(h('p', {}, ['Si de plus b ≠ d, on a aussi : ', R.serre([R.egalite([ab, cd, ['a ' + M + ' c', 'b ' + M + ' d']]), '.'])]));
    return h('div', { style: 'border-left:4px solid #8aa0b5;padding:0 0 0 12px;margin:0 0 10px' }, l);
  };
  R.donnees = function (q) { const n = function (r) { return K().nom(q, r); }; return 'Données : ' + (q.n.D && !q.seuls ? 'les droites (' + n('BC') + '), (' + n('IJ') + ') et (' + n('DE') + ') sont parallèles.' : 'les droites (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.'); };
  R.aidePapillon = function (zone) { K().dessinAide(zone, true); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
