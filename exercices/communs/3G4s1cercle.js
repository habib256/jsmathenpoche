/*
 * exercices/communs/3G4s1cercle.js — angles inscrits et angles au centre : figures, textes à compléter, aides (chapitre 3G4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Un exercice décrit chaque question par page(q) ; C.exercice(base) en tire consigne, saisie, verifier, solution…
//   texte   paragraphes : « L’angle ^ABC^ mesure {m} » ({nom} : champ, ^ABC^ : angle avec son chapeau), ou nœuds, ou fonction(champ)
//   att     { nom: C.mot('inscrit'), C.angle('ABC'), C.segment('AB'), C.point('O'), C.mesure('45'), C.nombre('0,5'), C.expression('180−2b', 'b'), C.liste('sin', [...]) }
//   echange [['a', 'b']] champs que l'on peut échanger ; fig : description de figure-dynamique, ou dessin(zone) ; exp : explication
//   figure  { saisie, verifier(r), solution } : réponse faite sur la figure ; juger(r) : code à renvoyer avant toute autre vérification
//   plus    exemples ajoutés ; autres : autres réponses justes
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const C = MEP.cercle3G4 = MEP.cercle3G4 || {};
  const O = C.O = [360, 210], R = C.R = 160;
  C.MODULES = ['figures', 'nombres', 'champs', 'choix', 'expressions', 'nombres-reels', 'deroulement', 'figure-dynamique', 'exercices/communs/3G4s1cercle'];
  const NOMBRES = ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze'];
  C.retourne = function (s) { return s.split('').reverse().join(''); };
  const dans = function (l, v) { return l.indexOf(v) >= 0; };

  /* ---------- Textes ---------- */

  const morceaux = function (texte, champ) {
    return texte.split(/(\[ \{\w+\} \][,.]?|\{\w+\}[.,]?|\^[A-Z]+\^[.,]?|\*\w+\*)/).filter(Boolean).map(function (t) {
      return t[0] === '[' && t[2] === '{' && champ ? MEP.html('span', { style: 'white-space:nowrap' }, morceaux(t.slice(1), champ).reduce(function (l, x) { return l.concat(x); }, ['['])) : t[0] === '{' && champ ? /[.,]$/.test(t) ? MEP.html('span', { style: 'white-space:nowrap' }, [champ(t.slice(1, -2)), t.slice(-1)]) : champ(t.slice(1, -1)) : t[0] === '^' ? /[.,]$/.test(t) ? MEP.html('span', { style: 'white-space:nowrap' }, [MEP.chapeau(t.slice(1, -2)), t.slice(-1)]) : MEP.chapeau(t.slice(1, -1)) : t[0] === '*' && t.length > 2 ? MEP.html('i', {}, t.slice(1, -1)) : t;
    });
  };
  C.p = function (texte, champ) { return typeof texte !== 'string' ? texte : MEP.html('p', /\{/.test(texte) ? { 'class': 'phrase' } : {}, morceaux(texte, champ)); };
  C.ps = function (l, champ) { return [].concat(l).map(function (t) { return C.p(t, champ); }); };
  C.puces = function (zone, l) { zone.append(MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, typeof t === 'string' ? morceaux(t) : t); }))); };
  C.dire = function (n, unite) { return MEP.saisi(n) + (unite || ''); };
  C.demi = function (n) { return MEP.saisi(MEP.decimal(n * 5, 1)); }; // la moitié d'un entier, écrite en français

  /* ---------- Réponses attendues ---------- */

  C.mot = function () { return { genre: 'mot', bons: [].slice.call(arguments), presque: [] }; };
  C.motPresque = function (bons, presque) { return { genre: 'mot', bons: bons, presque: presque }; }; // presque : fautes d'orthographe acceptées par l'original
  C.angle = function () { return { genre: 'angle', bons: [].concat.apply([], arguments) }; };
  C.segment = function (s) { return { genre: 'segment', bons: [s] }; };
  C.point = function (s) { return { genre: 'point', bons: [s] }; };
  C.lettre = function (s) { return { genre: 'lettre', bons: [s] }; };
  C.mesure = function (v) { return { genre: 'mesure', bons: [String(v)] }; };
  C.nombre = function (v) { return { genre: 'nombre', bons: [String(v)] }; };
  C.expression = function (e, lettre) { return { genre: 'expression', bons: [e], lettre: lettre }; };
  C.liste = function (bon, choix) { return { genre: 'liste', bons: [bon], choix: choix }; };
  const nombre = function (v, bon) {
    if (/^[a-z]$/.test(v)) return 'faux'; // une lettre à la place d'un nombre
    const l = MEP.lireNombre(v);
    return l.code === 'zeros' ? 'zeros' : !l.valeur || l.code ? 'ecriture' : l.valeur.egale(MEP.nb(bon)) ? 'juste' : 'faux';
  };
  // Une réponse : 'juste', 'faux', ou le code d'une remarque.
  const juger1 = function (a, v) {
    if (a.genre === 'mot') { const c = MEP.comparerMot(v, a.bons); return c === 'accent' ? 'juste' : c === 'faux' && a.presque.length && MEP.comparerMot(v, a.presque) !== 'faux' ? 'orthographe' : c; }
    if (a.genre === 'angle') return !/^[A-Z]{3}$/.test(v) || v[0] === v[1] || v[1] === v[2] || v[0] === v[2] ? 'nom' : dans(a.bons, v) || dans(a.bons, C.retourne(v)) ? 'juste' : 'faux';
    if (a.genre === 'segment') return !/^[A-Z]{2}$/.test(v) || v[0] === v[1] ? 'extremites' : dans(a.bons, v) || dans(a.bons, C.retourne(v)) ? 'juste' : 'faux';
    if (a.genre === 'mesure') return v.indexOf('°') < 0 ? 'degre' : nombre(/^[^°]+°$/.test(v) ? v.slice(0, -1) : '', a.bons[0]);
    if (a.genre === 'nombre') return nombre(v, a.bons[0]);
    if (a.genre === 'expression') { const c = MEP.comparerExpressions(v, a.bons[0], { forme: 'reduite' }).code; return c === 'juste' ? c : /^(ecriture|parenthese|signes|parentheses?_\w+)$/.test(c) ? 'ecriture' : c === 'non_reduite' || c === 'non_developpee' ? 'reduire' : 'faux'; }
    return dans(a.bons, v) ? 'juste' : 'faux';
  };
  // Toutes les façons d'échanger les champs échangeables.
  const versions = function (p) {
    return (p.echange || []).reduce(function (l, e) { return l.concat(l.map(function (v) { const w = Object.assign({}, v); w[e[0]] = v[e[1]]; w[e[1]] = v[e[0]]; return w; })); }, [p.att || {}]);
  };
  C.juger = function (p, r) {
    const noms = Object.keys(p.att || {});
    if (p.figure) { const c = p.figure.verifier(r); if (c !== 'juste') return { code: c === 'vide' && noms.some(function (n) { return r[n]; }) && p.figure.oubli ? p.figure.oubli : c, fautes: [] }; }
    const vides = noms.filter(function (n) { return !r[n]; });
    if (vides.length) return { code: vides.length === noms.length && !p.figure ? 'vide' : 'incomplet', fautes: [] };
    const essais = versions(p).map(function (a) { return noms.map(function (n) { return juger1(a[n], r[n]); }); });
    const remarque = essais[0].filter(function (c) { return c !== 'juste' && c !== 'faux'; })[0];
    if (remarque) return { code: remarque, fautes: [] };
    const special = p.juger && p.juger(r);
    if (special) return { code: special, fautes: [] };
    const f = essais.map(function (l) { return noms.filter(function (n, i) { return l[i] !== 'juste'; }); }).sort(function (a, b) { return a.length - b.length; })[0];
    return { code: f.length ? 'faux' : 'juste', fautes: f };
  };
  const solution = function (p) { const s = p.figure ? { figure: p.figure.solution } : {}; Object.keys(p.att || {}).forEach(function (n) { const a = p.att[n]; s[n] = a.bons[0] + (a.genre === 'mesure' ? '°' : ''); }); return s; };
  const autres = function (p) {
    const s = solution(p), l = [];
    versions(p).forEach(function (a, i) {
      const t = Object.assign({}, s);
      Object.keys(a).forEach(function (n) { t[n] = a[n].bons[0] + (a[n].genre === 'mesure' ? '°' : ''); });
      if (i) l.push(t);
      Object.keys(a).forEach(function (n) {
        const x = a[n], v = /^(angle|segment)$/.test(x.genre) ? x.bons.concat(x.bons.map(C.retourne)) : x.bons.slice(0, x.genre === 'mot' ? 9 : 0);
        v.slice(1).forEach(function (b) { const u = Object.assign({}, t); u[n] = b; if (C.juger(p, u).code === 'juste') l.push(u); });
      });
    });
    return l.concat(p.autres || []);
  };
  const faussaire = { mot: ['tangent'], point: ['Z'], lettre: ['Z'], expression: ['90+90'] };
  const exemples = function (p) {
    const s = solution(p), l = [], noms = Object.keys(p.att || {}), avec = function (n, v) { const o = Object.assign({}, s); o[n] = v; return o; };
    noms.forEach(function (n) {
      const a = p.att[n], b = a.bons[0], essayer = function (v, code) { const u = avec(n, v), c = C.juger(p, u).code; if (code ? c === code : c === 'faux') l.push([u, c]); };
      if (a.genre === 'angle') { [b[1] + b[0] + b[2], b[0] + b[2] + b[1]].forEach(function (v) { essayer(v); }); essayer(b.slice(0, 2), 'nom'); }
      else if (a.genre === 'segment') { (p.lettres || []).forEach(function (x) { if (b.indexOf(x) < 0) essayer(b[0] + x); }); essayer(b[0], 'extremites'); }
      else if (/^(point|lettre)$/.test(a.genre)) (p.lettres || ['n', 'p']).forEach(function (x) { if (x !== b) essayer(x); });
      else if (a.genre === 'mesure') { essayer(MEP.saisi(MEP.nb(b).fois(2)) + '°'); essayer(b, 'degre'); essayer('0' + b + '°', 'zeros'); }
      else if (a.genre === 'nombre') { essayer(MEP.saisi(MEP.nb(b).fois(2))); essayer('0' + b, 'zeros'); }
      else if (a.genre === 'expression') { essayer('90+' + a.lettre); essayer(b + '+', 'ecriture'); essayer('(' + b + ')', 'reduire'); }
      else if (a.genre === 'liste') a.choix.forEach(function (x) { if (x[0] !== b) essayer(x[0]); });
      else { essayer(faussaire.mot[0]); a.presque.forEach(function (x) { essayer(x, 'orthographe'); }); }
    });
    return l.concat(p.plus || []);
  };

  /* ---------- Composants de réponse : un pavé par sorte de champ ---------- */

  const ETIQUETTES = { mot: 'Mot à écrire', angle: 'Nom d’un angle', segment: 'Nom d’un segment, deux lettres', point: 'Nom d’un point', lettre: 'Lettre', mesure: 'Mesure avec le symbole °', nombre: 'Nombre', expression: 'Expression', liste: 'Choix' };
  const composants = function (p) {
    const a = p.att || {}, prendre = function (genres, options) { const o = {}; Object.keys(a).forEach(function (n) { if (dans(genres, a[n].genre)) o[n] = options(a[n], n); }); return o; }, l = p.figure ? [p.figure.saisie] : [];
    const ajouter = function (champs, reste) { if (Object.keys(champs).length) l.push(Object.assign({ type: 'champs', champs: champs }, reste)); };
    const chiffres = '1234567890'.split(''), dire = function (x, n) { return (p.noms || {})[n] || ETIQUETTES[x.genre]; };
    ajouter(prendre(['liste'], function (x, n) { return { choix: x.choix, etiquette: dire(x, n), boutons: x.boutons }; }));
    ajouter(prendre(['mot'], function (x, n) { return { max: 17, classe: 'mot-libre', etiquette: dire(x, n) }; }), { touches: MEP.TOUCHES && MEP.TOUCHES.lettres, minuscules: true, pave: 'pave-lettres' });
    ajouter(prendre(['angle', 'segment', 'point'], function (x, n) { return { max: { angle: 3, segment: 2, point: 1 }[x.genre], etiquette: dire(x, n) }; }), { touches: p.lettres, majuscules: true });
    ajouter(prendre(['mesure'], function (x, n) { return { max: 6, etiquette: dire(x, n) }; }), { touches: chiffres.concat(',', '°') });
    ajouter(prendre(['nombre', 'lettre'], function (x, n) { return { max: 5, etiquette: dire(x, n) }; }), { touches: chiffres.concat(',', p.signes || []) });
    const e = prendre(['expression'], function (x, n) { return { max: 10, etiquette: dire(x, n) }; }), noms = Object.keys(e);
    if (noms.length) l.push({ type: 'expressions', lettres: [a[noms[0]].lettre], champs: e });
    const rang = function (x) { return x.champs ? Object.keys(a).indexOf(Object.keys(x.champs)[0]) : -1; };
    return l.sort(function (x, y) { return rang(x) - rang(y); }); // la première réponse à écrire est la première de la phrase
  };

  const REMARQUES = {
    vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', degre: 'Tu as oublié le symbole ° !', ecriture: 'Un nombre ou une expression est mal écrit !', zeros: 'Supprime les zéros inutiles !',
    nom: 'Un angle se nomme avec trois points différents !', extremites: 'Un segment se nomme avec ses deux extrémités !', orthographe: 'Vérifie l’orthographe des mots !', reduire: 'C’est juste, mais tu peux encore développer ou réduire cette expression !'
  };
  C.exercice = function (base) {
    const page = base.page;
    const exo = Object.assign({
      questions: 5, essais: 2, modules: C.MODULES, styles: ['exercices/3eme/3Gphrases'],
      verifier: function (q, r) { return C.juger(page(q), r).code; },
      fautes: function (q, r) { return C.juger(page(q), r).fautes; },
      solution: function (q) { return solution(page(q)); },
      autresJustes: function (q) { return autres(page(q)); },
      exemples: function (q) { return exemples(page(q)); },
      saisie: function (q) { return composants(page(q)); },
      consigne: function (q, champ) { const t = page(q).texte; return typeof t === 'function' ? t(champ) : C.ps(t, champ); },
      explication: function (q) { return C.ps(page(q).exp); },
      figure: function (q, zone, champ) {
        const p = page(q);
        if (p.figure) { zone.append(champ('figure')); return; }
        if (typeof p.fig === 'function') return p.fig(zone);
        if (!p.fig) { zone.hidden = true; return; }
        const f = MEP.creerFigure(zone, p.fig);
        return { bloquer: f.bloquer, corriger: function () { f.montrer('sol'); if (p.placer) f.placer(p.placer); } };
      }
    }, base);
    exo.remarques = Object.assign({}, REMARQUES, base.remarques);
    exo.messages = Object.assign({ faux: function (q, r) { const p = page(q), n = C.juger(p, r).fautes.length; return Object.keys(p.att || {}).length < 2 || !n ? 'Faux !' : NOMBRES[n] + (n > 1 ? ' erreurs !' : ' erreur !'); } }, base.messages);
    return exo;
  };

  /* ---------- Figures ---------- */
  // Les points d'un cercle sont repérés en degrés, 0 à droite, dans le sens contraire des aiguilles d'une montre.

  C.polaire = function (deg, r, o) { const a = deg * Math.PI / 180, c = o || O; return [c[0] + (r || R) * Math.cos(a), c[1] - (r || R) * Math.sin(a)]; };
  C.cercle = function (pts, objets, options) {
    const o = { O: ['point', O[0], O[1]], c: ['cercle', 'O', R] };
    Object.keys(pts).forEach(function (n) { o[n] = ['sur', 'c', (720 - pts[n]) % 360]; });
    Object.assign(o, objets);
    return Object.assign({ objets: o, mobiles: [], pas: 1, titre: 'Cercle de centre O et points ' + Object.keys(pts).join(', ') }, options);
  };
  C.segments = function (l, style) { return l.reduce(function (o, s) { o['s' + s] = ['segment', s[0], s[1]].concat(style ? [{ style: style }] : []); return o; }, {}); };
  // Un angle marqué et ses deux côtés. style : '1' bleu, '2' orangé en tirets, '3' violet en pointillés.
  C.marque = function (nom, style, options) {
    const o = C.segments([nom[1] + nom[0], nom[1] + nom[2]]);
    o['a' + nom] = ['angle', nom[0], nom[1], nom[2], Object.assign({ style: style || '1', rayon: nom[1] === 'O' ? 32 : 46, droit: false }, options)];
    return o;
  };
  C.si = function (objets, cle) { // les mêmes objets, montrés seulement à la correction (clé « sol »)
    const o = {};
    Object.keys(objets).forEach(function (n) { const x = objets[n].slice(), f = x[x.length - 1], op = Object.assign({}, typeof f === 'object' ? x.pop() : {}, { si: cle || 'sol' }); o['z' + n] = x.concat([op]); });
    return o;
  };

  // Polygone régulier inscrit : { A: debut, B: debut + 360/n, … } (n divise 360), et ses côtés.
  C.regulier = function (n, debut) { const o = {}; for (let i = 0; i < n; i++) o['ABCDEFGHIJKLMNPQRSTUVWXYZ'[i]] = (debut + i * 360 / n) % 360; return o; };
  C.cotes = function (n) { const l = []; for (let i = 0; i < n; i++) l.push('ABCDEFGHIJKLMNPQRSTUVWXYZ'[i] + 'ABCDEFGHIJKLMNPQRSTUVWXYZ'[(i + 1) % n]); return l; };
  // Grand polygone régulier dessiné sans nom, sauf ceux de noms (rang: lettre). options : { titre, rayons: [rangs], cercle, centre }
  C.dessinPolygone = function (zone, n, options) {
    const o = options || {}, s = MEP.svg('svg', { viewBox: '0 0 420 340', 'class': 'schema', role: 'img', 'aria-label': o.titre || 'Polygone régulier à ' + n + ' côtés' }), M = [210, 172], deb = o.debut === undefined ? 90 + 180 / n * ((n + 1) % 2) : o.debut;
    const P = function (i, r) { return C.polaire(deb + i * 360 / n, r || 135, M); }, l = [];
    for (let i = 0; i < n; i++) l.push(P(i).map(function (x) { return x.toFixed(2); }).join(','));
    if (o.cercle) MEP.svg('circle', { 'class': 'trait', cx: M[0], cy: M[1], r: 135, fill: 'none', style: 'stroke-width:1.2' }, s);
    MEP.svg('polygon', { 'class': 'trait', points: l.join(' '), fill: 'none' }, s);
    const ligne = function (a, b, tirets) { MEP.svg('path', { 'class': 'trait', d: 'M' + a.join(' ') + 'L' + b.join(' '), style: 'stroke-width:1.5' + (tirets ? ';stroke-dasharray:6 4' : '') }, s); };
    (o.rayons || []).forEach(function (i) { ligne(M, P(i)); });
    const texte = function (p, t) { MEP.svg('text', { 'class': 'lettre', x: p[0], y: p[1], dy: '.35em', 'text-anchor': 'middle' }, s, t); };
    Object.keys(o.noms || {}).forEach(function (i) { texte(P(Number(i), 154), o.noms[i]); });
    if (o.hauteur) { const A = P(0), B = P(1), H = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; ligne(M, H, true); texte(C.polaire(deb + 180 / n, 135 * Math.cos(Math.PI / n) + 18, M), 'H'); }
    if (o.centre) { MEP.svg('path', { 'class': 'trait', d: 'M205 167l10 10m0 -10l-10 10' }, s); texte(C.polaire(deb + 180 + 180 / n, 18, M), o.centre); }
    zone.append(s);
    return s;
  };

  /* ---------- Angles inscrits qui interceptent le même arc ---------- */
  // pts : { A: 0, B: 45, … }. Mesure de l'arc intercepté par l'angle PSQ : celui qui ne contient pas S.
  C.arc = function (pts, nom) {
    const m = function (v) { return (v % 360 + 360) % 360; }, a = pts[nom[0]], s = m(pts[nom[1]] - a), b = m(pts[nom[2]] - a);
    return s > b ? b : 360 - b;
  };
  C.inscrits = function (pts, a, b) { return Object.keys(pts).filter(function (s) { return s !== a && s !== b; }).map(function (s) { return a + s + b; }); }; // tous, des deux côtés
  C.memeArc = function (pts, nom) { // angles inscrits qui interceptent le même arc que nom (nom compris)
    const v = C.arc(pts, nom);
    return C.inscrits(pts, nom[0], nom[2]).filter(function (x) { return (((pts[x[1]] - pts[nom[0]]) % 360 + 360) % 360 > ((pts[nom[2]] - pts[nom[0]]) % 360 + 360) % 360) === (((pts[nom[1]] - pts[nom[0]]) % 360 + 360) % 360 > ((pts[nom[2]] - pts[nom[0]]) % 360 + 360) % 360) && C.arc(pts, x) === v; });
  };
  C.duCentre = function (pts, a, b) { return C.inscrits(pts, a, b).filter(function (x) { return C.arc(pts, x) <= 180; }); }; // interceptent le même arc que l'angle au centre (saillant ou plat)
  C.tousInscrits = function (pts) { const n = Object.keys(pts), l = []; n.forEach(function (a, i) { n.slice(i + 1).forEach(function (b) { l.push.apply(l, C.inscrits(pts, a, b)); }); }); return l; };
  C.centres = function (pts) { const n = Object.keys(pts), l = []; n.forEach(function (a, i) { n.slice(i + 1).forEach(function (b) { l.push(a + 'O' + b); }); }); return l; };
  // Six points, tirés comme dans l'original.
  C.six = function (alea) { return { A: 0, B: alea.entier(20, 70), C: alea.entier(110, 160), D: 180, E: alea.entier(200, 250), F: alea.entier(290, 340) }; };

  /* ---------- Construire un polygone régulier avec les outils ---------- */
  // t : { n: nombre de sommets, centre: true si O et A sont donnés, false si A et B sont donnés, rotation: { angle, sens } pour l'outil « Rotation » }
  C.departPolygone = function (t) { return t.centre ? { objets: { O: ['point', 360, 210], A: ['point', t.x || 440, t.y || 130] }, mobiles: ['O', 'A'], accepte: function (g) { return g.distance('O', 'A') > 50 && g.distance('O', 'A') < 180; } } : { objets: { A: ['point', t.x || 310, t.y || 260], B: ['point', 430, 240] }, mobiles: ['A', 'B'], accepte: function (g) { return g.distance('A', 'B') > 50; } }; };
  C.conditionPolygone = function (t) {
    const T = 'ABCDEFGH'.slice(0, t.n).split('');
    return function (g) {
      for (let i = t.centre ? 1 : 2; i < t.n; i++) if (!g.existe(T[i])) return 'absent' + T[i];
      const A = g.point('A'), B = g.point('B');
      const juste = [1, -1].some(function (s) { // les deux sens de parcours
        const tourner = function (p, o, a) { const c = Math.cos(a), d = Math.sin(a), x = p[0] - o[0], y = p[1] - o[1]; return [o[0] + x * c - y * d, o[1] + x * d + y * c]; };
        let l = [];
        if (t.centre) l = T.map(function (n, i) { return tourner(A, g.point('O'), s * i * 2 * Math.PI / t.n); });
        else { l = [A, B]; for (let i = 2; i < t.n; i++) l.push(tourner(l[i - 2], l[i - 1], -s * (Math.PI - 2 * Math.PI / t.n))); }
        return T.every(function (n, i) { const p = g.point(n); return Math.abs(p[0] - l[i][0]) + Math.abs(p[1] - l[i][1]) < 1; });
      });
      return juste || 'polygone';
    };
  };
  C.OUTILS = ['point', 'droite', 'segment', 'demi-droite', 'milieu', 'mediatrice', 'bissectrice', 'perpendiculaire', 'cercle', 'compas', 'symetrique', 'intersection', 'nommer'];
  C.pagePolygone = function (t) {
    const T = 'ABCDEFGH'.slice(0, t.n), noms = T.split('').slice(t.centre ? 1 : 2);
    return { t: t, figure: { saisie: Object.assign({ type: 'figure-dynamique:outils', outils: C.OUTILS.concat(t.rotation ? ['rotation'] : []), noms: noms, depart: C.departPolygone(t) }, t.rotation ? { rotation: t.rotation } : {}),
      verifier: function (r) { return MEP.verifierConstruction(C.departPolygone(t), r.figure, C.conditionPolygone(t)); }, solution: MEP.ecrireConstruction(t.solution) }, texte: t.texte, exp: t.exp };
  };
  C.remarquesPolygone = 'BCDEFGH'.split('').reduce(function (o, n) { o['absent' + n] = 'Je ne vois pas le point ' + n + ' ! Donne-lui son nom avec l’outil « Nommer ».'; return o; }, { vide: 'Il faut construire le polygone !' });
  C.casPolygone = function (t, juste) { // réponses fausses pour tests/constructions/
    const c = function (o) { return { figure: MEP.ecrireConstruction(o) }; }, g = MEP.figureDe(C.departPolygone(t), juste.figure), T = 'ABCDEFGH'.slice(0, t.n).split('').slice(t.centre ? 1 : 2), oeil = {}, faux = {}, manque = {};
    T.forEach(function (n, i) { const p = g.point(n); oeil[n] = ['point', p[0], p[1]]; faux[n] = ['point', p[0] + (i ? 0 : 25), p[1]]; if (i) manque[n] = oeil[n]; else manque.c1 = ['cercle', 'A', t.centre ? 'O' : 'B']; });
    return [[c(oeil), 'deforme'], [c(faux), 'polygone'], [c(manque), 'absent' + T[0]]];
  };

  /* ---------- Aides ---------- */

  const AIDE = { L: 20, M: 95, P: 215, K: 320 }; // PLK et PMK interceptent le même arc
  C.schema = function (zone, objets, pts, titre) { const d = MEP.html('div', {}); zone.append(d); MEP.creerFigure(d, C.cercle(pts || AIDE, objets, { titre: titre })); };
  C.vocabulaire = function (zone) {
    C.puces(zone, ['Un angle au centre a pour sommet le centre du cercle.', 'Un angle inscrit a pour sommet un point du cercle, et ses côtés recoupent le cercle en deux autres points.', 'L’arc intercepté par un angle est la partie du cercle située entre les deux côtés de l’angle.']);
    C.schema(zone, Object.assign({}, C.marque('POK', '2'), C.marque('PLK', '1')));
    zone.append(C.p('Exemple : ^POK^ est un angle au centre et ^PLK^ est un angle inscrit. Ils interceptent le même arc, d’extrémités P et K, situé entre leurs côtés.'));
  };
  C.theoreme = function (zone) {
    C.puces(zone, ['Si un angle inscrit et un angle au centre interceptent le même arc de cercle, alors la mesure de l’angle inscrit est égale à la moitié de celle de l’angle au centre.', 'Si deux angles inscrits interceptent le même arc de cercle, alors ils ont la même mesure.']);
    C.schema(zone, Object.assign({}, C.marque('PLK', '1'), C.marque('PMK', '1'), C.marque('POK', '2', { mesure: true })));
    zone.append(C.p('Exemple : ^PLK^ et ^PMK^ interceptent le même arc que l’angle au centre ^POK^, qui mesure 105°. Donc ^PLK^ = ^PMK^ = 0,5 × 105° = 52,5°.'));
  };

  if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : global);
