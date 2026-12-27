/*
 * exercices/communs/6G5construire.js — construire des symétriques avec les instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À appeler dans une fonction : MEP.geo n'existe qu'une fois instruments.js chargé.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g5 = MEP.g5, L = 720, H = 420, TOL = 5, PRESQUE = 10; // 5 unités : moins de 2 mm sur la feuille

  /* ---------- Tirages ---------- */

  const autour = function (m, d, cap) { return g5.arrondi(MEP.polaire(m[0], m[1], d, cap)); };
  // Points repères de l'axe pour le compas seul : les arcs doivent bien se croiser.
  const croisent = function (r, S) {
    const u = g5.angle(r[0], S, r[1]);
    return u >= 35 && u <= 145 && r.every(function (p) { return g5.dist(p, S) <= 320 && g5.dist(p, S) >= 45; });
  };
  // n points et leurs symétriques, entiers dans la feuille. Q1 : axe vertical ; Q2 : horizontal ; Q3 : oblique ; Q4 et suivantes : d'autres axes en plus.
  g5.tirerConstruction = function (numero, alea, n, seul) {
    for (;;) {
      const q = { noms: alea.lettres(n === 1 ? 2 : numero < 4 ? 3 : 6), cible: 0 }, m = [alea.entier(280, 440), alea.entier(190, 230)];
      const cap = numero === 1 ? 90 : numero === 2 ? 0 : alea.un([alea.entier(25, 65), alea.entier(115, 155)]);
      const l = { a: m, b: autour(m, 100, cap) }, cote = alea.signe();
      q.axes = [l];
      if (n === 1 && numero === 5) q.axes.unshift({ a: m, b: autour(m, 100, 180 - cap) });
      if (numero > 3) q.axes.unshift({ a: m, b: [m[0], m[1] + 100] });
      q.cible = q.axes.length - 1;
      q.axes.forEach(function (d, i) { d.nom = g5.AXES[i]; });
      q.points = [];
      while (q.points.length < n) { // le long de l'axe, puis à une distance entière en millimètres
        const pied = n === 1 && numero > 2 ? m : autour(m, alea.entier(-170, 170), cap), c = n === 3 && numero > 3 ? alea.signe() : cote;
        q.points.push(autour(pied, 3 * alea.entier(n === 1 ? 18 : 12, n === 1 ? 40 : 55), cap + 90 * c));
      }
      q.images = q.points.map(function (p) { return g5.arrondi(g5.sym(p, l)); });
      q.nomsImages = n === 1 ? [q.noms.pop()] : numero < 4 ? q.noms.map(function (x) { return x + '’'; }) : q.noms.splice(3);
      const tous = q.points.concat(q.images);
      if (!tous.every(function (p) { return g5.dedans(p, 48, L, H); }) || !g5.ecartes(tous, 45)) continue;
      if (n === 3 && g5.hauteur(q.points) < 45) continue;
      if (n === 3 && g5.ecartes(q.points, 240)) continue;
      // Les symétriques par rapport aux autres axes restent loin des bonnes places.
      if (q.axes.some(function (d, i) { return i !== q.cible && q.points.some(function (p, k) { return g5.dist(g5.sym(p, d), q.images[k]) < 30 || g5.loin(p, d) < 12; }); })) continue;
      if (seul) {
        q.nomsReperes = alea.parmi(2, 'JKPSUV'.split('').filter(function (x) { return q.noms.concat(q.nomsImages).join('').indexOf(x) < 0; }));
        q.reperes = [autour(m, -alea.entier(45, 170), cap), autour(m, alea.entier(45, 170), cap)];
        if (!q.reperes.every(function (p) { return g5.dedans(p, 48, L, H); }) || !g5.ecartes(tous.concat(q.reperes), 40)) continue;
        if (!q.images.every(function (S) { return croisent(q.reperes, S); })) continue;
      }
      return q;
    }
  };

  /* ---------- Vérification ---------- */

  // Un point : { A, S, axes, cible } pour g5.erreur
  const cas = function (q, i) { return { A: q.points[i], S: q.images[i], axes: q.axes, cible: q.cible }; };
  g5.verifierConstruction = function (q, r) {
    if (!r || !r.gestes) return 'vide';
    let pts = r.objets.filter(function (o) { return o.type === 'point'; });
    if (!pts.length) return 'aucun';
    const n = q.points.length;
    if (n === 1) {
      if (pts.length > 1) pts = pts.filter(function (o) { return g5.loin(o.p, q.axes[q.cible]) > TOL; }); // points marqués sur l'axe pour s'aider
      if (pts.length !== 1) return 'trop';
      const d = g5.dist(pts[0].p, q.images[0]);
      return d <= TOL ? 'juste' : d <= PRESQUE ? 'precision' : g5.erreur(pts[0].p, cas(q, 0), TOL);
    }
    const p = q.nomsImages.map(function (x) { const o = pts.filter(function (t) { return t.nom === x; })[0]; return o ? o.p : null; });
    if (p.some(function (x) { return !x; })) return 'incomplet';
    return g5.jugerTriangle(p, q, TOL, PRESQUE);
  };
  g5.manquants = function (q, r) { return q.nomsImages.filter(function (x) { return !r.objets.some(function (o) { return o.type === 'point' && o.nom === x; }); }); };

  /* ---------- Feuille de départ ---------- */

  g5.objetsConstruction = function (q) {
    const pts = q.points.map(function (p, i) { return { p: p, nom: q.noms[i] }; }).concat((q.reperes || []).map(function (p, i) { return { p: p, nom: q.nomsReperes[i] }; }));
    const cotes = q.points.length === 3 ? [[0, 1], [1, 2], [2, 0]].map(function (c) { return [q.points[c[0]], q.points[c[1]]]; }) : [];
    const n = g5.noms({ points: pts, droites: q.axes, traits: cotes, reserves: q.images.reduce(function (l, p) { return l.concat([p, [p[0] + 12, p[1] - 14]]); }, []) });
    const ecart = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; };
    return (cotes.length ? [{ type: 'libre', points: q.points.concat([q.points[0]]) }] : [])
      .concat(q.axes.map(function (d, i) { return { type: 'droite', a: d.a, b: d.b, nom: d.nom, lettre: ecart(n.droites[i], MEP.geo.milieu(d.a, d.b)) }; }),
        pts.map(function (p, i) { return { type: 'point', p: p.p, nom: p.nom, lettre: ecart(n.points[i], p.p) }; }));
  };

  /* ---------- Correction animée ---------- */

  const pose = function (c, vers) { return { x: c[0], y: c[1], rotation: MEP.normaliser(MEP.direction(c, vers)) }; };
  g5.poseEquerre = function (A, M) { return { x: M[0], y: M[1], rotation: MEP.normaliser(MEP.direction(M, A) + 90) }; };
  const compas = function (c, p, ecart) { return Object.assign(pose(c, p), { ecart: ecart || g5.dist(c, p) }); };
  const arc = function (c, p) { return { type: 'arc', centre: c, rayon: g5.dist(c, p), depart: MEP.direction(c, p) - 14, balayage: 28 }; };
  const cm = g5.cm = function (d) { const mm = Math.round(d / 3); return (Math.abs(mm * 3 - d) < 0.2 ? '' : 'environ ') + MEP.decimal(mm, 1).texte() + ' cm'; };
  g5.etapesConstruction = function (q, methode) {
    const axe = q.axes[q.cible];
    return q.points.reduce(function (l, A, i) {
      const S = q.images[i], M = g5.pied(A, axe), a = q.noms[i], s = q.nomsImages[i], point = { type: 'point', p: S, nom: s }, G = q.images[0].map(function (v, k) { return (v + q.images[q.images.length - 1][k] + q.images[Math.floor(q.images.length / 2)][k]) / 3; });
      if (q.images.length > 1) point.lettre = g5.arrondi(MEP.polaire(0, 0, 24, MEP.direction(G, S)));
      if (methode === 'seul') return l.concat(q.reperes.map(function (P, k) {
        const p = q.nomsReperes[k];
        return { texte: 'Pointe en ' + p + ', on écarte le compas jusqu’à ' + a + ', et on trace un arc de l’autre côté de l’axe.' + (k ? ' Les deux arcs se coupent en ' + s + '.' : ''), instruments: { compas: compas(P, S) }, objets: [arc(P, S)].concat(k ? [point] : []) };
      }));
      const perp = { texte: 'Avec l’équerre, on trace la perpendiculaire à ' + axe.nom + ' qui passe par ' + a + '.', cacher: ['regle', 'compas'], instruments: { equerre: g5.poseEquerre(A, M) }, objets: [{ type: 'droite', a: M, b: A, bord: 'equerre' }] };
      return l.concat([perp], methode === 'compas' ? [
        { texte: 'Pointe au croisement avec l’axe, on écarte le compas jusqu’à ' + a + '.', instruments: { compas: compas(M, A) } },
        { texte: 'Avec le même écartement, on coupe la perpendiculaire de l’autre côté de l’axe : c’est ' + s + '.', instruments: { compas: compas(M, S) }, objets: [arc(M, S), point] }
      ] : [
        { texte: 'Avec la règle, on mesure la distance de ' + a + ' à l’axe : ' + cm(g5.dist(A, M)) + '.', instruments: { regle: pose(A, M) } },
        { texte: 'On place ' + s + ' sur la perpendiculaire, à la même distance de l’axe, de l’autre côté.', instruments: { regle: pose(M, S) }, objets: [point] }
      ]);
    }, []).concat(q.points.length === 3 ? [{ texte: 'Le triangle ' + q.nomsImages.join('') + ' est le symétrique du triangle ' + q.noms.join('') + '.', objets: [{ type: 'libre', points: q.images.concat([q.images[0]]) }] }] : []);
  };

  /* ---------- Choisir le nom du prochain point ---------- */

  // noms : la liste donnée au plan ; la réordonner change le nom du prochain point placé.
  const choisirNom = function (zone, noms) {
    const ordre = noms.slice(), boite = MEP.html('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;padding:4px', role: 'group', 'aria-label': 'Nom du prochain point' });
    let pris = [], bloque = false;
    const boutons = ordre.map(function (n) {
      const b = MEP.html('button', { type: 'button', 'data-nom': n, style: 'min-width:64px;margin:3px;font-size:18px' }, n);
      b.addEventListener('click', function () { if (bloque) return; noms.splice(noms.indexOf(n), 1); noms.unshift(n); montrer(); });
      return b;
    });
    const montrer = function () {
      const suivant = noms.filter(function (n) { return pris.indexOf(n) < 0; })[0];
      boutons.forEach(function (b, i) {
        const n = ordre[i], place = pris.indexOf(n) >= 0;
        b.textContent = (n === suivant ? '▶ ' : '') + n + (place ? ' ✓' : '');
        b.style.fontWeight = n === suivant ? 'bold' : 'normal';
        b.style.border = n === suivant ? '3px solid #1f4e79' : '1px solid #5a6b7a';
        b.setAttribute('aria-pressed', String(n === suivant));
        b.disabled = place || bloque;
      });
    };
    boite.append(MEP.html('span', { style: 'margin-right:6px' }, 'Prochain point :'));
    boutons.forEach(function (b) { boite.append(b); });
    zone.append(boite);
    montrer();
    return { changer: function (lu) { pris = lu.objets.filter(function (o) { return o.type === 'point'; }).map(function (o) { return o.nom; }); montrer(); }, bloquer: function () { bloque = true; boite.style.display = 'none'; } };
  };

  /* ---------- Exercice complet ---------- */

  const OUTILS = { regle: ['crayon', 'gomme', 'regle', 'equerre'], compas: ['crayon', 'gomme', 'equerre', 'compas'], seul: ['crayon', 'gomme', 'compas'] };
  const AVEC = g5.AVEC = { regle: 'de la règle et de l’équerre', compas: 'de l’équerre et du compas', seul: 'du compas seul' };
  g5.construire = function (methode, n, exo) {
    const moi = Object.assign({
      questions: 5,
      essais: 2,
      modules: ['nombres', 'instruments', 'exercices/communs/6G5', 'exercices/communs/6G5construire'],
      styles: ['instruments'],
      saisie: [],
      methode: methode,
      tirer: function (numero, alea) { return g5.tirerConstruction(numero, alea, n, methode === 'seul'); },
      verifier: g5.verifierConstruction,
      remarques: Object.assign({ vide: n === 1 ? 'Il faut placer un point !' : 'Il faut placer les trois points !', aucun: 'Je ne vois aucun point : choisis « Point » avec le crayon et marque ta réponse !' },
        n === 1 ? { trop: 'Il y a trop de points : efface ceux qui ne servent pas !' } : { incomplet: function (q, r) { const m = g5.manquants(q, r); return 'Je ne vois pas ' + (m.length > 1 ? 'les points ' : 'le point ') + g5.liste(m) + ' !'; } }),
      messages: Object.assign({ precision: n === 1 ? 'Presque ! Ton point n’est pas assez précis.' : 'Presque ! Tes points ne sont pas assez précis.' }, n === 1 ? g5.MESSAGES : g5.MESSAGES_TRIANGLE),
      solution: function () { return undefined; },
      explication: function (q) {
        return n === 1 ? g5.expliquer({ noms: [q.noms[0], q.nomsImages[0]], axes: q.axes, cible: q.cible }) : g5.expliquerTriangle(q);
      },
      consigne: function (q) {
        const h = MEP.html, d = q.axes[q.cible].nom, reperes = q.reperes ? 'Les points ' + q.nomsReperes.join(' et ') + ' sont sur ' + d + '.' : '';
        const texte = n === 1 ? 'Le point ' + q.nomsImages[0] + ' est le symétrique du point ' + q.noms[0] + ' par rapport à l’axe ' + d + ' : place-le avec précision en te servant ' + AVEC[methode] + '.'
          : 'Place les points ' + g5.liste(q.nomsImages) + ', images respectives des points ' + g5.liste(q.noms) + ', afin d’obtenir le symétrique du triangle ' + q.noms.join('') + ' par rapport à la droite ' + d + '. Sers-toi ' + AVEC[methode] + '.';
        return [h('p', {}, texte)].concat(reperes ? [h('p', {}, reperes)] : []);
      },
      etapes: function (q) { return g5.etapesConstruction(q, methode); },
      figure: function (q, zone) {
        const noms = q.nomsImages.slice();
        let choix = null;
        const plan = MEP.creerPlan(zone, { outils: OUTILS[methode], modes: methode === 'seul' ? ['point'] : ['point', 'droite'], objets: g5.objetsConstruction(q), noms: noms, changement: function (lu) { if (choix) choix.changer(lu); } });
        if (n > 1) choix = choisirNom(zone, noms);
        return { lire: function () { return plan.lire(); }, corriger: function () { if (choix) choix.bloquer(); plan.animer(moi.etapes(q)); }, bloquer: function () { if (choix) choix.bloquer(); plan.bloquer(); } };
      },
      regles: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Touche un instrument pour le montrer, puis fais-le glisser. La poignée ronde le fait tourner ; les boutons le règlent degré par degré.'),
          h('p', {}, 'Le crayon s’accroche au bord des instruments et aux croisements. Marque ta réponse en mode « Point ».'));
        if (n > 1) zone.append(h('p', {}, 'Tu peux placer les trois points dans l’ordre que tu veux : choisis d’abord le nom du prochain point, sous la feuille.'));
      },
      aide: function (zone) { g5.aideConstruction(zone, methode, n); }
    }, exo);
    return moi;
  };

  /* ---------- Aide : une autre figure, étape par étape ---------- */

  g5.aideConstruction = function (zone, methode, n) {
    const s = MEP.svg, A = [55, 45], M = [100, 82.5], S = [145, 120], u = [-0.64, 0.768], J = [M[0] - 62 * u[0], M[1] - 62 * u[1]], K = [M[0] + 62 * u[0], M[1] + 62 * u[1]];
    const nb = methode === 'seul' ? 2 : 3, svg = s('svg', { viewBox: '0 0 ' + 200 * nb + ' 165', 'class': 'schema', role: 'img', 'aria-label': 'Construction du point F, symétrique du point E par rapport à l’axe (m), en ' + nb + ' étapes' }, zone);
    const equerre = function (g) { const c = MEP.direction(M, A) + 90, p = [[0, 0], [38, 0], [0, -72]].map(function (v) { const a = c * Math.PI / 180; return [M[0] + v[0] * Math.cos(a) - v[1] * Math.sin(a), M[1] + v[0] * Math.sin(a) + v[1] * Math.cos(a)]; }); s('path', { 'class': 'corps', d: 'M' + p.map(function (v) { return v.join(' '); }).join('L') + 'Z' }, g); };
    const rond = function (g, c, p, demi) { const d = MEP.direction(c, p), r = g5.dist(c, p), a = MEP.polaire(c[0], c[1], r, d - demi), b = MEP.polaire(c[0], c[1], r, d + demi); s('path', { d: 'M' + a.join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + b.join(' '), fill: 'none', stroke: '#a81414', 'stroke-width': 2.5 }, g); };
    const tirets = function (g, a, b) { MEP.trait(a, b, g).setAttribute('style', 'stroke-dasharray:5 4'); };
    for (let i = 0; i < nb; i++) {
      const g = s('g', { transform: 'translate(' + 200 * i + ' 0)' }, svg), fin = i === nb - 1;
      s('text', { x: 6, y: 18, 'font-size': 16, 'font-weight': 'bold' }, g, (i + 1) + '.');
      if (methode !== 'seul' && i === 0) equerre(g);
      MEP.trait([M[0] - 80 * u[0], M[1] - 80 * u[1]], [M[0] + 80 * u[0], M[1] + 80 * u[1]], g);
      MEP.lettre(170, 34, '(m)', g);
      MEP.croix(A[0], A[1], g); MEP.lettre(A[0] - 16, A[1] - 4, 'E', g);
      if (methode === 'seul') {
        MEP.croix(J[0], J[1], g); MEP.lettre(J[0] - 18, J[1] - 4, 'G', g); MEP.croix(K[0], K[1], g); MEP.lettre(K[0] - 18, K[1] - 4, 'H', g);
        tirets(g, i ? K : J, A); tirets(g, i ? K : J, S);
        rond(g, J, S, 16);
        if (i) rond(g, K, S, 16);
      } else {
        MEP.trait([A[0] - 24, A[1] - 20], [S[0] + 24, S[1] + 20], g);
        if (i === 1 && methode === 'compas') rond(g, M, A, 16);
        if (i === 2 && methode === 'compas') rond(g, M, S, 16);
        if (i && methode === 'regle') (i === 1 ? [A] : [A, S]).forEach(function (p) { s('text', { 'class': 'lettre', x: (M[0] + p[0]) / 2 + 30, y: (M[1] + p[1]) / 2 - 12, style: 'font-size:14px' }, g, '2,6 cm'); });
      }
      if (fin) { MEP.croix(S[0], S[1], g); MEP.lettre(S[0] + 22, S[1] - 16, 'F', g); }
    }
    g5.puces(zone, {
      regle: ['Pose l’équerre : un côté de l’angle droit sur l’axe, l’autre qui passe par le point. Trace la perpendiculaire.', 'Mesure avec la règle la distance entre le point et l’axe. Ici, 2,6 cm.', 'Reporte cette distance de l’autre côté de l’axe, sur la perpendiculaire.'],
      compas: ['Pose l’équerre : un côté de l’angle droit sur l’axe, l’autre qui passe par le point. Trace la perpendiculaire.', 'Pointe le compas là où la perpendiculaire coupe l’axe et écarte-le jusqu’au point.', 'Garde cet écartement : coupe la perpendiculaire de l’autre côté de l’axe.'],
      seul: ['Pointe le compas sur un point de l’axe, ici G, et écarte-le jusqu’au point E. Trace un arc de l’autre côté de l’axe.', 'Recommence avec un autre point de l’axe, ici H. Le symétrique est au croisement des deux arcs.']
    }[methode], 'ol');
    if (n > 1) zone.append(MEP.html('p', {}, 'Fais-le pour chaque sommet : on peut commencer par n’importe lequel. Attention au nom de chaque image !'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
