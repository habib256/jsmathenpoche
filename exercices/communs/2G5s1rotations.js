/*
 * exercices/communs/2G5s1rotations.js — rotations et isométries : questions à compléter, dessins, tirages (chapitres 2G5 et 2G2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Un exercice décrit chaque question par page(q) ; R.exercice(base) en tire consigne, saisie, verifier, solution…
//   texte    paragraphes : « ^AOA’^ = {m}° » ({nom} : champ, ^AOA’^ : angle avec son chapeau, vec(u) : vecteur avec sa flèche), ou nœuds, ou fonction(champ)
//   att      { nom: R.mot('milieu'), R.segment('OA’', lettres), R.nombre(60), R.lettre('A', lettres), R.liste('oui', [...]) }
//   echange  [['a', 'b']] champs que l'on peut échanger ; juger(r) : code à renvoyer avant la comparaison champ par champ
//   figure   { saisie, verifier(r), solution } : réponse faite sur la figure, nommée « figure » ; fig : figure à regarder (description ou fonction(zone))
//   corrige  fonction(zone) : dessin de la correction, à la place de la figure à regarder ; exp : explication ; plus : exemples ajoutés
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const R = MEP.rotations2G5 = MEP.rotations2G5 || {};
  R.MODULES = ['figures', 'nombres', 'champs', 'choix', 'deroulement', 'figure-dynamique', 'transformations', 'exercices/communs/2G5s1rotations'];
  const NOMBRES = ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'];
  const dans = function (l, v) { return l.indexOf(v) >= 0; };

  /* ---------- Textes ---------- */

  const NOM = '[A-Za-z]’?';
  const DECOUPE = new RegExp('([\\[(]?\\{\\w+\\}(?:°|\\]|\\))?[,.]?|\\^(?:' + NOM + '){3}\\^|\\*[^*]+\\*|vec\\([A-Za-z]+\\))');
  const morceaux = function (texte, champ) {
    return texte.split(DECOUPE).filter(Boolean).map(function (t) {
      const c = champ && t.match(/^([[(]?)\{(\w+)\}(.*)$/);
      if (c) return c[1] || c[3] ? MEP.html('span', { style: 'white-space:nowrap' }, [c[1], champ(c[2]), c[3]].filter(Boolean)) : champ(c[2]);
      if (/^vec\(/.test(t)) return MEP.formule(t);
      return t[0] === '^' ? MEP.chapeau(t.slice(1, -1)) : t[0] === '*' && t.length > 2 ? MEP.html('strong', {}, t.slice(1, -1)) : t;
    });
  };
  R.p = function (texte, champ) { return typeof texte !== 'string' ? texte : MEP.html('p', /\{/.test(texte) ? { 'class': 'phrase' } : {}, morceaux(texte, champ)); };
  R.ps = function (l, champ) { return [].concat(l).map(function (t) { return R.p(t, champ); }); };
  R.puces = function (zone, l) { zone.append(MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, morceaux(t)); }))); };
  R.sens = function (s) { return s > 0 ? 'sens contraire des aiguilles d’une montre (sens direct)' : 'sens des aiguilles d’une montre (sens indirect)'; };
  R.nomSens = function (s) { return s > 0 ? 'direct' : 'indirect'; };

  /* ---------- Réponses attendues ---------- */

  // precis : mots justes mais trop vagues, signalés par le code « precis »
  R.mot = function (bons, precis) { return { genre: 'mot', bons: [].concat(bons), precis: precis || [] }; };
  R.segment = function (bon, lettres) { const l = bon.match(/[A-Z]’?/g); return { genre: 'segment', bons: [bon, l[1] + l[0]], lettres: lettres }; };
  R.mesure = function (n, ecart) { return { genre: 'nombre', bons: [String(n)], ecart: ecart }; }; // nombre entier lu sur la figure
  R.lettre = function (bon, lettres) { return { genre: 'lettre', bons: [bon], lettres: lettres }; };
  R.nom = function (bon, lettres) { return { genre: 'nom', bons: [bon], lettres: lettres }; }; // longueur (deux lettres) ou angle (trois lettres) ; à juger avec juger(r)
  R.nombre = function (n) { return { genre: 'nombre', bons: [String(n)] }; };
  R.liste = function (bon, choix, options) { return Object.assign({ genre: 'liste', bons: [bon], choix: choix }, options); };
  R.OUI = [['oui', 'Oui'], ['non', 'Non']];
  const juger1 = function (a, v) {
    if (a.genre === 'mot') { const c = MEP.comparerMot(v, a.bons); return c === 'accent' ? 'juste' : c === 'faux' && a.precis.length && MEP.comparerMot(v, a.precis) !== 'faux' ? 'precis' : c; }
    if (a.genre === 'segment') { const l = v.match(/[A-Z]’?/g); return !l || l.length !== 2 || l.join('') !== v || l[0] === l[1] ? 'extremites' : dans(a.bons, v) ? 'juste' : 'faux'; }
    if (a.genre === 'nombre') { const l = MEP.lireNombre(v); return l.code === 'zeros' ? 'zeros' : !l.valeur || l.code ? 'ecriture' : l.valeur.egale(MEP.nb(a.bons[0])) || (a.ecart && /^\d+$/.test(v) && Math.abs(Number(v) - Number(a.bons[0])) <= a.ecart) ? 'juste' : 'faux'; }
    return dans(a.bons, v) ? 'juste' : 'faux';
  };
  const versions = function (p) {
    return (p.echange || []).reduce(function (l, e) { return l.concat(l.map(function (v) { const w = Object.assign({}, v); w[e[0]] = v[e[1]]; w[e[1]] = v[e[0]]; return w; })); }, [p.att || {}]);
  };
  R.juger = function (p, r) {
    const noms = Object.keys(p.att || {}), vides = noms.filter(function (n) { return !r[n]; });
    if (p.figure) {
      const c = p.figure.verifier(r);
      if (c === 'vide') return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      if (vides.length) return { code: 'incomplet', fautes: [] };
      if (c !== 'juste') return { code: c, fautes: ['figure'] };
    }
    if (vides.length) return { code: vides.length === noms.length && !p.figure ? 'vide' : 'incomplet', fautes: [] };
    const essais = versions(p).map(function (a) { return noms.map(function (n) { return juger1(a[n], r[n]); }); });
    const remarque = essais[0].filter(function (c) { return c !== 'juste' && c !== 'faux'; })[0];
    if (remarque) return { code: remarque, fautes: noms.filter(function (n, i) { return essais[0][i] === remarque; }) };
    const special = p.juger && p.juger(r);
    if (special) return special.code ? special : { code: special, fautes: [] };
    const f = essais.map(function (l) { return noms.filter(function (n, i) { return l[i] !== 'juste'; }); }).sort(function (a, b) { return a.length - b.length; })[0];
    return { code: f.length ? 'faux' : 'juste', fautes: f };
  };
  const solution = function (p) { const s = p.figure ? { figure: p.figure.solution } : {}; Object.keys(p.att || {}).forEach(function (n) { s[n] = p.att[n].bons[0]; }); return s; };
  const autres = function (p) {
    const s = solution(p), l = [];
    versions(p).forEach(function (a, i) {
      const t = Object.assign({}, s);
      Object.keys(a).forEach(function (n) { t[n] = a[n].bons[0]; });
      if (i) l.push(t);
      Object.keys(a).forEach(function (n) { a[n].bons.slice(1).forEach(function (b) { const u = Object.assign({}, t); u[n] = b; l.push(u); }); });
    });
    return l.concat(p.autres || []);
  };
  const exemples = function (p) {
    const s = solution(p), l = [], noms = Object.keys(p.att || {});
    noms.forEach(function (n) {
      const a = p.att[n], b = a.bons[0], essayer = function (v, code) { const u = Object.assign({}, s); u[n] = v; const c = R.juger(p, u).code; if (code ? c === code : c !== 'juste') l.push([u, c]); };
      if (a.genre === 'segment') { const x = b.match(/[A-Z]’?/g); (a.lettres || []).forEach(function (y) { if (y !== '’' && x[0] !== y && x[1] !== y) essayer(x[0] + y); }); essayer(x[0], 'extremites'); }
      else if (a.genre === 'nombre') { essayer(String(Number(b) + 10)); essayer('0' + b, 'zeros'); }
      else if (a.genre === 'mot') { essayer('perpendiculaire'); essayer('triangle'); a.precis.forEach(function (x) { essayer(x, 'precis'); }); }
      else if (a.genre === 'liste') a.choix.forEach(function (x) { essayer(x[0]); });
      else (a.lettres || []).slice(0, 4).forEach(function (x) { essayer(x); });
      essayer('', 'incomplet');
    });
    return l.concat(p.plus || []);
  };

  /* ---------- Composants : un pavé par sorte de champ ---------- */

  const ETIQUETTES = { mot: 'Mot à écrire', segment: 'Deux points', lettre: 'Nom d’un point', nom: 'Longueur ou angle', nombre: 'Nombre', liste: 'Choix' };
  const composants = function (p) {
    const a = p.att || {}, l = p.figure ? [p.figure.saisie] : [], groupes = {};
    Object.keys(a).forEach(function (n) { const g = a[n].genre === 'lettre' || a[n].genre === 'nom' ? 'segment' : a[n].genre; (groupes[g] = groupes[g] || []).push(n); });
    const ajouter = function (g, faire, reste) { if (groupes[g]) l.push(Object.assign({ type: 'champs', champs: groupes[g].reduce(function (o, n) { o[n] = Object.assign({ etiquette: a[n].etiquette || ETIQUETTES[a[n].genre] }, faire(a[n])); return o; }, {}) }, reste)); };
    ajouter('liste', function (x) { return { choix: x.choix, boutons: x.boutons }; });
    ajouter('mot', function () { return { max: 18, classe: 'mot-libre' }; }, { touches: MEP.TOUCHES && MEP.TOUCHES.lettres, minuscules: true, pave: 'pave-lettres' });
    ajouter('segment', function (x) { return { max: x.genre === 'lettre' ? 1 : x.genre === 'nom' ? 3 : 4, touches: x.lettres }; }, { touches: [], majuscules: true });
    ajouter('nombre', function () { return { max: 4 }; }, { touches: '1234567890'.split('') });
    const rang = function (x) { return x.champs ? Object.keys(a).indexOf(Object.keys(x.champs)[0]) : -1; };
    return l.sort(function (x, y) { return rang(x) - rang(y); });
  };

  const REMARQUES = { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toute la réponse !', ecriture: 'Le nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', extremites: 'Écris les noms de deux points !', precis: 'C’est vrai, mais sois plus précis !' };
  R.exercice = function (base) {
    const page = base.page, exo = Object.assign({
      questions: 5, essais: 2, modules: R.MODULES,
      verifier: function (q, r) { return R.juger(page(q), r).code; },
      fautes: function (q, r) { return R.juger(page(q), r).fautes; },
      solution: function (q) { return solution(page(q)); },
      autresJustes: function (q) { return autres(page(q)); },
      exemples: function (q) { return exemples(page(q)); },
      saisie: function (q) { return composants(page(q)); },
      consigne: function (q, champ) { const t = page(q).texte; return typeof t === 'function' ? t(champ) : R.ps(t, champ); },
      explication: function (q) { return R.ps(page(q).exp); },
      figure: function (q, zone, champ) {
        const p = page(q);
        if (p.figure) { const e = champ('figure'); zone.append(e); return p.figure.corriger && { corriger: function () { p.figure.corriger(e.querySelector('svg')); } }; }
        if (typeof p.fig === 'function') { const f = p.fig(zone); return f && f.bloquer ? f : p.corrige && { corriger: function () { MEP.vider(zone); p.corrige(zone); } }; }
        if (!p.fig) { zone.hidden = true; return; }
        const f = MEP.creerFigure(zone, p.fig);
        return { bloquer: f.bloquer, corriger: function () { f.montrer('sol'); } };
      }
    }, base);
    exo.remarques = Object.assign({}, REMARQUES, base.remarques);
    exo.messages = Object.assign({
      faux: function (q, r) { const p = page(q), n = R.juger(p, r).fautes.length; return Object.keys(p.att || {}).length < 2 || !n ? 'Faux !' : NOMBRES[n] + (n > 1 ? ' erreurs !' : ' erreur !'); }
    }, base.messages);
    return exo;
  };
  R.LETTRES = 'ABCDEFGH'.split('');
  // Feuille des figures dynamiques : origine au milieu, 1 cm = 30 unités, y vers le haut comme dans l'original
  R.cm = function (x, y) { return [360 + 30 * x, 210 - 30 * y]; };
  // Un trait de l'élève, du bon genre, qui a les mêmes extrémités que le trait [pq]
  R.trait = function (g, genre, p, q) {
    const pres = function (a, b) { return R.distance(a, b) < .5; }, P = g.point(p), Q = g.point(q), h = function (x, a, b) { return Math.abs((b[0] - a[0]) * (x[1] - a[1]) - (b[1] - a[1]) * (x[0] - a[0])) / R.distance(a, b); };
    return !!P && !!Q && !!g.unTrace(function (n) {
      const o = g.objets[n];
      if (!o || o.type !== genre || !o.a || !o.b) return false;
      if (genre === 'droite') return h(P, o.a, o.b) < .5 && h(Q, o.a, o.b) < .5;
      if (genre === 'demi-droite') return pres(o.a, P) && h(Q, o.a, o.b) < .5 && (Q[0] - P[0]) * (o.b[0] - o.a[0]) + (Q[1] - P[1]) * (o.b[1] - o.a[1]) > 0;
      return pres(o.a, P) && pres(o.b, Q) || pres(o.a, Q) && pres(o.b, P);
    });
  };

  /* ---------- Tirages ---------- */
  // Les coordonnées de l'original (feuille de 400 × 330, centre près de (200 ; 165)) sont agrandies 1,25 fois sur la feuille de 720 × 420.

  R.vers = function (p) { return [360 + 1.25 * (p[0] - 200), 210 + 1.25 * (p[1] - 165)]; };
  R.rotation = function (O, angle) { return ['rotation', O, Math.abs(angle), angle >= 0 ? 'direct' : 'indirect']; };
  R.tourner = function (p, O, angle) { return MEP.image(p, R.rotation(O, angle)); };
  R.distance = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  // Un point dans l'une des quatre zones de l'original. zones : [[x de, x à, y de, y à], …]
  R.ZONES = [[60, 89, 200, 239], [60, 94, 100, 139], [325, 369, 100, 139], [325, 369, 200, 239]];
  R.dansZone = function (alea, zones) { const z = alea.un(zones || R.ZONES); return R.vers([alea.entier(z[0], z[1]), alea.entier(z[2], z[3])]); };
  R.centre = function (alea) { return R.vers([alea.entier(180, 220), alea.entier(145, 174)]); };
  // Angle aigu de 60 à 80°, ou obtus de 100 à 140°, avec son signe (direct : positif). pas : 1 ou 5
  R.angle = function (alea, pas) { const a = alea.entier(0, 1) ? alea.entier(60, 80) : alea.entier(100, 140); return Math.round(a / (pas || 1)) * (pas || 1) * alea.signe(); };
  R.dansCadre = function (p, x1, x2, y1, y2) { const a = R.vers([x1, y1]), b = R.vers([x2, y2]); return p[0] >= a[0] && p[0] <= b[0] && p[1] >= a[1] && p[1] <= b[1]; };
  R.jusque = function (faire) { for (let i = 0; i < 20000; i++) { const r = faire(); if (r) return r; } throw new Error('tirage impossible'); };
  R.regulier = function (c, r, n, debut) { const l = []; for (let i = 0; i < n; i++) l.push(MEP.polaire(c[0], c[1], r, (debut || 0) + i * 360 / n)); return l; };

  // Centre à retrouver : deux points et leurs images, médiatrices nettement sécantes
  R.centreCache = function (alea) {
    return R.jusque(function () {
      const q = { O: R.centre(alea), A: R.dansZone(alea), B: R.dansZone(alea), angle: R.angle(alea) }, n = alea.parmi(2, R.LETTRES), I = R.tourner(q.A, q.O, q.angle), J = R.tourner(q.B, q.O, q.angle);
      const e = (Math.abs(MEP.direction(q.O, q.A) - MEP.direction(q.O, q.B)) + 360) % 180, l = [q.A, I, q.B, J];
      if (e < 30 || e > 150 || R.distance(q.A, q.B) < 125 || !l.every(function (p) { return p[0] > 60 && p[0] < 660 && p[1] > 50 && p[1] < 370; }) || l.some(function (p, i) { return l.some(function (r, j) { return i < j && R.distance(p, r) < 50; }); })) return null;
      return Object.assign(q, { a: n[0], b: n[1], I: I, J: J });
    });
  };

  /* ---------- Dessins ---------- */

  R.svg = function (zone, titre, largeur, hauteur) { return MEP.svg('svg', { viewBox: '0 0 ' + (largeur || 720) + ' ' + (hauteur || 420), 'class': 'schema', role: 'img', 'aria-label': titre }, zone); };
  R.fleche = function (svg, sens, cap, options) { // flèche courbe au bord de la figure. cap : milieu, en degrés (sens des aiguilles, 0 à droite)
    const o = options || {}, c = o.centre || [360, 210], r = o.rayon || 200, d = o.ouverture || 24;
    return MEP.dessinerRotation(svg, c, MEP.polaire(c[0], c[1], r, cap + sens * d / 2), d, R.nomSens(sens), { rayon: r, texte: false });
  };
  R.voirAngle = function (zone, texte, a, sens, noms) { // aide : un point, son image, l'angle
    const s = R.svg(zone, texte, 460, 250), O = [200, 190], A = [360, 190], B = MEP.image(A, ['rotation', O, a, R.nomSens(sens || 1)]), n = noms || ['A', 'A’'];
    MEP.dessinerRotation(s, O, A, a, R.nomSens(sens || 1), { rayon: 60 });
    MEP.tracerFormes(s, [['segment', O, A], ['segment', O, B], ['point', A, n[0]], ['point', B, n[1]], ['point', O, 'O', [-18, 18]]], { loin: O });
    return s;
  };
  R.aideCentre = function (zone) { // aide : le centre est sur les médiatrices
    const s = R.svg(zone, 'P et P’, S et S’ sont à la même distance du centre K, point commun aux médiatrices de [PP’] et de [SS’]', 520, 300), K = [260, 170], P = [110, 215], S = [215, 60], a = 80, t = function (p) { return R.tourner(p, K, -a); };
    [[P, t(P)], [S, t(S)]].forEach(function (c) {
      const m = [(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2], d = R.distance(m, K), u = [(m[0] - K[0]) / d, (m[1] - K[1]) / d];
      const v = [m[0] + 22 * u[0], m[1] + 22 * u[1]], w = [K[0] - 45 * u[0], K[1] - 45 * u[1]], n = [-u[1], u[0]], k = [m[0] - 11 * u[0], m[1] - 11 * u[1]];
      MEP.tracerFormes(s, [['segment', c[0], c[1]], ['segment', v, w]]);
      MEP.svg('path', { 'class': 'trait', fill: 'none', style: 'stroke-width:2', d: 'M' + [k, [k[0] + 11 * n[0], k[1] + 11 * n[1]], [m[0] + 11 * n[0], m[1] + 11 * n[1]]].join('L') }, s);
    });
    MEP.tracerFormes(s, [['point', P, 'P'], ['point', t(P), 'P’'], ['point', S, 'S'], ['point', t(S), 'S’'], ['point', K, 'K', [-22, 12]]], { loin: K });
    R.puces(zone, ['Une rotation conserve la distance au centre : KP = KP’ et KS = KS’.', 'Un point situé à égale distance de deux points est sur la médiatrice du segment qui les joint.', 'La médiatrice d’un segment est la droite perpendiculaire à ce segment qui passe par son milieu. On peut la construire au compas : deux arcs de même rayon, un centré à chaque extrémité, se coupent sur elle.', 'Le centre de la rotation est donc le point commun à deux de ces médiatrices.']);
  };
  R.aideSens = function (zone) {
    const s = R.svg(zone, 'À gauche, une flèche dans le sens direct ; à droite, une flèche dans le sens indirect', 560, 190);
    MEP.dessinerRotation(s, [140, 120], [230, 120], 130, 'direct', { rayon: 70, texte: false });
    MEP.dessinerRotation(s, [420, 120], [330, 120], 130, 'indirect', { rayon: 70, texte: false });
    [[140, 'sens direct (positif)'], [420, 'sens indirect (négatif)']].forEach(function (t) { MEP.svg('text', { 'class': 'lettre', x: t[0], y: 165, 'text-anchor': 'middle' }, s, t[1]); });
    R.puces(zone, ['Le sens direct (ou positif) est le sens contraire de celui des aiguilles d’une montre.', 'Le sens indirect (ou négatif) est le sens des aiguilles d’une montre.']);
  };

  if (typeof module !== 'undefined') module.exports = R;
})(typeof window !== 'undefined' ? window : global);
