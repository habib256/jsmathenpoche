/*
 * transformations.js — symétries, translation et rotation : calcul des images, calque, vecteur à tracer, segments rigides, compas de proportion
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Mode d'emploi : guide-composants/equations-et-transformations.md. Points [x, y] en unités de la feuille, y vers le bas.
//   Transformation : ['rotation', O, angle, 'direct' | 'indirect']   ['translation', A, B]   ['centrale', O]   ['axiale', A, B]
//   MEP.image(p, t)   MEP.memeTransformation(t, u)   MEP.comparerTransformation(t, attendue)   MEP.comparerCalque   MEP.comparerVecteurTrace   MEP.verifierCompas
//   MEP.tracerFormes(svg, formes)   MEP.imageFormes(formes, t)   MEP.dessinerRotation(svg, O, A, angle, sens, o)   MEP.animerTransformation(svg, formes, t, o)
//   Saisies : transformations:calque   transformations:vecteur   transformations:segments   transformations:compas-de-proportion
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('transformations', { requiert: ['figures', 'surface', 'formules'], styles: ['transformations'] });
  MEP.saisies = MEP.saisies || {};
  const h = function (b, a, c) { return MEP.html(b, a, c); }, val = function (v, q) { return typeof v === 'function' ? v(q) : v; };
  const net = function (v) { const r = Math.round(v * 1e9) / 1e9; return r || 0; }, dit = function (n) { return String(n).replace('-', '−').replace('.', ','); };

  /* ---------- Calcul ---------- */

  const COS = { 0: 1, 90: 0, 180: -1, 270: 0 };
  const cos = function (d) { d = (d % 360 + 360) % 360; return d in COS ? COS[d] : Math.cos(d * Math.PI / 180); }, sin = function (d) { return cos(d - 90); };
  // k : de 0 (départ) à 1 (image), pour une animation ; la symétrie axiale se fait par pliage, vu de dessus.
  MEP.image = function (p, t, k) {
    k = k === undefined ? 1 : k;
    const genre = t[0], O = t[1];
    if (genre === 'translation') return [net(p[0] + k * (t[2][0] - O[0])), net(p[1] + k * (t[2][1] - O[1]))];
    if (genre === 'axiale') {
      const dx = t[2][0] - O[0], dy = t[2][1] - O[1], m = ((p[0] - O[0]) * dx + (p[1] - O[1]) * dy) / (dx * dx + dy * dy), H = [O[0] + m * dx, O[1] + m * dy], c = cos(180 * k);
      return [net(H[0] + c * (p[0] - H[0])), net(H[1] + c * (p[1] - H[1]))];
    }
    const a = k * (genre === 'centrale' ? 180 : t[3] === 'indirect' ? degres(t[2]) : -degres(t[2])), x = p[0] - O[0], y = p[1] - O[1]; // y vers le bas : le sens direct tourne à l'écran comme en classe
    return [net(O[0] + x * cos(a) - y * sin(a)), net(O[1] + x * sin(a) + y * cos(a))];
  };
  const degres = function (a) { return Number(String(a).replace(',', '.').replace('−', '-')); }; // 60, '60' ou '22,5'
  const proches = function (a, b, tol) { return Math.hypot(a[0] - b[0], a[1] - b[1]) <= (tol || 0.01); };
  // Deux descriptions de la même transformation : 270° direct et 90° indirect, 180° et symétrie centrale, deux vecteurs égaux, deux noms d'un axe.
  MEP.memeTransformation = function (t, u, tolerance) {
    return [[0, 0], [100, 0], [0, 100]].every(function (p) { return proches(MEP.image(p, t), MEP.image(p, u), tolerance); });
  };
  // Codes : juste vide genre vecteur sens axe centre angle faux. tolerance (unités) sur la position des points de la transformation.
  MEP.comparerTransformation = function (t, attendue, options) {
    const tol = (options || {}).tolerance || 0.01, meme = function (u) { return MEP.memeTransformation(t, u, tol); };
    if (!t || !t[0] || t.slice(1).some(function (v) { return v === undefined || v === null || v === ''; })) return 'vide';
    if (meme(attendue)) return 'juste';
    const demi = function (u) { return u[0] === 'centrale' ? ['rotation', u[1], 180, 'direct'] : u; }, a = demi(t), b = demi(attendue);
    if (a[0] !== b[0]) return 'genre';
    if (a[0] === 'translation') return proches(MEP.image(MEP.image([0, 0], a), b), [0, 0], tol) ? 'sens' : 'vecteur';
    if (a[0] === 'axiale') return 'axe';
    const centre = proches(a[1], b[1], tol), tour = function (u) { return ((u[3] === 'indirect' ? -degres(u[2]) : degres(u[2])) % 360 + 360) % 360; };
    if (!centre) return tour(a) === tour(b) ? 'centre' : 'faux';
    return (tour(a) + tour(b)) % 360 === 0 ? 'sens' : 'angle';
  };
  // Angle entre −180 (exclu) et 180, sens direct positif.
  const ramener = function (a) { a = (Math.round(a * 100) / 100 % 360 + 360) % 360; return a > 180 ? a - 360 : a; };
  // r : { calque: '60' } ou '60' (sens direct positif) ; attendu : 60, −90… options.ordre : 4 pour un carré qui tourne autour de son centre.
  // Avec glisser : '3;-2'. Codes : juste vide sens faux.
  MEP.comparerCalque = function (r, attendu, options) {
    const o = options || {}, v = r && typeof r === 'object' ? r[o.nom || 'calque'] : r;
    if (!v) return 'vide';
    if (String(attendu).indexOf(';') >= 0) return v === String(attendu) ? 'juste' : v.split(';').map(function (n) { return -n || 0; }).join(';') === String(attendu) ? 'sens' : 'faux';
    const tour = 360 / (o.ordre || 1), egal = function (a, b) { const e = (((a - b) % tour) + tour) % tour; return Math.min(e, tour - e) <= (o.tolerance || 0.01); };
    return egal(Number(v), Number(attendu)) ? 'juste' : egal(-Number(v), Number(attendu)) ? 'sens' : 'faux';
  };
  MEP.lireVecteur = function (texte) { return texte ? texte.split(' ').map(function (p) { return p.split(';').map(Number); }) : null; };
  // r : { vecteur: '1;2 4;3' } ; attendu : { vecteur: [3, 1], origine: [1, 2] (facultatif) }, y vers le bas. Codes : juste vide nul origine sens faux
  MEP.comparerVecteurTrace = function (r, attendu, options) {
    const o = options || {}, v = MEP.lireVecteur(r && typeof r === 'object' ? r[o.nom || 'vecteur'] : r), tol = o.tolerance || 0.001;
    if (!v || v.length < 2) return 'vide';
    const d = [v[1][0] - v[0][0], v[1][1] - v[0][1]], u = attendu.vecteur;
    if (proches(d, [0, 0], tol) && !proches(u, [0, 0], tol)) return 'nul';
    if (proches(d, u, tol)) return !attendu.origine || proches(v[0], attendu.origine, tol) ? 'juste' : 'origine';
    return proches(d, [-u[0], -u[1]], tol) ? 'sens' : 'faux';
  };
  // Compas de proportion. r : 'écartement;graduation du segment donné;graduation du tracé' (écartement : distance des graduations max)
  MEP.longueurCompas = function (r, max) { const v = (r && r.compas || r || '').split(';').map(Number); return v[0] * v[2] / (max || 100); };
  // o : max (100), longueur (segment donné), cible (longueur à tracer), tolerance (0,1). Codes : juste vide incomplet ecartement faux
  MEP.verifierCompas = function (r, o) {
    const t = r && typeof r === 'object' ? r.compas : r, v = (t || '').split(';'), max = o.max || 100, tol = (o.tolerance || 0.1) + 1e-9;
    if (!t) return 'vide';
    if (v[2] === '' || v[2] === undefined) return 'incomplet';
    if (Math.abs(v[0] * v[1] / max - o.longueur) > tol) return 'ecartement';
    return Math.abs(v[0] * v[2] / max - o.cible) <= tol ? 'juste' : 'faux';
  };

  /* ---------- Dessins ---------- */

  // Formes : ['polygone', points] ['ligne', points] ['segment', a, b] ['demi-droite', O, a] ['droite', a, b] ['cercle', centre, rayon] ['point', p, 'A']
  // ['texte', p, 't'] ['chemin', d] (fixe). Le nom d'un point s'écrit à l'opposé de « loin » (le centre), ou du côté [dx, dy] donné en 4e.
  MEP.imageFormes = function (formes, t, k) {
    const f = function (p) { return MEP.image(p, t, k); };
    return formes.map(function (e) { return /^(polygone|ligne)$/.test(e[0]) ? [e[0], e[1].map(f)] : e[0] === 'cercle' ? [e[0], f(e[1]), e[2]] : e[0] === 'point' || e[0] === 'texte' ? [e[0], f(e[1]), e[2], e[3]] : e[0] === 'chemin' ? e : [e[0], f(e[1]), f(e[2])]; });
  };
  const points = function (formes) { return formes.reduce(function (l, e) { return l.concat(/^(polygone|ligne)$/.test(e[0]) ? e[1] : e[0] === 'cercle' ? [[e[1][0] - e[2], e[1][1]], [e[1][0] + e[2], e[1][1]], [e[1][0], e[1][1] - e[2]], [e[1][0], e[1][1] + e[2]]] : e[0] === 'chemin' ? [] : /^(point|texte)$/.test(e[0]) ? [e[1]] : [e[1], e[2]]); }, []); };
  MEP.tracerFormes = function (parent, formes, options) {
    const o = options || {}, g = MEP.svg('g', { 'class': 'tr-formes ' + (o.classe || '') }, parent), c = function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); };
    const vers = function (a, b, s) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) / l * s, a[1] + (b[1] - a[1]) / l * s]; };
    formes.forEach(function (e) {
      const t = e[0], trace = function (d) { MEP.svg('path', { d: d }, g); };
      if (t === 'polygone' || t === 'ligne') trace('M' + e[1].map(c).join('L') + (t === 'polygone' ? 'Z' : ''));
      else if (t === 'segment') trace('M' + c(e[1]) + 'L' + c(e[2]));
      else if (t === 'demi-droite') trace('M' + c(e[1]) + 'L' + c(vers(e[1], e[2], 1000)));
      else if (t === 'droite') trace('M' + c(vers(e[1], e[2], -1000)) + 'L' + c(vers(e[1], e[2], 1000)));
      else if (t === 'cercle') MEP.svg('circle', { cx: e[1][0], cy: e[1][1], r: e[2] }, g);
      else if (t === 'chemin') trace(e[1]);
      if (t === 'point') trace('M' + (e[1][0] - 5) + ' ' + (e[1][1] - 5) + 'l10 10m0 -10l-10 10');
      if (t === 'point' && e[2] || t === 'texte') {
        const p = t === 'texte' ? e[1] : Array.isArray(e[3]) ? [e[1][0] + e[3][0], e[1][1] + e[3][1]] : o.loin && !proches(o.loin, e[1], 1) ? vers(e[1], o.loin, -20) : [e[1][0] + 14, e[1][1] - 14];
        MEP.svg('text', { 'class': 'lettre tr-nom', x: p[0].toFixed(1), y: p[1].toFixed(1), dy: '.35em' }, g, e[2]);
      }
    });
    return g;
  };
  const arc = function (O, r, a, b) { // de l'angle a à l'angle b (degrés, écran)
    const p = MEP.polaire(O[0], O[1], r, a), q = MEP.polaire(O[0], O[1], r, b);
    return 'M' + p[0].toFixed(2) + ' ' + p[1].toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + (Math.abs(b - a) > 180 ? 1 : 0) + ' ' + (b > a ? 1 : 0) + ' ' + q[0].toFixed(2) + ' ' + q[1].toFixed(2);
  };
  const pointe = function (O, r, a, sens) { // bout de flèche au bout d'un arc
    const b = MEP.polaire(O[0], O[1], r, a), t = a + sens * 90, u = MEP.polaire(b[0], b[1], 12, t + 152), v = MEP.polaire(b[0], b[1], 12, t - 152), n = function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); };
    return 'M' + n(MEP.polaire(b[0], b[1], 3, t)) + 'L' + n(u) + 'L' + n(v) + 'Z';
  };
  // Arc fléché de A vers son image, avec la mesure. o : rayon (60), texte ('60°' ; false : rien), cotes (true : les demi-droites [OA) et [OA’))
  MEP.dessinerRotation = function (svg, O, A, angle, sens, options) {
    const o = options || {}, r = o.rayon || 60, s = sens === 'indirect' ? 1 : -1, a = MEP.direction(O, A), b = a + s * angle, g = MEP.svg('g', { 'class': 'tr-rotation', role: 'img', 'aria-label': 'Rotation de ' + dit(angle) + ' degrés, sens ' + (sens === 'indirect' ? 'indirect' : 'direct') }, svg);
    if (o.cotes) [a, b].forEach(function (d) { const p = MEP.polaire(O[0], O[1], r + 30, d); MEP.svg('path', { 'class': 'tr-cote', d: 'M' + O[0] + ' ' + O[1] + 'L' + p[0].toFixed(2) + ' ' + p[1].toFixed(2) }, g); });
    MEP.svg('path', { 'class': 'tr-arc', d: arc(O, r, a, b - s * Math.min(6, angle / 3)) }, g);
    MEP.svg('path', { 'class': 'tr-pointe', d: pointe(O, r, b - s * Math.min(4, angle / 4), s) }, g);
    if (o.texte !== false) { const p = MEP.polaire(O[0], O[1], r + 24, (a + b) / 2); MEP.svg('text', { 'class': 'tr-mesure', x: p[0].toFixed(1), y: p[1].toFixed(1), dy: '.35em' }, g, o.texte || dit(angle) + '°'); }
    return g;
  };
  // Le mouvement d'une figure : pliage, glissement ou rotation. Mouvement réduit : l'état final. -> { lancer(fin), arreter() }
  MEP.animerTransformation = function (svg, formes, t, options) {
    const o = options || {}, g = MEP.svg('g', {}, svg), duree = o.duree || 1800, axe = t[0] === 'axiale' ? undefined : t[0] === 'translation' ? undefined : t[1];
    let tour = 0;
    const montrer = function (k) { MEP.vider(g); MEP.tracerFormes(g, MEP.imageFormes(formes, t, k), { classe: 'tr-calque', loin: axe }); };
    montrer(0);
    return {
      lancer: function (fin) {
        const n = ++tour, calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let depart = null;
        if (calme) { montrer(1); if (fin) fin(); return; }
        const pas = function (d) {
          if (n !== tour) return;
          if (depart === null) depart = d;
          const k = Math.min(1, (d - depart) / duree);
          montrer(k < 1 ? (1 - Math.cos(Math.PI * k)) / 2 : 1);
          if (k < 1) window.requestAnimationFrame(pas); else if (fin) fin();
        };
        window.requestAnimationFrame(pas);
      },
      arreter: function () { tour++; montrer(1); }
    };
  };

  /* ---------- Saisies : ce qui est commun ---------- */

  const sansFaute = function (s, changer) { return function () { s.noeud.classList.remove('faute'); changer(); }; }; // la marque « faux » part dès que l'élève corrige
  const composantDe = function (nom, s, valeur, corriger) {
    const elements = {};
    elements[nom] = s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = valeur(); return r; },
      clavier: function () { return false; },
      marquer: function (l) { if (l.indexOf(nom) >= 0) s.noeud.classList.add('faute'); },
      corriger: function (bonnes) { if (!(nom in bonnes)) return; s.noeud.classList.remove('faute'); corriger(bonnes[nom]); s.noeud.setAttribute('data-valeur', bonnes[nom]); },
      bloquer: function () { s.bloquer(); }
    };
  };
  const icone = function (sens) { // flèche qui tourne ; sens : -1 direct, 1 indirect
    const i = MEP.svg('svg', { viewBox: '0 0 32 32', width: 28, height: 28, 'aria-hidden': 'true', 'class': 'tr-icone' });
    MEP.svg('path', { 'class': 'tr-arc', d: sens < 0 ? arc([16, 17], 10, 40, -190) : arc([16, 17], 10, 140, 370) }, i);
    MEP.svg('path', { 'class': 'tr-pointe', d: pointe([16, 17], 10, sens < 0 ? -190 : 370, sens) }, i);
    return i;
  };
  const quadriller = function (svg, c, l, pas, x0, y0, papier) {
    const g = MEP.svg('g', { 'class': 'tr-papier', 'aria-hidden': 'true' }, svg);
    let d = '';
    if (papier === 'points') for (let i = 0; i <= c; i++) for (let j = 0; j <= l; j++) MEP.svg('circle', { cx: x0 + i * pas, cy: y0 + j * pas, r: 2.2 }, g);
    else if (papier !== 'blanc') { for (let i = 0; i <= c; i++) d += 'M' + (x0 + i * pas) + ' ' + y0 + 'v' + l * pas; for (let j = 0; j <= l; j++) d += 'M' + x0 + ' ' + (y0 + j * pas) + 'h' + c * pas; MEP.svg('path', { d: d }, g); }
  };

  /* ---------- Calque ---------- */

  MEP.saisies['transformations:calque'] = function (options, q, changer) {
    const nom = options.nom || 'calque', L = options.largeur || 720, H = options.hauteur || 420, figure = val(options.figure, q), centre = val(options.centre, q), glisser = !!options.glisser, pas = val(options.pas, q) || (glisser ? 30 : 5);
    const s = MEP.surface(nom, options.type, L, H, glisser ? 'Calque à faire glisser' : 'Calque à faire tourner'), svg = s.svg;
    changer = sansFaute(s, changer);
    if (options.quadrillage) quadriller(svg, Math.floor(L / pas), Math.floor(H / pas), pas, 0, 0, options.quadrillage);
    if (options.fond) options.fond(MEP.svg('g', {}, svg), q);
    const calque = MEP.svg('g', {}, svg);
    if (!glisser) { MEP.svg('path', { 'class': 'tr-centre', d: 'M' + (centre[0] - 7) + ' ' + centre[1] + 'h14m-7 -7v14' }, svg); MEP.svg('text', { 'class': 'lettre tr-nom', x: centre[0] + 14, y: centre[1] + 18, dy: '.35em' }, svg, options.nomCentre === undefined ? 'O' : options.nomCentre); }
    const l = points(figure), milieu = [0, 1].map(function (i) { return l.reduce(function (t, p) { return t + p[i]; }, 0) / l.length; });
    calque.before(MEP.tracerFormes(svg, figure, { classe: 'tr-depart', loin: glisser ? milieu : centre }));
    const mesure = options.angle ? h('span', { 'class': 'mode', role: 'status' }) : null;
    let a = 0, v = [0, 0], touche = false;
    const T = function () { return glisser ? ['translation', [0, 0], [v[0] * pas, -v[1] * pas]] : ['rotation', centre, a, 'direct']; };
    // La poignée : dans le prolongement de la figure, gardée dans la feuille.
    const libre = glisser ? 0 : Math.min(centre[0], L - centre[0], centre[1], H - centre[1]) - 26, loin = glisser ? 0 : Math.max.apply(null, l.map(function (p) { return Math.hypot(p[0] - centre[0], p[1] - centre[1]); })) + 56;
    const entoure = !glisser && proches(milieu, centre, 4), oppose = !entoure && loin > libre, rayon = oppose ? Math.min(120, libre) : Math.min(loin, libre); // pas la place : de l'autre côté du centre
    const cap = glisser ? 0 : entoure ? MEP.direction(centre, l[0]) : MEP.direction(centre, milieu) + (oppose ? 180 : 0);
    const poignee = function () { return glisser ? MEP.image(milieu, T()) : MEP.image(MEP.polaire(centre[0], centre[1], Math.max(60, rayon), cap), T()); };
    const valeur = function () { return !touche ? '' : glisser ? v.join(';') : String(a); };
    const ici = function (classe) { return { classe: classe, loin: glisser ? MEP.image(milieu, T()) : centre }; }; // les noms s'écrivent à l'extérieur de la figure
    const dessiner = function (classe) {
      MEP.vider(calque);
      MEP.tracerFormes(calque, MEP.imageFormes(figure, T()), ici('tr-calque ' + (classe || '')));
      if (!s.bloquee) { const p = poignee(), g = MEP.svg('g', { 'class': 'prise tr-prise' }, calque); if (!glisser) MEP.svg('path', { 'class': 'tr-tige', d: 'M' + centre[0] + ' ' + centre[1] + 'L' + p[0] + ' ' + p[1] }, g); MEP.svg('circle', { cx: p[0], cy: p[1], r: 27, 'class': 'tr-zone' }, g); MEP.svg('circle', { cx: p[0], cy: p[1], r: 13, 'class': 'tr-bouton' }, g); }
      if (mesure) mesure.textContent = 'Angle : ' + dit(Math.abs(a)) + '°';
      s.noeud.setAttribute('data-valeur', valeur());
      svg.setAttribute('aria-label', glisser ? 'Calque déplacé de ' + dit(v[0]) + ' vers la droite et ' + dit(v[1]) + ' vers le haut' : 'Calque tourné de ' + dit(Math.abs(a)) + ' degrés' + (a ? a > 0 ? ', sens direct' : ', sens indirect' : ''));
    };
    const tourner = function (n) { a = ramener(n); touche = true; dessiner(); changer(); };
    const pousser = function (x, y) { const lim = function (n, i, max) { const c = l.map(function (p) { return p[i]; }), g = i ? -1 : 1, m = (-Math.min.apply(null, c)) / pas, M = (max - Math.max.apply(null, c)) / pas; return i ? Math.max(Math.ceil(-M), Math.min(Math.floor(-m), n)) : Math.max(Math.ceil(m), Math.min(Math.floor(M), g * n)); }; v = [lim(x, 0, L), lim(y, 1, H)]; touche = true; dessiner(); changer(); };
    s.glisser(svg, function (p) {
      if (glisser) { const d = v.slice(); return function (r) { const x = d[0] + Math.round((r[0] - p[0]) / pas), y = d[1] - Math.round((r[1] - p[1]) / pas); if (x !== v[0] || y !== v[1]) pousser(x, y); }; }
      if (Math.hypot(p[0] - centre[0], p[1] - centre[1]) < 20) return null;
      const debut = MEP.direction(centre, p), avant = a;
      return function (r) { const n = ramener(Math.round((avant - (MEP.direction(centre, r) - debut)) / pas) * pas); if (n !== a) tourner(n); };
    });
    const tours = function (n, sens) { const b = s.bouton('', 'Tourner de ' + dit(n) + ' degrés dans le sens ' + (sens < 0 ? 'contraire des' : 'des') + ' aiguilles d’une montre', function () { tourner(a - sens * n); }); b.classList.add('tr-tour'); b.append(icone(sens), dit(n) + '°'); b.setAttribute('data-tour', -sens * n); };
    if (glisser) { s.bouton('◄', 'Vers la gauche', function () { pousser(v[0] - 1, v[1]); }); s.bouton('►', 'Vers la droite', function () { pousser(v[0] + 1, v[1]); }); s.bouton('▲', 'Vers le haut', function () { pousser(v[0], v[1] + 1); }); s.bouton('▼', 'Vers le bas', function () { pousser(v[0], v[1] - 1); }); }
    else { const grand = options.grand || 45; [-1, 1].forEach(function (sens) { if (grand > pas) tours(grand, sens); tours(pas, sens); }); }
    s.bouton('Remettre au départ', '', function () { a = 0; v = [0, 0]; touche = false; dessiner(); changer(); });
    if (mesure) s.bas.append(mesure);
    s.noeud.position = function (t) { const garde = [a, v]; if (glisser) v = t.split(';').map(Number); else a = Number(t); const p = poignee(); a = garde[0]; v = garde[1]; return s.ecran(p[0], p[1]); };
    s.noeud.prise = function () { const p = poignee(); return s.ecran(p[0], p[1]); };
    dessiner();
    return composantDe(nom, s, valeur, function (bonne) {
      const juste = valeur() === bonne;
      if (!juste && touche) MEP.tracerFormes(svg, MEP.imageFormes(figure, T()), ici('tr-refuse'));
      if (glisser) v = bonne.split(';').map(Number); else a = Number(bonne);
      s.bloquee = true;
      dessiner('tr-bon');
    });
  };
  MEP.saisies['transformations:calque'].gestes = true;

  /* ---------- Vecteur à tracer ---------- */

  const COULEURS = ['#8a3700', '#5b2a86', '#1c2733'];
  MEP.saisies['transformations:vecteur'] = function (options, q, changer) {
    const nom = options.nom || 'vecteur', Q = Object.assign({ colonnes: 16, lignes: 10 }, val(options.quadrillage, q)), blanc = Q.papier === 'blanc', c = Math.min(44, 700 / Q.colonnes), L = Q.colonnes * c + 20, H = Q.lignes * c + 20;
    const s = MEP.surface(nom, options.type, L, H, 'Vecteur à tracer'), svg = s.svg, X = function (p) { return [10 + p[0] * c, 10 + p[1] * c]; };
    changer = sansFaute(s, changer);
    const donnes = val(options.vecteurs, q) || [], reperes = (val(options.points, q) || []).map(function (p) { return Array.isArray(p) ? { p: p } : p; }), copies = [];
    quadriller(svg, Q.colonnes, Q.lignes, c, 10, 10, Q.papier);
    if (options.fond) options.fond(MEP.svg('g', {}, svg), X, q);
    donnes.forEach(function (u, i) { MEP.flecheVecteur(svg, X(u.de), X(u.vers), { nom: u.nom, couleur: u.couleur || COULEURS[i % 3], cote: u.cote, taille: 24 }); });
    reperes.forEach(function (r) { MEP.tracerFormes(svg, [['point', X(r.p), r.nom || '', r.cote]]); });
    const dessus = MEP.svg('g', {}, svg);
    let v = null, bout = 1; // v : [origine, extrémité] ; bout : celui que les flèches du clavier déplacent
    const borne = function (p) { return [Math.max(0, Math.min(Q.colonnes, p[0])), Math.max(0, Math.min(Q.lignes, p[1]))]; };
    const attaches = function (sauf) { return donnes.reduce(function (l, u) { return l.concat([u.de, u.vers]); }, reperes.map(function (r) { return r.p; })).concat(copies.reduce(function (l, k) { return k === sauf ? l : l.concat([k.de, [k.de[0] + k.u[0], k.de[1] + k.u[1]]]); }, [])); };
    const noeudDe = function (p, sauf) { // nœud du quadrillage ; feuille blanche : les points déjà placés attirent
      const g = [(p[0] - 10) / c, (p[1] - 10) / c];
      if (!blanc) return borne([Math.round(g[0]), Math.round(g[1])]);
      let m = null, d = 18 / c;
      attaches(sauf).forEach(function (a) { const e = Math.hypot(a[0] - g[0], a[1] - g[1]); if (e < d) { d = e; m = a; } });
      return m ? m.slice() : borne([Math.round(g[0] * 10) / 10, Math.round(g[1] * 10) / 10]);
    };
    const valeur = function () { return v && !proches(v[0], v[1]) ? v.map(function (p) { return p.join(';'); }).join(' ') : ''; };
    const fleche = function (w, classe, couleur, etiquette) { MEP.flecheVecteur(dessus, X(w[0]), X(w[1]), { classe: classe, couleur: couleur, nom: etiquette, taille: 22 }); };
    const dessiner = function () {
      MEP.vider(dessus);
      copies.forEach(function (k) { fleche([k.de, [k.de[0] + k.u[0], k.de[1] + k.u[1]]], 'tr-copie', k.couleur, k.nom); });
      if (v) {
        fleche(v, 'tr-trace', '#0b4f9e');
        if (!s.bloquee) v.forEach(function (p, i) { const e = X(p); MEP.svg('circle', { 'class': 'tr-bout' + (i === bout ? ' actif' : ''), cx: e[0], cy: e[1], r: i === bout ? 16 : 11 }, dessus); });
      }
      const t = valeur();
      s.noeud.setAttribute('data-valeur', t);
      svg.setAttribute('aria-label', t ? 'Flèche tracée : ' + dit(v[1][0] - v[0][0]) + ' vers la droite, ' + dit(v[1][1] - v[0][1]) + ' vers le bas' : 'Aucune flèche tracée');
    };
    const change = function () { dessiner(); changer(); };
    let attente = null, neuve = false;
    s.glisser(svg, function (p) {
      const g = [(p[0] - 10) / c, (p[1] - 10) / c], pres = function (a, d) { return Math.hypot(a[0] - g[0], a[1] - g[1]) * c < d; };
      neuve = false;
      if (attente) { v = [attente, noeudDe(p)]; attente = null; bout = 1; neuve = true; dessiner(); return function (r) { v[1] = noeudDe(r); dessiner(); }; }
      if (v && !proches(v[0], v[1])) for (let i = 1; i >= 0; i--) if (pres(v[i], 22)) { bout = i; dessiner(); return function (r) { v[i] = noeudDe(r); dessiner(); }; }
      const k = copies.filter(function (z) { const n = z.u[0] * z.u[0] + z.u[1] * z.u[1], m = Math.max(0, Math.min(1, ((g[0] - z.de[0]) * z.u[0] + (g[1] - z.de[1]) * z.u[1]) / n)); return pres([z.de[0] + m * z.u[0], z.de[1] + m * z.u[1]], 18); }).pop();
      if (k && !attaches().some(function (a) { return pres(a, 12); })) // au bout d'une copie ou sur un point : une flèche ; ailleurs, la copie se déplace
        { const e = [k.de[0] * c - p[0], k.de[1] * c - p[1]]; return function (r) { k.de = noeudDe([r[0] + e[0] + 10, r[1] + e[1] + 10], k); dessiner(); }; }
      v = [noeudDe(p), noeudDe(p)]; bout = 1; neuve = true;
      dessiner();
      return function (r) { v[1] = noeudDe(r); dessiner(); };
    }, function (p, appui) {
      if (appui && neuve && v && proches(v[0], v[1])) attente = v[0]; // premier appui : l'origine ; le second pose l'extrémité
      change();
    });
    const bouger = function (dx, dy) {
      const n = blanc ? 0.1 : 1;
      if (!v) { const m = reperes[0] ? reperes[0].p : [Math.round(Q.colonnes / 2), Math.round(Q.lignes / 2)]; v = [m.slice(), m.slice()]; bout = 1; }
      attente = null;
      v[bout] = borne([net(v[bout][0] + dx * n), net(v[bout][1] + dy * n)]);
      change();
    };
    [['◄', 'Bout à gauche', -1, 0], ['►', 'Bout à droite', 1, 0], ['▲', 'Bout vers le haut', 0, -1], ['▼', 'Bout vers le bas', 0, 1]].forEach(function (b) { s.bouton(b[0], b[1], function () { bouger(b[2], b[3]); }); });
    s.bouton('Autre bout', 'Déplacer l’autre bout de la flèche', function () { bout = 1 - bout; dessiner(); });
    if (options.copies) donnes.forEach(function (u, i) {
      const b = s.bouton('Copie de ', 'Ajouter une copie du vecteur ' + u.nom, function () { if (copies.length < 6) { copies.push({ nom: u.nom, couleur: u.couleur || COULEURS[i % 3], u: [u.vers[0] - u.de[0], u.vers[1] - u.de[1]], de: borne([net(u.de[0] + 1), net(u.de[1] + (u.de[1] + 1 > Q.lignes ? -1 : 1))]) }); dessiner(); } });
      b.append(MEP.formule('vec(' + u.nom + ')'));
    });
    s.bouton('Tout effacer', '', function () { v = attente = null; copies.length = 0; change(); });
    s.noeud.position = function (x, y) { const p = X([x, y]); return s.ecran(p[0], p[1]); };
    dessiner();
    return composantDe(nom, s, valeur, function (bonne) {
      const ancienne = v, juste = valeur() === bonne;
      s.bloquee = true;
      MEP.vider(dessus);
      if (ancienne && !juste && !proches(ancienne[0], ancienne[1])) fleche(ancienne, 'tr-ancienne', '#7f0a0d');
      const w = MEP.lireVecteur(bonne);
      if (options.somme) { let ici = w[0]; donnes.forEach(function (u, i) { const n = [ici[0] + u.vers[0] - u.de[0], ici[1] + u.vers[1] - u.de[1]]; fleche([ici, n], 'tr-copie', u.couleur || COULEURS[i % 3], u.nom); ici = n; }); } // bout à bout
      fleche(w, 'tr-trace', '#1d6b32');
    });
  };
  MEP.saisies['transformations:vecteur'].gestes = true;

  /* ---------- Segments rigides (jamais notés) ---------- */

  MEP.saisies['transformations:segments'] = function (options, q, changer) {
    const nom = options.nom || 'segments', longueurs = val(options.segments, q), noms = Object.keys(longueurs), U = options.unite || 30, s = MEP.surface(nom, options.type, 720, 420, 'Segments à assembler'), svg = s.svg, dessus = MEP.svg('g', {}, svg);
    const l = noms.map(function (n, i) { return { nom: n, long: longueurs[n] * U, p: [60, 60 + i * 60], cap: 0 }; }); // p : premier bout
    const bout = function (e) { return MEP.polaire(e.p[0], e.p[1], e.long, e.cap); };
    let choisi = 0;
    const attirer = function (p, sauf) { let m = null, d = 16; l.forEach(function (e, i) { if (i !== sauf) [e.p, bout(e)].forEach(function (b) { const k = Math.hypot(b[0] - p[0], b[1] - p[1]); if (k < d) { d = k; m = b; } }); }); return m; };
    const rentrer = function (e) { const b = bout(e); [0, 1].forEach(function (i) { const max = i ? 408 : 708, bas = Math.min(e.p[i], b[i]), haut = Math.max(e.p[i], b[i]); if (bas < 12) e.p[i] += 12 - bas; else if (haut > max) e.p[i] -= haut - max; }); };
    const dessiner = function () {
      MEP.vider(dessus);
      const centre = [0, 1].map(function (k) { return l.reduce(function (t, e) { return t + e.p[k] + bout(e)[k]; }, 0) / (2 * l.length); });
      l.forEach(function (e, i) {
        const b = bout(e), m = [(e.p[0] + b[0]) / 2, (e.p[1] + b[1]) / 2], u = MEP.polaire(0, 0, 1, e.cap - 90), dehors = (m[0] - centre[0]) * u[0] + (m[1] - centre[1]) * u[1] < -1 ? -1 : 1, loin = dehors * (20 + 38 * Math.abs(u[0])), n = [m[0] + loin * u[0], m[1] + loin * u[1]], // le nom, à l'extérieur
          g = MEP.svg('g', { 'class': 'tr-rigide tr-r' + (i + 1) + (i === choisi && !s.bloquee ? ' actif' : '') }, dessus);
        MEP.svg('path', { d: 'M' + e.p[0].toFixed(2) + ' ' + e.p[1].toFixed(2) + 'L' + b[0].toFixed(2) + ' ' + b[1].toFixed(2) }, g);
        [e.p, b].forEach(function (p) { MEP.svg('circle', { cx: p[0], cy: p[1], r: 9 }, g); });
        MEP.svg('text', { x: n[0], y: n[1], dy: '.35em' }, g, e.nom + (options.mesures === false ? '' : ' : ' + dit(longueurs[e.nom]) + ' cm'));
      });
    };
    s.glisser(svg, function (p) {
      let r = null, d = 30;
      l.forEach(function (e, i) { // le bout d'abord, puis le corps
        const b = bout(e), u = [(b[0] - e.p[0]) / e.long, (b[1] - e.p[1]) / e.long], t = Math.max(0, Math.min(e.long, (p[0] - e.p[0]) * u[0] + (p[1] - e.p[1]) * u[1])), c = Math.hypot(e.p[0] + t * u[0] - p[0], e.p[1] + t * u[1] - p[1]);
        [e.p, b].forEach(function (z, k) { const w = Math.hypot(z[0] - p[0], z[1] - p[1]); if (w < 24 && w - 8 < d) { d = w - 8; r = [i, k]; } });
        if (c < d) { d = c; r = [i, 2]; }
      });
      if (!r) return null;
      const e = l[choisi = r[0]], b = bout(e), ecart = [e.p[0] - p[0], e.p[1] - p[1]];
      dessiner();
      return function (z) {
        if (r[1] === 2) { // le corps glisse ; un bout s'accroche
          e.p = [z[0] + ecart[0], z[1] + ecart[1]];
          rentrer(e);
          const f = bout(e), m = attirer(e.p, r[0]), n = m ? null : attirer(f, r[0]);
          if (m) e.p = m.slice(); else if (n) e.p = [e.p[0] + n[0] - f[0], e.p[1] + n[1] - f[1]];
        } else { // il pivote autour de l'autre bout
          const fixe = r[1] ? e.p : b;
          let cap = MEP.direction(fixe, z);
          const o = MEP.polaire(fixe[0], fixe[1], e.long, cap), m = attirer(o, r[0]);
          if (m && Math.abs(Math.hypot(m[0] - fixe[0], m[1] - fixe[1]) - e.long) < 3) cap = MEP.direction(fixe, m);
          if (r[1]) e.cap = cap; else { e.cap = cap + 180; e.p = MEP.polaire(fixe[0], fixe[1], e.long, cap); }
        }
        dessiner();
      };
    });
    const agir = function (f) { return function () { f(l[choisi]); rentrer(l[choisi]); dessiner(); }; };
    noms.forEach(function (n, i) { s.bouton(n, 'Choisir le segment ' + n, function () { choisi = i; dessiner(); }); });
    [['◄', 'Vers la gauche', -5, 0], ['►', 'Vers la droite', 5, 0], ['▲', 'Vers le haut', 0, -5], ['▼', 'Vers le bas', 0, 5]].forEach(function (b) { s.bouton(b[0], b[1], agir(function (e) { e.p = [e.p[0] + b[2], e.p[1] + b[3]]; })); });
    [-1, 1].forEach(function (sens) { s.bouton('', 'Faire pivoter le segment dans le sens ' + (sens < 0 ? 'contraire des' : 'des') + ' aiguilles d’une montre', agir(function (e) { e.cap += sens * 2; })).append(icone(sens)); });
    s.noeud.insertBefore(h('p', { 'class': 'tr-note' }, 'Tire un segment par son milieu pour le déplacer, par un bout pour le faire pivoter.'), s.bas);
    s.noeud.prise = function (n, quoi) { const e = l[noms.indexOf(n)], b = bout(e), p = quoi === 0 ? e.p : quoi === 1 ? b : [(e.p[0] + b[0]) / 2, (e.p[1] + b[1]) / 2]; return s.ecran(p[0], p[1]); };
    s.noeud.position = function (x, y) { return s.ecran(x, y); };
    dessiner();
    const elements = {};
    elements[nom] = s.noeud;
    s.noeud.removeAttribute('data-champ');
    s.noeud.removeAttribute('data-manipuler');
    return {
      elements: elements, ou: 'consigne', lire: function () { return {}; }, clavier: function () { return false; }, marquer: function () {}, bloquer: function () { s.bloquer(); dessiner(); },
      corriger: function () { // le triangle s'il existe, sinon les deux petits côtés rabattus sur le grand
        const t = l.slice().sort(function (a, b) { return b.long - a.long; });
        if (t.length !== 3) return;
        const x = (t[0].long * t[0].long + t[1].long * t[1].long - t[2].long * t[2].long) / (2 * t[0].long), y2 = t[1].long * t[1].long - x * x, possible = y2 >= 0, x0 = 360 - t[0].long / 2, a = possible ? Math.atan2(Math.sqrt(y2), x) * 180 / Math.PI : 6;
        t[0].p = [x0, 330]; t[0].cap = 0;
        t[1].p = [x0, 330]; t[1].cap = -a;
        t[2].p = [x0 + t[0].long, 330]; t[2].cap = possible ? MEP.direction(t[2].p, bout(t[1])) : 186;
        dessiner();
      }
    };
  };

  /* ---------- Compas de proportion ---------- */

  MEP.saisies['transformations:compas-de-proportion'] = function (options, q, changer) {
    const nom = options.nom || 'compas', max = val(options.max, q) || 100, pas = options.pas || 10, longueur = val(options.longueur, q), U = options.unite || 30, R = 340, O = [360, 396];
    const s = MEP.surface(nom, options.type, 720, 420, 'Compas de proportion'), svg = s.svg, dessus = MEP.svg('g', {}, svg), grand = Math.floor(2 * R * 0.92 / U * 10) / 10;
    changer = sansFaute(s, changer);
    const depart = { o: Math.min(grand, 4), ref: max, g: '' };
    let e = Object.assign({}, depart), touche = false;
    const demi = function () { return Math.asin(Math.min(1, e.o * U / (2 * R))) * 180 / Math.PI; };
    const niveau = function (g) { const r = R * g / max, d = demi(); return [r * Math.sin(d * Math.PI / 180), O[1] - r * Math.cos(d * Math.PI / 180)]; }; // demi-écart et hauteur
    const valeur = function () { return touche ? e.o + ';' + e.ref + ';' + e.g : ''; };
    const dessiner = function (fini) {
      MEP.vider(dessus);
      const d = demi(), n = niveau(e.ref), touchent = Math.abs(2 * n[0] - longueur * U) <= 3;
      [-1, 1].forEach(function (c) {
        const g = MEP.svg('g', { 'class': 'tr-branche', transform: 'rotate(' + (c * d).toFixed(3) + ' ' + O[0] + ' ' + O[1] + ')' }, dessus);
        MEP.svg('path', { d: 'M' + O[0] + ' ' + (O[1] + 6) + 'V' + (O[1] - R - 12) + 'h' + c * 30 + 'V' + (O[1] + 6) + 'z' }, g);
        for (let k = 0; k <= max; k += pas) { const y = O[1] - R * k / max; MEP.svg('path', { 'class': 'tr-gradue', d: 'M' + O[0] + ' ' + y + 'h' + c * 9 }, g); if (k && (k % (2 * pas) === 0 || k === max)) MEP.svg('text', { x: O[0] + c * 20, y: y, dy: '.35em' }, g, String(k)); }
      });
      MEP.svg('circle', { 'class': 'tr-pivot', cx: O[0], cy: O[1], r: 9 }, dessus);
      const barre = function (g, demiLargeur, y, texte) {
        MEP.svg('path', { d: 'M' + (O[0] - demiLargeur) + ' ' + y + 'h' + 2 * demiLargeur }, g);
        [-1, 1].forEach(function (c) { MEP.svg('circle', { cx: O[0] + c * demiLargeur, cy: y, r: 5 }, g); });
        MEP.svg('text', { x: O[0], y: y - 19, dy: '.35em' }, g, texte);
      };
      barre(MEP.svg('g', { 'class': 'tr-donne' }, dessus), longueur * U / 2, n[1], dit(longueur) + ' cm');
      if (e.g !== '') { const m = niveau(e.g); barre(MEP.svg('g', { 'class': 'tr-tire' + (fini ? ' tr-fini' : '') }, dessus), m[0], m[1], options.mesure || fini ? dit(Math.round(e.o * e.g / max * 10) / 10) + ' cm' : '?'); }
      s.noeud.setAttribute('data-valeur', valeur());
      svg.setAttribute('aria-label', 'Compas de proportion. Segment donné sur la graduation ' + e.ref + (touchent ? ', ses extrémités touchent les branches' : ', ses extrémités ne touchent pas les branches') + (e.g === '' ? '' : '. Segment à tracer sur la graduation ' + e.g));
      etat.textContent = (touchent ? 'Le segment touche les deux branches sur la graduation ' : 'Le segment ne touche pas les branches sur la graduation ') + e.ref + '.';
    };
    const etat = h('p', { 'class': 'tr-note', role: 'status' });
    const regler = function (k, v) { e[k] = v; touche = true; dessiner(); changer(); };
    const ouvrir = function (v) { regler('o', Math.max(0, Math.min(grand, Math.round(v * 10) / 10))); };
    const graduer = function (k, v) { regler(k, Math.max(pas, Math.min(max, v))); };
    s.glisser(svg, function (p) { // une branche s'écarte ; un segment monte ou descend
      const n = niveau(e.ref), m = e.g === '' ? null : niveau(e.g), dedans = Math.abs(p[0] - O[0]) < Math.max(40, (longueur * U) / 2 - 12);
      const quoi = dedans && m && Math.abs(p[1] - m[1]) < 24 ? 'g' : dedans && Math.abs(p[1] - n[1]) < 24 ? 'ref' : null;
      if (quoi) return function (r) { const v = Math.round((O[1] - r[1]) / Math.cos(demi() * Math.PI / 180) / R * max / pas) * pas; if (v !== e[quoi]) graduer(quoi, v); };
      const c = p[0] < O[0] ? -1 : 1;
      return function (r) { ouvrir(2 * R * Math.sin(Math.max(0, Math.atan2(c * (r[0] - O[0]), O[1] - r[1]))) / U); };
    });
    const rangee = function (texte, k, moins, plus) { const g = h('span', { 'class': 'tr-reglage', 'data-reglage': k }, [h('span', {}, texte)]); s.bas.append(g); [moins, plus].forEach(function (b) { const x = s.bouton(b[0], b[1], b[2]); g.append(x); }); };
    rangee('Branches', 'o', ['−', 'Fermer un peu le compas', function () { ouvrir(e.o - 0.1); }], ['+', 'Ouvrir un peu le compas', function () { ouvrir(e.o + 0.1); }]);
    rangee('Segment donné', 'ref', ['▼', 'Descendre le segment donné', function () { graduer('ref', e.ref - pas); }], ['▲', 'Monter le segment donné', function () { graduer('ref', e.ref + pas); }]);
    rangee('Segment à tracer', 'g', ['▼', 'Descendre le segment à tracer', function () { graduer('g', (e.g || pas * 6) - pas); }], ['▲', 'Monter le segment à tracer', function () { graduer('g', (e.g || pas * 4) + pas); }]);
    s.bouton('Tout effacer', '', function () { e = Object.assign({}, depart); touche = false; dessiner(); changer(); });
    s.noeud.insertBefore(etat, s.bas);
    s.noeud.position = function (o) { const d = Math.asin(Math.min(1, o * U / (2 * R))), p = [O[0] + 0.9 * R * Math.sin(d), O[1] - 0.9 * R * Math.cos(d)]; return s.ecran(p[0], p[1]); };
    s.noeud.prise = function () { return s.noeud.position(e.o); };
    dessiner();
    return composantDe(nom, s, valeur, function (bonne) { const v = bonne.split(';').map(Number); e = { o: v[0], ref: v[1], g: v[2] }; touche = true; s.bloquee = true; dessiner(true); });
  };
  MEP.saisies['transformations:compas-de-proportion'].gestes = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
