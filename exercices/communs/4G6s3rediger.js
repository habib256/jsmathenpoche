/*
 * exercices/communs/4G6s3rediger.js — démonstrations à compléter sur les droites et les points remarquables
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  // Une fiche décrit une question à trous :
  //   enonce [textes] ; demande : 'Démontrer que…' ; lignes [textes] ; fig : ce que lit MEP.fig4G6.figure ; lettres 'ABC…' ;
  //   echanges [['s1', 's2']] ; arrondi : remarque sous le texte.
  // Dans une ligne, {genre:réponse} est une place. Genres : m mot (autres mots acceptés après |), p point, s côté ou droite (deux lettres, dans les deux sens),
  //   t triangle (trois lettres, dans tous les ordres), a angle (trois lettres, dans les deux sens, ou son sommet), n nombre.
  // Les places s'appellent m1, m2, s1… dans l'ordre du texte. ^ABC^ : un angle.
  const R = MEP.trous4G6 = {};
  R.MODULES = ['champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3rediger'];
  // Formes acceptées d'un même mot : avec ou sans s, et mots de même sens dans ces phrases.
  const MEMES = [['milieu'], ['médiane', 'médianes'], ['médiatrice', 'médiatrices'], ['hauteur', 'hauteurs'], ['bissectrice', 'bissectrices'], ['sommet', 'point'], ['perpendiculaire', 'perpendiculaires'], ['parallèle', 'parallèles'],
    ['concourantes', 'concourante', 'sécantes', 'sécante'], ['confondues', 'confondue'], ['alignés', 'aligné'], ['parallélogramme'], ['rectangle'], ['symétrique', 'symétriques'], ['circonscrit'], ['inscrit', 'inscri'], ['centre de gravité'],
    ['gravité'], ['l’orthocentre', 'orthocentre'], ['moitié'], ['diagonales', 'diagonale'], ['centre'], ['Pythagore'], ['orthocentre', 'l’orthocentre', 'ortocentre']];
  const famille = function (mot) { return MEMES.filter(function (f) { return f[0] === mot; })[0] || [mot]; };
  const lettres = function (s) { return s.match(/[A-Z]/g) || []; };
  const envers = function (s) { return s.split('').reverse().join(''); };
  const triee = function (s) { return lettres(s).sort().join(''); };

  R.lire = function (f) {
    if (f.juste) return f;
    const rang = {}, o = Object.assign({}, f, { juste: {}, mots: {} });
    o.textes = f.lignes.map(function (l) {
      return l.replace(/\{(\w):([^}]+)\}/g, function (tout, genre, reponse) {
        rang[genre] = (rang[genre] || 0) + 1;
        const nom = genre + rang[genre], choix = reponse.split('|');
        o.juste[nom] = choix[0];
        o.mots[nom] = genre === 'm' ? choix.reduce(function (l, m) { return l.concat(famille(m)); }, []) : choix;
        return '{' + nom + '}';
      });
    });
    return o;
  };
  const places = function (f) { return Object.keys(f.juste); };
  const comparer = function (f, nom) {
    if (nom[0] === 'm') return function (v) { const c = MEP.comparerMot(v, f.mots[nom]); return c === 'juste' || c === 'accent'; };
    if (nom[0] === 's') return function (v) { return f.mots[nom].some(function (b) { return v === b || v === envers(b); }); };
    if (nom[0] === 't') return function (v, but) { return v.length === 3 && triee(v) === triee(but); };
    if (nom[0] === 'a') return function (v, but) { return v === but || v === envers(but) || v === but[1]; };
    if (nom[0] === 'n') return function (v) { const l = f.mots[nom].map(function (b) { return MEP.comparerReels(v, b); }); return l.indexOf('juste') >= 0 ? 'juste' : l[0]; };
    return function (v, but) { return v === but; };
  };
  R.juger = function (fiche, r) {
    const f = R.lire(fiche), o = {};
    places(f).forEach(function (n) { o[n] = comparer(f, n); });
    return MEP.fautesRedaction(r, f.juste, { comparer: o, echangeables: f.echanges });
  };
  R.verifier = function (f, r) { return R.juger(f, r).code; };
  R.fautes = function (f, r) { return R.juger(f, r).fautes; };
  R.solution = function (f) { return Object.assign({}, R.lire(f).juste); };
  R.message = function (f, r) { return MEP.direFautes(R.juger(f, r).nombre); };
  R.REMARQUES = { vide: 'Il faut compléter le texte !', incomplet: 'Ta démonstration est incomplète !', ecriture: 'L’écriture d’un nombre est incorrecte ! Supprime les zéros inutiles.' };
  R.saisie = function (fiche) {
    const f = R.lire(fiche), l = [], groupe = function (type, genres, options, max, etiquette) {
      const c = {};
      places(f).filter(function (n) { return genres.indexOf(n[0]) >= 0; }).forEach(function (n) { c[n] = { max: max[n[0]], etiquette: etiquette[n[0]] }; });
      if (Object.keys(c).length) l.push(Object.assign({ type: type, champs: c }, options));
    };
    const mots = places(f).filter(function (n) { return n[0] === 'm'; });
    let capitales = lettres(mots.map(function (n) { return f.juste[n]; }).join(''));
    if (mots.some(function (n) { return f.mots[n].some(function (m) { return m[0] === '['; }); })) capitales = f.lettres.split('').concat(capitales.filter(function (c) { return f.lettres.indexOf(c) < 0; }), '[', ']'); // un segment est accepté comme mot
    groupe('deroulement:mot', 'm', capitales.length ? { touches: function () { return MEP.TOUCHES.lettres.concat(capitales); } } : {}, { m: 18 }, { m: 'Mot à écrire' });
    groupe('champs', 'psta', { majuscules: !/[a-z]/.test(f.lettres), touches: f.lettres.split('') }, { p: 1, s: 2, t: 3, a: 3 }, { p: 'Un point', s: 'Deux lettres', t: 'Trois lettres', a: 'Un angle' });
    groupe('champs', 'n', { touches: '1234567890,'.split('') }, { n: 6 }, { n: 'Nombre' });
    const premiere = function (d) { return Math.min.apply(null, Object.keys(d.champs).map(function (n) { return places(f).indexOf(n); })); };
    return l.sort(function (a, b) { return premiere(a) - premiere(b); }); // la première case active est la première du texte
  };
  R.consigne = function (f) {
    const h = MEP.html, dessin = h('div', { style: 'max-width:400px;margin:0 auto' });
    if (f.fig) {
      const svg = MEP.fig4G6.figure(dessin, Object.assign({ L: 400, H: 290, marge: 34 }, f.fig)), P = MEP.fig4G6.poser(f.fig.points, 400, 290, 34);
      Object.keys(P).forEach(function (n) { if (/[A-Z]/.test(n) && (f.fig.polygones || []).join('').indexOf(n) < 0) MEP.svg('circle', { cx: P[n][0], cy: P[n][1], r: 3.5, fill: '#1c2733' }, svg); }); // les points qui ne sont pas des sommets
    }
    return (f.enonce || []).map(function (t) { return h('p', {}, [].slice.call(MEP.g3.phrase(t).childNodes)); }).concat(f.fig ? [dessin] : [], [h('p', {}, coller(h('strong', {}, f.demande.split('^').map(function (t, i) { return i % 2 ? MEP.chapeau(t) : t; }))))]);
  };
  // Une parenthèse, un crochet ou un point ne reste jamais seul en bout ou en début de ligne.
  const coller = function (p) {
    if (!p.normalize) return p; // document réduit de tests/logique.js
    p.normalize();
    [].slice.call(p.children).forEach(function (e) {
      const av = e.previousSibling, ap = e.nextSibling, a = av && av.nodeType === 3 ? /[\[(]$/.exec(av.data) : null, b = ap && ap.nodeType === 3 ? /^[\]).,;°²]+/.exec(ap.data) : null;
      if (!a && !b) return;
      const s = MEP.html('span', { style: 'white-space:nowrap' });
      p.insertBefore(s, e);
      if (a) { av.data = av.data.slice(0, -1); s.append(a[0]); }
      s.append(e);
      if (b) { ap.data = ap.data.slice(b[0].length); s.append(b[0]); }
    });
    return p;
  };
  R.texte = function (fiche, zone, champ) {
    const boite = MEP.html('div', { 'class': 'redaction' });
    R.lire(fiche).textes.forEach(function (t) { // [[AG/AM]] ou [[{n1}/{n2}]] : une fraction
      const p = MEP.html('p', { style: 'margin:.3em 0;line-height:1.75' });
      t.split(/\[\[(.+?)\]\]/).forEach(function (m, i) {
        if (i % 2) { const f = m.split('/').map(function (x) { return x[0] === '{' ? champ(x.slice(1, -1)) : x; }); p.append(MEP.fraction(f[0], f[1])); }
        else [].slice.call(MEP.g3.phrase(m, champ).childNodes).forEach(function (x) { p.append(x); });
      });
      boite.append(coller(p));
    });
    zone.append(boite);
  };
  R.autres = function (fiche) {
    const f = R.lire(fiche), l = [], avec = function (o) { l.push(Object.assign({}, f.juste, o)); }, un = function (n, v) { const o = {}; o[n] = v; avec(o); };
    places(f).forEach(function (n) {
      const j = f.juste[n];
      if (n[0] === 'm') f.mots[n].forEach(function (m) { if (m !== j) un(n, m); });
      if (n[0] === 's') f.mots[n].forEach(function (b) { un(n, b); if (b.length > 1) un(n, envers(b)); });
      if (n[0] === 'n') f.mots[n].slice(1).forEach(function (b) { un(n, b); });
      if (n[0] === 'a') un(n, envers(j));
      if (n[0] === 'a') un(n, j[1]);
      if (n[0] === 't') { un(n, envers(j)); un(n, j[1] + j[0] + j[2]); }
    });
    const sans = {};
    places(f).forEach(function (n) { if (n[0] === 'm') sans[n] = f.juste[n].replace(/[éè]/g, 'e'); });
    avec(sans);
    (f.echanges || []).forEach(function (e) { const o = {}; o[e[0]] = f.juste[e[1]]; o[e[1]] = f.juste[e[0]]; avec(o); });
    return l;
  };
  R.exemples = function (fiche) {
    const f = R.lire(fiche), l = [], p = places(f), avec = function (n, v, code) { const o = {}; o[n] = v; l.push([Object.assign({}, f.juste, o), code]); };
    p.forEach(function (n) {
      const j = f.juste[n];
      if (n[0] === 'm') avec(n, j === 'diagonales' ? 'médiane' : 'diagonales', 'faux');
      else if (n[0] === 'n') avec(n, j.indexOf(',') >= 0 ? j.replace(',', '') : String(Number(j) + 1), 'faux');
      else if (n[0] === 'p') avec(n, f.lettres.split('').filter(function (c) { return c !== j; })[0], 'faux');
      else avec(n, j.length === 1 ? 'AA' : j.slice(0, -1) + j[0], 'faux');
    });
    if (p.length > 1) avec(p[0], '', 'incomplet');
    return l;
  };

  // Nombre décimal exact : dec(185, 2) donne 1,85.
  R.dec = function (entier, decimales) {
    let s = String(entier);
    while (s.length <= decimales) s = '0' + s;
    return decimales ? (s.slice(0, -decimales) + ',' + s.slice(-decimales)).replace(/,?0+$/, '') : s;
  };
  // Entier le plus proche de a × √n ÷ b, sans calcul à virgule.
  R.racine = function (n, a, b) { let m = 0; while ((2 * m + 1) * (2 * m + 1) * b * b < 4 * a * a * n) m++; return m; };

  /* ---------- Aides ---------- */

  const P = R.p = function () { return MEP.html('p', {}, [].slice.call(arguments)); };
  R.PROPRIETES = {
    mediane: 'Une médiane d’un triangle passe par un sommet et par le milieu du côté opposé.', hauteur: 'Une hauteur d’un triangle passe par un sommet et est perpendiculaire au côté opposé.',
    mediatrice: 'La médiatrice d’un segment passe par le milieu de ce segment et lui est perpendiculaire.', bissectrice: 'La bissectrice partage un angle en deux angles de même mesure.',
    tiers: 'Le centre de gravité est situé sur chaque médiane, aux 2/3 en partant du sommet, donc à 1/3 en partant du milieu du côté.', symetrique: 'F est le symétrique de E par rapport à O signifie que O est le milieu du segment [EF].',
    axe: 'F est le symétrique de E par rapport à une droite signifie que cette droite est la médiatrice du segment [EF].', diametre: 'Si un triangle est inscrit dans un cercle qui a pour diamètre un de ses côtés, alors ce triangle est rectangle.',
    isocele: 'Dans un triangle isocèle, la hauteur, la médiane et la bissectrice issues du sommet principal et la médiatrice de la base sont confondues.', demi: 'Dans un triangle rectangle, la longueur de la médiane relative à l’hypoténuse est égale à la moitié de la longueur de l’hypoténuse.',
    diagonales: 'Les diagonales d’un parallélogramme se coupent en leur milieu.', opposes: 'Si un quadrilatère a ses côtés opposés parallèles deux à deux, alors c’est un parallélogramme. Un parallélogramme a ses côtés opposés de même longueur.',
    equerre: 'Si deux droites sont parallèles, alors toute droite perpendiculaire à l’une est perpendiculaire à l’autre.', pythagore: 'Dans un triangle EFG rectangle en E : FG² = EF² + EG² (théorème de Pythagore).', angledroit: 'Les côtés consécutifs d’un rectangle sont perpendiculaires.'
  };
  // Définitions utiles à la question, puis une figure d'exemple pour chaque point remarquable cité.
  R.aide = function (zone, proprietes, centres, conseils) {
    if (centres && centres.length) MEP.fig4G6.aideCentres(zone, centres);
    zone.append(MEP.html('ul', {}, proprietes.map(function (n) { return MEP.html('li', {}, R.PROPRIETES[n]); })));
    (conseils || []).forEach(function (t) { zone.append(P(t)); });
  };
})(typeof window !== 'undefined' ? window : global);
