/*
 * exercices/communs/6G2tracer.js — tracer une perpendiculaire ou une parallèle avec les instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g2 = MEP.g2, L = 720, H = 420, CENTRE = [360, 210];
  const PETIT = 120, GRAND = 200, COURSE = 185, REGLE = 450, EPAISSEUR = 40; // tailles des instruments (instruments.js)

  /* ---------- Figures ---------- */

  // Un point par nom ; lignes : [{ a, b, nom, type }]. Renvoie les objets de départ du plan de travail.
  g2.objetsPlan = function (points, lignes) {
    const noms = Object.keys(points), droites = lignes.map(function (l) { // une droite va d'un bord à l'autre de la feuille
      return l.type === 'segment' ? { a: l.a, b: l.b } : { a: g2.sur(l, -8), b: g2.sur(l, 9) };
    });
    const a = g2.agencer(droites, { points: points, L: L, H: H }), premier = points[noms[0]];
    lignes.forEach(function (l) { // nom d'une droite : à côté d'elle, loin du point
      if (!l.nom) return;
      const c = Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]), n = [-Math.sin(c), Math.cos(c)], cote = (premier[0] - l.a[0]) * n[0] + (premier[1] - l.a[1]) * n[1] > 1 ? -1 : 1;
      l.lettre = arrondi([24 * cote * n[0] + 120 * Math.cos(c), 24 * cote * n[1] + 120 * Math.sin(c)]);
    });
    return lignes.map(function (l) { return Object.assign({ type: l.type || 'droite', a: l.a, b: l.b }, l.nom ? { nom: l.nom } : {}, l.lettre ? { lettre: l.lettre } : {}); })
      .concat(noms.map(function (n) { return { type: 'point', p: points[n], nom: n, lettre: arrondi([a.lettres[n][0] - points[n][0], a.lettres[n][1] - points[n][1]]) }; }));
  };
  const arrondi = g2.arrondi = function (p) { return [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]; };
  g2.dans = function (p, marge) { return p[0] > marge && p[0] < L - marge && p[1] > marge && p[1] < H - marge; };

  /* ---------- Ce que vaut un trait ---------- */

  // demande : { rel: 'perp' | 'par', P, a, b, point, droite }
  const convient = g2.convient = function (t, d) {
    const geo = MEP.geo, l = { type: 'droite', a: d.a, b: d.b };
    return { sens: d.rel === 'perp' ? geo.perpendiculaires(t, l) : geo.paralleles(t, l), autre: d.rel === 'perp' ? geo.paralleles(t, l) : geo.perpendiculaires(t, l), passe: geo.passePar(t, d.P) };
  };
  const juste = function (t, d) { const c = convient(t, d); return c.sens && c.passe; };
  // Un trait qui prolonge une droite de la figure n'est pas une réponse.
  const prolonge = function (q, t) { return q.lignes.some(function (l) { return MEP.geo.passePar(t, l[0]) && MEP.geo.passePar(t, l[1]); }); };

  // Équerre bien posée pour une perpendiculaire : un côté de l'angle droit sur la droite, l'autre passe par le point.
  const equerrePosee = function (e, d) {
    const geo = MEP.geo, o = [e.x, e.y];
    return { surDroite: geo.distanceDroite(o, d.a, d.b) <= 5 && Math.abs(geo.ecartAngle(e.rotation, geo.cap(d.a, d.b), 90)) <= 2, auPied: geo.distance(o, geo.projete(d.P, d.a, d.b)) <= 5 };
  };
  // Bords de l'instrument parallèles à la droite, et qui passent par le point ou non.
  const bordsParalleles = function (nom, e, d) {
    const geo = MEP.geo;
    return geo.bords(nom, e).slice(0, nom === 'requerre' ? 2 : 3).map(function (b, i) { return { i: i, b: b, passe: geo.distanceDroite(d.P, b.a, b.b) <= 5 }; })
      .filter(function (k) { return Math.abs(geo.ecartAngle(geo.cap(k.b.a, k.b.b), geo.cap(d.a, d.b), 180)) <= 2; });
  };
  // La même équerre, en coulissant sur la règle, peut-elle suivre la droite de départ ?
  const coulisse = function (e, bord, d) {
    const p = g2.croisement({ a: d.a, b: d.b }, { a: [e.x, e.y], b: MEP.geo.versPlan(e, [100, 0]) });
    return !!p && Math.abs(MEP.geo.versInstrument(e, p)[0] - (bord.i === 1 ? PETIT : 0)) <= COURSE + 5;
  };
  // Un côté de l'équerre contre un bord de la règle.
  const contact = function (equerre, regle) {
    const geo = MEP.geo;
    if (!equerre || !regle) return false;
    return geo.bords('regle', regle).some(function (r) {
      return geo.bords('equerre', equerre).some(function (c) {
        return Math.abs(geo.ecartAngle(geo.cap(r.a, r.b), geo.cap(c.a, c.b), 180)) <= 3
          && [c.a, c.b].some(function (p) { return geo.distanceObjet({ type: 'segment', a: r.a, b: r.b }, p) <= 8; }) && geo.distanceDroite(geo.milieu(c.a, c.b), r.a, r.b) <= 8;
      });
    });
  };

  const METHODES = {
    equerre: function (t, d) {
      const ok = juste(t, d), e = t.poses && t.poses.equerre;
      if (t.bord !== 'equerre' || !e) return 'outil';
      const p = equerrePosee(e, d);
      if (ok) return p.surDroite ? 'juste' : 'mal';
      return p.surDroite && p.auPied ? 'trace' : 'faux';
    },
    requerre: function (t, d) {
      const ok = juste(t, d), e = t.poses && t.poses.requerre;
      if (t.bord !== 'requerre' || !e) return ok ? 'sans' : 'outil';
      const bords = bordsParalleles('requerre', e, d);
      if (ok) return bords.some(function (b) { return b.passe && coulisse(e, b, d); }) ? 'juste' : 'mal';
      return bords.some(function (b) { return b.passe; }) ? 'trace' : 'faux';
    },
    deux: function (t, d) { // règle et équerre séparées
      const ok = juste(t, d), p = t.poses || {}, e = p.equerre;
      if (t.bord !== 'equerre' || !e) return ok ? 'sans' : 'outil';
      if (ok) return contact(e, p.regle) ? 'juste' : 'regle';
      const bords = bordsParalleles('equerre', e, d);
      return bords.some(function (b) { return b.passe; }) ? 'trace' : bords.length ? 'faux' : 'mal';
    },
    libre: function (t, d) {
      const c = convient(t, d);
      return c.sens && c.passe ? 'juste' : c.sens ? 'point' : c.autre && c.passe ? 'confusion' : 'faux';
    }
  };
  g2.verifierTrace = function (q, plan, methode) {
    if (!plan || !plan.gestes) return 'vide';
    const traits = plan.objets.filter(function (o) { return o.type === 'droite' && !prolonge(q, o); }), n = q.demandes.length;
    if (!traits.length) return 'aucune';
    if (traits.length < n) return 'incomplet';
    if (traits.length > n) return 'trop';
    if (n === 1) return METHODES[methode](traits[0], q.demandes[0]);
    const u = traits, d = q.demandes, a = juste(u[0], d[0]) + juste(u[1], d[1]), b = juste(u[0], d[1]) + juste(u[1], d[0]);
    return ['faux', 'une', 'juste'][Math.max(a, b)];
  };

  /* ---------- Correction animée ---------- */

  const dehors = function (points) { return points.reduce(function (s, p) { return s + Math.max(0, 8 - p[0], p[0] - L + 8) + Math.max(0, 8 - p[1], p[1] - H + 8); }, 0); };
  const meilleur = function (poses, points) { return poses.map(function (p) { return [dehors(points(p)), p]; }).sort(function (u, v) { return u[0] - v[0]; })[0][1]; };
  g2.poseEquerre = function (d) { // coin au pied, grand côté vers le point
    const geo = MEP.geo, pied = geo.projete(d.P, d.a, d.b), c = geo.cap(d.a, d.b);
    if (geo.distance(pied, d.P) > 5) return { x: pied[0], y: pied[1], rotation: geo.cap(pied, d.P) + 90 };
    return meilleur([0, 180].map(function (r) { return { x: pied[0], y: pied[1], rotation: c + r }; }), function (p) { return [geo.versPlan(p, [0, -GRAND]), geo.versPlan(p, [PETIT, 0])]; });
  };
  g2.poseRequerre = function (d) { // le grand côté de l'équerre est parallèle à la droite ; glisse vers la droite puis vers le point
    const geo = MEP.geo, pied = geo.projete(d.P, d.a, d.b), m = geo.milieu(pied, d.P), c = geo.cap(d.a, d.b);
    const e = meilleur([90, -90].reduce(function (l, r) { return l.concat([60, 100, 140].map(function (h) { const p = geo.polaire(m, h, c + r + 90); return { x: p[0], y: p[1], rotation: c + r }; })); }, []),
      function (p) { return [geo.versPlan(p, [-150, 40]), geo.versPlan(p, [150, 40]), geo.versPlan(p, [0, -GRAND])]; });
    return { pose: e, droite: geo.versInstrument(e, pied)[0], point: geo.versInstrument(e, d.P)[0] };
  };
  g2.poseDeux = function (d) { // grand côté sur la droite, coin au pied, règle contre le petit côté
    const geo = MEP.geo, pied = geo.projete(d.P, d.a, d.b), c = geo.cap(pied, d.P), m = geo.milieu(pied, d.P);
    return meilleur([c, c + 180].map(function (r) {
      const o = [225, 200, 180, 260, 150].map(function (k) { return geo.polaire(m, -k, r); }).filter(function (p) { return g2.dans(p, 12); })[0] || geo.polaire(m, -REGLE / 2, r);
      return { depart: { x: pied[0], y: pied[1], rotation: r }, arrivee: { x: d.P[0], y: d.P[1], rotation: r }, regle: { x: o[0], y: o[1], rotation: r } };
    }), function (p) { return [geo.versPlan(p.depart, [0, -GRAND]), geo.versPlan(p.arrivee, [0, -GRAND]), geo.versPlan(p.regle, [REGLE / 2, EPAISSEUR])]; });
  };
  const etapesDe = function (d, methode) {
    const geo = MEP.geo, trait = function (cap, bord) { return [{ type: 'droite', a: d.P, b: geo.polaire(d.P, 100, cap), bord: bord }]; };
    if (d.rel === 'perp') {
      const e = g2.poseEquerre(d), pas = geo.polaire([e.x, e.y], geo.distance([e.x, e.y], CENTRE) > 60 ? 60 : -60, Math.abs(geo.ecartAngle(geo.cap(d.a, d.b), geo.cap([e.x, e.y], CENTRE))) < 90 ? geo.cap(d.a, d.b) : geo.cap(d.b, d.a));
      return [{ texte: 'Un côté de l’angle droit de l’équerre se pose sur la droite ' + d.droite + '.', cacher: ['requerre', 'regle'], instruments: { equerre: { x: pas[0], y: pas[1], rotation: e.rotation } } },
        { texte: 'On fait glisser l’équerre le long de la droite, jusqu’à ce que l’autre côté passe par ' + d.point + '.', instruments: { equerre: e } },
        { texte: 'On trace la perpendiculaire le long de l’équerre.', objets: trait(e.rotation - 90, 'equerre') }];
    }
    if (methode === 'deux') {
      const p = g2.poseDeux(d);
      return [{ texte: 'Un côté de l’angle droit de l’équerre se pose sur la droite ' + d.droite + '.', instruments: { equerre: p.depart } },
        { texte: 'La règle se pose contre l’autre côté de l’angle droit. Ensuite, elle ne bouge plus.', instruments: { regle: p.regle } },
        { texte: 'L’équerre glisse le long de la règle, jusqu’au point ' + d.point + '.', instruments: { equerre: p.arrivee } },
        { texte: 'On trace la parallèle le long de l’équerre.', objets: trait(p.arrivee.rotation - 90, 'equerre') }];
    }
    const r = g2.poseRequerre(d);
    return [{ texte: 'Un côté de l’équerre se pose sur la droite ' + d.droite + '.', cacher: ['equerre', 'regle'], instruments: { requerre: Object.assign({ glisse: r.droite }, r.pose) } },
      { texte: 'La règle ne bouge plus : on fait glisser l’équerre jusqu’au point ' + d.point + '.', instruments: { requerre: Object.assign({ glisse: r.point }, r.pose) } },
      { texte: 'On trace la parallèle le long de l’équerre.', objets: trait(r.pose.rotation - 90, 'requerre') }];
  };

  /* ---------- Partie commune des cinq exercices ---------- */

  g2.demander = function (d) { return 'Trace la droite passant par le point ' + d.point + ' et ' + (d.rel === 'perp' ? 'perpendiculaire' : 'parallèle') + ' à la droite ' + d.droite + '.'; };
  g2.exerciceTracer = function (methode, exo) {
    return Object.assign({
      essais: 2,
      styles: ['instruments'],
      saisie: [],
      remarques: { vide: 'Il faut tracer une droite !', aucune: 'Il faut tracer une droite !', trop: 'Tu as tracé trop de droites : efface celles qui ne servent pas !' },
      verifier: function (q, plan) { return g2.verifierTrace(q, plan, methode); },
      solution: function () { return ''; },
      etapes: function (q) {
        const l = q.demandes.reduce(function (t, d) { return t.concat(etapesDe(d, methode)); }, []);
        if (q.demandes.length > 1) l.forEach(function (e) { delete e.cacher; }); // on garde les deux instruments sous les yeux
        return l;
      },
      consigne: function (q) {
        if (q.demandes.length === 1) return g2.demander(q.demandes[0]);
        return [MEP.html('p', {}, 'Trace les deux droites demandées :'), MEP.html('ul', { style: 'margin:4px 0;padding-left:22px' }, q.demandes.map(function (d) { return MEP.html('li', {}, g2.demander(d)); }))];
      },
      explication: function (q) {
        return q.demandes[0].rel === q.demandes[q.demandes.length - 1].rel ? (q.demandes[0].rel === 'perp' ? 'La perpendiculaire forme un angle droit avec la droite de départ.' : 'La parallèle a la même direction que la droite de départ.') : 'La parallèle a la même direction que la droite de départ ; la perpendiculaire forme un angle droit avec elle.';
      },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, { outils: q.outils, modes: ['droite'], objets: q.objets });
        return { lire: function () { return plan.lire(); }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      regles: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Touche un instrument pour le montrer, puis fais-le glisser. La poignée ronde le fait tourner ; les boutons le règlent degré par degré.'),
          h('p', {}, 'Pour tracer : touche « Crayon », puis glisse le doigt le long de l’instrument. La droite se prolonge toute seule des deux côtés.'));
      }
    }, exo);
  };

  /* ---------- Schémas d'aide ---------- */

  const triangle = function (svg, o, rot) { // équerre dessinée à petite échelle, coin en o
    const p = [[0, 0], [48, 0], [0, -80]].map(function (v) { const a = rot * Math.PI / 180; return [o[0] + v[0] * Math.cos(a) - v[1] * Math.sin(a), o[1] + v[0] * Math.sin(a) + v[1] * Math.cos(a)]; });
    MEP.svg('path', { d: 'M' + p.map(function (v) { return v.join(' '); }).join('L') + 'Z', 'class': 'corps' }, svg);
  };
  const point = function (svg, p, n, dx, dy) { MEP.croix(p[0], p[1], svg); MEP.lettre(p[0] + dx, p[1] + dy, n, svg); };
  const cadre = function (zone, n, texte) {
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + 200 * n + ' 168', 'class': 'schema', role: 'img', 'aria-label': texte }, zone);
    for (let i = 0; i < n; i++) MEP.svg('text', { x: 200 * i + 16, y: 20, 'font-size': 16, 'font-weight': 'bold' }, svg, (i + 1) + '.');
    return svg;
  };
  const rouge = function (svg, a, b) { MEP.trait(a, b, svg).setAttribute('style', 'stroke:#a81414;stroke-width:3'); };
  g2.schemaPerpendiculaire = function (zone) {
    const svg = cadre(zone, 3, 'L’équerre se pose sur la droite, glisse jusqu’au point E, puis on trace');
    [0, 1, 2].forEach(function (i) {
      const x = 200 * i;
      if (i < 2) triangle(svg, [x + (i ? 130 : 60), 120], 0);
      MEP.trait([x + 20, 120], [x + 185, 120], svg);
      point(svg, [x + 130, 58], 'E', 18, -6);
      if (i === 2) { rouge(svg, [x + 130, 28], [x + 130, 142]); g2.carre(svg, [[x + 118, 120], [x + 118, 108], [x + 130, 108]]); }
    });
    zone.append(MEP.html('ol', {}, ['Pose un côté de l’angle droit de l’équerre sur la droite.', 'Fais glisser l’équerre le long de la droite, jusqu’à ce que l’autre côté de l’angle droit passe par le point.', 'Trace la droite le long de ce côté.'].map(function (t) { return MEP.html('li', {}, t); })));
  };
  g2.schemaParallele = function (zone, deux) {
    const svg = cadre(zone, 3, 'L’équerre se pose sur la droite, la règle contre l’équerre ; l’équerre glisse jusqu’au point E, puis on trace');
    [0, 1, 2].forEach(function (i) {
      const x = 200 * i, y = i ? 55 : 110;
      MEP.svg('rect', { x: x + 34, y: 24, width: 16, height: 140, 'class': 'corps' }, svg);
      triangle(svg, [x + 50, y], 90);
      MEP.trait([x + 50, 110], [x + 190, 110], svg);
      point(svg, [x + 150, 55], 'E', 16, -12);
      if (i === 2) rouge(svg, [x + 52, 55], [x + 192, 55]);
    });
    zone.append(MEP.html('ol', {}, ['Pose un côté de l’angle droit de l’équerre sur la droite.' + (deux ? ' Pose la règle contre l’autre côté de l’angle droit.' : ''), 'Tiens la règle immobile et fais glisser l’équerre contre elle, jusqu’au point.', 'Trace la droite le long de l’équerre.'].map(function (t) { return MEP.html('li', {}, t); })));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
