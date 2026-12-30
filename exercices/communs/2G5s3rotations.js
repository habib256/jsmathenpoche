/*
 * exercices/communs/2G5s3rotations.js — rotations : tirages, constructions aux instruments, correction, aides
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const R = MEP.rot2G5 = {};

  /* ---------- Géométrie de la feuille (720 sur 420) ---------- */

  const dist = R.dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const cap = R.cap = function (a, b) { return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };
  const pol = R.pol = function (c, r, d) { return [c[0] + r * Math.cos(d * Math.PI / 180), c[1] + r * Math.sin(d * Math.PI / 180)]; };
  const rond = R.rond = function (p) { return p.map(Math.round); };
  // Distance de p à la droite (ab), au segment [ab]
  const loin = R.loin = function (p, a, b) { return Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / dist(a, b); };
  R.auSegment = function (p, a, b) {
    const l = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / Math.pow(dist(a, b), 2)));
    return dist(p, [a[0] + l * (b[0] - a[0]), a[1] + l * (b[1] - a[1])]);
  };
  R.dedans = function (p, t) { // dans le polygone t
    let n = false;
    t.forEach(function (a, i) { const b = t[(i + 1) % t.length]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) n = !n; });
    return n;
  };
  R.circonscrit = function (t) {
    const a = t[0], b = t[1], c = t[2], d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])), n = function (p) { return p[0] * p[0] + p[1] * p[1]; };
    const o = [(n(a) * (b[1] - c[1]) + n(b) * (c[1] - a[1]) + n(c) * (a[1] - b[1])) / d, (n(a) * (c[0] - b[0]) + n(b) * (a[0] - c[0]) + n(c) * (b[0] - a[0])) / d];
    return { centre: o, rayon: dist(o, a) };
  };
  R.image = function (q, p) { return MEP.image(p, ['rotation', q.O, q.angle, q.sens]); };
  // Direction de l'image de p, vue de O (degrés, sens des aiguilles d'une montre)
  R.capImage = function (q, p) { return cap(q.O, p) + (q.sens === 'direct' ? -q.angle : q.angle); };

  /* ---------- Tirages ---------- */

  const FLECHE = [66, 70]; // la flèche du sens occupe le coin haut gauche
  const feuille = function (p, marge) { return p[0] >= marge && p[0] <= 720 - marge && p[1] >= marge && p[1] <= 420 - marge && !(p[0] < 125 + marge / 3 && p[1] < 115 + marge / 3); };
  const espaces = function (l, d) { return l.every(function (p, i) { return l.every(function (r, j) { return i >= j || dist(p, r) >= d; }); }); };
  R.sens = function (alea) { return alea.un(['direct', 'indirect']); };
  // Quatre coins de la feuille de l'original, décalée au milieu de la nôtre
  R.coin = function (alea, n) { return [[230 + alea.entier(0, 29), 241 + alea.entier(0, 39)], [230 + alea.entier(0, 34), 161 + alea.entier(0, 39)], [470 + alea.entier(0, 39), 161 + alea.entier(0, 39)], [475 + alea.entier(0, 44), 241 + alea.entier(0, 39)]][n]; };
  R.centre = function (alea) { return [340 + alea.entier(0, 40), 196 + alea.entier(0, 29)]; };
  const boucle = function (essai) { for (;;) { const q = essai(); if (q) return q; } };
  const finir = function (alea, q, marge) {
    const net = function (p) { return [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]; };
    q.pts = q.pts.map(net);
    q.images = q.pts.map(function (p) { return net(R.image(q, p)); });
    const tous = q.pts.concat(q.images);
    if (!tous.every(function (p) { return feuille(p, marge || 45); }) || !espaces(tous.concat([q.O]), 30)) return null;
    const l = alea.lettres(q.pts.length + 1);
    q.nomO = l[0]; q.noms = l.slice(1); q.nomsImages = q.noms.map(function (n) { return n + '’'; });
    return q;
  };
  R.tirerPoint = function (alea, angle) {
    return boucle(function () { return finir(alea, { genre: 'point', O: R.centre(alea), angle: angle(), sens: R.sens(alea), pts: [R.coin(alea, alea.entier(0, 3))] }); });
  };
  // forme : 'rayon' [OA], 'aligne' (O entre A et B), 'libre'
  R.tirerTrait = function (alea, genre, forme, angle) {
    return boucle(function () {
      const c = alea.entier(0, 3), q = { genre: genre, forme: forme, O: R.centre(alea), angle: angle(), sens: R.sens(alea) }, A = R.coin(alea, c), O = q.O;
      q.pts = [A];
      if (forme === 'aligne') { const k = alea.entier(65, 74) / 100 + alea.entier(0, 1) / 2; q.pts.push([O[0] - k * (A[0] - O[0]), O[1] - k * (A[1] - O[1])]); }
      if (forme === 'libre') { q.pts.push(R.coin(alea, (c + alea.entier(1, 3)) % 4)); if (loin(O, A, q.pts[1]) <= 40 || dist(A, q.pts[1]) < 90) return null; }
      return finir(alea, q);
    });
  };
  R.tirerLarge = function (alea, genre) { // 60° au compas
    return boucle(function () {
      const c = alea.entier(0, 3), coin = function (n, l) { return [(n < 2 ? 175 : l ? 370 : 410) + alea.entier(0, l ? 109 : 89), (n % 2 ? 230 : 130) + alea.entier(0, 49)]; };
      const q = { genre: genre, forme: 'libre', O: [350 + alea.entier(0, 40), 190 + alea.entier(0, 29)], angle: 60, sens: R.sens(alea), pts: [coin(c, false), coin((c + alea.entier(1, 3)) % 4, true)] };
      return loin(q.O, q.pts[0], q.pts[1]) > 50 && dist(q.pts[0], q.pts[1]) > 150 ? finir(alea, q) : null;
    });
  };
  R.tirerCercle = function (alea, passe, angle) { // passe : le cercle passe par O
    return boucle(function () {
      const r = passe ? alea.entier(90, 115) : alea.entier(60, 80), q = { genre: 'cercle', O: [350 + alea.entier(0, 40), 190 + alea.entier(0, 29)], angle: angle(), sens: R.sens(alea), rayon: r };
      q.pts = [pol(q.O, passe ? r : r * (13 + alea.entier(0, 2)) / 10, alea.entier(0, 359))];
      const f = finir(alea, q);
      return f && q.pts.concat(q.images).every(function (p) { return p[0] > r + 8 && p[0] < 712 - r && p[1] > r + 8 && p[1] < 412 - r && dist(p, FLECHE) > r + 48; }) ? f : null;
    });
  };
  R.tirerTriangle = function (alea, forme, angle) { // forme : 'milieu' (O milieu de [AB]), 'dehors', 'dedans'
    return boucle(function () {
      const q = { genre: 'triangle', forme: forme, O: [350 + alea.entier(0, 40), 190 + alea.entier(0, 29)], angle: angle(), sens: R.sens(alea) }, O = q.O, tour = alea.entier(0, 359), e = function (n) { return alea.entier(0, n - 1); };
      if (forme === 'milieu') {
        const A = pol(O, 90 + e(60), tour);
        q.pts = [A, [2 * O[0] - A[0], 2 * O[1] - A[1]], pol(O, 80 + e(80), alea.entier(0, 359))];
        if (loin(q.pts[2], A, q.pts[1]) < 60) return null;
      } else {
        const T = forme === 'dehors' ? [[0, 0], [-45 - e(35), 55 + e(40)], [45 + e(35), 55 + e(40)]] : [[0, 0], [-90 - e(35), 85 + e(40)], [90 + e(35), 85 + e(40)]];
        const G = pol(O, forme === 'dehors' ? 100 + e(90) : e(90), alea.entier(0, 359)), g = [0, 1].map(function (i) { return (T[0][i] + T[1][i] + T[2][i]) / 3; });
        q.pts = T.map(function (p) { const u = [p[0] - g[0], p[1] - g[1]]; return pol(G, Math.hypot(u[0], u[1]), tour + cap([0, 0], u)); });
        const c = R.circonscrit(q.pts), cotes = q.pts.map(function (p, i) { return R.auSegment(O, p, q.pts[(i + 1) % 3]); });
        if (forme === 'dehors' ? dist(O, c.centre) < c.rayon + 30 : !R.dedans(O, q.pts) || Math.min.apply(null, cotes) < 20 || dist(O, c.centre) < 15) return null;
      }
      return finir(alea, q);
    });
  };
  R.angleObtusOuAigu = function (alea, a, n, b, m) { return function () { return alea.un([0, 1]) ? a + alea.entier(0, n - 1) : b + alea.entier(0, m - 1); }; };

  /* ---------- Jugement ---------- */

  const TOL = { point: 5, segment: 6, droite: 6, centre: 4, rayon: 3, triangle: 5 };
  const dernier = function (l, type) { const t = l.filter(function (o) { return o.type === type; }); return t[t.length - 1]; };
  const memes = function (l, buts, d) { return dist(l[0], buts[0]) < d && dist(l[1], buts[1]) < d || dist(l[0], buts[1]) < d && dist(l[1], buts[0]) < d; };
  const surLigne = function (o, buts) { const e = Math.abs(cap(o.a, o.b) - cap(buts[0], buts[1])) % 180; return buts.every(function (p) { return loin(p, o.a, o.b) <= TOL.droite; }) && Math.min(e, 180 - e) < 6; };
  R.verifier = function (q, plan) {
    if (!plan || !plan.gestes) return 'vide';
    const l = plan.objets, autre = q.pts.map(function (p) { return MEP.image(p, ['rotation', q.O, q.angle, q.sens === 'direct' ? 'indirect' : 'direct']); });
    if (q.genre === 'point') {
      const p = dernier(l, 'point');
      if (!p) return 'vide';
      if (dist(p.p, q.images[0]) <= TOL.point) return 'juste';
      if (dist(p.p, autre[0]) <= 10) return 'sens';
      const e = Math.abs(((cap(q.O, p.p) - R.capImage(q, q.pts[0])) % 360 + 540) % 360 - 180);
      return Math.abs(dist(p.p, q.O) - dist(q.pts[0], q.O)) <= TOL.point ? 'angle' : e <= 3 ? 'distance' : 'faux';
    }
    if (q.genre === 'segment') {
      const s = dernier(l, 'segment'), but = q.images.length === 2 ? q.images : [q.O, q.images[0]], envers = autre.length === 2 ? autre : [q.O, autre[0]];
      return !s ? 'vide' : memes([s.a, s.b], but, TOL.segment) ? 'juste' : memes([s.a, s.b], envers, 10) ? 'sens' : 'faux';
    }
    if (q.genre === 'droite') { const d = dernier(l, 'droite'); return !d ? 'vide' : surLigne(d, q.images) ? 'juste' : surLigne(d, autre) ? 'sens' : 'faux'; }
    if (q.genre === 'cercle') {
      const ronds = l.filter(function (o) { return o.type === 'arc' || o.type === 'cercle'; }), f = ronds[ronds.length - 1];
      if (!f) return 'vide';
      const plein = function (c, r, tc, tr) { return MEP.geo.couverture(ronds.filter(function (o) { return dist(o.centre, c) < tc && Math.abs(o.rayon - r) < tr; }).map(function (o) { return Object.assign({}, o, { centre: c, rayon: r }); }), c, r) >= 355; };
      if (plein(q.images[0], q.rayon, TOL.centre, TOL.rayon)) return 'juste';
      if (!plein(f.centre, f.rayon, 2, 2)) return 'entier';
      return Math.abs(f.rayon - q.rayon) >= TOL.rayon ? 'rayon' : dist(f.centre, autre[0]) < 10 ? 'sens' : 'centre';
    }
    const P = q.nomsImages.map(function (n) { const o = MEP.geo.pointNomme(l, n); return o && o.p; });
    if (!P.some(Boolean)) return 'vide';
    if (!P.every(Boolean)) return 'incomplet';
    if (P.every(function (p, i) { return dist(p, q.images[i]) <= TOL.triangle; })) return 'juste';
    if (P.every(function (p, i) { return dist(p, autre[i]) <= 10; })) return 'sens';
    if (P.every(function (p) { return q.images.some(function (s) { return dist(p, s) <= TOL.triangle; }); }) && espaces(P, 15)) return 'noms';
    return 'faux';
  };

  /* ---------- Textes ---------- */

  const DE = { segment: function (q) { return 'du segment [' + (q.noms.length === 2 ? q.noms.join('') : q.nomO + q.noms[0]) + ']'; }, droite: function (q) { return 'de la droite (' + q.noms.join('') + ')'; }, cercle: function (q) { return 'du cercle de centre ' + q.noms[0]; } };
  const rotation = R.rotation = function (q) { return 'la rotation de centre ' + q.nomO + ', d’angle ' + q.angle + '°'; };
  R.montre = function (sens) { return sens === 'direct' ? 'le sens contraire des aiguilles d’une montre' : 'le sens des aiguilles d’une montre'; };
  R.consigne = function (q) {
    const h = MEP.html, fin = ' par ' + rotation(q) + ', dans le sens indiqué par la flèche.';
    if (q.genre === 'point') return [h('p', {}, 'Place le point ' + q.nomsImages[0] + ', image de ' + q.noms[0] + fin), h('p', {}, 'Seul le dernier point placé compte.')];
    if (q.genre === 'triangle') return [h('p', {}, 'Place les points ' + q.nomsImages[0] + ', ' + q.nomsImages[1] + ' et ' + q.nomsImages[2] + ' pour que le triangle ' + q.nomsImages.join('') + ' soit l’image du triangle ' + q.noms.join('') + fin)];
    return [h('p', {}, 'Trace l’image ' + DE[q.genre](q) + fin), h('p', {}, q.genre === 'cercle' ? 'Trace le cercle en entier.' : 'Seul' + (q.genre === 'droite' ? 'e la dernière droite tracée compte.' : ' le dernier segment tracé compte.'))];
  };
  R.explication = function (q) {
    const O = q.nomO, A = q.noms[0], B = q.nomsImages[0], sens = 'La flèche indique le sens ' + q.sens + ' : c’est ' + R.montre(q.sens) + '.';
    const debut = 'L’image de ' + A + ' est ' + B + ' : ' + O + B + ' = ' + O + A + ' et l’angle ' , l = [sens, MEP.html('p', {}, [debut, MEP.chapeau(A + O + B), ' mesure ' + q.angle + '°.'])];
    if (q.genre === 'cercle') l.push('Une rotation conserve les longueurs : l’image est le cercle de centre ' + B + ', de même rayon.');
    if (q.genre === 'segment') l.push('L’image d’un segment est le segment qui joint les images de ses extrémités.' + (q.noms.length === 1 ? ' Le centre ' + O + ' est sa propre image.' : ''));
    if (q.genre === 'droite') l.push('L’image de la droite passe par les images de deux de ses points.');
    if (q.genre === 'triangle') l.push('On construit de même les images des deux autres sommets.');
    return l.map(function (t) { return typeof t === 'string' ? MEP.html('p', {}, t) : t; });
  };

  /* ---------- Feuille ---------- */

  R.fleche = function (svg, c, sens, r) { // arc fléché, sans centre ni mesure
    const g = MEP.svg('g', { 'pointer-events': 'none' }, svg);
    MEP.dessinerRotation(g, c, pol(c, 30, sens === 'direct' ? -20 : -160), 140, sens, { rayon: r || 34, texte: false }).setAttribute('aria-label', 'Flèche courbe : elle tourne dans ' + R.montre(sens));
    return g;
  };
  R.objets = function (q) {
    const milieu = q.pts.reduce(function (s, p) { return [s[0] + p[0] / q.pts.length, s[1] + p[1] / q.pts.length]; }, [0, 0]);
    const vers = function (p, c) { const d = dist(p, c) < 5 ? -90 : cap(c, p), v = pol([0, 0], 21, d); return rond(v); }, l = [], P = q.pts;
    if (q.genre === 'segment') l.push({ type: 'segment', a: P[0], b: P[1] || q.O });
    if (q.genre === 'droite') l.push({ type: 'droite', a: P[0], b: P[1] });
    if (q.genre === 'cercle') l.push({ type: 'cercle', centre: P[0], rayon: q.rayon });
    if (q.genre === 'triangle') P.forEach(function (p, i) { l.push({ type: 'segment', a: p, b: P[(i + 1) % 3] }); });
    const droite = q.genre === 'droite', n = droite && pol([0, 0], 22, cap(P[0], P[1]) - 90);
    P.forEach(function (p, i) { l.push({ type: 'point', p: p, nom: q.noms[i], lettre: droite ? rond(n) : vers(p, P.length === 3 ? milieu : q.O) }); });
    l.push({ type: 'point', p: q.O, nom: q.nomO, lettre: q.forme === 'aligne' ? rond(pol([0, 0], 22, cap(P[0], P[1]) - 90)) : vers(q.O, milieu) });
    return l;
  };
  // Nom du prochain point : l'un des trois sommets, ou un simple repère sans nom.
  const choisirNom = function (zone, noms) {
    const boite = MEP.html('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;padding:4px', role: 'group', 'aria-label': 'Nom du prochain point' }), tous = noms.slice().concat(['']);
    let pris = [], choisi = tous[0], bloque = false;
    const montrer = function () {
      if (choisi && pris.indexOf(choisi) >= 0) choisi = tous.filter(function (n) { return pris.indexOf(n) < 0; })[0];
      noms.length = 0;
      if (choisi) noms.push(choisi);
      boutons.forEach(function (b, i) {
        const n = tous[i], place = !!n && pris.indexOf(n) >= 0;
        b.textContent = (n === choisi ? '▶ ' : '') + (n || 'repère sans nom') + (place ? ' ✓' : '');
        b.style.fontWeight = n === choisi ? 'bold' : 'normal';
        b.style.border = n === choisi ? '3px solid #1f4e79' : '1px solid #5a6b7a';
        b.setAttribute('aria-pressed', String(n === choisi));
        b.disabled = place || bloque;
      });
    };
    const boutons = tous.map(function (n) {
      const b = MEP.html('button', { type: 'button', 'data-nom': n || 'repere', style: 'min-width:64px;min-height:44px;margin:3px;font-size:18px' });
      b.addEventListener('click', function () { if (!bloque) { choisi = n; montrer(); } });
      return b;
    });
    boite.append(MEP.html('span', { style: 'margin-right:6px' }, 'Prochain point :'));
    boutons.forEach(function (b) { boite.append(b); });
    zone.append(boite);
    montrer();
    return { changer: function (lu) { pris = lu.objets.filter(function (o) { return o.type === 'point' && o.nom; }).map(function (o) { return o.nom; }); montrer(); }, bloquer: function () { bloque = true; boite.style.display = 'none'; } };
  };

  /* ---------- Correction animée ---------- */

  // Rapporteur : centre en O, un zéro sur [OA)
  R.poseRapporteur = function (q, p) { return { x: q.O[0], y: q.O[1], rotation: MEP.normaliser(cap(q.O, p) + (q.sens === 'direct' ? 0 : 180)) }; };
  const arc = function (c, p) { return { type: 'arc', centre: c, rayon: dist(c, p), depart: MEP.normaliser(cap(c, p) - 13), balayage: 26 }; };
  const compas = function (c, p) { return { x: c[0], y: c[1], rotation: MEP.normaliser(cap(c, p)), ecart: dist(c, p) }; };
  R.etapes = function (q, seul) {
    const O = q.O, n = q.nomO;
    let l = [];
    q.pts.forEach(function (p, i) {
      const a = q.noms[i], s = q.nomsImages[i], P = q.images[i], point = { type: 'point', p: P, nom: s };
      if (seul) l.push({ texte: 'Pointe en ' + n + ', on écarte le compas jusqu’à ' + a + ' et on trace un arc.', instruments: { compas: compas(O, P) }, objets: [arc(O, P)] },
        { texte: 'Avec le même écartement, pointe en ' + a + ', on coupe cet arc du côté indiqué par la flèche : c’est ' + s + '. Le triangle ' + n + a + s + ' est équilatéral.', instruments: { compas: compas(p, P) }, objets: [arc(p, P), point] });
      else l.push({ texte: 'Le centre du rapporteur est en ' + n + ', un zéro sur [' + n + a + '). On compte ' + q.angle + '° dans le sens de la flèche.', cacher: ['compas'], instruments: { rapporteur: R.poseRapporteur(q, p) }, objets: [{ type: 'demi-droite', a: O, b: pol(O, 100, R.capImage(q, p)) }] },
        { texte: 'Pointe en ' + n + ', on écarte le compas jusqu’à ' + a + ', puis on coupe la demi-droite : c’est ' + s + '.', instruments: { compas: compas(O, P) }, objets: [arc(O, P), point] });
    });
    const I = q.images;
    if (q.genre === 'segment') l.push({ texte: 'On trace le segment image.', objets: [{ type: 'segment', a: I[0], b: I[1] || O }] });
    if (q.genre === 'droite') l.push({ texte: 'On trace la droite (' + q.nomsImages.join('') + ').', objets: [{ type: 'droite', a: I[0], b: I[1] }] });
    if (q.genre === 'cercle') l.push({ texte: 'On trace le cercle de centre ' + q.nomsImages[0] + ', de même rayon que le cercle de centre ' + q.noms[0] + '.', instruments: { compas: { x: I[0][0], y: I[0][1], rotation: 0, ecart: q.rayon } }, objets: [{ type: 'arc', centre: I[0], rayon: q.rayon, depart: 0, balayage: 360 }] });
    if (q.genre === 'triangle') l.push({ texte: 'Le triangle ' + q.nomsImages.join('') + ' est l’image du triangle ' + q.noms.join('') + '.', objets: [{ type: 'libre', points: I.concat([I[0]]) }] });
    return l;
  };

  /* ---------- Exercice ---------- */

  const VIDES = { point: 'Il faut placer le point !', segment: 'Il faut tracer un segment !', droite: 'Il faut tracer une droite !', cercle: 'Il faut tracer un cercle !', triangle: 'Il faut placer les trois points !' };
  R.REMARQUES = { vide: function (q) { return VIDES[q.genre]; }, entier: 'Le cercle doit être tracé entièrement !', incomplet: 'Il manque au moins un des trois points !' };
  R.MESSAGES = { sens: 'Tu n’as pas tourné dans le sens de la flèche !', rayon: 'Ce cercle n’a pas le bon rayon !', centre: 'Le rayon est bon, mais pas le centre du cercle !', noms: 'Tu as échangé les noms des points !', faux: 'Faux !' };
  R.construire = function (seul, exo) { // seul : au compas, sans rapporteur (60°)
    const moi = Object.assign({
      questions: 5, essais: 2,
      modules: ['nombres', 'instruments', 'transformations', 'exercices/communs/2G5s3rotations'], styles: ['instruments', 'transformations'],
      saisie: [],
      seul: seul,
      remarques: { vide: function (q) { return VIDES[q.genre]; } },
      messages: { sens: 'Tu n’as pas tourné dans le sens de la flèche !', faux: 'Faux !' },
      verifier: R.verifier,
      solution: function () { return undefined; },
      explication: R.explication,
      consigne: R.consigne,
      etapes: function (q) { return R.etapes(q, seul); },
      figure: function (q, zone) {
        const noms = q.genre === 'triangle' ? q.nomsImages.slice() : [];
        let choix = null;
        const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'compas'].concat(seul ? [] : ['rapporteur']), modes: ({ point: ['point'], segment: ['segment', 'point'], droite: ['droite', 'point'], cercle: ['point'], triangle: ['point'] }[q.genre]).concat(seul ? [] : ['demi-droite']),
          objets: R.objets(q), noms: noms, changement: function (lu) { if (choix) choix.changer(lu); } });
        const loupe = zone.querySelector('.plan-loupe'), couche = R.fleche(null, FLECHE, q.sens);
        loupe.parentNode.insertBefore(couche, loupe);
        if (q.genre === 'triangle') choix = choisirNom(zone, noms);
        const fin = function () { if (choix) choix.bloquer(); };
        return { lire: function () { return plan.lire(); }, corriger: function () { fin(); plan.animer(moi.etapes(q)); }, bloquer: function () { fin(); plan.bloquer(); } };
      },
      regles: function (zone) {
        zone.append(MEP.html('p', {}, 'Touche un instrument pour le montrer, puis fais-le glisser. La poignée ronde le fait tourner ; les boutons le règlent degré par degré.'),
          MEP.html('p', {}, 'Le crayon s’accroche aux croisements' + (seul ? '.' : ' et aux graduations du rapporteur. Pour garder la direction de l’angle, trace une demi-droite depuis le centre.')));
      }
    }, exo);
    return moi;
  };

  /* ---------- Aides : une autre figure ---------- */

  R.puces = function (zone, l) { zone.append(MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, t); }))); };
  R.aideSens = function (zone) {
    const s = MEP.svg('svg', { viewBox: '0 0 420 130', 'class': 'schema', role: 'img', 'aria-label': 'Deux flèches courbes : le sens direct tourne à gauche par le haut, le sens indirect tourne à droite par le haut' }, zone);
    [['direct', 105], ['indirect', 315]].forEach(function (c) { R.fleche(s, [c[1], 74], c[0], 44); const t = MEP.svg('text', { x: c[1], y: 112, 'text-anchor': 'middle', 'font-size': 18 }, s); t.textContent = 'sens ' + c[0]; });
    R.puces(zone, ['Sens direct : le contraire du sens des aiguilles d’une montre.', 'Sens indirect : le sens des aiguilles d’une montre.']);
  };
  // F est l'image de E par la rotation de centre I
  R.aidePoint = function (zone, angle, seul) {
    const s = MEP.svg('svg', { viewBox: '0 0 420 230', 'class': 'schema', role: 'img', 'aria-label': 'F est l’image de E par la rotation de centre I, d’angle ' + angle + ' degrés, dans le sens direct' }, zone), I = [130, 190], E = [290, 170], t = ['rotation', I, angle, 'direct'], F = MEP.image(E, t);
    MEP.tracerFormes(s, [['demi-droite', I, E], ['demi-droite', I, F]].map(function (d) { return ['segment', d[1], pol(I, 185, cap(I, d[2]))]; }));
    MEP.dessinerRotation(s, I, E, angle, 'direct', { rayon: 56, texte: angle + '°' });
    const u = cap(I, F), trait = function (c, d) { const a = pol(c, dist(I, E), d - 12), b = pol(c, dist(I, E), d + 12), r = dist(I, E); MEP.svg('path', { d: 'M' + a.join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + b.join(' '), fill: 'none', stroke: '#a81414', 'stroke-width': 2.5 }, s); };
    trait(I, u); trait(I, cap(I, E));
    if (seul) trait(E, cap(E, F));
    MEP.tracerFormes(s, [['point', I, 'I', [-18, 6]], ['point', E, 'E', [12, 22]], ['point', F, 'F', [24, 0]]]);
    R.puces(zone, seul ? ['F est l’image de E par la rotation de centre I, d’angle 60°, dans le sens direct : le triangle IEF est équilatéral.', 'Pointe en I, écarte le compas jusqu’à E et trace un arc.', 'Avec le même écartement, pointe en E et coupe cet arc, du côté indiqué par la flèche : c’est F.']
      : ['F est l’image de E par la rotation de centre I, d’angle ' + angle + '°, dans le sens direct : IF = IE et l’angle EIF mesure ' + angle + '°.', 'Pose le centre du rapporteur sur I, un zéro sur [IE), et compte ' + angle + '° dans le bon sens.', 'Reporte la longueur IE au compas : pointe en I.']);
  };
  R.aideFigures = function (zone, l) {
    R.puces(zone, l.map(function (n) { return { segment: 'Image d’un segment : construis les images de ses deux extrémités, puis joins-les. Le centre de la rotation est sa propre image.', droite: 'Image d’une droite : construis les images de deux de ses points, puis trace la droite.',
      cercle: 'Image d’un cercle : construis l’image de son centre, puis trace le cercle de même rayon.', triangle: 'Image d’un triangle : construis les images des trois sommets. Choisis le nom du prochain point sous la feuille.' }[n]; }));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
