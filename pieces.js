/*
 * pieces.js — pièces à déplacer, tourner et retourner : quadrillage, tangram
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// saisie : { type: 'pieces', colonnes: 12, lignes: 8, pas: 40, pieces: { f1: { … }, f2: { … } }, … }   (champ à placer : pieces)
//   pieces     { nom: { dessin, prise, depart, etiquette } }
//                dessin   fonction(groupe, pas) : dessin autour de (0, 0), point qui se pose et centre de rotation ; ou contour: [[x, y], …]
//                prise    [x, y, largeur, hauteur], en carreaux : ce que le doigt attrape (inutile avec contour)
//                depart   'x;y;tour;miroir' dans la réserve, à droite du plan (x supérieur à colonnes) ou dessous (y supérieur à lignes)
//   aimant     'noeuds' (nœuds du quadrillage) ou 'sommets' (sommets de la silhouette et des autres pièces)
//   droite, dessous   place de la réserve, en carreaux     papier  'carreaux' ou 'blanc'     fond  MEP.formes([…]), module quadrillage
//   boutons    parmi 'gauche', 'droite' (45° ; demiTour: 90 pour 90°), 'retourner' (gauche-droite), 'basculer' (haut-bas) ; [] : aucun
//   une        true : une seule pièce à la fois sur le plan     silhouette   contours à recouvrir (MEP.tangram.figure)
// Réponse : { f1: '5;3;2;0', f2: '' } : x, y, huitièmes de tour dans le sens des aiguilles d'une montre, 1 si la pièce est retournée.
// MEP.symetriquePose('5;3;2;0', MEP.ecrireDroite(a, b)) ; MEP.poseCentree(centre, prise, tour, miroir) ; MEP.tangram.figure(nom, …), MEP.tangram.analyser(figure, reponse).
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};

  /* ---------- Poses (sans affichage) ---------- */

  const huit = function (n) { return (n % 8 + 8) % 8; };
  const lirePose = MEP.lirePose = function (t) { if (!t) return null; const v = t.split(';').map(Number); return { x: v[0], y: v[1], tour: v[2], miroir: v[3] }; };
  const arrondir = function (v) { return Math.round(v * 1000) / 1000 || 0; };
  const ecrirePose = MEP.ecrirePose = function (p) { return [arrondir(p.x), arrondir(p.y), huit(p.tour), p.miroir ? 1 : 0].join(';'); };
  // Point d'une pièce posée : miroir, puis rotation, puis déplacement.
  const poserPoint = function (p, v) {
    const a = p.tour * Math.PI / 4, c = Math.cos(a), s = Math.sin(a), x = p.miroir ? -v[0] : v[0];
    return [p.x + c * x - s * v[1], p.y + s * x + c * v[1]];
  };
  // Pose qui met le milieu de la prise en c : pour ranger dans la réserve des pièces tournées.
  MEP.poseCentree = function (c, prise, tour, miroir) {
    const m = poserPoint({ x: 0, y: 0, tour: tour, miroir: miroir }, [prise[0] + prise[2] / 2, prise[1] + prise[3] / 2]);
    return ecrirePose({ x: c[0] - m[0], y: c[1] - m[1], tour: tour, miroir: miroir });
  };
  // Symétrique d'une pièce ; l'axe est vertical, horizontal ou à 45°.
  MEP.symetriquePose = function (texte, droite) {
    const p = lirePose(texte), d = droite.split(':').map(Number), q = MEP.symetrique([p.x, p.y], droite), angle = Math.atan2(d[0], -d[1]) / Math.PI * 4;
    return ecrirePose({ x: q[0], y: q[1], tour: Math.round(2 * angle) + 4 - p.tour, miroir: 1 - p.miroir });
  };

  /* ---------- Tangram : pièces, silhouettes, vérification ---------- */

  // L'unité est le côté du petit triangle. Aire totale : 8. Chaque pièce tourne autour de son centre de gravité.
  const centrer = function (s) {
    const c = [0, 1].map(function (i) { return s.reduce(function (t, p) { return t + p[i]; }, 0) / s.length; });
    return s.map(function (p) { return [p[0] - c[0], p[1] - c[1]]; });
  };
  const GRAND = [[0, 0], [2, 0], [0, 2]], PETIT = [[0, 0], [1, 0], [0, 1]];
  const PIECES = { g1: centrer(GRAND), g2: centrer(GRAND), moyen: centrer([[0, 0], [2, 0], [1, 1]]), p1: centrer(PETIT), p2: centrer(PETIT),
    carre: centrer([[0, 0], [1, 0], [1, 1], [0, 1]]), para: centrer([[0, 0], [1, 0], [2, 1], [1, 1]]) };
  const NOMS = { g1: 'grand triangle', g2: 'autre grand triangle', moyen: 'triangle moyen', p1: 'petit triangle', p2: 'autre petit triangle', carre: 'carré', para: 'parallélogramme' };
  // Silhouettes : # case entière ; a b c d moitié gardée (haut gauche, haut droite, bas gauche, bas droite). Puis une solution parmi d'autres.
  const FIGURES = {
    carre: ['un carré', '.dc. d##c b##a .ba.', '2.667;2.667;0;0 1.333;2.667;2;0 2;0.667;4;0 0.667;1.667;4;0 2.333;1.667;6;0 1.5;1.5;0;0 3;1.5;0;0', 1],
    rectangle: ['un rectangle', '#### ####', '0.667;0.667;0;0 3.333;0.667;2;0 2;0.667;4;0 0.667;1.667;4;0 2.333;1.667;6;0 1.5;1.5;0;0 3;1.5;0;0'],
    triangle: ['un triangle rectangle', 'c... #c.. ##c. ###c', '0.667;2.667;0;0 0.667;1.333;6;0 2;2.667;4;0 0.667;3.667;4;0 2.333;3.667;6;0 1.5;3.5;0;0 3;3.5;0;0'],
    fleche: ['une flèche', '.dc. d##c .##. .##.', '1.667;2.667;0;0 2.333;3.333;4;0 2;0.667;4;0 0.667;1.667;4;0 2.333;1.667;6;0 1.5;1.5;0;0 3;1.5;0;0'],
    voilier: ['un voilier', '..dc. .d##c b###a', '2.333;1.333;4;0 3.667;1.333;6;0 1;2.333;0;0 3.333;2.333;0;0 1.667;2.667;4;0 2.5;2.5;0;0 4;2.5;0;1'],
    poisson: ['un poisson', '.dc.. d##cd b##ab', '1.333;1.333;4;0 2.667;1.333;6;0 4.667;2;2;0 2.333;2.333;0;0 0.667;2.333;2;0 1.5;2.5;0;0 3;2.5;0;1'],
    fusee: ['une fusée', '.dc. .##. .##. d##c', '1.667;1.667;0;0 1.333;3.333;4;0 2;0.667;4;0 2.667;1.667;4;0 2.333;3.667;6;0 2.5;2.5;0;0 3;3.5;0;0'],
    marmite: ['une marmite', 'c..d #### b##a', '3.333;1.333;4;0 0.667;1.333;6;0 2;1.333;0;0 2.333;2.333;0;0 0.667;2.333;2;0 1.5;2.5;0;0 3;2.5;0;1'],
    sablier: ['un sablier', 'b##a .ba. .dc. d##c', '2.667;0.667;0;0 1.333;0.667;2;0 2;2.667;4;0 0.667;3.667;4;0 2.333;3.667;6;0 1.5;3.5;0;0 3;3.5;0;0'],
    pont: ['un pont', 'd####c #a..b#', '1.667;0.667;0;0 4.333;0.667;2;0 3;0.667;4;0 0.667;0.667;4;0 5.333;1.667;6;0 0.5;1.5;0;0 5.5;1;2;1']
  };
  const COINS = { hg: [0, 0], hd: [1, 0], bd: [1, 1], bg: [0, 1] }, MOITIES = { a: 'hg hd bg', b: 'hg hd bd', c: 'hg bd bg', d: 'hd bd bg' };
  const triangles = function (rangs) {
    const l = [];
    rangs.split(' ').forEach(function (r, y) {
      r.split('').forEach(function (c, x) {
        (c === '#' ? ['a', 'd'] : c === '.' ? [] : [c]).forEach(function (m) { l.push(MOITIES[m].split(' ').map(function (k) { return [x + COINS[k][0], y + COINS[k][1]]; })); });
      });
    });
    return l;
  };
  const contours = function (liste) { // un côté commun à deux triangles est à l'intérieur : il disparaît
    const cotes = {};
    liste.forEach(function (t) {
      t.forEach(function (p, i) {
        const c = [p.join(), t[(i + 1) % 3].join()], cle = c.slice().sort().join('_');
        if (cotes[cle]) delete cotes[cle]; else cotes[cle] = c;
      });
    });
    const r = [];
    let cles = Object.keys(cotes);
    while (cles.length) {
      const depart = cotes[cles[0]], boucle = [depart[0]];
      let bout = depart[1];
      delete cotes[cles[0]];
      while (bout !== boucle[0]) {
        const cle = Object.keys(cotes).filter(function (k) { return cotes[k].indexOf(bout) >= 0; })[0], c = cotes[cle];
        boucle.push(bout);
        bout = c[0] === bout ? c[1] : c[0];
        delete cotes[cle];
      }
      r.push(boucle.map(function (t) { return t.split(',').map(Number); }));
      cles = Object.keys(cotes);
    }
    return r;
  };
  const aire = function (s) { return Math.abs(s.reduce(function (t, p, i) { const q = s[(i + 1) % s.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; };
  const commun = function (a, b) { // aire commune à deux polygones convexes
    const c = [0, 1].map(function (i) { return b.reduce(function (t, p) { return t + p[i]; }, 0) / b.length; });
    let reste = a;
    b.forEach(function (p, i) {
      const q = b[(i + 1) % b.length], cote = function (v) { return (q[0] - p[0]) * (v[1] - p[1]) - (q[1] - p[1]) * (v[0] - p[0]); }, sens = cote(c) < 0 ? -1 : 1, garde = [];
      reste.forEach(function (u, j) {
        const v = reste[(j + 1) % reste.length], du = cote(u) * sens, dv = cote(v) * sens;
        if (du >= 0) garde.push(u);
        if (du * dv < 0) { const k = du / (du - dv); garde.push([u[0] + k * (v[0] - u[0]), u[1] + k * (v[1] - u[1])]); }
      });
      reste = garde;
    });
    return reste.length > 2 ? aire(reste) : 0;
  };
  const JEU = .06; // aire tolérée, pour une pièce posée un peu à côté : trois centièmes d'un grand triangle
  const sommets = function (id, pose) { return PIECES[id].map(function (v) { return poserPoint(pose, v); }); };
  const PLAN = [7, 5]; // plan de travail du tangram, en unités

  MEP.tangram = {
    noms: Object.keys(FIGURES), pieces: PIECES, sommets: sommets,
    // Silhouette centrée sur le plan, tournée de n huitièmes de tour (0 et 4 tiennent toujours dans le plan) : { nom, contours, triangles, solution }
    figure: function (id, tour) {
      const f = FIGURES[id], n = (tour || 0) + (f[3] || 0), t = triangles(f[1]), tourner = function (v) { return poserPoint({ x: 0, y: 0, tour: n, miroir: 0 }, v); };
      const c = contours(t), points = [].concat.apply([], c).map(tourner), decalage = [0, 1].map(function (i) {
        const l = points.map(function (p) { return p[i]; });
        return (PLAN[i] - Math.min.apply(null, l) - Math.max.apply(null, l)) / 2;
      });
      const placer = function (v) { const p = tourner(v); return [arrondir(p[0] + decalage[0]), arrondir(p[1] + decalage[1])]; }, solution = {};
      f[2].split(' ').forEach(function (s, i) {
        const p = lirePose(s), q = placer([p.x, p.y]);
        solution[Object.keys(PIECES)[i]] = ecrirePose({ x: q[0], y: q[1], tour: p.tour + n, miroir: p.miroir });
      });
      return { nom: f[0], contours: c.map(function (b) { return b.map(placer); }), triangles: t.map(function (b) { return b.map(placer); }), solution: solution };
    },
    // Toute disposition qui recouvre la silhouette est juste. Codes : vide, incomplet, dehors, dessus (deux pièces l'une sur l'autre), juste.
    analyser: function (figure, reponse) {
      const ids = Object.keys(PIECES), posees = ids.filter(function (id) { return reponse[id]; });
      if (posees.length < ids.length) return { code: posees.length ? 'incomplet' : 'vide', fautes: [] };
      const s = {};
      ids.forEach(function (id) { s[id] = sommets(id, lirePose(reponse[id])); });
      const dehors = ids.filter(function (id) { return aire(s[id]) - figure.triangles.reduce(function (t, k) { return t + commun(s[id], k); }, 0) > JEU; });
      if (dehors.length) return { code: 'dehors', fautes: dehors };
      const dessus = ids.filter(function (id) { return ids.some(function (k) { return k !== id && commun(s[id], s[k]) > JEU; }); });
      return { code: dessus.length ? 'dessus' : 'juste', fautes: dessus };
    },
    // Saisie toute prête : saisie: function (q) { return MEP.tangram.saisie(q.figure); }
    saisie: function (figure) {
      const departs = { g1: '7.95;0.95;0;0', g2: '10.25;0.95;0;0', carre: '7.8;2.9;0;0', p1: '9.05;2.75;0;0', p2: '10.45;2.75;0;0', moyen: '8.3;4.15;0;0', para: '10.55;4.3;0;0' }, pieces = {};
      Object.keys(PIECES).forEach(function (id) { pieces[id] = { contour: PIECES[id], depart: departs[id], etiquette: NOMS[id] }; });
      return { type: 'pieces', colonnes: PLAN[0], lignes: PLAN[1], pas: 60, droite: 4.9, papier: 'blanc', aimant: 'sommets', silhouette: figure.contours, pieces: pieces };
    }
  };

  /* ---------- À l'écran ---------- */

  const BOUTONS = { gauche: 'Tourner à gauche', droite: 'Tourner à droite', retourner: 'Retourner', basculer: 'Basculer' };
  MEP.saisies.pieces = function (options, question, changer) {
    const valeur = function (v) { return typeof v === 'function' ? v(question) : v; };
    const pieces = valeur(options.pieces), ids = Object.keys(pieces), P = options.pas || 40, B = 14, libre = options.aimant === 'sommets', silhouette = valeur(options.silhouette) || [];
    const C = options.colonnes, R = options.lignes, L = (C + (options.droite || 0)) * P + 2 * B, H = (R + (options.dessous || 0)) * P + 2 * B, h = MEP.html;
    const s = MEP.surface('pieces', 'pieces', L, H, 'Pièces à placer. Flèches du clavier : déplacer la pièce choisie.');
    const place = function (x, y) { return [B + x * P, B + y * P]; }, inverse = function (p) { return [(p[0] - B) / P, (p[1] - B) / P]; };
    const chemin = function (l) { return 'M' + l.map(function (v) { return place(v[0], v[1]).join(' '); }).join('L') + 'Z'; };
    const etat = {}, groupes = {}, boutons = {}; // etat : pose montrée, et pose voulue avant aimantation
    let choisie = ids.length > 1 ? null : ids[0];

    MEP.svg('rect', { 'class': 'plan-pieces', x: B, y: B, width: C * P, height: R * P }, s.svg);
    if (options.papier !== 'blanc') {
      let d = '';
      for (let i = 0; i <= C; i++) d += 'M' + place(i, 0).join(' ') + 'V' + (B + R * P);
      for (let j = 0; j <= R; j++) d += 'M' + place(0, j).join(' ') + 'H' + (B + C * P);
      MEP.svg('path', { 'class': 'carreaux', d: d }, s.svg);
    }
    if (silhouette.length) MEP.svg('path', { 'class': 'silhouette', d: silhouette.map(chemin).join('') }, s.svg);
    if (options.fond) options.fond(MEP.svg('g', { 'class': 'imprime-svg' }, s.svg), place);
    const fond = MEP.svg('rect', { 'class': 'toucher', width: L, height: H }, s.svg);
    const calque = MEP.svg('g', {}, s.svg);

    const transformer = function (p) { const q = place(p.x, p.y); return 'translate(' + q.join(' ') + ') rotate(' + 45 * p.tour + ')' + (p.miroir ? ' scale(-1 1)' : ''); };
    const depart = function (id) { return Object.assign(lirePose(pieces[id].depart), { reserve: true }); };
    const dessiner = function (parent, id) {
      const c = pieces[id];
      if (c.contour) MEP.svg('path', { 'class': 'contour-piece', d: 'M' + c.contour.map(function (v) { return v[0] * P + ' ' + v[1] * P; }).join('L') + 'Z' }, parent);
      else { const z = c.prise; MEP.svg('rect', { 'class': 'contour-piece prise-piece', x: z[0] * P, y: z[1] * P, width: z[2] * P, height: z[3] * P, rx: 6 }, parent); c.dessin(parent, P); }
    };
    const texte = function (id) { return etat[id].reserve ? '' : ecrirePose(etat[id]); };
    const montrer = function () {
      ids.forEach(function (id) {
        const g = groupes[id];
        g.setAttribute('transform', transformer(etat[id]));
        g.setAttribute('data-valeur', texte(id));
        g.classList.toggle('choisi', choisie === id);
      });
      Object.keys(boutons).forEach(function (b) { boutons[b].disabled = !choisie || b === 'retirer' && etat[choisie].reserve; });
    };
    const dansPlan = function (p) { return p.x >= -.3 && p.y >= -.3 && p.x <= C + .3 && p.y <= R + .3; };
    const coins = function (id, p) { return pieces[id].contour.map(function (v) { return poserPoint(p, v); }); };
    const reperes = function (contour) { // sommets et points qui partagent un long côté en longueurs entières
      const l = [];
      contour.forEach(function (a, i) {
        const b = contour[(i + 1) % contour.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) - .2));
        for (let k = 0; k < n; k++) l.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
      });
      return l;
    };
    const aimanter = function (id, p) {
      const r = Object.assign({}, p);
      if (!libre) { r.x = Math.max(0, Math.min(C, Math.round(p.x))); r.y = Math.max(0, Math.min(R, Math.round(p.y))); return r; }
      const buts = [].concat.apply([], silhouette.map(reperes).concat(ids.filter(function (k) { return k !== id && !etat[k].reserve; }).map(function (k) { return reperes(coins(k, etat[k])); })));
      const miens = coins(id, p);
      let mieux = -1;
      miens.forEach(function (m) {
        buts.forEach(function (b) {
          const dx = b[0] - m[0], dy = b[1] - m[1], d = Math.hypot(dx, dy);
          if (d > .35) return;
          const accords = miens.filter(function (n) { return buts.some(function (c) { return Math.hypot(n[0] + dx - c[0], n[1] + dy - c[1]) < .01; }); }).length, note = accords * .12 - d;
          if (note > mieux) { mieux = note; r.x = p.x + dx; r.y = p.y + dy; }
        });
      });
      return r;
    };
    const poser = function (id, voulue) { // voulue : pose demandée ; hors du plan, la pièce retourne à la réserve
      if (dansPlan(voulue)) {
        etat[id] = Object.assign(aimanter(id, voulue), { reserve: false, voulue: voulue });
        if (options.une) ids.forEach(function (k) { if (k !== id) etat[k] = depart(k); });
      } else etat[id] = Object.assign(depart(id), { tour: voulue.tour, miroir: voulue.miroir });
      groupes[id].classList.remove('faute');
      montrer();
      changer();
    };
    const orienter = function (tour, miroir) { // tour(t) : nouvelle rotation
      const e = etat[choisie], p = e.reserve ? e : e.voulue, n = { x: p.x, y: p.y, tour: huit(tour(p.tour)), miroir: miroir ? 1 - p.miroir : p.miroir };
      if (e.reserve) { etat[choisie] = Object.assign(n, { reserve: true }); montrer(); } else poser(choisie, n);
    };
    const choisir = function (id) { choisie = id; montrer(); };

    s.glisser(fond, function () {}, function (p, appui, annule) {
      const q = inverse(p);
      if (appui && !annule && choisie && dansPlan({ x: q[0], y: q[1] })) poser(choisie, { x: q[0], y: q[1], tour: etat[choisie].tour, miroir: etat[choisie].miroir });
    });
    ids.forEach(function (id) {
      const g = groupes[id] = MEP.svg('g', { 'class': 'piece', 'data-champ': id }, calque);
      MEP.svg('title', {}, g).textContent = pieces[id].etiquette || id;
      dessiner(g, id);
      etat[id] = depart(id);
      let ecart;
      s.glisser(g, function (p) {
        const q = inverse(p);
        ecart = [etat[id].x - q[0], etat[id].y - q[1]];
        return function (t) { const v = inverse(t); g.setAttribute('transform', transformer({ x: v[0] + ecart[0], y: v[1] + ecart[1], tour: etat[id].tour, miroir: etat[id].miroir })); };
      }, function (p, appui, annule) {
        calque.append(g); // au-dessus, une fois le geste fini
        if (annule) { montrer(); return; }
        if (appui) { choisir(choisie === id && ids.length > 1 ? null : id); return; }
        const q = inverse(p);
        choisie = id;
        poser(id, { x: q[0] + ecart[0], y: q[1] + ecart[1], tour: etat[id].tour, miroir: etat[id].miroir });
      });
    });

    const pas = options.demiTour === 90 ? 2 : 1, actions = {
      gauche: function () { orienter(function (t) { return t - pas; }); }, droite: function () { orienter(function (t) { return t + pas; }); },
      retourner: function () { orienter(function (t) { return -t; }, true); }, basculer: function () { orienter(function (t) { return 4 - t; }, true); }
    };
    const voulus = options.boutons || ['gauche', 'droite', 'retourner'];
    s.noeud.insertBefore(h('p', { 'class': 'mode' }, 'Fais glisser une pièce, ou touche-la puis touche sa place.' + (voulus.length && ids.length > 1 ? ' Pour la tourner : touche-la, puis touche un bouton.' : '')), s.bas);
    voulus.forEach(function (b) { boutons[b] = s.bouton(BOUTONS[b], '', actions[b]); });
    if (ids.length > 1) s.bouton('Pièce suivante', 'Choisir la pièce suivante', function () { choisir(ids[(ids.indexOf(choisie) + 1) % ids.length]); });
    boutons.retirer = s.bouton('Retirer', 'Remettre la pièce choisie dans la réserve', function () { etat[choisie] = Object.assign(depart(choisie), { tour: etat[choisie].tour, miroir: etat[choisie].miroir }); groupes[choisie].classList.remove('faute'); montrer(); changer(); });
    s.bouton('Tout effacer', '', function () { ids.forEach(function (id) { etat[id] = depart(id); groupes[id].classList.remove('faute'); }); if (ids.length > 1) choisie = null; montrer(); changer(); });

    s.noeud.position = function (x, y) { const p = place(x, y); return s.ecran(p[0], p[1]); };
    s.noeud.prise = function (id) { return s.noeud.position(etat[id].x, etat[id].y); };
    s.noeud.pose = function (id) { return ecrirePose(etat[id]); };
    montrer();
    return {
      elements: { pieces: s.noeud }, ou: 'consigne',
      lire: function () { const r = {}; ids.forEach(function (id) { r[id] = texte(id); }); return r; },
      clavier: function (e) {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (s.bloquee || !d || !choisie) return false;
        const c = etat[choisie], p = c.voulue || c, k = libre ? .2 : 1;
        const x = c.reserve ? Math.floor(C / 2) : (libre ? p.x : c.x) + d[0] * k, y = c.reserve ? Math.floor(R / 2) : (libre ? p.y : c.y) + d[1] * k;
        poser(choisie, { x: Math.max(0, Math.min(C, x)), y: Math.max(0, Math.min(R, y)), tour: c.tour, miroir: c.miroir });
        return true;
      },
      marquer: function (fautes) { fautes.forEach(function (id) { if (groupes[id]) groupes[id].classList.add('faute'); }); },
      corriger: function (bonnes) { // les pièces mal placées restent visibles, en pointillés
        choisie = null;
        ids.forEach(function (id) {
          const avant = texte(id), g = groupes[id];
          g.classList.remove('faute');
          if (avant === bonnes[id]) { if (avant) g.classList.add('bon'); return; }
          if (avant && !silhouette.length) { const v = MEP.svg('g', { 'class': 'piece refuse', transform: transformer(etat[id]) }); dessiner(v, id); s.svg.insertBefore(v, calque); }
          etat[id] = bonnes[id] ? lirePose(bonnes[id]) : depart(id);
          if (bonnes[id]) g.classList.add('corrige');
        });
        montrer();
      },
      bloquer: function () { choisie = null; montrer(); s.bloquer(); }
    };
  };
  MEP.saisies.pieces.manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
