/*
 * equations.js — calculs sur les équations, les inéquations, les intervalles et les systèmes (écran : equations-ecran.js)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Mode d'emploi : guide-composants/equations-et-transformations.md. Tout est exact (fractions MEP.quotient).
//   MEP.resoudre(relation)   MEP.verifierPas(reponse, relation, options)   MEP.pasDe(relation)   MEP.operer(membres, operation, nombre)
//   MEP.comparerSolutions(r, attendues, options)   MEP.lireIntervalles   MEP.comparerIntervalles   MEP.intersectionIntervalles
//   MEP.resoudreSysteme   MEP.verifierCouple   MEP.resolutionSysteme   MEP.lireBalance   MEP.etatBalance
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('equations', { requiert: ['nombres', 'syntaxe', 'surface', 'champs', 'expressions', 'formules', 'nombres-reels', 'equations-ecran'], styles: ['equations'] });

  const Q = function (n) { return MEP.quotient(n); }, nul = function (q) { return q.egale(0); };
  const constante = function (q) { return MEP.polynome(texteDe(q).replace(/^(.*)$/, '($1)')); }; // fraction -> polynôme
  const texteDe = function (q) { return MEP.reel(q).texte(); };           // « −2/3 », « 0,5 »
  MEP.ecrireQuotient = texteDe;

  /* ---------- Une équation ou une inéquation ---------- */

  const ENVERS = { '=': '=', '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  // '3x+5 = 11' -> { code, g, s, d (textes), pg, pd (polynômes) }
  MEP.lireRelation = function (texte) {
    const l = String(texte || '').split(/([=<>≤≥])/);
    if (!String(texte || '').trim()) return { code: 'vide' };
    if (l.length !== 3) return { code: 'ecriture' };
    const g = l[0].trim(), d = l[2].trim(), code = [g, d].map(function (m) { return MEP.lireFormule(m).code; }).filter(Boolean)[0];
    if (code) return { code: 'ecriture', detail: code };
    const pg = MEP.polynome(g), pd = MEP.polynome(d);
    return pg && pd ? { code: '', g: g, s: l[1], d: d, pg: pg, pd: pd } : { code: 'ecriture' };
  };
  const lire = function (texte) {
    const r = typeof texte === 'string' ? MEP.lireRelation(texte) : texte;
    if (r.code) throw new Error('Équation illisible : ' + texte);
    return r;
  };
  const lettreDe = function (r) { return r.pg.lettres().concat(r.pd.lettres())[0] || 'x'; };
  const coefs = function (p, x) { // coefficients de x⁰ à x³, null s'il y a autre chose
    if (p.degre() > 3 || p.lettres().some(function (l) { return l !== x; })) return null;
    return ['', x, x + '^(2)', x + '^(3)'].map(function (t) { return p.terme(t); });
  };
  const vrai = function (c, s) { return s === '=' ? c === 0 : s === '<' ? c < 0 : s === '>' ? c > 0 : s === '≤' ? c <= 0 : c >= 0; };

  // Les solutions : genre 'une' (x, valeur), 'intervalle' (intervalle), 'aucune' ou 'toutes'. Premier degré, ou ce qui s'y ramène.
  MEP.resoudre = function (relation) {
    const r = lire(relation), x = lettreDe(r), c = coefs(r.pg.moins(r.pd), x);
    if (!c || !nul(c[2]) || !nul(c[3])) throw new Error('Pas du premier degré : ' + relation);
    if (nul(c[1])) { const t = vrai(c[0].compare(0), r.s); return { genre: t ? 'toutes' : 'aucune', lettre: x, intervalle: t ? ']-∞;+∞[' : '∅' }; }
    const v = Q(0).moins(c[0]).divise(c[1]), s = c[1].compare(0) < 0 ? ENVERS[r.s] : r.s, m = machine(v);
    if (s === '=') return { genre: 'une', lettre: x, x: v, valeur: texteDe(v), intervalle: '[' + m + ';' + m + ']' };
    return { genre: 'intervalle', lettre: x, x: v, valeur: texteDe(v), signe: s,
      intervalle: s === '<' ? ']-∞;' + m + '[' : s === '≤' ? ']-∞;' + m + ']' : s === '>' ? ']' + m + ';+∞[' : '[' + m + ';+∞[' };
  };

  // Une ligne a-t-elle les mêmes solutions que la relation de départ ? '' , 'non_equivalente' ou 'sens'
  const equivalentes = function (a, b) {
    const x = lettreDe(b), p = a.pg.moins(a.pd), q = b.pg.moins(b.pd), cp = coefs(p, x), cq = coefs(q, x);
    if ((a.s === '=') !== (b.s === '=')) return b.s === '=' ? 'non_equivalente' : 'sens';
    if (!cp || !cq) {
      const e = MEP.comparerEgalites(a.g + a.s + a.d, b.g + b.s + b.d, { mode: 'equivalente' }).code;
      return e === 'juste' ? '' : e === 'sens' || e === 'stricte' ? 'sens' : 'non_equivalente';
    }
    if (q.estConstante()) return p.estConstante() && vrai(cp[0].compare(0), a.s) === vrai(cq[0].compare(0), b.s) ? '' : 'non_equivalente';
    let k = null;
    for (let i = 3; i >= 0; i--) if (!nul(cq[i])) { k = cp[i].divise(cq[i]); break; }
    if (nul(k) || !cp.every(function (c, i) { return c.egale(cq[i].fois(k)); })) return 'non_equivalente';
    return a.s === (k.compare(0) < 0 ? ENVERS[b.s] : b.s) ? '' : 'sens';
  };
  const reduit = function (t) { return MEP.comparerExpressions(t, t, { forme: 'reduite' }).code === 'juste'; };
  const finie = function (r, x) { // x seul d'un côté, un nombre simplifié de l'autre ; ou plus d'inconnue
    if (r.pg.estConstante() && r.pd.estConstante()) return reduit(r.g) && reduit(r.d);
    const simple = function (t) { return reduit(t.replace(/^\(−(\d+)\)\//, '−$1/').replace(/^−\((\d+\/\d+)\)$/, '−$1')); }; // (−1)/3 et −(1/3) : comme −1/3
    return r.g === x && r.pd.estConstante() && simple(r.d) || r.d === x && r.pg.estConstante() && simple(r.g);
  };
  MEP.lignesDePas = function (r) { r = r && typeof r === 'object' ? r.pas : r; return String(r || '').split(';').map(function (l) { return l.trim(); }).filter(Boolean); };
  // { code, ligne } ; ligne : rang (depuis 0) de la ligne en cause, -1 si aucune. options : fin (true), reduite (false).
  // Codes : juste vide ecriture non_equivalente sens inacheve, et non_reduite avec reduite: true.
  MEP.verifierPas = function (reponse, relation, options) {
    const o = options || {}, depart = lire(relation), l = MEP.lignesDePas(reponse), x = lettreDe(depart);
    if (!l.length) return { code: 'vide', ligne: -1 };
    for (let i = 0; i < l.length; i++) {
      const r = MEP.lireRelation(l[i]);
      if (r.code) return { code: 'ecriture', ligne: i };
      const c = equivalentes(r, depart);
      if (c) return { code: c, ligne: i };
      if (o.reduite && !(reduit(r.g) && reduit(r.d))) return { code: 'non_reduite', ligne: i };
    }
    if (o.fin !== false && !finie(MEP.lireRelation(l[l.length - 1]), x)) return { code: 'inacheve', ligne: l.length - 1 };
    return { code: 'juste', ligne: -1 };
  };

  // La même opération sur les deux membres. membres : '3x+5 = 11' ; operation : + − × ÷ ; nombre : '5', '3x', '−2'
  // -> { code, g, d (non réduits), s, reduits: { g, d, s } } ; code : '' vide ecriture zero lettre
  MEP.operer = function (membres, operation, nombre) {
    const r = lire(membres), lu = MEP.lireFormule(nombre || ''), p = lu.code ? null : MEP.polynome(nombre), fois = operation === '×' || operation === '÷';
    if (!p) return { code: lu.code === 'vide' ? 'vide' : 'ecriture' };
    if (fois && p.estNul()) return { code: 'zero' };
    if (fois && !p.estConstante()) return { code: 'lettre' };
    const arbre = lu.arbre, compose = arbre.t === 'oppose' || arbre.t === 'somme', n = compose ? '(' + nombre + ')' : nombre, k = fois ? p.terme('') : null;
    const somme = function (t) { const a = MEP.lireFormule(t).arbre; return a.t === 'somme' || a.t === 'oppose' ? '(' + t + ')' : t; };
    const ecrire = function (t) { return operation === '÷' ? '(' + t + ')/(' + nombre + ')' : fois ? somme(t) + '×' + n : (t === '0' ? '' : t) + (t === '0' && operation === '+' ? '' : operation) + n; };
    const faire = function (m) { return operation === '+' ? m.plus(p) : operation === '−' ? m.moins(p) : m.fois(operation === '×' ? k : Q(1).divise(k)); };
    return { code: '', g: ecrire(r.g), d: ecrire(r.d), s: r.s, reduits: { g: faire(r.pg).texte(), d: faire(r.pd).texte(), s: fois && k.compare(0) < 0 ? ENVERS[r.s] : r.s } };
  };
  MEP.direOperation = function (operation, nombre) {
    return { '+': 'on ajoute ', '−': 'on soustrait ', '×': 'on multiplie par ', '÷': 'on divise par ' }[operation] + nombre;
  };
  // Résolution type : [{ operation, nombre, g, d, s, ligne }] ; operation '' : on développe et on réduit.
  MEP.pasDe = function (relation) {
    const r = lire(relation), x = lettreDe(r), l = [];
    let ici = { g: r.g, d: r.d, s: r.s };
    const ajouter = function (op, n, e) { ici = { g: e.g, d: e.d, s: e.s }; l.push({ operation: op, nombre: n, g: e.g, d: e.d, s: e.s, ligne: e.g + ' ' + e.s + ' ' + e.d }); };
    const faire = function (op, n) { ajouter(op, n, MEP.operer(ici.g + ici.s + ici.d, op, n).reduits); };
    if (!reduit(r.g) || !reduit(r.d)) ajouter('', '', { g: r.pg.texte(), d: r.pd.texte(), s: r.s });
    const terme = function (t, v) { return MEP.polynome(t).terme(v); };
    const oter = function (cote, v) { // fait disparaître d'un membre le terme en x, ou le nombre
      const c = terme(ici[cote], v);
      if (nul(c)) return;
      const n = constante(c.compare(0) < 0 ? Q(0).moins(c) : c).fois(v || 1).texte();
      faire(c.compare(0) < 0 ? '+' : '−', n);
    };
    const garde = nul(terme(ici.g, x)) ? 'd' : 'g', autre = garde === 'g' ? 'd' : 'g';
    if (terme(ici[autre], x).egale(terme(ici[garde], x)) && nul(terme(ici[garde], x))) return l;
    oter(autre, x);
    if (nul(terme(ici[garde], x))) return l; // 0 = 3 : plus d'inconnue
    oter(garde, '');
    const a = terme(ici[garde], x);
    if (a.egale(1)) return l;
    if (a.num === BigInt(1) || a.num === BigInt(-1)) faire('×', texteDe(Q(1).divise(a))); else faire('÷', texteDe(a));
    return l;
  };
  // La même, en lignes pour MEP.pasMontres et pour solution(q) : '3x = 6 ; x = 2'
  MEP.solutionPas = function (relation) { return MEP.pasDe(relation).map(function (p) { return p.ligne; }).join(' ; ') || relation; };

  /* ---------- Une liste de solutions ---------- */

  const ECRITURE = ['ecriture', 'zeros', 'denominateur_nul', 'incomplet'];
  const juger = function (texte, attendues, forme) { // { ecrit } ou { rang, defaut }
    let defaut = '', rang = -1, ecrit = '';
    attendues.concat('0').forEach(function (a, i) { // le 0 de la fin : pour lire l'écriture même sans solution attendue
      const c = MEP.comparerReels(texte, a, { forme: forme });
      if (ECRITURE.indexOf(c) >= 0) ecrit = c;
      if (i === attendues.length) return;
      if (c === 'juste') { rang = i; defaut = ''; } else if (/^(non_simplifie|denominateur|valeur_exacte)$/.test(c) && rang < 0) { rang = i; defaut = c; }
    });
    return { ecrit: ecrit, rang: rang, defaut: defaut };
  };
  const donnees = function (r) {
    const l = Object.keys(r).filter(function (n) { return /^s\d+$/.test(n); }).sort(), n = r.nombre === undefined || r.nombre === '' ? null : r.nombre;
    return { nombre: n, noms: n === null ? l : l.slice(0, Number(n) || 0) };
  };
  // r : { nombre: '2', s1, s2 } (ou { s1, s2 }) ; attendues : ['3', '−1/2'], [] (aucune) ou 'toutes'. L'ordre est libre.
  // Codes : juste vide incomplet ecriture zeros denominateur_nul nombre manque double une_fausse non_simplifie denominateur valeur_exacte faux
  MEP.comparerSolutions = function (r, attendues, options) {
    const o = options || {}, rendre = function (c) { return o.renommer && o.renommer[c] || c; };
    const lu = donnees(r), pleins = lu.noms.filter(function (n) { return r[n]; }).length;
    let vals = lu.noms.map(function (n) { return r[n]; });
    if ('nombre' in r && lu.nombre === null) return rendre('vide');
    if (lu.nombre === 'toutes' || attendues === 'toutes') return rendre(lu.nombre === 'toutes' && attendues === 'toutes' ? 'juste' : lu.nombre === 'toutes' || pleins === vals.length ? 'nombre' : pleins ? 'incomplet' : 'vide');
    if (lu.nombre !== null && lu.nombre !== 'toutes' && Object.keys(r).some(function (n) { return /^s\d+$/.test(n) && r[n] && lu.noms.indexOf(n) < 0; })) return rendre('nombre');
    if (lu.nombre === '0') return rendre(attendues.length ? 'nombre' : 'juste');
    if (!pleins) return rendre('vide');
    if (pleins < vals.length && (lu.nombre !== null || pleins < attendues.length)) return rendre('incomplet');
    vals = vals.filter(Boolean); // sans le nombre de solutions, un champ vide veut dire « pas d'autre solution »
    const j = vals.map(function (v) { return juger(v, attendues, o.forme || 'simplifiee'); }), ecrit = j.filter(function (x) { return x.ecrit; })[0];
    if (ecrit) return rendre(ecrit.ecrit);
    if (vals.some(function (v, i) { return vals.slice(0, i).some(function (w) { return MEP.reel(v).egale(MEP.reel(w)); }); })) return rendre('double');
    const bons = j.filter(function (x) { return x.rang >= 0; }).length, defaut = j.filter(function (x) { return x.defaut; })[0];
    if (vals.length !== attendues.length) return rendre(vals.length < attendues.length && bons === vals.length ? 'manque' : 'nombre');
    if (bons === vals.length) return rendre(defaut ? defaut.defaut : 'juste');
    return rendre(bons ? 'une_fausse' : 'faux');
  };
  MEP.fautesSolutions = function (r, attendues, options) { // noms des champs faux
    const lu = donnees(r), c = MEP.comparerSolutions(r, attendues, { forme: (options || {}).forme });
    if (attendues === 'toutes' || 'nombre' in r && /^(nombre|manque)$/.test(c)) return ['nombre'];
    if (c === 'double') return lu.noms.filter(function (n, i) { return r[n] && lu.noms.slice(0, i).some(function (m) { return r[m] && MEP.reel(r[n]).egale(MEP.reel(r[m])); }); });
    if (c === 'juste') return [];
    return lu.noms.filter(function (n) { if (lu.nombre === null && !r[n]) return false; const j = juger(r[n], attendues, (options || {}).forme || 'simplifiee'); return j.rang < 0 || j.defaut; });
  };

  /* ---------- Intervalles ---------- */

  const machine = function (q) { // -2.5 si le nombre est décimal, sinon 5/3
    const d = q.decimal();
    return (d ? MEP.saisi(d).replace(/\s/g, '') : String(q.num) + '/' + String(q.den)).replace('−', '-').replace(',', '.');
  };
  MEP.ecrireMachine = machine;
  const lireBorne = function (t) {
    t = t.replace(/\s/g, '').replace(/-/g, '−').replace(/\./g, ',');
    if (!t) return null;
    if (/^[+−]?∞$/.test(t)) return { infini: t[0] === '−' ? -1 : 1, texte: t[0] === '−' ? '-∞' : '+∞' };
    const r = MEP.lireFormule(t).code ? { erreur: 'ecriture' } : MEP.reel(t);
    return r.erreur ? { erreur: true } : { reel: r, texte: t.replace(/−/g, '-').replace(/,/g, '.') };
  };
  const comparer = function (a, b) { return (a.infini || 0) !== (b.infini || 0) ? (a.infini || 0) - (b.infini || 0) : a.infini ? 0 : a.reel.compare(b.reel); };
  // ']-2;5] ∪ [7;+∞[' -> { code, liste: [{ a, b, ouvertA, ouvertB }] } ; séparateurs : ∪, et, virgule, espace ; '∅' : aucun ; '{3}' : une valeur
  // Codes : '' vide incomplet ecriture echange (bornes dans le mauvais ordre)
  MEP.lireIntervalles = function (texte) {
    let t = String(texte || '').trim();
    const liste = [];
    if (!t) return { code: 'vide', liste: liste };
    if (t === '∅') return { code: '', liste: liste };
    if (t.indexOf('?') >= 0) return { code: 'incomplet', liste: liste };
    while (t) {
      const m = /^(?:([[\]])([^;[\]{}]*);([^;[\]{}]*)([[\]])|\{([^;{}]+)\})/.exec(t);
      if (!m) return { code: 'ecriture', liste: [] };
      const a = lireBorne(m[5] || m[2] || ''), b = lireBorne(m[5] || m[3] || '');
      if (!a || !b) return { code: 'incomplet', liste: [] };
      if (a.erreur || b.erreur) return { code: 'ecriture', liste: [] };
      const i = { a: a, b: b, ouvertA: !m[5] && m[1] === ']', ouvertB: !m[5] && m[4] === '[' };
      if (a.infini && !i.ouvertA || b.infini && !i.ouvertB) return { code: 'ecriture', liste: [], infini: true };
      const c = comparer(a, b);
      if (c > 0) return { code: 'echange', liste: [] };
      if (c === 0 && (i.ouvertA || i.ouvertB)) return { code: 'ecriture', liste: [] };
      liste.push(i);
      t = t.slice(m[0].length);
      const s = /^\s*(∪|et sur|et|,|;)?\s*/.exec(t);
      if (s[1] && !t.slice(s[0].length)) return { code: 'ecriture', liste: [] };
      t = t.slice(s[0].length);
    }
    return { code: '', liste: liste };
  };
  const ranger = function (liste) { return liste.slice().sort(function (i, j) { return comparer(i.a, j.a) || (i.ouvertA ? 1 : 0) - (j.ouvertA ? 1 : 0); }); };
  const reunir = function (liste) { // la même réunion, sans morceaux qui se touchent
    return ranger(liste).reduce(function (l, i) {
      const d = l[l.length - 1], c = d ? comparer(d.b, i.a) : -1;
      if (c < 0 || c === 0 && d.ouvertB && i.ouvertA) return l.concat({ a: i.a, b: i.b, ouvertA: i.ouvertA, ouvertB: i.ouvertB });
      const e = comparer(d.b, i.b);
      if (e < 0) { d.b = i.b; d.ouvertB = i.ouvertB; } else if (!e) d.ouvertB = d.ouvertB && i.ouvertB;
      return l;
    }, []);
  };
  MEP.ecrireIntervalles = function (liste) {
    return liste.length ? liste.map(function (i) { return (i.ouvertA ? ']' : '[') + i.a.texte + ';' + i.b.texte + (i.ouvertB ? '[' : ']'); }).join(' ∪ ') : '∅';
  };
  // Pour l'élève : ']-2;5]' -> « ]−2 ; 5] »
  MEP.montrerIntervalles = function (texte) { return texte.replace(/-/g, '−').replace(/\./g, ',').replace(/;/g, ' ; '); };
  const memes = function (l, m, crochets) {
    return l.length === m.length && l.every(function (i, k) { const j = m[k]; return !comparer(i.a, j.a) && !comparer(i.b, j.b) && (!crochets || i.ouvertA === j.ouvertA && i.ouvertB === j.ouvertB); });
  };
  const lus = function (t) { const r = MEP.lireIntervalles(t); if (r.code) throw new Error('Intervalles illisibles : ' + t); return r.liste; };
  // Codes : juste vide incomplet ecriture echange nombre (d'intervalles) cote (bonne borne, autre demi-droite) crochets bornes faux
  MEP.comparerIntervalles = function (reponse, attendus) {
    const r = MEP.lireIntervalles(reponse);
    if (r.code) return r.code;
    const l = reunir(r.liste), m = reunir(lus(attendus)), n = ranger(r.liste);
    if (memes(l, m, true)) return 'juste';
    if (n.length !== m.length) return 'nombre';
    if (memes(n, m, false)) return 'crochets';
    if (n.length === 1 && (n[0].a.infini && m[0].b.infini && !n[0].b.infini && !m[0].a.infini && !comparer(n[0].b, m[0].a) || n[0].b.infini && m[0].a.infini && !n[0].a.infini && !m[0].b.infini && !comparer(n[0].a, m[0].b))) return 'cote';
    return n.every(function (i, k) { return i.ouvertA === m[k].ouvertA && i.ouvertB === m[k].ouvertB && !!i.a.infini === !!m[k].a.infini && !!i.b.infini === !!m[k].b.infini; }) ? 'bornes' : 'faux';
  };
  MEP.intersectionIntervalles = function (t, u) { // solutions communes à deux inéquations
    const l = [];
    lus(t).forEach(function (i) {
      lus(u).forEach(function (j) {
        const ca = comparer(i.a, j.a), cb = comparer(i.b, j.b);
        const k = { a: ca >= 0 ? i.a : j.a, b: cb <= 0 ? i.b : j.b, ouvertA: ca > 0 ? i.ouvertA : ca < 0 ? j.ouvertA : i.ouvertA || j.ouvertA, ouvertB: cb < 0 ? i.ouvertB : cb > 0 ? j.ouvertB : i.ouvertB || j.ouvertB };
        const c = comparer(k.a, k.b);
        if (c < 0 || !c && !k.ouvertA && !k.ouvertB) l.push(k);
      });
    });
    return MEP.ecrireIntervalles(reunir(l));
  };
  MEP.touchesIntervalles = function () { return MEP.touchesReel(',−').concat('[', ']', ';', '∪', [['+∞', '+∞', 'plus l’infini'], ['−∞', '−∞', 'moins l’infini']]); };

  /* ---------- Systèmes ---------- */

  const lignesSysteme = function (equations, inconnues) { // [coefficients…, second membre]
    return equations.map(function (e) {
      const r = lire(e), p = r.pg.moins(r.pd);
      if (p.degre() > 1) throw new Error('Pas du premier degré : ' + e);
      return inconnues.map(function (x) { return p.terme(x); }).concat(Q(0).moins(p.terme('')));
    });
  };
  const inconnuesDe = function (equations) {
    const l = [];
    equations.forEach(function (e) { const r = lire(e); r.pg.lettres().concat(r.pd.lettres()).forEach(function (x) { if (l.indexOf(x) < 0) l.push(x); }); });
    return l.sort();
  };
  // -> { genre: 'couple' | 'aucune' | 'infinite', inconnues, valeurs: { x: quotient }, textes: { x: '2' } } ; deux ou trois inconnues, ou plus
  MEP.resoudreSysteme = function (equations, inconnues) {
    const noms = inconnues || inconnuesDe(equations), m = lignesSysteme(equations, noms), n = noms.length, pivots = [];
    let l = 0;
    for (let c = 0; c < n && l < m.length; c++) {
      let p = l;
      while (p < m.length && nul(m[p][c])) p++;
      if (p === m.length) continue;
      const t = m[p]; m[p] = m[l]; m[l] = t.map(function (v) { return v.divise(t[c]); });
      for (let i = 0; i < m.length; i++) if (i !== l) { const k = m[i][c], base = m[l]; m[i] = m[i].map(function (v, j) { return v.moins(k.fois(base[j])); }); }
      pivots.push(c);
      l++;
    }
    if (m.slice(l).some(function (r) { return !nul(r[n]); })) return { genre: 'aucune', inconnues: noms };
    if (pivots.length < n) return { genre: 'infinite', inconnues: noms };
    const valeurs = {}, textes = {};
    noms.forEach(function (x, i) { valeurs[x] = m[i][n]; textes[x] = texteDe(m[i][n]); });
    return { genre: 'couple', inconnues: noms, valeurs: valeurs, textes: textes };
  };
  // Le couple vérifie-t-il l'équation ? MEP.verifieEquation('2x+3y = 7', { x: '2', y: '1' })
  MEP.verifieEquation = function (equation, valeurs) {
    const r = lire(equation), c = function (p) { return p.valeur(valeurs); };
    return vrai(Q(c(r.pg)).compare(c(r.pd)), r.s);
  };
  // r : { x, y } ou '(2 ; −1)'. Codes : juste vide incomplet ecriture zeros denominateur_nul inverse une_fausse non_simplifie denominateur faux
  MEP.verifierCouple = function (r, equations, options) {
    const o = options || {}, s = MEP.resoudreSysteme(equations, o.inconnues), noms = s.inconnues, rendre = function (c) { return o.renommer && o.renommer[c] || c; };
    if (s.genre !== 'couple') throw new Error('Ce système n’a pas une seule solution');
    if (typeof r === 'string') {
      if (!r.trim()) return rendre('vide');
      const l = r.trim().replace(/^\((.*)\)$/, '$1').split(';'), v = {};
      if (l.length !== noms.length) return rendre('ecriture');
      noms.forEach(function (x, i) { v[x] = l[i].trim(); });
      r = v;
    }
    const vals = noms.map(function (x) { return r[x] || ''; }), pleins = vals.filter(Boolean).length;
    if (!pleins) return rendre('vide');
    if (pleins < noms.length) return rendre('incomplet');
    const j = vals.map(function (v, i) { return juger(v, [s.valeurs[noms[i]]], o.forme || 'simplifiee'); }), ecrit = j.filter(function (x) { return x.ecrit; })[0];
    if (ecrit) return rendre(ecrit.ecrit);
    const bons = j.filter(function (x) { return x.rang >= 0; }).length, defaut = j.filter(function (x) { return x.defaut; })[0];
    if (bons === noms.length) return rendre(defaut ? defaut.defaut : 'juste');
    if (noms.length === 2 && MEP.reel(vals[0]).egale(s.valeurs[noms[1]]) && MEP.reel(vals[1]).egale(s.valeurs[noms[0]])) return rendre('inverse');
    return rendre(bons ? 'une_fausse' : 'faux');
  };
  MEP.fautesCouple = function (r, equations, options) {
    const s = MEP.resoudreSysteme(equations, (options || {}).inconnues);
    return s.inconnues.filter(function (x) { const j = juger(r[x] || '', [s.valeurs[x]], (options || {}).forme || 'simplifiee'); return j.rang < 0 || !!j.defaut; });
  };

  const ppcm = function (a, b) { const p = function (u, v) { return v ? p(v, u % v) : u; }; return a / p(a, b) * b; };
  const absolu = function (n) { return n < BigInt(0) ? -n : n; };
  // Correction pas à pas de deux équations à deux inconnues : [{ texte, systeme: [l1, l2] ou lignes: [l, …] }]
  // methode : 'combinaison' (défaut) ou 'substitution' ; elimine : l'inconnue à faire disparaître (combinaison) ou à isoler (substitution).
  MEP.resolutionSysteme = function (equations, options) {
    const o = options || {}, noms = o.inconnues || inconnuesDe(equations), s = MEP.resoudreSysteme(equations, noms), l = [];
    if (noms.length !== 2) throw new Error('Deux inconnues seulement');
    const P = function (v) { return MEP.polynome(v); }, m = lignesSysteme(equations, noms);
    const gauche = function (r) { return P(noms[0]).fois(r[0]).plus(P(noms[1]).fois(r[1])).texte(); }, ligne = function (r) { return gauche(r) + ' = ' + texteDe(r[2]); };
    const reduites = m.map(ligne), pareil = equations.every(function (e, i) { return e.replace(/\s/g, '') === reduites[i].replace(/\s/g, ''); });
    if (!pareil) l.push({ texte: 'On écrit chaque équation sous la forme réduite.', systeme: reduites });
    const finir = function (x, connue, depuis) { // x est trouvé : on remplace dans une équation
      const y = connue, i = noms.indexOf(y), k = noms.indexOf(x), r = depuis, vx = s.valeurs[x];
      const terme = function (c) { return c.egale(1) ? '' : c.egale(-1) ? '−' : texteDe(c) + '×'; }, vt = texteDe(vx), entre = /^−|\//.test(vt) ? '(' + vt + ')' : vt;
      const morceaux = k === 0 ? terme(r[0]) + entre + (r[1].compare(0) < 0 ? '−' : '+') + P(y).fois(r[1].compare(0) < 0 ? Q(0).moins(r[1]) : r[1]).texte() : P(y).fois(r[0]).texte() + (r[1].compare(0) < 0 ? '−' : '+') + terme(r[1].compare(0) < 0 ? Q(0).moins(r[1]) : r[1]) + entre;
      const reste = r[2].moins(r[k].fois(vx)), lignes = [morceaux + ' = ' + texteDe(r[2]), P(y).fois(r[i]).texte() + ' = ' + texteDe(reste)];
      if (!r[i].egale(1)) lignes.push(y + ' = ' + texteDe(s.valeurs[y]));
      l.push({ texte: 'On remplace ' + x + ' par ' + vt + ' dans une équation.', lignes: lignes });
      l.push({ texte: 'Le couple (' + s.textes[noms[0]] + ' ; ' + s.textes[noms[1]] + ') est la solution du système.' });
    };
    const conclure = function () { l.push({ texte: s.genre === 'aucune' ? 'Cette égalité est fausse : le système n’a pas de solution.' : 'Cette égalité est toujours vraie : le système a une infinité de solutions.' }); };
    if (o.methode === 'substitution') {
      const e = noms.indexOf(o.elimine), vise = e >= 0 && m.some(function (r) { return !nul(r[e]); }) ? o.elimine : null; // absente des deux équations : au choix
      let choix = null; // [ligne, inconnue isolée], de préférence de coefficient 1 ou −1
      [1, -1].forEach(function (v) { [0, 1].forEach(function (i) { [1, 0].forEach(function (k) { if (!choix && m[i][k].egale(v) && (!vise || noms[k] === vise)) choix = [i, k]; }); }); });
      if (!choix) [0, 1].forEach(function (i) { [1, 0].forEach(function (k) { if (!choix && !nul(m[i][k]) && (!vise || noms[k] === vise)) choix = [i, k]; }); });
      const i = choix[0], k = choix[1], r = m[i], a = m[1 - i], y = noms[k], x = noms[1 - k];
      const isolee = constante(r[2]).moins(P(x).fois(r[1 - k])).fois(Q(1).divise(r[k]));
      l.push({ texte: 'On exprime ' + y + ' en fonction de ' + x + '.', lignes: [y + ' = ' + isolee.texte()] });
      const c = a[k], bloc = c.egale(0) ? '' : (c.egale(1) ? '' : c.egale(-1) ? '−' : texteDe(c)) + (c.egale(1) && !k ? '' : '(') + isolee.texte() + (c.egale(1) && !k ? '' : ')'), autre = P(x).fois(a[1 - k]).texte();
      const gaucheBrut = nul(a[1 - k]) ? bloc : k ? autre + (bloc ? (bloc[0] === '−' ? '' : '+') + bloc : '') : bloc + (autre[0] === '−' ? '' : '+') + autre;
      const p = P(x).fois(a[1 - k]).plus(isolee.fois(c)), lignes = [gaucheBrut + ' = ' + texteDe(a[2]), p.texte() + ' = ' + texteDe(a[2])];
      if (s.genre === 'couple') { const cx = p.terme(x), n = P(x).fois(cx).texte() + ' = ' + texteDe(a[2].moins(p.terme(''))); if (n !== lignes[1]) lignes.push(n); if (!cx.egale(1)) lignes.push(x + ' = ' + s.textes[x]); }
      l.push({ texte: 'On remplace ' + y + ' dans l’autre équation.', lignes: lignes });
      if (s.genre === 'couple') {
        l.push({ texte: 'On calcule ' + y + '.', lignes: [y + ' = ' + isolee.texte().replace(new RegExp(x), function () { const v = s.textes[x], t = isolee.texte(), j = t.indexOf(x), colle = /\d/.test(t[j - 1] || ''); return (colle ? '×' : '') + (/^−|\//.test(v) ? '(' + v + ')' : v); }), y + ' = ' + s.textes[y]].filter(function (t, j, u) { return u.indexOf(t) === j; }) });
        l.push({ texte: 'Le couple (' + s.textes[noms[0]] + ' ; ' + s.textes[noms[1]] + ') est la solution du système.' });
      } else conclure();
      return l;
    }
    const k = o.elimine ? noms.indexOf(o.elimine) : nul(m[0][1]) || nul(m[1][1]) ? 1 : nul(m[0][0]) || nul(m[1][0]) ? 0 : [1, 0].sort(function (u, v) { const f = function (c) { return m[0][c].den === BigInt(1) && m[1][c].den === BigInt(1) ? Number(ppcm(absolu(m[0][c].num), absolu(m[1][c].num))) : 1e9; }; return f(u) - f(v); })[0];
    const a = m[0][k], b = m[1][k];
    if (nul(a) || nul(b)) { // une équation n'a déjà plus qu'une inconnue
      const i = nul(a) ? 0 : 1, x = noms[1 - k];
      l.push({ texte: 'Une équation ne contient que ' + x + '.', lignes: [ligne(m[i])].concat(m[i][1 - k].egale(1) || s.genre !== 'couple' ? [] : x + ' = ' + s.textes[x]) });
      if (s.genre === 'couple') finir(x, noms[k], m[1 - i]); else conclure();
      return l;
    }
    const entiers = a.den === BigInt(1) && b.den === BigInt(1), commun = entiers ? Q(ppcm(absolu(a.num), absolu(b.num))) : a.fois(b);
    let f = commun.divise(a), g = Q(0).moins(commun.divise(b));
    if (f.compare(0) < 0 && g.compare(0) < 0 || f.egale(-1) && !g.egale(1) || !entiers && f.compare(0) < 0 || f.compare(0) < 0 && g.egale(1)) { f = Q(0).moins(f); g = Q(0).moins(g); }
    const fois = [f, g], n = m.map(function (r, i) { return r.map(function (v) { return v.fois(fois[i]); }); });
    const dites = ['première', 'seconde'].map(function (t, i) { return fois[i].egale(1) ? '' : 'la ' + t + ' équation par ' + texteDe(fois[i]); }).filter(Boolean);
    if (dites.length) l.push({ texte: 'On multiplie ' + dites.join(' et ') + '.', systeme: n.map(ligne) });
    const somme = n[0].map(function (v, i) { return v.plus(n[1][i]); }), x = noms[1 - k], lignes = [ligne(somme)];
    if (s.genre === 'couple' && !somme[1 - k].egale(1)) lignes.push(x + ' = ' + s.textes[x]);
    l.push({ texte: 'On ajoute les deux équations membre à membre : ' + noms[k] + ' disparaît.', lignes: lignes });
    if (s.genre === 'couple') finir(x, noms[k], nul(m[0][k]) ? m[1] : m[0]); else conclure();
    return l;
  };

  /* ---------- Balance ---------- */

  // '2x+1|7' -> { code, gauche, droite } (textes)
  MEP.lireBalance = function (texte) {
    const l = String(texte || '').split('|');
    return !texte ? { code: 'vide' } : l.length !== 2 || !MEP.polynome(l[0]) || !MEP.polynome(l[1]) ? { code: 'ecriture' } : { code: '', gauche: l[0], droite: l[1] };
  };
  // 'gauche' ou 'droite' : le côté le plus lourd ; 'equilibre'. valeurs : { x: '3' }
  MEP.etatBalance = function (gauche, droite, valeurs) {
    const v = function (t) { return Q(MEP.polynome(t).valeur(valeurs || {})); }, c = v(gauche).compare(v(droite));
    return c > 0 ? 'gauche' : c < 0 ? 'droite' : 'equilibre';
  };
  // Mêmes masses sur chaque plateau, l'ordre d'écriture est libre.
  MEP.comparerBalance = function (r, attendue) {
    const a = MEP.lireBalance(r), b = MEP.lireBalance(attendue);
    if (a.code) return a.code;
    const e = function (u, v) { return MEP.polynome(u).egale(v); };
    return e(a.gauche, b.gauche) && e(a.droite, b.droite) ? 'juste' : e(a.gauche, b.droite) && e(a.droite, b.gauche) ? 'echange' : 'faux';
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
