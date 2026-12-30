/*
 * exercices/communs/4G2s1thales.js — égalités de Thalès : figure, longueurs exactes, places à compléter et vérification (4G2s3, 4G2s4ex3, 4G2s5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const H = MEP.thales4G2 = MEP.thales4G2 || {};
  const T = function () { return MEP.t4; };
  H.PAIRES = [['AI', 'AB'], ['AJ', 'AC'], ['IJ', 'BC']];

  /* ---------- Tirages exacts ---------- */

  // Grandes longueurs en dixièmes, rapport f[0]/f[1] : toutes les longueurs sont des centièmes exacts et différents.
  H.tirer = function (alea, plus) {
    const t = T(), o = plus || {};
    for (;;) {
      const f = o.rapport || [alea.un([2, 3, 6, 7, 8]), 10], l = t.cotes(alea, 50, 120, o.rapport ? f[1] : 1), k = f[0] / f[1], petit = function (x) { return x * 10 * f[0] / f[1]; }; // x multiple de f[1] ou f[1] = 10 : entier
      const L = { AB: l[0] * 10, AC: l[1] * 10, BC: l[2] * 10, AI: petit(l[0]), AJ: petit(l[1]), IJ: petit(l[2]) };
      L.IB = L.AB - L.AI; L.JC = L.AC - L.AJ;
      const v = Object.keys(L).map(function (c) { return L[c]; });
      if (v.some(function (x, i) { return v.indexOf(x) !== i; })) continue;
      const P = t.triangle(alea, l[0], l[1], l[2], [0, 0, 340, 230]);
      P.I = t.arrondi(t.sur(P.A, P.B, k)); P.J = t.arrondi(t.sur(P.A, P.C, k));
      return { n: t.lettres(alea, ['I', 'J']), k: f, L: L, P: P, unite: alea.un(['cm', 'dm', 'mm', 'm']) };
    }
  };
  H.mesure = function (q, r) { return T().mesure(q.L[r], 2, q.unite); };
  H.nombre = function (n) { return MEP.decimal(n, 2).texte(); };
  H.donnees = function (q, l) { return 'Données : (' + T().nom(q, 'IJ') + ') et (' + T().nom(q, 'BC') + ') sont parallèles, ' + T().liste(l.map(function (r) { return T().egal(T().nom(q, r), H.mesure(q, r)); })) + '.'; };
  H.valeurs = function (q, l) { const v = {}; l.forEach(function (r) { v[T().nom(q, r)] = MEP.saisi(MEP.decimal(q.L[r], 2)); }); return v; };
  H.figure = function (q, zone, titre) {
    const t = T(), n = function (r) { return t.nom(q, r); };
    MEP.preuves4G2.figure(zone, { points: t.renommer(q, q.P), segments: ['AB', 'BC', 'CA'].map(n), droites: [n('IJ')], depasse: 28, titre: titre || 'Triangle ' + n('ABC') + ' coupé par la droite (' + n('IJ') + ')' });
  };

  /* ---------- Places à compléter ----------
     { genre: 'triangle', nom } ; { genre: 'cote', nom, juste: 'AB' } ; { genre: 'paralleles', noms: ['p1', 'p2'], justes: ['IJ', 'BC'] }
     { genre: 'rapports', p: '', pose: [['AI', 'AB'], …], fixes: ['n1', 'd1'], valeurs: ['AI', 'AB'], sens: 'direct', moyens, vrais: [paires égales, mais pas demandées] }
     { genre: 'resultat', nom, vaut: centièmes } ; { genre: 'valeur', nom, vaut: '2/3', inverse: '3/2' } (module nombres-reels) */

  const noms = function (q, paires) { return paires.map(function (x) { return x.map(function (r) { return T().nom(q, r); }); }); };
  const pose = function (q, s) { // réponse complète d'une ligne de quotients
    const v = s.valeurs ? H.valeurs(q, s.valeurs) : {}, r = {};
    noms(q, s.pose).forEach(function (x, i) { r['n' + (i + 1)] = v[x[0]] || x[0]; r['d' + (i + 1)] = v[x[1]] || x[1]; });
    return r;
  };
  H.fixes = function (q, s) { const r = {}, t = pose(q, s); (s.fixes || []).forEach(function (c) { r[c] = s.valeurs ? t[c].replace('.', ',') : t[c]; }); return r; };
  H.rapports = function (q, s, champ) { return MEP.html('p', {}, MEP.rapports(s.pose.length, champ, { fixes: H.fixes(q, s), prefixe: s.p || '' })); };
  const analyser = function (q, s, r) {
    const o = { rapports: noms(q, s.pose), fixes: H.fixes(q, s), prefixe: s.p || '', moyens: !!s.moyens };
    if (s.sens) o.sens = s.sens;
    if (s.valeurs) { o.valeurs = H.valeurs(q, s.valeurs); o.remplacer = true; }
    const miens = {};
    Object.keys(solutionDe(q, s)).forEach(function (n) { miens[n] = r[n]; });
    const a = MEP.verifierRapports(miens, o);
    if (s.vrais && ['juste', 'ecriture', 'remplacer', 'vide', 'incomplet'].indexOf(a.code) < 0 && MEP.verifierRapports(miens, Object.assign({}, o, { rapports: noms(q, s.pose.concat(s.vrais)) })).code === 'juste') return { code: 'ailleurs', fautes: [] };
    return a;
  };
  const solutionDe = function (q, s) {
    const r = {}, t = T();
    if (s.genre === 'triangle') r[s.nom] = t.nom(q, 'ABC');
    else if (s.genre === 'cote') r[s.nom] = t.nom(q, s.juste);
    else if (s.genre === 'paralleles') s.noms.forEach(function (n, i) { r[n] = t.nom(q, (s.justes || ['IJ', 'BC'])[i]); });
    else if (s.genre === 'valeur') r[s.nom] = s.vaut;
    else if (s.genre === 'resultat') r[s.nom] = MEP.saisi(MEP.decimal(s.vaut, 2));
    else { const p = pose(q, s); Object.keys(p).forEach(function (c) { if ((s.fixes || []).indexOf(c) < 0) r[(s.p || '') + c] = p[c]; }); }
    return r;
  };
  H.solution = function (q, places) { return Object.assign.apply(null, [{}].concat(places.map(function (s) { return solutionDe(q, s); }))); };
  const paire = function (q, v) { return new RegExp('^[' + Object.keys(q.n).map(function (r) { return q.n[r]; }).join('') + ']{2}$').test(v) && v[0] !== v[1]; };
  const juger = function (q, s, r) {
    const t = T(), pareil = MEP.g3.memesLettres;
    if (s.genre === 'triangle') return pareil(r[s.nom], t.nom(q, 'ABC')) ? { code: 'juste', fautes: [] } : { code: 'triangle', fautes: [s.nom] };
    if (s.genre === 'cote') return !paire(q, r[s.nom]) ? { code: 'lettres', fautes: [] } : pareil(r[s.nom], t.nom(q, s.juste)) ? { code: 'juste', fautes: [] } : { code: 'cotes', fautes: [s.nom] };
    if (s.genre === 'paralleles') {
      const l = s.noms.map(function (n) { return r[n]; }), b = (s.justes || ['IJ', 'BC']).map(function (x) { return t.nom(q, x); });
      if (!l.every(function (x) { return paire(q, x); })) return { code: 'lettres', fautes: [] };
      if (pareil(l[0], b[0]) && pareil(l[1], b[1]) || pareil(l[0], b[1]) && pareil(l[1], b[0])) return { code: 'juste', fautes: [] };
      const f = s.noms.filter(function (n) { return !b.some(function (x) { return pareil(r[n], x); }); });
      return { code: 'paralleles', fautes: f.length ? f : s.noms };
    }
    if (s.genre === 'resultat') {
      const l = MEP.lireNombre(r[s.nom]);
      if (!l.valeur) return { code: 'ecriture', fautes: [] };
      const e = l.valeur.moins(MEP.decimal(s.vaut, 2)), u = MEP.decimal(1, 2);
      if (l.valeur.egale(MEP.decimal(s.vaut, 2))) return { code: 'juste', fautes: [] };
      return e.compare(u) < 0 && e.compare(MEP.decimal(-1, 2)) > 0 ? { code: 'approche', fautes: [] } : { code: 'resultat', fautes: [s.nom] };
    }
    if (s.genre === 'valeur') { // nombre décimal ou fraction
      const c = MEP.comparerReels(r[s.nom], s.vaut);
      if (c === 'juste') return { code: 'juste', fautes: [] };
      if (['ecriture', 'incomplet', 'zeros', 'denominateur_nul'].indexOf(c) >= 0) return { code: 'ecriture', fautes: [] };
      if (MEP.comparerReels(r[s.nom], s.vaut, { tolerance: '0,01' }) === 'juste') return { code: 'approche', fautes: [] };
      return { code: MEP.comparerReels(r[s.nom], s.inverse) === 'juste' ? 'inverse' : 'resultat', fautes: [s.nom] };
    }
    const a = analyser(q, s, r);
    if (s.sens && a.code === 'renverse' && a.fautes.length === 2 * s.pose.length) return { code: 'inverse', fautes: a.fautes };
    return { code: a.code === 'faux' ? 'rapports' : a.code, fautes: ['renverse', 'double', 'faux'].indexOf(a.code) >= 0 ? a.fautes : [] };
  };
  const GRATUITS = ['ailleurs', 'lettres', 'ecriture', 'remplacer', 'approche'];
  H.fautes = function (q, places, r) { return [].concat.apply([], places.map(function (s) { return juger(q, s, r).fautes; })); };
  H.verifier = function (q, places, r) {
    const l = Object.keys(H.solution(q, places)), vides = l.filter(function (n) { return !r[n]; }).length;
    if (vides) return vides === l.length ? 'vide' : 'incomplet';
    const codes = places.map(function (s) { return juger(q, s, r).code; }), mal = codes.filter(function (c) { return c === 'lettres' || c === 'ecriture'; });
    if (mal.length) return mal[0];
    const faux = codes.filter(function (c) { return c !== 'juste' && GRATUITS.indexOf(c) < 0; }), doux = codes.filter(function (c) { return GRATUITS.indexOf(c) >= 0; });
    return faux.length > 1 ? 'plusieurs' : faux[0] || doux[0] || 'juste';
  };
  // Des réponses fausses de chaque sorte, pour les contrôles.
  H.exemples = function (q, places) {
    const s = H.solution(q, places), l = [], avec = function (o) { return Object.assign({}, s, o); }, t = T(), un = {};
    places.forEach(function (x) {
      const o = {};
      if (x.genre === 'triangle') { o[x.nom] = t.nom(q, 'AB' + (q.n.I ? 'I' : 'A')); l.push([avec(o), 'triangle']); un[x.nom] = o[x.nom]; }
      if (x.genre === 'cote') { o[x.nom] = t.nom(q, 'BC'); l.push([avec(o), 'cotes']); un[x.nom] = o[x.nom]; }
      if (x.genre === 'paralleles') {
        const y = {}; y[x.noms[0]] = s[x.noms[1]]; y[x.noms[1]] = s[x.noms[0]]; l.push([avec(y), 'juste']);
        o[x.noms[0]] = t.nom(q, 'AB'); l.push([avec(o), 'paralleles']); un[x.noms[0]] = o[x.noms[0]];
        const z = {}; z[x.noms[0]] = 'AA'; l.push([avec(z), 'lettres']);
      }
      if (x.genre === 'resultat') {
        o[x.nom] = MEP.saisi(MEP.decimal(x.vaut + 100, 2)); l.push([avec(o), 'resultat']); un[x.nom] = o[x.nom];
        const y = {}; y[x.nom] = MEP.saisi(MEP.decimal(x.vaut * 10 + 4, 3)); l.push([avec(y), 'approche']);
        const z = {}; z[x.nom] = ','; l.push([avec(z), 'ecriture']);
      }
      if (x.genre === 'valeur') {
        o[x.nom] = '3'; l.push([avec(o), 'resultat']); un[x.nom] = '3';
        const y = {}; y[x.nom] = x.inverse; l.push([avec(y), 'inverse']);
      }
      if (x.genre === 'rapports') {
        const p = x.p || '', n = x.pose.length, N = p + 'n' + n, D = p + 'd' + n;
        if (N in s && D in s && n > 1) { o[N] = s[D]; o[D] = s[N]; l.push([avec(o), 'renverse']); un[N] = o[N]; un[D] = o[D]; }
        if (N in s) { const z = {}; z[N] = 'AA'; l.push([avec(z), 'lettres']); }
        if (x.valeurs) Object.keys(pose(q, x)).some(function (c) { const r = noms(q, x.pose)[c.slice(1) - 1][c[0] === 'n' ? 0 : 1]; if (!(p + c in s) || s[p + c] === r) return false; const z = {}; z[p + c] = r; l.push([avec(z), 'remplacer']); return true; });
        if (!x.fixes && n > 1) { const y = {}; for (let i = 1; i <= n; i++) { y[p + 'n' + i] = s[p + 'd' + i]; y[p + 'd' + i] = s[p + 'n' + i]; } l.push([avec(y), x.sens ? 'inverse' : 'juste']); }
        if (x.vrais) { const y = {}, v = noms(q, x.vrais)[0]; y[N] = v[0]; y[D] = v[1]; if (N in s && D in s) l.push([avec(y), 'ailleurs']); }
      }
    });
    if (Object.keys(s).length > 1) { const v = {}; v[Object.keys(s)[0]] = ''; l.push([avec(v), 'incomplet']); }
    if (places.filter(function (x) { return x.genre !== 'rapports' || Object.keys(un).some(function (n) { return n in solutionDe(q, x); }); }).length > 1) l.push([avec(un), 'plusieurs']);
    return l;
  };
  H.saisie = function (q, places) {
    const lettres = Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), champs = {}, chiffres = T().DECIMAL;
    places.forEach(function (s) {
      if (s.genre === 'triangle') champs[s.nom] = { max: 3, etiquette: 'Nom du triangle' };
      if (s.genre === 'cote') champs[s.nom] = { max: 2, etiquette: 'Nom du côté' };
      if (s.genre === 'paralleles') s.noms.forEach(function (n) { champs[n] = { max: 2, etiquette: 'Nom de la droite' }; });
      if (s.genre === 'resultat') champs[s.nom] = { touches: chiffres, max: 7, etiquette: 'Longueur en ' + q.unite, majuscules: false };
      if (s.genre === 'rapports') {
        const f = {}, sol = solutionDe(q, s), c = MEP.champsRapports(s.pose.length, { prefixe: s.p || '', champ: { max: s.valeurs ? 6 : 2 } });
        Object.keys(sol).forEach(function (n) { f[n] = Object.assign({}, c[n], s.valeurs ? { touches: chiffres.concat(lettres) } : {}); });
        Object.assign(champs, f);
      }
    });
    return { type: 'champs', touches: lettres, majuscules: true, champs: champs };
  };

  /* ---------- Textes ---------- */

  H.serrer = function (a, x, b) { return MEP.html('span', { style: 'white-space:nowrap' }, [a, x, b]); }; // crochets et parenthèses collés au champ
  // « Dans le triangle …, I appartient à […] … » ; c : { t, c1, c2, p1, p2 } champs à la place des noms
  H.situation = function (q, champ, c) {
    const t = T(), n = function (r) { return t.nom(q, r); }, a = c || {}, ou = function (cle, r) { return a[cle] ? champ(cle) : n(r); };
    return t.p(['Dans le triangle ', H.serrer('', ou('t', 'ABC'), ','), ' ' + n('I') + ' appartient à ', H.serrer('[', ou('c1', 'AB'), ']'), ' et ' + n('J') + ' appartient à ', H.serrer('[', ou('c2', 'AC'), '],'), ' et les droites ', H.serrer('(', ou('p1', 'IJ'), ')'), ' et ', H.serrer('(', ou('p2', 'BC'), ')'), ' sont parallèles.']);
  };
  H.resultats = function (q, champ, l) { // l : [['r1', 'AJ'], …]
    const m = ['Donc '];
    l.forEach(function (x, i) { m.push((i ? ' et ' : '') + T().nom(q, x[1]) + String.fromCharCode(160) + '= ', T().unite(champ(x[0]), q.unite)); });
    return T().p(m.concat('.'));
  };
  // Calcul détaillé d'une longueur à partir des données : lignes de texte.
  H.calcul = function (q, cherche, donnees) {
    const t = T(), n = function (r) { return t.nom(q, r); }, v = function (r) { return H.nombre(q.L[r]); }, connu = donnees.slice(), l = [];
    const RESTES = [['AI', 'AB', 'IB'], ['AJ', 'AC', 'JC']];
    const soustraire = function () {
      RESTES.forEach(function (x) {
        const a = x.filter(function (r) { return connu.indexOf(r) >= 0; });
        if (a.length !== 2) return;
        const m = x.filter(function (r) { return connu.indexOf(r) < 0; })[0];
        if (m === 'AB' || m === 'AC') return;
        const o = x.filter(function (r) { return r !== m && r !== x[1]; })[0];
        l.push(n(m) + ' = ' + n(x[1]) + ' − ' + n(o) + ' = ' + v(x[1]) + ' − ' + v(o) + ' = ' + H.mesure(q, m));
        connu.push(m);
      });
    };
    if (donnees.indexOf('IB') >= 0 || donnees.indexOf('JC') >= 0) soustraire();
    const ref = H.PAIRES.filter(function (x) { return connu.indexOf(x[0]) >= 0 && connu.indexOf(x[1]) >= 0; })[0];
    H.PAIRES.forEach(function (x) {
      const a = connu.indexOf(x[0]) >= 0, b = connu.indexOf(x[1]) >= 0;
      if (a === b) return;
      const voulu = a ? x[1] : x[0], reste = x[0][1] === 'I' ? 'IB' : 'JC';
      if (cherche.indexOf(voulu) < 0 && (x[0] === 'IJ' || cherche.indexOf(reste) < 0)) return;
      const y = a ? x[0] : x[1], h = a ? ref[1] : ref[0], d = a ? ref[0] : ref[1];
      l.push(n(voulu) + ' = ' + n(y) + ' × ' + n(h) + ' ÷ ' + n(d) + ' = ' + v(y) + ' × ' + v(h) + ' ÷ ' + v(d) + ' = ' + H.mesure(q, voulu));
      connu.push(voulu);
    });
    if (cherche.some(function (r) { return connu.indexOf(r) < 0; })) soustraire();
    return l;
  };
  // « AJ = AC × AI ÷ AB = … » : voulu = y × h ÷ d
  H.regle = function (q, voulu, y, h, d) { const t = T(), n = function (r) { return t.nom(q, r); }, v = function (r) { return H.nombre(q.L[r]); }; return n(voulu) + ' = ' + n(y) + ' × ' + n(h) + ' ÷ ' + n(d) + ' = ' + v(y) + ' × ' + v(h) + ' ÷ ' + v(d) + ' = ' + H.mesure(q, voulu); };
  H.lignes = function (l) { return MEP.html('div', {}, l.map(function (t) { return MEP.html('p', {}, t); })); };
  H.aide = function (zone, plus) {
    const t = T(), h = MEP.html;
    MEP.preuves4G2.figure(zone, { points: { R: [150, 0], S: [0, 150], T: [330, 165], U: [90, 60], V: [222, 66] }, segments: ['RS', 'ST', 'TR'], droites: ['UV'], depasse: 26, classe: 'schema', titre: 'Triangle RST coupé par la droite (UV)' });
    zone.append(h('p', {}, ['Propriété de Thalès : dans le triangle RST, si U appartient à [RS], si V appartient à [RT] et si les droites (UV) et (ST) sont parallèles, alors ', MEP.fraction('RU', 'RS'), ' = ', MEP.fraction('RV', 'RT'), ' = ', MEP.fraction('UV', 'ST'), '.']));
    [].concat(plus || []).forEach(function (x) { zone.append(t.p(x)); });
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
