/*
 * exercices/communs/4G6s1preuve.js — démonstrations à compléter : mots, noms et fractions à écrire
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const P = MEP.preuve4G6 = {};
  // d : { phrases: ['… {a} …'], mots: { a: 'milieu' }, noms: { b: ['BC'] }, echange: ['b', 'c'], fraction: [1, 3], lettres: ['A', 'A’'] }
  // Les mots se tapent, comme dans l'original : au singulier ou au pluriel ; un accent oublié est une remarque sans perte d'essai.
  // Un nom s'écrit dans les deux sens ; plusieurs noms justes possibles ; {n/d} : la fraction à écrire.
  const TEXTES = { milieu: 'milieu', parallele: 'parallèle', paralleles: 'parallèles', perpendiculaires: 'perpendiculaires', confondues: 'confondues', alignes: 'alignés', concourantes: 'concourantes',
    parallelogramme: 'parallélogramme', mediane: 'médiane', medianes: 'médianes', mediatrice: 'médiatrice' };
  const PLURIELS = ['paralleles', 'perpendiculaires', 'confondues', 'alignes', 'concourantes', 'medianes'];
  const formes = function (m) { return [TEXTES[m]].concat(PLURIELS.indexOf(m) >= 0 ? TEXTES[m].slice(0, -1) : []); };
  const jugerMot = function (d, k, r) { return MEP.comparerMot(r[k], formes(d.mots[k])); }; // juste vide accent faux
  const ordre = function (t) { // « B A’ » et « A’B » : les mêmes points
    const s = String(t || '').replace(/\s/g, '').replace(/'/g, '’').toUpperCase(), l = s.match(/[A-Z]’*/g) || [];
    return l.join('') === s ? l.sort().join(' ') : '?';
  };
  const memeNom = function (r, liste) { return liste.some(function (n) { return ordre(n) === ordre(r); }); };
  const cles = P.cles = function (d) { return Object.keys(d.mots || {}).concat(Object.keys(d.noms || {}), d.fraction ? ['n', 'd'] : []); };
  P.fautes = function (d, r) {
    const f = Object.keys(d.mots || {}).filter(function (k) { const c = jugerMot(d, k, r); return c !== 'juste' && c !== 'accent'; });
    let l = Object.keys(d.noms || {}).filter(function (k) { return !memeNom(r[k], d.noms[k]); });
    if (d.echange) { // deux longueurs que l'on peut écrire dans l'ordre que l'on veut
      const a = d.echange[0], b = d.echange[1], s = Object.assign({}, r);
      s[a] = r[b]; s[b] = r[a];
      const m = Object.keys(d.noms).filter(function (k) { return !memeNom(s[k], d.noms[k]); });
      if (m.length < l.length) l = m.map(function (k) { return k === a ? b : k === b ? a : k; });
    }
    if (d.fraction && !(Number(r.d) > 0 && Number(r.n) * d.fraction[1] === Number(r.d) * d.fraction[0])) l = l.concat(Number(r.n) === d.fraction[0] ? ['d'] : Number(r.d) === d.fraction[1] ? ['n'] : ['n', 'd']);
    return f.concat(l);
  };
  P.verifier = function (d, r) {
    const c = cles(d), n = c.filter(function (k) { return r[k]; }).length;
    return !n ? 'vide' : n < c.length ? 'incomplet' : P.fautes(d, r).length ? 'faux' : P.accents(d, r).length ? 'accent' : 'juste';
  };
  P.accents = function (d, r) { return Object.keys(d.mots || {}).filter(function (k) { return jugerMot(d, k, r) === 'accent'; }); };
  P.solution = function (d) {
    const s = {};
    Object.keys(d.mots || {}).forEach(function (k) { s[k] = TEXTES[d.mots[k]]; });
    Object.keys(d.noms || {}).forEach(function (k) { s[k] = d.noms[k][0]; });
    if (d.fraction) { s.n = String(d.fraction[0]); s.d = String(d.fraction[1]); }
    return s;
  };
  // Correction : les places justes gardent ce que l'élève a écrit (singulier, nom dans l'autre sens) ; seules les autres changent.
  P.corrigee = function (d, r) {
    const s = P.solution(d), f = P.fautes(d, r).concat(P.accents(d, r)), garde = function (k) { return !!r[k] && f.indexOf(k) < 0; };
    Object.keys(d.mots || {}).concat(Object.keys(d.noms || {})).forEach(function (k) { if (garde(k)) s[k] = r[k]; });
    if (d.echange) { // si l'une des deux longueurs est gardée à la place de l'autre, l'autre change aussi
      const a = d.echange[0], b = d.echange[1], pris = function (k, l) { return garde(k) && !memeNom(r[k], d.noms[k]) && memeNom(r[k], d.noms[l]); };
      if (pris(a, b) && !garde(b)) s[b] = d.noms[a][0];
      if (pris(b, a) && !garde(a)) s[a] = d.noms[b][0];
    }
    return s;
  };
  const inverser = function (n) { return n.match(/[A-Z]’*/g).reverse().join(''); };
  P.autresJustes = function (d) {
    const l = [], s = P.solution(d), noms = Object.keys(d.noms || {});
    Object.keys(d.mots || {}).forEach(function (k) { const f = formes(d.mots[k]), o = {}; if (f[1]) { o[k] = f[1]; l.push(Object.assign({}, s, o)); } });
    if (noms.length) { const r = Object.assign({}, s); noms.forEach(function (k) { r[k] = inverser(d.noms[k][d.noms[k].length - 1]); }); l.push(r); }
    if (d.echange) { const e = Object.assign({}, s); e[d.echange[0]] = s[d.echange[1]]; e[d.echange[1]] = s[d.echange[0]]; l.push(e); }
    if (d.fraction) l.push(Object.assign({}, s, { n: String(2 * d.fraction[0]), d: String(2 * d.fraction[1]) }));
    return l;
  };
  P.exemples = function (d) {
    const s = P.solution(d), k = cles(d)[0], l = [], r = Object.assign({}, s), v = Object.assign({}, s);
    if (d.fraction) { r.n = s.d; r.d = s.n; } else if (d.mots && d.mots[k]) r[k] = 'droite'; else r[k] = 'A';
    l.push([r, 'faux']);
    Object.keys(d.mots || {}).forEach(function (m) { const o = {}; o[m] = s[m].replace(/[éè]/g, 'e'); if (o[m] !== s[m]) l.push([Object.assign({}, s, o), 'accent']); });
    if (cles(d).length > 1) { v[k] = ''; l.push([v, 'incomplet']); }
    return l;
  };
  P.consigne = function (d, champ) {
    return d.phrases.map(function (t) {
      return MEP.html('p', { 'class': 'phrase' }, t.split(/([\[(]?\{[^}]+\}[\])]?[.,]*)/).map(function (m) { // crochets et ponctuation restent collés au champ
        const c = /^([\[(]?)\{([^}]+)\}(.*)$/.exec(m);
        return !c ? m : c[2] === 'n/d' ? MEP.fraction(champ('n'), champ('d')) : MEP.html('span', { style: 'white-space:nowrap' }, [c[1], champ(c[2]), c[3]]);
      }));
    });
  };
  P.saisie = function (d) { // un seul composant : le pavé suit la case, et l'on passe d'une case à l'autre dans l'ordre du texte
    const c = {}, ordre = [];
    d.phrases.join(' ').replace(/\{([^}]+)\}/g, function (tout, k) { if (k === 'n/d') ordre.push('n', 'd'); else ordre.push(k); });
    ordre.forEach(function (k) {
      if (k in (d.mots || {})) c[k] = { etiquette: 'Mot à écrire', max: 18, classe: 'mot-libre', touches: function () { return MEP.TOUCHES.lettres; }, accepte: /^[a-zA-Zàâçéèêîïôùû'’ -]$/ };
      else if (d.fraction && (k === 'n' || k === 'd')) c[k] = { etiquette: k === 'n' ? 'Numérateur' : 'Dénominateur', max: 3 };
      else c[k] = { etiquette: 'Nom', max: 6, touches: d.lettres, accepte: /^[A-Z'’]$/ };
    });
    return { type: 'champs', champs: c, ordre: ordre, pave: d.mots ? 'pave-lettres' : '' };
  };
  P.compter = function (d, r) { const n = P.fautes(d, r).length; return d.fraction ? 'Faux !' : n === 1 ? 'Tu as fait une erreur !' : 'Tu as fait ' + n + ' erreurs !'; };
  // Un temps de la question : une démonstration à compléter.
  P.temps = function (d, titre, figure, explication) {
    const t = figure ? { figure: figure } : {};
    let egale = false, lue = null; // dernière réponse examinée ; egale : juste, mais la fraction peut se simplifier
    return Object.assign(t, { titre: titre, consigne: function (q, champ) { return P.consigne(d, champ); }, saisie: P.saisie(d), verifier: function (q, r) { const c = P.verifier(d, r); lue = r; egale = c === 'juste' && !!d.fraction && Number(r.n) !== d.fraction[0]; return c; },
      toujoursExpliquer: function () { return egale; }, fautes: function (q, r) { return P.fautes(d, r); },
      remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Il faut compléter toute la démonstration !', accent: function (q, r) { return P.accents(d, r).length === 1 ? 'Le mot est juste, mais il manque un accent !' : 'Les mots sont justes, mais il manque des accents !'; } }, messages: { faux: function (q, r) { return P.compter(d, r); } },
      solution: function () { return lue ? P.corrigee(d, lue) : P.solution(d); }, autresJustes: function () { return P.autresJustes(d); }, exemples: function () { return P.exemples(d); }, explication: function () { return egale ? ['Tu pouvais obtenir une fraction plus simple : ', MEP.fraction(String(d.fraction[0]), String(d.fraction[1])), '.'] : explication; } });
  };
  // Un temps de construction avec les outils. s : { titre, consigne, outils, noms, depart, condition, solution, remarques, messages, explication }
  P.construction = function (s) {
    return { titre: s.titre, consigne: s.consigne, saisie: { type: 'figure-dynamique:outils', outils: s.outils, noms: s.noms, depart: s.depart }, figure: function (q, zone, champ) { zone.append(champ('figure')); },
      verifier: function (q, r) { return MEP.verifierConstruction(s.depart, r.figure, s.condition); },
      remarques: Object.assign({ vide: 'Il faut construire quelque chose !' }, s.remarques), messages: Object.assign({ deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.' }, s.messages),
      solution: function () { return { figure: MEP.ecrireConstruction(s.solution) }; }, explication: s.explication };
  };
})(typeof window !== 'undefined' ? window : global);
