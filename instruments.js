/*
 * instruments.js — plan de travail et instruments de géométrie
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};

  /* ================================================================
   * 1. GÉOMÉTRIE ET VÉRIFICATIONS (sans affichage, testées avec Node)
   * Un point est un couple [x, y], y vers le bas. Angles en degrés, comptés
   * dans le sens des aiguilles d'une montre. 30 unités = 1 cm, comme dans
   * l'original (6G3s1ex4 : « distance*10/30 »).
   *
   * Un objet tracé est l'un de ceux-ci :
   *   { type: 'point', p, nom }
   *   { type: 'segment' | 'demi-droite' | 'droite', a, b }   demi-droite : origine a
   *   { type: 'arc', centre, rayon, depart, balayage }       cercle entier : balayage 360
   *   { type: 'cercle', centre, rayon }                      figure de départ
   *   { type: 'libre', points }
   * ================================================================ */

  const geo = MEP.geo = {};
  geo.CM = 30;

  // Tolérances, en unités de la figure (30 = 1 cm) et en degrés.
  geo.TOL = {
    sur: 3,       // point sur une droite, un cercle : 1 mm (6G2s2ex1, test_trace : distance<3)
    angle: 2,     // perpendiculaire, parallèle, mesure d'angle (6G2s2ex1 : ecart = 2)
    rayon: 2,     // rayon d'un arc (6G0s1ex6, tracercercle : Math.abs(rayon-OA)<2)
    centre: 2,    // centre d'un arc ; l'original exige l'égalité après une aimantation à 7 ou 10
    longueur: 3,  // longueur d'un segment : 1 mm ; 6G3s5ex1 acceptait 15 (5 mm), trop visible à l'œil
    position: 5,  // point construit (sommet, symétrique) ; 6G3s5ex1 acceptait 15 en x et en y
    milieu: 3,    // 6G6s2ex6 acceptait 4 pour une droite verticale et 10 pour une oblique
    pose: 2,      // position d'un instrument ; l'original exige l'égalité après aimantation
    poseAngle: 1, // rotation d'un instrument (6G0s1ex5 : écart inférieur à 1)
    traitMin: 30  // en dessous de 1 cm, la direction d'un trait n'est pas jugée
  };
  // Distances d'aimantation relevées dans l'original.
  geo.AIMANTS = {
    empreinte: 7, // 6G0s1ex1 à ex6 : Math.abs(...)<7
    point: 10,    // 6G3s5ex1, 6G6s2ex6 : <10 (7 dans 6G0s1ex2)
    droite: 10,   // 6G2s2ex1 : le coin de l'équerre va sur la droite, delta<10
    pied: 7,      // 6G2s2ex1 : le coin va au pied de la perpendiculaire, <7
    angle: 2,     // 6G2s2ex1 : Math.abs(rot-rotpos[i])<2
    glisse: 4,    // règle-équerre : distance_glisse<4
    bord: 8, trait: 5 // ajouts pour le doigt : crayon sur un bord ou sur un trait
  };

  const tol = function (t, nom) { return t === undefined ? geo.TOL[nom] : t; };
  const norme360 = function (d) { return ((d % 360) + 360) % 360; };

  geo.distance = function (a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); };
  geo.milieu = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  geo.cap = function (de, vers) { return Math.atan2(vers[1] - de[1], vers[0] - de[0]) * 180 / Math.PI; };
  geo.polaire = function (c, rayon, degres) {
    const a = degres * Math.PI / 180;
    return [c[0] + rayon * Math.cos(a), c[1] + rayon * Math.sin(a)];
  };
  // Écart signé de v à u, ramené dans ]-modulo/2 ; modulo/2] (modulo 360 par défaut).
  geo.ecartAngle = function (u, v, modulo) {
    const m = modulo || 360, e = (((v - u) % m) + m) % m;
    return e > m / 2 ? e - m : e;
  };
  // Mesure de l'angle de sommet s, entre 0 et 180.
  geo.angle = function (a, s, b) { return Math.abs(geo.ecartAngle(geo.cap(s, a), geo.cap(s, b))); };
  geo.projete = function (p, a, b) {
    const ux = b[0] - a[0], uy = b[1] - a[1], n = ux * ux + uy * uy;
    if (!n) return a.slice();
    const t = ((p[0] - a[0]) * ux + (p[1] - a[1]) * uy) / n;
    return [a[0] + t * ux, a[1] + t * uy];
  };
  geo.symetrique = function (p, a, b) {
    const h = geo.projete(p, a, b);
    return [2 * h[0] - p[0], 2 * h[1] - p[1]];
  };
  geo.distanceDroite = function (p, a, b) { return geo.distance(p, geo.projete(p, a, b)); };

  const estLigne = function (o) { return o.type === 'segment' || o.type === 'demi-droite' || o.type === 'droite'; };
  const estRond = function (o) { return o.type === 'arc' || o.type === 'cercle'; };
  geo.estLigne = estLigne;
  geo.estRond = estRond;

  // Le point p, supposé sur le support de l'objet, est-il dans la partie tracée ?
  geo.dansTrace = function (o, p, marge) {
    const m = marge || 0;
    if (estLigne(o)) {
      const L = geo.distance(o.a, o.b), t = L ? ((p[0] - o.a[0]) * (o.b[0] - o.a[0]) + (p[1] - o.a[1]) * (o.b[1] - o.a[1])) / L : 0;
      return o.type === 'droite' || t >= -m && (o.type === 'demi-droite' || t <= L + m);
    }
    if (o.type === 'cercle' || Math.abs(o.balayage) >= 360) return true;
    if (o.type !== 'arc') return false;
    const e = m / o.rayon * 180 / Math.PI, s = o.balayage < 0 ? -1 : 1;
    const a = norme360(s * (geo.cap(o.centre, p) - o.depart));
    return a <= Math.abs(o.balayage) + e || a >= 360 - e;
  };
  // Point de l'objet le plus proche de p.
  geo.plusProche = function (o, p) {
    if (o.type === 'point') return o.p.slice();
    if (estLigne(o)) {
      const h = geo.projete(p, o.a, o.b);
      if (geo.dansTrace(o, h)) return h;
      return (o.type === 'demi-droite' || geo.distance(p, o.a) < geo.distance(p, o.b) ? o.a : o.b).slice();
    }
    if (estRond(o)) {
      const h = geo.polaire(o.centre, o.rayon, geo.cap(o.centre, p));
      if (geo.dansTrace(o, h)) return h;
      const u = geo.polaire(o.centre, o.rayon, o.depart), v = geo.polaire(o.centre, o.rayon, o.depart + o.balayage);
      return geo.distance(p, u) < geo.distance(p, v) ? u : v;
    }
    let mieux = o.points[0];
    for (let i = 1; i < o.points.length; i++) {
      const q = geo.plusProche({ type: 'segment', a: o.points[i - 1], b: o.points[i] }, p);
      if (geo.distance(p, q) < geo.distance(p, mieux)) mieux = q;
    }
    return mieux.slice();
  };
  geo.distanceObjet = function (o, p) { return geo.distance(p, geo.plusProche(o, p)); };

  // Points communs à deux objets tracés (droites, segments, arcs, cercles).
  geo.intersections = function (o, q) {
    let r = [];
    if (estRond(o) && estLigne(q)) return geo.intersections(q, o);
    if (estLigne(o) && estLigne(q)) {
      const ux = o.b[0] - o.a[0], uy = o.b[1] - o.a[1], vx = q.b[0] - q.a[0], vy = q.b[1] - q.a[1], d = ux * vy - uy * vx;
      if (Math.abs(d) < 1e-3 * Math.hypot(ux, uy) * Math.hypot(vx, vy)) return [];
      const t = ((q.a[0] - o.a[0]) * vy - (q.a[1] - o.a[1]) * vx) / d;
      r = [[o.a[0] + t * ux, o.a[1] + t * uy]];
    } else if (estLigne(o) && estRond(q)) {
      const h = geo.projete(q.centre, o.a, o.b), d = geo.distance(h, q.centre);
      if (d > q.rayon + 0.5) return [];
      const e = Math.sqrt(Math.max(0, q.rayon * q.rayon - d * d)), c = geo.cap(o.a, o.b);
      r = e < 0.5 ? [h] : [geo.polaire(h, e, c), geo.polaire(h, -e, c)];
    } else if (estRond(o) && estRond(q)) {
      const d = geo.distance(o.centre, q.centre), c = geo.cap(o.centre, q.centre);
      if (d < 1e-6 || d > o.rayon + q.rayon + 0.5 || d < Math.abs(o.rayon - q.rayon) - 0.5) return [];
      const x = (d * d + o.rayon * o.rayon - q.rayon * q.rayon) / (2 * d), e = Math.sqrt(Math.max(0, o.rayon * o.rayon - x * x));
      const h = geo.polaire(o.centre, x, c);
      r = e < 0.5 ? [h] : [geo.polaire(h, e, c + 90), geo.polaire(h, -e, c + 90)];
    }
    return r.filter(function (p) { return geo.dansTrace(o, p, 1) && geo.dansTrace(q, p, 1); });
  };

  /* ---------- Vérifications d'une construction ----------
   * Toutes renvoient vrai ou faux ; la tolérance est facultative. */

  geo.pointEn = function (o, p, t) { return !!o && o.type === 'point' && geo.distance(o.p, p) <= tol(t, 'position'); };
  // Point sur la droite (ab), même au-delà de a et b.
  geo.surDroite = function (p, a, b, t) { return geo.distanceDroite(p, a, b) <= tol(t, 'sur'); };
  // Point sur la partie réellement tracée d'un objet.
  geo.surTrace = function (o, p, t) { return geo.distanceObjet(o, p) <= tol(t, 'sur'); };
  geo.surCercle = function (p, centre, rayon, t) { return Math.abs(geo.distance(p, centre) - rayon) <= tol(t, 'sur'); };
  geo.longueurJuste = function (a, b, longueur, t) { return Math.abs(geo.distance(a, b) - longueur) <= tol(t, 'longueur'); };
  geo.angleJuste = function (a, s, b, mesure, t) { return Math.abs(geo.angle(a, s, b) - mesure) <= tol(t, 'angle'); };
  geo.estMilieu = function (p, a, b, t) { return geo.distance(p, geo.milieu(a, b)) <= tol(t, 'milieu'); };
  const jugeable = function (o) { return !!o && estLigne(o) && geo.distance(o.a, o.b) >= geo.TOL.traitMin; };
  // Angle aigu ou droit entre deux droites, entre 0 et 90.
  geo.angleDroites = function (o, q) { return Math.abs(geo.ecartAngle(geo.cap(o.a, o.b), geo.cap(q.a, q.b), 180)); };
  geo.paralleles = function (o, q, t) { return jugeable(o) && jugeable(q) && geo.angleDroites(o, q) <= tol(t, 'angle'); };
  geo.perpendiculaires = function (o, q, t) { return jugeable(o) && jugeable(q) && geo.angleDroites(o, q) >= 90 - tol(t, 'angle'); };
  // La droite qui porte le trait passe par p.
  geo.passePar = function (o, p, t) { return jugeable(o) && geo.surDroite(p, o.a, o.b, t); };
  // Même segment, extrémités dans un ordre ou dans l'autre.
  geo.estSegment = function (o, a, b, t) {
    const e = tol(t, 'sur');
    return !!o && o.type === 'segment' && (geo.distance(o.a, a) <= e && geo.distance(o.b, b) <= e || geo.distance(o.a, b) <= e && geo.distance(o.b, a) <= e);
  };
  // Trait de type « droite » porté par (ab).
  geo.estDroite = function (o, a, b, t) { return !!o && o.type === 'droite' && geo.passePar(o, a, t) && geo.passePar(o, b, t); };
  geo.estDemiDroite = function (o, origine, b, t) {
    return !!o && o.type === 'demi-droite' && geo.distance(o.a, origine) <= tol(t, 'sur') && geo.passePar(o, b, t) && geo.dansTrace(o, b);
  };
  geo.estMediatrice = function (o, a, b) {
    return geo.perpendiculaires(o, { type: 'droite', a: a, b: b }) && geo.passePar(o, geo.milieu(a, b), geo.TOL.milieu);
  };
  geo.estArc = function (o, centre, rayon, tr) {
    return !!o && estRond(o) && geo.distance(o.centre, centre) <= geo.TOL.centre && Math.abs(o.rayon - rayon) <= tol(tr, 'rayon');
  };
  // Nombre de degrés couverts par tous les arcs de ce centre et de ce rayon : 360 = cercle complet.
  geo.couverture = function (objets, centre, rayon, tr) {
    const vus = [];
    objets.forEach(function (o) {
      if (!geo.estArc(o, centre, rayon, tr)) return;
      for (let d = 0; d < 360; d++) if (geo.dansTrace(o, geo.polaire(o.centre, o.rayon, d + 0.5), 1)) vus[d] = true;
    });
    return vus.filter(Boolean).length;
  };
  geo.pointNomme = function (objets, nom) { return objets.filter(function (o) { return o.type === 'point' && o.nom === nom; })[0] || null; };

  /* ================================================================
   * 2. INSTRUMENTS : forme, bords, aimantations (sans affichage)
   * État d'un instrument : { x, y, rotation } ; (x, y) est le zéro de la règle,
   * le sommet de l'angle droit de l'équerre, le centre du rapporteur, la pointe
   * du compas. En plus : « ecart » pour le compas (sa mine est dans la direction
   * « rotation »), « glisse » pour l'équerre de la règle-équerre.
   * ================================================================ */

  const REGLE = 450, MARGE = 10, EPAISSEUR = 56;  // règle graduée de 0 à 15 cm
  // Autre règle : { debut, longueur } en cm, casse (bord gauche brisé). (x, y) est alors sa première graduation.
  const longueurRegle = function (e) { return e && e.longueur ? Math.round(e.longueur * 10) * 3 : REGLE; };
  const gaucheRegle = function (e) { return e && e.casse ? 0 : -MARGE; };
  const PETIT = 120, GRAND = 200;                 // côtés de l'angle droit de l'équerre
  const DEMI = 240, COURSE = 185;                 // règle-équerre ; course de l'original : -185 à 185
  const RAYON = 200;                              // rapporteur.js
  const BRANCHE = 170, ECART_MIN = 8, ECART_MAX = 330;
  const NOMS = { crayon: 'Crayon', gomme: 'Gomme', regle: 'Règle', equerre: 'Équerre', rapporteur: 'Rapporteur', requerre: 'Règle-équerre', compas: 'Compas' };
  const POSABLES = ['regle', 'equerre', 'rapporteur', 'requerre', 'compas'];

  const versPlan = function (e, p) {
    const a = e.rotation * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return [e.x + c * p[0] - s * p[1], e.y + s * p[0] + c * p[1]];
  };
  const versInstrument = function (e, p) {
    const a = e.rotation * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = p[0] - e.x, y = p[1] - e.y;
    return [c * x + s * y, -s * x + c * y];
  };
  geo.versPlan = versPlan;
  geo.versInstrument = versInstrument;
  geo.mine = function (e) { return geo.polaire([e.x, e.y], e.ecart, e.rotation); };

  // Bords le long desquels le crayon peut glisser, en coordonnées de la figure.
  geo.bords = function (nom, e) {
    const b = function (p, q, plus) { return Object.assign({ instrument: nom, a: versPlan(e, p), b: versPlan(e, q) }, plus); };
    if (nom === 'regle') return [b([gaucheRegle(e), 0], [longueurRegle(e) + MARGE, 0], { zero: [e.x, e.y], fin: longueurRegle(e) }), b([gaucheRegle(e), EPAISSEUR], [longueurRegle(e) + MARGE, EPAISSEUR])];
    if (nom === 'equerre') return [b([0, 0], [PETIT, 0]), b([0, 0], [0, -GRAND]), b([PETIT, 0], [0, -GRAND])];
    if (nom === 'requerre') {
      const g = e.glisse;
      return [b([g, 0], [g, -GRAND]), b([g + PETIT, 0], [g, -GRAND]), b([-DEMI, 0], [DEMI, 0]), b([-DEMI, EPAISSEUR], [DEMI, EPAISSEUR])];
    }
    if (nom === 'rapporteur') return [b([-RAYON, 14], [RAYON, 14]), { instrument: nom, etat: { x: e.x, y: e.y, rotation: e.rotation } }];
    return [];
  };
  // Point du bord le plus proche ; sur la règle, au millimètre ; sur l'arc du rapporteur, au degré.
  geo.projeterBord = function (bord, p) {
    let q;
    if (bord.etat) {
      const l = versInstrument(bord.etat, p);
      const d = Math.min(0, Math.max(-180, Math.round(l[1] > 0 ? (l[0] < 0 ? -180 : 0) : geo.cap([0, 0], l))));
      q = versPlan(bord.etat, geo.polaire([0, 0], RAYON, d));
    } else {
      q = geo.plusProche({ type: 'segment', a: bord.a, b: bord.b }, p);
      if (bord.zero) {
        const c = geo.cap(bord.a, bord.b), l = versInstrument({ x: bord.zero[0], y: bord.zero[1], rotation: c }, q)[0];
        const mm = Math.round(l * 10 / geo.CM);
        if (mm >= 0 && mm <= (bord.fin || REGLE) * 10 / geo.CM) q = geo.polaire(bord.zero, mm * geo.CM / 10, c);
      }
    }
    return { p: q, d: geo.distance(p, bord.etat ? q : geo.plusProche({ type: 'segment', a: bord.a, b: bord.b }, p)) };
  };

  const plusProcheDe = function (points, p, max) {
    let mieux = null, d = max;
    points.forEach(function (q) { const e = geo.distance(p, q); if (e < d) { d = e; mieux = q; } });
    return mieux && mieux.slice();
  };

  // Ce qui attire les instruments et le crayon : points, intersections et lignes de la figure.
  geo.cibles = function (objets, empreintes) {
    const c = { points: [], intersections: [], lignes: [], traits: [], empreintes: empreintes || [] };
    objets.forEach(function (o) {
      if (o.type === 'point') { c.points.push(o.p); return; }
      if (o.type === 'libre') return;
      c.traits.push(o);
      if (estLigne(o)) c.lignes.push(o);
      if (o.type === 'segment') c.points.push(o.a, o.b);
      if (o.type === 'demi-droite') c.points.push(o.a);
    });
    c.traits.forEach(function (o, i) {
      c.traits.slice(i + 1).forEach(function (q) { c.intersections = c.intersections.concat(geo.intersections(o, q)); });
    });
    return c;
  };

  // Rotation aimantée : l'instrument s'aligne quand il est à moins de 2° d'une direction utile.
  geo.accrocherRotation = function (nom, e, c, aimants) {
    const A = Object.assign({}, geo.AIMANTS, aimants), o = [e.x, e.y];
    let mieux = null;
    const essayer = function (cap, modulo) {
      const d = geo.ecartAngle(e.rotation, cap, modulo);
      if (Math.abs(d) <= A.angle && (mieux === null || Math.abs(d) < Math.abs(mieux))) mieux = d;
    };
    if (nom === 'compas') return e.rotation;
    const quart = nom === 'equerre' || nom === 'requerre';
    c.lignes.forEach(function (l) {
      if (nom === 'requerre' || geo.distanceDroite(o, l.a, l.b) < 1.5) essayer(geo.cap(l.a, l.b), quart ? 90 : 180);
    });
    if (nom !== 'requerre' && c.points.some(function (p) { return geo.distance(p, o) < 1.5; })) {
      c.points.forEach(function (p) {
        if (geo.distance(p, o) > 10) essayer(geo.cap(o, p), nom === 'regle' ? 360 : quart ? 90 : 180);
      });
    }
    return norme360(e.rotation + (mieux || 0));
  };

  // Position et rotation aimantées d'un instrument que l'on vient de déplacer.
  geo.accrocher = function (nom, brut, c, aimants) {
    const A = Object.assign({}, geo.AIMANTS, aimants), e = Object.assign({}, brut), o = [brut.x, brut.y];
    const poser = function (p) { e.x = p[0]; e.y = p[1]; };
    const vers = c.empreintes.filter(function (m) {
      return m.instrument === nom && Math.abs(m.x - e.x) < A.empreinte && Math.abs(m.y - e.y) < A.empreinte;
    })[0];
    if (vers) {
      poser([vers.x, vers.y]);
      const d = geo.ecartAngle(e.rotation, vers.rotation);
      e.rotation = norme360(Math.abs(d) <= A.angle ? vers.rotation : e.rotation);
      return e;
    }
    if (nom === 'requerre') { e.rotation = geo.accrocherRotation(nom, e, c, A); return e; }

    let p = plusProcheDe(c.points, o, A.point) || plusProcheDe(c.intersections, o, A.point);
    if (!p && nom === 'compas' && c.zero) p = plusProcheDe([c.zero], o, A.point); // 6G3s5ex1 : pointe sur le zéro de la règle
    if (!p && nom === 'regle') { // le bord de la règle se pose contre deux points, ou contre un seul
      const bord = { type: 'segment', a: versPlan(e, [gaucheRegle(e), 0]), b: versPlan(e, [longueurRegle(e) + MARGE, 0]) };
      const pres = c.points.filter(function (q) { return geo.distanceObjet(bord, q) < A.pied; });
      let choix = null, ecart = 30;
      pres.forEach(function (u, i) {
        pres.slice(i + 1).forEach(function (v) {
          const d = geo.distance(u, v), tour = geo.ecartAngle(e.rotation, geo.cap(u, v), 180);
          if (d > ecart && Math.abs(tour) <= 3) { choix = [u, v, tour]; ecart = d; }
        });
      });
      if (choix) { e.rotation = norme360(e.rotation + choix[2]); poser(geo.projete(o, choix[0], choix[1])); return e; }
      const seul = plusProcheDe(pres, o, 1e4);
      if (seul) { const h = geo.projete(seul, bord.a, bord.b); poser([e.x + seul[0] - h[0], e.y + seul[1] - h[1]]); return e; }
    }
    if (!p && nom !== 'compas') {
      const proches = c.lignes.map(function (l) { return { l: l, h: geo.projete(o, l.a, l.b) }; }).filter(function (k) {
        return geo.distance(k.h, o) < A.droite && geo.dansTrace(k.l, k.h, 30);
      }).sort(function (u, v) { return geo.distance(u.h, o) - geo.distance(v.h, o); });
      if (proches.length) {
        const l = proches[0].l;
        p = proches[0].h;
        // Équerre déjà alignée : son coin va au pied de la perpendiculaire qui passe par un point voisin.
        if (nom === 'equerre' && Math.abs(geo.ecartAngle(e.rotation, geo.cap(l.a, l.b), 90)) <= A.angle) {
          const pieds = c.points.filter(function (q) { return geo.distanceDroite(q, l.a, l.b) > 3; }).map(function (q) { return geo.projete(q, l.a, l.b); });
          p = plusProcheDe(pieds, p, A.pied) || p;
        }
      }
    }
    if (p) poser(p);
    e.rotation = geo.accrocherRotation(nom, e, c, A);
    return e;
  };

  // Règle-équerre : l'équerre coulisse et s'arrête contre un point ou une droite parallèle à son bord.
  geo.accrocherGlisse = function (e, c, aimants) {
    const A = Object.assign({}, geo.AIMANTS, aimants);
    let g = Math.max(-COURSE, Math.min(COURSE, e.glisse)), d = A.glisse;
    const essayer = function (p) {
      const x = versInstrument(e, p)[0];
      if (Math.abs(x - e.glisse) < d && Math.abs(x) <= COURSE) { d = Math.abs(x - e.glisse); g = x; }
    };
    c.points.forEach(function (p) { const l = versInstrument(e, p); if (l[1] < 5 && l[1] > -GRAND) essayer(p); });
    c.lignes.forEach(function (l) {
      if (Math.abs(geo.ecartAngle(e.rotation + 90, geo.cap(l.a, l.b), 180)) < 0.5) essayer(geo.projete([e.x, e.y], l.a, l.b));
    });
    return g;
  };

  // Mine du compas que l'on écarte : point, intersection, puis graduation de la règle.
  geo.accrocherMine = function (p, c, bords, aimants) {
    const A = Object.assign({}, geo.AIMANTS, aimants);
    const q = plusProcheDe(c.points, p, A.point) || plusProcheDe(c.intersections, p, A.point);
    if (q) return q;
    const g = bords.filter(function (b) { return b.zero; }).map(function (b) { return geo.projeterBord(b, p); }).filter(function (r) { return r.d < A.bord; })[0];
    return g ? g.p : p;
  };

  // Mine du crayon. Renvoie { p, bord } ; bord : nom de l'instrument suivi, ou null.
  geo.accrocherCrayon = function (p, c, bords, aimants) {
    const A = Object.assign({}, geo.AIMANTS, aimants);
    const vers = c.empreintes.filter(function (m) { return m.instrument === 'crayon' && Math.abs(m.x - p[0]) < A.empreinte && Math.abs(m.y - p[1]) < A.empreinte; })[0];
    if (vers) return { p: [vers.x, vers.y], bord: null };
    const q = plusProcheDe(c.points, p, A.point) || plusProcheDe(c.intersections, p, A.point);
    if (q) return { p: q, bord: null };
    let mieux = null;
    bords.forEach(function (b) {
      const r = geo.projeterBord(b, p);
      if (r.d < A.bord && (!mieux || r.d < mieux.d)) mieux = { p: r.p, d: r.d, bord: b.instrument };
    });
    if (mieux) return { p: mieux.p, bord: mieux.bord };
    let d = A.trait, sur = null;
    c.traits.forEach(function (o) { const h = geo.plusProche(o, p), e = geo.distance(h, p); if (e < d) { d = e; sur = h; } });
    return { p: sur || p, bord: null };
  };

  // Second bout d'un trait : si le départ touche un bord, le crayon suit ce bord
  // tant que le doigt n'en est pas à plus de 40 unités.
  geo.guider = function (depart, p, c, bords, aimants) {
    const A = Object.assign({}, geo.AIMANTS, aimants);
    let mieux = null;
    bords.forEach(function (b) {
      if (b.etat || geo.distanceObjet({ type: 'segment', a: b.a, b: b.b }, depart) > 1.5) return;
      const r = geo.projeterBord(b, p);
      if (r.d < 40 && (!mieux || r.d < mieux.d)) mieux = { p: r.p, d: r.d, b: b };
    });
    if (!mieux) return geo.accrocherCrayon(p, c, bords, aimants);
    const seg = { type: 'segment', a: mieux.b.a, b: mieux.b.b };
    const contre = c.points.concat(c.intersections).filter(function (q) { return geo.distanceObjet(seg, q) <= 1.5; });
    return { p: plusProcheDe(contre, geo.plusProche(seg, p), A.point) || mieux.p, bord: mieux.b.instrument };
  };

  // Poses comparées avec les tolérances « pose » ; attendu : { x, y, rotation, ecart?, glisse? }.
  geo.poseJuste = function (e, attendu) {
    const T = geo.TOL;
    return !!e && geo.distance([e.x, e.y], [attendu.x, attendu.y]) <= T.pose &&
      (attendu.rotation === undefined || Math.abs(geo.ecartAngle(e.rotation, attendu.rotation)) <= T.poseAngle) &&
      (attendu.ecart === undefined || Math.abs(e.ecart - attendu.ecart) <= T.rayon) &&
      (attendu.glisse === undefined || Math.abs(e.glisse - attendu.glisse) <= T.pose);
  };

  /* ================================================================
   * 3. PLAN DE TRAVAIL (affichage, doigt, souris, clavier)
   * ================================================================ */

  const ICONES = {
    crayon: 'M4 20l2-6L17 3l4 4L10 18zM6 14l4 4', gomme: 'M3 15L13 5l7 7-8 8H8zM8 10l7 7', regle: 'M2 8h20v8H2zM6 8v4M10 8v3M14 8v4M18 8v3',
    equerre: 'M5 3v18h13zM5 17h4v4', rapporteur: 'M2 18a10 10 0 0 1 20 0zM12 18v-4M5 11l2 1M19 11l-2 1', requerre: 'M2 16h20v5H2zM9 2v14h9z',
    compas: 'M12 3v3M12 6L6 21M12 6l6 15M9 14h6', annuler: 'M8 5L3 10l5 5M3 10h11a5 5 0 0 1 0 10h-3', loupe: 'M10 4a6 6 0 1 0 .1 0M14.5 14.5L21 21'
  };
  const MODES = [['point', 'Point'], ['segment', 'Segment'], ['demi-droite', 'Demi-droite'], ['droite', 'Droite'], ['libre', 'Trait libre']];
  const CONSEILS = {
    crayon: 'Trace au doigt, ou touche le départ puis l’arrivée. Pour viser sans cacher : tire le crayon par son corps, puis « Marquer ».',
    gomme: 'Touche ce que tu veux effacer.',
    regle: 'Fais glisser la règle ; tourne-la avec une poignée ronde.',
    equerre: 'Fais glisser l’équerre ; tourne-la avec la poignée ronde.',
    rapporteur: 'Fais glisser le rapporteur ; tourne-le avec une poignée ronde.',
    requerre: 'Fais glisser la règle ; l’équerre coulisse le long de la règle.',
    compas: 'Déplace le compas par ses branches. Poignée « écarter » : la mine. Poignée « tracer » : l’arc.'
  };
  const LOUPE = 62, ZOOM = 2.5;
  let compteur = 0;

  const chemin = function (points) { return 'M' + points.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join('L'); };
  const cheminArc = function (o) {
    const b = Math.max(-359.99, Math.min(359.99, o.balayage === undefined ? 359.99 : o.balayage)), d = o.depart || 0, n = Math.max(1, Math.ceil(Math.abs(b) / 170));
    let t = chemin([geo.polaire(o.centre, o.rayon, d)]);
    for (let i = 1; i <= n; i++) {
      t += 'A' + o.rayon.toFixed(2) + ' ' + o.rayon.toFixed(2) + ' 0 0 ' + (b > 0 ? 1 : 0) + ' ' + geo.polaire(o.centre, o.rayon, d + b * i / n).map(function (v) { return v.toFixed(2); }).join(' ');
    }
    return t;
  };

  // Dessine un objet. o.lettre : décalage [dx, dy] du nom ; o.classe : classe CSS en plus.
  MEP.dessinerObjet = function (o, parent) {
    const g = MEP.svg('g', { 'class': 'objet ' + o.type + ' ' + (o.classe || '') }, parent);
    let ancre;
    if (o.type === 'point') {
      ancre = o.p;
      MEP.svg('path', { 'class': 'trace', d: 'M' + (o.p[0] - 5) + ' ' + (o.p[1] - 5) + 'l10 10m0-10l-10 10' }, g);
    } else if (estLigne(o)) {
      const c = geo.cap(o.a, o.b);
      const a = o.type === 'droite' ? geo.polaire(o.a, -3000, c) : o.a, b = o.type === 'segment' ? o.b : geo.polaire(o.a, 3000, c);
      ancre = geo.milieu(o.a, o.b);
      MEP.svg('path', { 'class': 'trace', d: chemin([a, b]) }, g);
    } else if (estRond(o)) {
      ancre = geo.polaire(o.centre, o.rayon, -45);
      MEP.svg('path', { 'class': 'trace', d: cheminArc(o) }, g);
    } else MEP.svg('path', { 'class': 'trace', d: chemin(o.points) }, g);
    if (o.nom) {
      const l = o.lettre || [12, -14], t = MEP.svg('text', { 'class': 'lettre', x: ancre[0] + l[0], y: ancre[1] + l[1], dy: '.35em' }, g, o.nom);
      if (estLigne(o)) t.setAttribute('data-ligne', o.a.concat(o.b).join(' ')); else t.setAttribute('data-ancre', ancre.join(' ')); // voir MEP.placerNoms
    }
    return g;
  };

  // Dessin d'un instrument, origine en (0, 0). Sert au plan, aux empreintes et aux aides.
  MEP.dessinerInstrument = function (nom, parent, e) {
    const s = MEP.svg, corps = function (d, p) { return s('path', { 'class': 'corps', d: d }, p || parent); };
    if (nom === 'rapporteur') { MEP.dessinerRapporteur(parent); return; }
    if (nom === 'regle') {
      const longueur = longueurRegle(e), debut = Math.round((e && e.debut || 0) * 10);
      corps((e && e.casse ? 'M-5 ' + EPAISSEUR + 'L-11 43L-6 32L-14 20L-9 9L-5 0' : 'M' + -MARGE + ' ' + EPAISSEUR + 'V0') + 'H' + (longueur + MARGE) + 'V' + EPAISSEUR + 'Z');
      let fins = '', gros = '';
      for (let i = 0; i <= longueur / 3; i++) {
        const mm = debut + i, t = 'M' + i * 3 + ' 0v' + (mm % 10 === 0 ? 13 : mm % 5 === 0 ? 10 : 6);
        if (mm % 5) fins += t; else gros += t;
        if (mm % 10 === 0) s('text', { 'class': 'chiffre', x: i * 3, y: 23 }, parent, String(mm / 10));
      }
      s('path', { 'class': 'fin', d: fins }, parent);
      s('path', { 'class': 'gros', d: gros }, parent);
      s('text', { 'class': 'chiffre', x: 13, y: 36 }, parent, 'cm');
    } else if (nom === 'equerre' || nom === 'requerre') {
      if (nom === 'requerre') {
        corps('M' + -DEMI + ' 0H' + DEMI + 'V' + EPAISSEUR + 'H' + -DEMI + 'Z');
        s('path', { 'class': 'gros', d: 'M0 0v12' }, parent);
      }
      const g = s('g', { 'class': 'coulisse', 'data-prise': 'glisser', transform: 'translate(' + (e && e.glisse || 0) + ' 0)' }, parent);
      if (nom === 'equerre') g.removeAttribute('data-prise');
      corps('M0 0H' + PETIT + 'L0 ' + -GRAND + 'Z', g);
      s('path', { 'class': 'gros', fill: 'none', d: 'M0 -14H14V0' }, g);
    } else if (nom === 'crayon') {
      s('path', { 'class': 'touche-crayon', d: 'M24 -24L78 -78' }, parent);
      s('path', { 'class': 'bois', d: 'M0 0L6 -16L16 -6Z' }, parent);
      s('path', { 'class': 'corps-crayon', d: 'M6 -16L68 -78L78 -68L16 -6Z' }, parent);
      s('path', { 'class': 'pointe-crayon', d: 'M0 0L2.4 -6L6 -2.4Z' }, parent);
    }
  };
  // Branches du compas ; cote : 1 ou -1, de quel côté se trouve la tête.
  const teteCompas = function (e, cote) { return [e.ecart / 2, -cote * Math.sqrt(BRANCHE * BRANCHE - e.ecart * e.ecart / 4)]; };
  const dessinerCompas = function (parent, e, cote) {
    while (parent.firstChild) parent.removeChild(parent.firstChild);
    const t = teteCompas(e, cote), m = [e.ecart, 0];
    MEP.svg('path', { 'class': 'touche-compas', d: chemin([[0, 0], t, m]) }, parent);
    MEP.svg('path', { 'class': 'branches', d: chemin([geo.polaire([0, 0], 16, geo.cap([0, 0], t)), t, geo.polaire(m, 22, geo.cap(m, t))]) }, parent);
    MEP.svg('path', { 'class': 'aiguille', d: chemin([[0, 0], geo.polaire([0, 0], 18, geo.cap([0, 0], t))]) }, parent);
    MEP.svg('path', { 'class': 'mine', d: chemin([m, geo.polaire(m, 24, geo.cap(m, t))]) }, parent);
    MEP.svg('circle', { 'class': 'tete', cx: t[0], cy: t[1], r: 9 }, parent);
  };

  /*
   * MEP.creerPlan(zone, options) ; voir GUIDE-INSTRUMENTS.md.
   * options : largeur, hauteur, outils (liste de noms), modes (du crayon), objets (figure de départ),
   *   empreintes [{ instrument, x, y, rotation, ecart }], noms (des points placés), instruments (poses de
   *   départ), regle ({ debut, longueur, casse }), actif, fixes (instruments immobiles), aimants (distances, ou false), changement (fonction).
   */
  MEP.creerPlan = function (zone, options) {
    const svg = MEP.svg, h = MEP.html, opt = options || {};
    const L = opt.largeur || 720, H = opt.hauteur || 420;
    const outils = opt.outils || ['crayon', 'gomme', 'regle', 'equerre', 'rapporteur', 'compas'];
    const modes = MODES.filter(function (m) { return (opt.modes || ['point', 'segment', 'demi-droite', 'droite']).indexOf(m[0]) >= 0; });
    const donnees = opt.objets || [], fixes = opt.fixes || [];
    const aimants = opt.aimants === false ? { empreinte: 0, point: 0, droite: 0, pied: 0, angle: -1, glisse: 0, bord: 0, trait: 0 } : opt.aimants;
    const numero = ++compteur;
    let traces = [], passe = [], actif = null, mode = modes.length ? modes[0][0] : null, bloque = false, gestes = 0;
    let attente = null, minePosee = false, loupeFixe = false, visee = [L / 2, H / 2], suiteAnim = 0;

    /* ---------- Éléments ---------- */
    const barre = h('div', { 'class': 'plan-barre', role: 'group', 'aria-label': 'Instruments' });
    const reglages = h('div', { 'class': 'plan-reglages', role: 'group', 'aria-label': 'Réglages' });
    const conseil = h('p', { 'class': 'plan-conseil', role: 'status' });
    const cadre = h('div', { 'class': 'plan' });
    const racineSvg = svg('svg', { viewBox: '0 0 ' + L + ' ' + H, 'class': 'plan-feuille', role: 'group', 'aria-label': 'Feuille de dessin' });
    cadre.append(barre, racineSvg, reglages, conseil);
    zone.append(cadre);
    const idScene = 'plan-scene-' + numero;
    const scene = svg('g', { id: idScene }, racineSvg);
    const calque = {};
    ['donnees', 'empreintes', 'traces', 'correction', 'noms', 'cours', 'instruments', 'crayon'].forEach(function (n) { calque[n] = svg('g', { 'class': 'calque-' + n }, scene); });
    donnees.forEach(function (o) { MEP.dessinerObjet(o, calque.donnees); });

    /* ---------- État des instruments ---------- */
    const departs = {
      crayon: { x: 40, y: H - 30 }, regle: { x: 40, y: H - 70, rotation: 0 }, equerre: { x: 60, y: H - 40, rotation: 0 },
      rapporteur: { x: L / 2, y: H - 60, rotation: 0 }, requerre: { x: L / 2, y: H - 90, rotation: 0, glisse: 0 }, compas: { x: 110, y: H - 50, rotation: 0, ecart: 60 }
    };
    const inst = {};
    outils.forEach(function (n) {
      if (n === 'gomme') return;
      const depart = (opt.instruments || {})[n];
      inst[n] = Object.assign({ visible: false, brut: 0 }, departs[n], depart);
      if (depart && depart.visible === undefined) inst[n].visible = true;
      inst[n].brut = inst[n].rotation || 0;
      if (n === 'regle') Object.assign(inst[n], opt.regle);
    });
    const departCrayon = Object.assign({}, inst.crayon);
    const elements = {}, poignees = {};

    const poignee = function (nom, action, candidats, texte) {
      const g = svg('g', { 'class': 'poignee', 'data-prise': action }, elements[nom].g);
      svg('circle', { 'class': 'prise', r: 22 }, g);
      svg('circle', { 'class': 'rond', r: texte ? 19 : 14 }, g);
      if (texte) svg('text', { 'class': 'mot', y: 3.5 }, g, texte);
      else svg('path', { 'class': 'fleche', d: 'M-6 6A8 8 0 1 1 6 6M-10.500 4.500L-5.500 6.500L-6.500 1M10.500 4.500L5.500 6.500L6.500 1' }, g);
      poignees[nom].push({ g: g, candidats: candidats });
    };
    POSABLES.forEach(function (n) {
      if (!inst[n]) return;
      const g = svg('g', { 'class': 'instrument ' + n, 'data-instrument': n, tabindex: -1, role: 'group', 'aria-label': NOMS[n] });
      elements[n] = { g: g, corps: svg('g', {}, g) };
      poignees[n] = [];
      if (n !== 'compas') MEP.dessinerInstrument(n, elements[n].corps, inst[n]);
      if (n === 'regle') {
        const w = longueurRegle(inst[n]), courte = w < 400;
        poignee(n, 'tourner', function () { return courte ? [[w - 16, 41], [w - 60, 41], [w - 110, 41]] : [[330, 41], [390, 41], [270, 41]]; });
        poignee(n, 'tourner', function () { return courte ? [[60, 41], [110, 41], [20, 41]] : [[120, 41], [60, 41], [210, 41]]; });
      }
      if (n === 'equerre') poignee(n, 'tourner', function () { return [[30, -62], [30, -28], [16, -130]]; });
      if (n === 'rapporteur') [-65, 65].forEach(function (d) { poignee(n, 'tourner', function () { return [geo.polaire([0, 0], 100, d - 90)]; }); });
      if (n === 'requerre') [-1, 1].forEach(function (s) { poignee(n, 'tourner', function () { return [[s * 200, 30], [s * 120, 30], [s * 40, 30]]; }); });
      if (n === 'compas') {
        poignee(n, 'ecarter', function (e) { return [[e.ecart + 36, 14], [e.ecart + 14, 36], [e.ecart + 14, -36], [e.ecart - 36, 26]]; }, 'écarter');
        poignee(n, 'tracer', function (e, cote) { const t = teteCompas(e, cote); return [t, [t[0] * 0.7, t[1] * 0.6]]; }, 'tracer');
      }
    });

    // Tête du compas : du côté où elle reste visible.
    const coteCompas = function (e) {
      const v = [1, -1].map(function (c) { const p = versPlan(e, teteCompas(e, c)); return Math.min(p[0], L - p[0], p[1], H - p[1]); });
      return v[0] >= 20 || v[0] >= v[1] ? 1 : -1;
    };
    const orienterCrayon = function (p) { return [p[0] > L - 85 ? -1 : 1, p[1] < 85 ? -1 : 1]; };

    const placerPoignees = function (n) {
      const e = inst[n], prises = [];
      poignees[n].forEach(function (k) {
        const liste = k.candidats(e, e.cote || 1);
        let choix = null, mieux = -1e9;
        liste.forEach(function (l) {
          const p = versPlan(e, l), marge = Math.min(p[0], L - p[0], p[1], H - p[1]);
          if (mieux < 22 && marge > mieux) { mieux = marge; choix = l; }
        });
        const p = versPlan(e, choix);
        if (mieux < 22) { // hors de la feuille : la poignée est ramenée au bord, pour rester à portée du doigt
          p[0] = Math.max(24, Math.min(L - 24, p[0]));
          p[1] = Math.max(24, Math.min(H - 24, p[1]));
          const pas = p[0] > L / 2 ? -48 : 48; // sens choisi une fois pour toutes : sinon la poignée oscille sans fin autour du milieu
          while (prises.some(function (q) { return geo.distance(p, q) < 46; })) p[0] += pas;
          choix = versInstrument(e, p);
        }
        prises.push(p);
        k.g.setAttribute('transform', 'translate(' + choix[0].toFixed(2) + ' ' + choix[1].toFixed(2) + ') rotate(' + -e.rotation.toFixed(2) + ')');
      });
    };
    const montrer = function (n, enMouvement) {
      const e = inst[n];
      if (n === 'crayon') {
        const s = enMouvement && e.sens || orienterCrayon([e.x, e.y]);
        e.sens = s;
        elementCrayon.setAttribute('transform', 'translate(' + e.x.toFixed(2) + ' ' + e.y.toFixed(2) + ') scale(' + s.join(' ') + ')');
        elementCrayon.setAttribute('visibility', e.visible ? 'visible' : 'hidden');
        return;
      }
      const g = elements[n].g;
      if (e.visible && !g.parentNode) calque.instruments.append(g);
      if (!e.visible) { if (g.parentNode) g.parentNode.removeChild(g); return; }
      g.setAttribute('transform', 'translate(' + e.x.toFixed(3) + ' ' + e.y.toFixed(3) + ') rotate(' + e.rotation.toFixed(3) + ')');
      if (n === 'compas') {
        if (!enMouvement) e.cote = coteCompas(e);
        dessinerCompas(elements[n].corps, e, e.cote);
      }
      if (n === 'requerre') elements[n].corps.querySelector('.coulisse').setAttribute('transform', 'translate(' + e.glisse.toFixed(3) + ' 0)');
      if (!enMouvement || n === 'compas') placerPoignees(n);
    };
    const elementCrayon = svg('g', { 'class': 'crayon', 'data-crayon': 1, visibility: 'hidden' }, calque.crayon);
    MEP.dessinerInstrument('crayon', elementCrayon);

    (opt.empreintes || []).forEach(function (m) {
      const g = svg('g', { 'class': 'empreinte' }, calque.empreintes), e = Object.assign({ rotation: 0, ecart: 60, glisse: 0 }, m);
      if (m.instrument === 'crayon') g.setAttribute('transform', 'translate(' + m.x + ' ' + m.y + ') scale(' + orienterCrayon([m.x, m.y]).join(' ') + ')');
      else g.setAttribute('transform', 'translate(' + m.x + ' ' + m.y + ') rotate(' + e.rotation + ')');
      if (m.instrument === 'compas') dessinerCompas(g, e, coteCompas(e)); else MEP.dessinerInstrument(m.instrument, g, e);
    });

    /* ---------- Loupe : la scène agrandie, dans le coin opposé au doigt ---------- */
    const decoupe = svg('circle', { r: LOUPE }, svg('clipPath', { id: 'plan-decoupe-' + numero }, racineSvg));
    const loupe = svg('g', { 'class': 'plan-loupe', visibility: 'hidden' }, racineSvg);
    const vue = svg('g', { 'clip-path': 'url(#plan-decoupe-' + numero + ')' }, loupe);
    svg('rect', { width: L, height: H, 'class': 'fond' }, vue);
    const copie = svg('use', {}, vue);
    const mire = svg('path', { 'class': 'mire' }, loupe);
    const bordLoupe = svg('circle', { r: LOUPE, 'class': 'bord' }, loupe);
    const montrerLoupe = function (p, doigt) {
      if (p) visee = p;
      if (!loupeFixe && !doigt) { loupe.setAttribute('visibility', 'hidden'); copie.removeAttribute('href'); return; }
      const c = [visee[0] > L / 2 ? LOUPE + 4 : L - LOUPE - 4, LOUPE + 4];
      if (visee[1] < H / 2 && Math.abs(visee[0] - L / 2) < 110) c[1] = H - LOUPE - 4;
      [decoupe, bordLoupe].forEach(function (k) { k.setAttribute('cx', c[0]); k.setAttribute('cy', c[1]); });
      copie.setAttribute('href', '#' + idScene);
      copie.setAttribute('transform', 'translate(' + (c[0] - visee[0] * ZOOM) + ' ' + (c[1] - visee[1] * ZOOM) + ') scale(' + ZOOM + ')');
      mire.setAttribute('d', 'M' + (c[0] - 16) + ' ' + c[1] + 'h10m12 0h10M' + c[0] + ' ' + (c[1] - 16) + 'v10m0 12v10');
      loupe.setAttribute('visibility', 'visible');
    };

    /* ---------- Tracés ---------- */
    const dessinerTraces = function () {
      while (calque.traces.firstChild) calque.traces.removeChild(calque.traces.firstChild);
      traces.forEach(function (o) { MEP.dessinerObjet(o, calque.traces); });
    };
    const enCours = function (o) {
      while (calque.cours.firstChild) calque.cours.removeChild(calque.cours.firstChild);
      if (o) MEP.dessinerObjet(o, calque.cours);
    };
    const signaler = function () { gestes++; if (opt.changement) opt.changement(plan.lire()); };
    const memoriser = function () { passe.push(JSON.stringify(traces)); if (passe.length > 100) passe.shift(); };
    const ajouter = function (o) {
      memoriser();
      if (o.type === 'point' && opt.noms) {
        const pris = traces.map(function (t) { return t.nom; });
        const nom = opt.noms.filter(function (n) { return pris.indexOf(n) < 0; })[0];
        if (nom) o.nom = nom;
      }
      traces.push(o);
      dessinerTraces();
      signaler();
    };
    const annuler = function () {
      if (attente) { attente = null; enCours(null); actualiser(); return; }
      if (!passe.length) return;
      traces = JSON.parse(passe.pop());
      dessinerTraces();
      signaler();
    };
    const effacerPres = function (p) {
      let mieux = -1, d = 16;
      traces.forEach(function (o, i) {
        const e = geo.distanceObjet(o, p) - (o.type === 'point' ? 6 : 0); // un point passe avant le trait qui le porte
        if (e < d) { d = e; mieux = i; }
      });
      if (mieux < 0) return false;
      memoriser();
      traces.splice(mieux, 1);
      dessinerTraces();
      signaler();
      return true;
    };
    const cibles = function (nom) {
      const c = geo.cibles(donnees.concat(traces), opt.empreintes);
      if (inst.regle && inst.regle.visible && nom === 'compas') c.zero = [inst.regle.x, inst.regle.y];
      return c;
    };
    const bords = function () {
      return POSABLES.reduce(function (r, n) { return inst[n] && inst[n].visible ? r.concat(geo.bords(n, inst[n])) : r; }, []);
    };
    // Instruments posés au moment du tracé : l'original refuse une perpendiculaire faite sans l'équerre.
    const poses = function () {
      const r = {};
      POSABLES.forEach(function (n) { if (inst[n] && inst[n].visible) r[n] = nettoyer(inst[n]); });
      return r;
    };
    const nettoyer = function (e) {
      const r = {};
      ['visible', 'x', 'y', 'rotation', 'ecart', 'glisse', 'debut', 'longueur', 'casse'].forEach(function (k) { if (e[k] !== undefined) r[k] = e[k]; });
      return r;
    };

    /* ---------- Outil actif, boutons ---------- */
    const boutons = {};
    const bouton = function (texte, clic, plus) {
      return h('button', Object.assign({ type: 'button', 'class': 'touche', clic: function () { if (!bloque) clic(); } }, plus), texte);
    };
    const avecIcone = function (nom, texte, clic) {
      const b = bouton('', clic, { 'data-outil': nom });
      svg('path', { d: ICONES[nom] }, svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, b));
      b.append(h('span', {}, texte));
      return b;
    };
    outils.forEach(function (n) { barre.append(boutons[n] = avecIcone(n, NOMS[n], function () { basculer(n); })); });
    if (outils.indexOf('crayon') >= 0 || outils.indexOf('compas') >= 0) barre.append(avecIcone('annuler', 'Annuler', annuler));
    const boutonLoupe = avecIcone('loupe', 'Loupe', function () { loupeFixe = !loupeFixe; boutonLoupe.setAttribute('aria-pressed', String(loupeFixe)); montrerLoupe(null); });
    boutonLoupe.setAttribute('aria-pressed', 'false');
    barre.append(boutonLoupe);

    // Un appui : montrer et choisir ; encore un appui sur l'outil choisi : ranger.
    const basculer = function (n) {
      attente = null;
      enCours(null);
      if (actif === n) { if (inst[n]) inst[n].visible = false; actif = null; }
      else activer(n);
      if (inst[n]) montrer(n);
      actualiser();
      signaler();
    };
    const activer = function (n) {
      if (n === 'crayon' && actif !== 'crayon') reposer();
      actif = n;
      if (n !== 'compas') minePosee = false;
      if (inst.crayon) { inst.crayon.visible = n === 'crayon'; montrer('crayon'); }
      if (inst[n]) {
        inst[n].visible = true;
        if (n !== 'crayon') { montrer(n); if (calque.instruments.lastChild !== elements[n].g) calque.instruments.append(elements[n].g); }
      }
    };
    const actualiser = function () {
      outils.forEach(function (n) {
        const vu = n === 'gomme' ? actif === n : inst[n].visible;
        boutons[n].setAttribute('aria-pressed', String(vu));
        boutons[n].classList.toggle('actif', actif === n);
      });
      POSABLES.forEach(function (n) { if (elements[n]) elements[n].g.classList.toggle('choisi', actif === n); });
      racineSvg.setAttribute('data-actif', actif || '');
      while (reglages.firstChild) reglages.removeChild(reglages.firstChild);
      if (actif === 'crayon') {
        if (modes.length > 1) {
          modes.forEach(function (m) {
            reglages.append(bouton(m[1], function () { mode = m[0]; attente = null; enCours(null); actualiser(); }, { 'aria-pressed': String(mode === m[0]), 'data-mode': m[0] }));
          });
        }
        if (modes.length && mode !== 'libre') reglages.append(bouton(attente ? 'Finir ici' : 'Marquer', marquer, { 'data-action': 'marquer' }));
      }
      if (actif === 'gomme') reglages.append(bouton('Tout effacer', function () { if (traces.length) { memoriser(); traces = []; dessinerTraces(); signaler(); } }));
      if (actif === 'compas' && fixes.indexOf(actif) < 0) {
        reglages.append(bouton(minePosee ? 'Lever la mine' : 'Poser la mine', function () { minePosee = !minePosee; actualiser(); }, { 'aria-pressed': String(minePosee), 'data-action': 'mine' }));
        reglages.append(bouton('Fermer', function () { ouvrir(-1); }, { 'aria-label': 'Fermer le compas un peu' }), bouton('Ouvrir', function () { ouvrir(1); }, { 'aria-label': 'Ouvrir le compas un peu' }));
      }
      if (inst[actif] && actif !== 'crayon' && fixes.indexOf(actif) < 0) {
        [['↺ 10°', -10, 'à gauche de 10 degrés'], ['↺ 1°', -1, 'à gauche de 1 degré'], ['↻ 1°', 1, 'à droite de 1 degré'], ['↻ 10°', 10, 'à droite de 10 degrés']].forEach(function (b) {
          reglages.append(bouton(b[0], function () { tourner(b[1]); }, { 'aria-label': 'Tourner ' + b[2] }));
        });
      }
      if (actif === 'requerre') [['⇤ équerre', -1, 'à gauche'], ['équerre ⇥', 1, 'à droite']].forEach(function (b) { reglages.append(bouton(b[0], function () { coulisser(b[1]); }, { 'aria-label': 'Faire coulisser l’équerre ' + b[2] })); });
      if (inst[actif] && fixes.indexOf(actif) < 0) {
        [['←', -1, 0, 'à gauche'], ['↑', 0, -1, 'vers le haut'], ['↓', 0, 1, 'vers le bas'], ['→', 1, 0, 'à droite']].forEach(function (b) {
          reglages.append(bouton(b[0], function () { decaler(b[1], b[2]); }, { 'class': 'touche fleche-plan', 'aria-label': 'Déplacer un peu ' + b[3] }));
        });
      }
      if (!reglages.firstChild && outils.length) reglages.append(h('span', { 'class': 'plan-vide' }, 'Choisis un instrument.'));
      dire(attente ? 'Départ marqué. Touche maintenant l’arrivée.' : actif ? CONSEILS[actif] : '');
    };
    const dire = function (t) { conseil.textContent = t; };

    /* ---------- Réglages fins ---------- */
    const immobile = function () { return bloque || !inst[actif] || fixes.indexOf(actif) >= 0; };
    const decaler = function (dx, dy, aimanter) {
      if (immobile()) return;
      const e = inst[actif];
      e.x = Math.max(0, Math.min(L, e.x + dx));
      e.y = Math.max(0, Math.min(H, e.y + dy));
      if (aimanter) {
        if (actif === 'crayon') { const p = geo.accrocherCrayon([e.x, e.y], cibles(), bords(), aimants).p; e.x = p[0]; e.y = p[1]; }
        else Object.assign(e, geo.accrocher(actif, e, cibles(actif), aimants));
      }
      montrer(actif);
      if (attente) enCours(traitVers([e.x, e.y]).o);
      montrerLoupe([e.x, e.y]);
      signaler();
    };
    const tourner = function (d) {
      if (immobile() || actif === 'crayon') return;
      const e = inst[actif];
      if (actif === 'compas') {
        const depart = e.rotation;
        e.rotation = norme360(depart + d);
        if (minePosee) prolonger(depart, d);
      } else {
        e.brut = norme360(e.brut + d); // la rotation demandée s'ajoute, même quand l'aimant retient l'instrument
        e.rotation = geo.accrocherRotation(actif, Object.assign({}, e, { rotation: e.brut }), cibles(), aimants);
      }
      montrer(actif);
      signaler();
    };
    // Arc tracé aux boutons ou au clavier : prolonge le dernier arc s'il s'arrêtait ici.
    const prolonger = function (depart, d) {
      const e = inst.compas, o = traces[traces.length - 1];
      if (o && o.type === 'arc' && geo.distance(o.centre, [e.x, e.y]) < 0.01 && Math.abs(o.rayon - e.ecart) < 0.01 && o.balayage * d > 0 &&
          Math.abs(geo.ecartAngle(o.depart + o.balayage, depart)) < 0.01) {
        memoriser();
        o.balayage = Math.max(-360, Math.min(360, o.balayage + d));
        dessinerTraces();
      } else ajouter({ type: 'arc', centre: [e.x, e.y], rayon: e.ecart, depart: depart, balayage: d });
    };
    const ouvrir = function (d) {
      if (immobile()) return;
      const e = inst.compas;
      e.ecart = Math.max(ECART_MIN, Math.min(ECART_MAX, e.ecart + d));
      montrer('compas');
      montrerLoupe(geo.mine(e));
      signaler();
    };
    const coulisser = function (d) {
      if (bloque) return;
      const e = inst.requerre;
      e.glisse = Math.max(-COURSE, Math.min(COURSE, e.glisse + d));
      montrer('requerre');
      signaler();
    };

    /* ---------- Crayon ---------- */
    const traitVers = function (p) {
      const r = mode === 'point' ? geo.accrocherCrayon(p, cibles(), bords(), aimants) : geo.guider(attente.p, p, cibles(), bords(), aimants);
      return { p: r.p, o: { type: mode, a: attente && attente.p, b: r.p, bord: r.bord, poses: poses(), classe: 'cours' } };
    };
    const finirTrait = function (p) {
      const r = traitVers(p), a = attente.p;
      attente = null;
      enCours(null);
      if (geo.distance(a, r.p) >= 3) { delete r.o.classe; ajouter(r.o); }
      actualiser();
      return r.p;
    };
    const poserPoint = function (p) {
      if (cibles().points.some(function (q) { return geo.distance(q, p) < 0.5; }) && traces.some(function (o) { return o.type === 'point' && geo.distance(o.p, p) < 0.5; })) return;
      ajouter({ type: 'point', p: p, poses: poses() });
    };
    const marquer = function () {
      if (bloque || actif !== 'crayon' || !mode) return;
      const p = [inst.crayon.x, inst.crayon.y];
      if (mode === 'point') poserPoint(p);
      else if (attente) finirTrait(p);
      else { attente = { p: p }; enCours({ type: 'point', p: p, classe: 'cours' }); actualiser(); }
    };
    // Après un tracé au doigt, le crayon retourne à sa place : son corps ne gêne pas le tracé suivant.
    const reposer = function () { mener([departCrayon.x, departCrayon.y]); };
    const mener = function (p, enMouvement) { inst.crayon.x = p[0]; inst.crayon.y = p[1]; montrer('crayon', enMouvement); };

    /* ---------- Gestes : chacun renvoie { bouger(p), finir(), abandonner() } ---------- */
    const borner = function (p) { return [Math.max(0, Math.min(L, p[0])), Math.max(0, Math.min(H, p[1]))]; };
    const gesteInstrument = function (n, prise, p0) {
      const e = inst[n], avant = JSON.stringify(e), o0 = [e.x, e.y], cap0 = geo.cap(o0, p0), c = cibles(n);
      const annule = function () { Object.assign(e, JSON.parse(avant)); enCours(null); montrer(n); };
      let bougea = false, vise = function () { return [e.x, e.y]; }, faire = null, finir = null;
      if (prise === 'glisser') {
        const x0 = versInstrument(e, p0)[0] - e.glisse;
        faire = function (p) { e.glisse = geo.accrocherGlisse(Object.assign({}, e, { glisse: versInstrument(e, p)[0] - x0 }), c, aimants); };
        vise = function () { return versPlan(e, [e.glisse, 0]); };
      } else if (fixes.indexOf(n) >= 0) return null;
      else if (prise === 'tourner') {
        const depart = e.rotation;
        faire = function (p) {
          e.brut = norme360(Math.round(depart + geo.ecartAngle(cap0, geo.cap(o0, p))));
          e.rotation = geo.accrocherRotation(n, Object.assign({}, e, { rotation: e.brut }), c, aimants);
        };
        finir = function () { Object.assign(e, geo.accrocher(n, e, c, aimants)); };
      } else if (prise === 'ecarter') {
        const ecart0 = e.ecart, m = geo.mine(e), dx = m[0] - p0[0], dy = m[1] - p0[1], b = bords();
        faire = function (p) {
          const libre = borner([p[0] + dx, p[1] + dy]), q = geo.accrocherMine(libre, c, b, aimants);
          let d = geo.distance(o0, q);
          if (d < 1) return;
          if (q === libre && Math.abs(d - ecart0) < 3) d = ecart0; // on change de direction en gardant l'écartement
          e.ecart = Math.max(ECART_MIN, Math.min(ECART_MAX, d));
          e.rotation = norme360(geo.cap(o0, q));
        };
        vise = function () { return geo.mine(e); };
      } else if (prise === 'tracer') {
        const depart = e.rotation;
        let cap = cap0, tour = 0;
        const arc = function () { return { type: 'arc', centre: o0, rayon: e.ecart, depart: depart, balayage: tour }; };
        faire = function (p) {
          const d = geo.cap(o0, p);
          tour = Math.max(-360, Math.min(360, tour + geo.ecartAngle(cap, d)));
          cap = d;
          e.rotation = norme360(depart + tour);
          enCours(Object.assign(arc(), { classe: 'cours' }));
        };
        finir = function () { enCours(null); if (Math.abs(tour) >= 1) ajouter(arc()); };
        vise = function () { return geo.mine(e); };
      } else {
        const rot0 = e.rotation;
        faire = function (p) {
          const q = borner([o0[0] + p[0] - p0[0], o0[1] + p[1] - p0[1]]);
          Object.assign(e, geo.accrocher(n, Object.assign({}, e, { x: q[0], y: q[1], rotation: rot0 }), c, aimants));
        };
        finir = function () { e.brut = e.rotation; };
      }
      return {
        vise: vise,
        bouger: function (p) { if (!bougea && geo.distance(p, p0) < 2) return; bougea = true; faire(p); montrer(n, true); },
        finir: function () { if (bougea && finir) finir(); montrer(n); if (bougea) signaler(); },
        abandonner: annule
      };
    };
    const gesteCrayonTenu = function (p0) { // le crayon est tenu par son corps : la mine reste visible
      const e = inst.crayon, o0 = [e.x, e.y], c = cibles(), b = bords();
      let bougea = false;
      return {
        vise: function () { return [e.x, e.y]; },
        bouger: function (p) {
          const q = borner([o0[0] + p[0] - p0[0], o0[1] + p[1] - p0[1]]);
          bougea = true;
          if (attente) { const t = traitVers(q); enCours(t.o); mener(t.p, true); } else mener(geo.accrocherCrayon(q, c, b, aimants).p, true);
        },
        finir: function () { montrer('crayon'); if (bougea) signaler(); },
        abandonner: function () { mener(o0); }
      };
    };
    const gesteTrace = function (p0) {
      const e = inst.crayon, reprise = !!attente, avant = [e.x, e.y];
      if (mode === 'libre') {
        const points = [p0];
        return {
          vise: function () { return points[points.length - 1]; },
          bouger: function (p) { p = borner(p); if (geo.distance(p, points[points.length - 1]) > 2) { points.push(p); mener(p, true); enCours({ type: 'libre', points: points, classe: 'cours' }); } },
          finir: function () { enCours(null); if (points.length > 1) ajouter({ type: 'libre', points: points }); reposer(); },
          abandonner: function () { enCours(null); }
        };
      }
      if (mode === 'point') {
        let q = null;
        const viser = function (p) { q = traitVers(borner(p)).p; mener(q, true); enCours({ type: 'point', p: q, classe: 'cours' }); };
        viser(p0);
        return { vise: function () { return q; }, bouger: viser, finir: function () { enCours(null); poserPoint(q); reposer(); }, abandonner: function () { enCours(null); mener(avant); } };
      }
      let fin = p0, bougea = false, depart = null, premier = null;
      const c = cibles(), b = bords();
      const tirer = function (p) { const t = traitVers(p); enCours(t.o); mener(t.p, true); };
      if (reprise) tirer(p0);
      else { depart = premier = geo.accrocherCrayon(p0, c, b, aimants).p; mener(depart); enCours({ type: 'point', p: depart, classe: 'cours' }); }
      return {
        vise: function () { return [e.x, e.y]; },
        bouger: function (p) {
          fin = borner(p);
          if (!bougea && !reprise && geo.distance(fin, p0) >= 12) { bougea = true; attente = { p: premier }; } // le trait part de l'endroit touché
          if (bougea || reprise) tirer(fin);
          else { depart = geo.accrocherCrayon(fin, c, b, aimants).p; mener(depart, true); enCours({ type: 'point', p: depart, classe: 'cours' }); }
        },
        finir: function () { // simple appui : premier bout ; glissement ou second appui : trait terminé
          if (bougea || reprise) finirTrait(fin);
          else { attente = { p: depart }; actualiser(); }
          reposer();
        },
        abandonner: function () { if (!reprise) attente = null; enCours(attente ? { type: 'point', p: attente.p, classe: 'cours' } : null); mener(avant); actualiser(); }
      };
    };
    const gesteGomme = function (p0) {
      effacerPres(p0);
      let dernier = p0;
      return { vise: function () { return dernier; }, bouger: function (p) { if (geo.distance(p, dernier) > 6) { dernier = p; effacerPres(p); } }, finir: function () {}, abandonner: function () {} };
    };

    const point = function (ev) {
      const p = racineSvg.createSVGPoint();
      p.x = ev.clientX; p.y = ev.clientY;
      const q = p.matrixTransform(racineSvg.getScreenCTM().inverse());
      return [q.x, q.y];
    };
    const remonter = function (cible, attribut) {
      for (let n = cible; n && n !== racineSvg; n = n.parentNode) if (n.getAttribute && n.getAttribute(attribut)) return n.getAttribute(attribut);
      return null;
    };
    let geste = null, doigt = null;
    racineSvg.addEventListener('pointerdown', function (ev) {
      if (bloque || doigt !== null || ev.button) return; // un seul doigt : la paume posée ensuite est ignorée
      const p = point(ev);
      if (actif === 'crayon' && mode) {
        const c = cibles(), pres = c.points.concat(c.intersections).some(function (q) { return geo.distance(p, q) < 14; });
        geste = remonter(ev.target, 'data-crayon') && !pres ? gesteCrayonTenu(p) : gesteTrace(p);
      } else if (actif === 'crayon') geste = gesteCrayonTenu(p);
      else if (actif === 'gomme') geste = gesteGomme(p);
      else {
        const n = remonter(ev.target, 'data-instrument');
        if (!n) return;
        if (actif !== n) { activer(n); actualiser(); }
        geste = gesteInstrument(n, remonter(ev.target, 'data-prise'), p);
      }
      if (!geste) return;
      ev.preventDefault();
      doigt = ev.pointerId;
      racineSvg.setPointerCapture(doigt);
      montrerLoupe(geste.vise(), ev.pointerType !== 'mouse');
    });
    racineSvg.addEventListener('pointermove', function (ev) {
      if (ev.pointerId !== doigt) return;
      geste.bouger(point(ev));
      montrerLoupe(geste.vise(), ev.pointerType !== 'mouse');
    });
    const terminer = function (ev, fait) {
      if (ev.pointerId !== doigt) return;
      doigt = null;
      const g = geste;
      geste = null;
      if (fait) g.bouger(point(ev)); // le dernier mouvement peut manquer
      if (fait) g.finir(); else g.abandonner();
      montrerLoupe(g.vise(), false);
    };
    racineSvg.addEventListener('pointerup', function (ev) { terminer(ev, true); });
    racineSvg.addEventListener('pointercancel', function (ev) { terminer(ev, false); });

    /* ---------- Clavier : flèches 1 unité, avec Maj 10, comme dans l'original ---------- */
    cadre.addEventListener('keydown', function (ev) {
      if (bloque || ev.ctrlKey || ev.altKey || ev.metaKey || !actif) return;
      const pas = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key];
      const tour = { '+': 1, '-': -1, PageUp: -10, PageDown: 10 }[ev.key];
      const k = ev.shiftKey ? 10 : 1;
      if (pas) decaler(pas[0] * k, pas[1] * k, ev.shiftKey);
      else if (tour && inst[actif] && actif !== 'crayon') tourner(tour);
      else if (actif === 'compas' && /^[of]$/i.test(ev.key)) ouvrir((ev.key.toLowerCase() === 'o' ? 1 : -1) * k);
      else if (actif === 'requerre' && /^[gd]$/i.test(ev.key)) coulisser((ev.key.toLowerCase() === 'd' ? 1 : -1) * k);
      else if (ev.key === ' ' && ev.target.tagName !== 'BUTTON' && actif === 'crayon') marquer();
      else if (ev.key === ' ' && ev.target.tagName !== 'BUTTON' && actif === 'compas') { minePosee = !minePosee; actualiser(); }
      else if (ev.key === 'Escape' && attente) annuler();
      else return;
      ev.preventDefault();
      ev.stopPropagation();
    });
    racineSvg.setAttribute('tabindex', 0);

    // Prises d'au moins 48 px à l'écran, quelle que soit l'échelle.
    const ajuster = function () {
      if (!cadre.isConnected) { window.removeEventListener('resize', ajuster); return; }
      const m = racineSvg.getScreenCTM();
      if (!m || !m.a) return;
      POSABLES.forEach(function (n) { (poignees[n] || []).forEach(function (k) { k.g.firstChild.setAttribute('r', Math.max(18, 24 / m.a).toFixed(1)); }); });
    };
    window.addEventListener('resize', ajuster);

    /* ---------- Correction animée ----------
     * etapes : [{ texte, cacher: ['regle'], instruments: { regle: { x, y, rotation } }, objets: [ … ] }].
     * Chaque étape amène les instruments, puis trace ses objets en trait épais.
     * À la fin, les instruments sont rangés si la dernière étape a tracé quelque chose : la figure reste lisible.
     * Sinon l'instrument montre une mesure ou une pose : il reste. garder: true ou false, dans la dernière étape, décide autrement.
     * lire() donne toujours les poses de la fin : seul l'affichage change. */
    const cacherInstruments = function (oui) {
      [calque.instruments, calque.crayon, loupe].forEach(function (c) { if (oui) c.setAttribute('display', 'none'); else c.removeAttribute('display'); });
    };
    /* Place des noms, calculée une fois au départ de la correction, avec tout ce qu'elle va tracer : aucun nom ne saute ensuite.
     * Les noms donnés, ceux de l'élève et ceux de la correction s'écartent des traits et les uns des autres. */
    let remettreNoms = null, placesNoms = [];
    const preparerNoms = function (etapes) {
      const objets = etapes.reduce(function (l, s) { return l.concat(s.objets || []); }, []);
      const textes = objets.map(function (o) { return MEP.dessinerObjet(o, calque.correction).querySelector('text'); });
      remettreNoms = MEP.placerNoms(racineSvg, { exclure: '.calque-empreintes,.calque-cours,.calque-instruments,.calque-crayon,.plan-loupe', dessus: calque.noms });
      placesNoms = textes.map(function (t) {
        if (!t) return null;
        const halo = t.parentNode === calque.noms;
        if (halo) calque.noms.removeChild(t);
        return { x: t.getAttribute('x'), y: t.getAttribute('y'), style: halo ? t.getAttribute('style') : null };
      });
      while (calque.correction.firstChild) calque.correction.removeChild(calque.correction.firstChild);
    };
    const placerNom = function (g, place, fini) {
      const t = g.querySelector('text');
      if (!t || !place) return;
      t.setAttribute('x', place.x);
      t.setAttribute('y', place.y);
      if (!fini || place.style === null) return;
      t.setAttribute('style', place.style);
      t.classList.add('halo-blanc');
      calque.noms.append(t);
    };
    const boutonsAnim = function (etapes) {
      while (reglages.firstChild) reglages.removeChild(reglages.firstChild);
      const b = function (t, f) { reglages.append(h('button', { type: 'button', 'class': 'touche', clic: f }, t)); };
      b('Revoir la correction', function () { plan.animer(etapes); });
      b('Aller à la fin', function () { plan.animer(etapes, true); });
    };
    const interpoler = function (duree, jeton, faire, fini) {
      let debut = null;
      const pas = function (t) {
        if (jeton !== suiteAnim || !cadre.isConnected) return;
        if (debut === null) debut = t;
        const k = duree ? Math.min(1, (t - debut) / duree) : 1;
        faire(k);
        if (k < 1) window.requestAnimationFrame(pas); else fini();
      };
      if (duree) window.requestAnimationFrame(pas); else pas(0);
    };
    let initial = null; // instruments à la fin du travail de l'élève, pour pouvoir revoir la correction
    const plan = {
      element: cadre,
      svg: racineSvg,
      // Copie des tracés de l'élève et des poses, sans lien avec l'affichage.
      lire: function () {
        const r = { gestes: gestes, objets: traces, instruments: {} };
        Object.keys(inst).forEach(function (n) { r.instruments[n] = nettoyer(inst[n]); });
        return JSON.parse(JSON.stringify(r));
      },
      poser: function (n, e) { Object.assign(inst[n], { visible: true }, e); inst[n].brut = inst[n].rotation || 0; montrer(n); actualiser(); },
      ranger: function (n) { inst[n].visible = false; if (actif === n) actif = null; montrer(n); actualiser(); },
      tracer: function (o) { ajouter(o); },
      bloquer: function () {
        bloque = true;
        attente = null;
        enCours(null);
        cadre.classList.add('bloque');
        barre.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        reglages.querySelectorAll('button').forEach(function (b) { if (!initial) b.disabled = true; });
      },
      animer: function (etapes, vite) {
        const jeton = ++suiteAnim, calme = vite || window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        bloque = true;
        attente = null;
        enCours(null);
        cadre.classList.add('en-correction');
        if (!initial) initial = JSON.stringify(inst);
        else { const e = JSON.parse(initial); Object.keys(e).forEach(function (n) { Object.assign(inst[n], e[n]); montrer(n); }); }
        if (remettreNoms) remettreNoms();
        [calque.correction, calque.noms].forEach(function (c) { while (c.firstChild) c.removeChild(c.firstChild); });
        preparerNoms(etapes);
        let rangObjet = 0;
        boutonsAnim(etapes);
        cadre.setAttribute('data-correction', 'encours');
        cacherInstruments(false);
        const derniere = etapes[etapes.length - 1] || {}, ranger = derniere.garder === undefined ? (derniere.objets || []).length > 0 : !derniere.garder;
        const tracer = function (liste, i, suite) {
          if (i >= liste.length) { suite(); return; }
          const o = Object.assign({}, liste[i]), place = placesNoms[rangObjet++];
          let g = null;
          interpoler(calme || o.type === 'point' ? 0 : 900, jeton, function (k) {
            const v = Object.assign({}, o);
            if (o.type === 'arc') {
              v.balayage = o.balayage * k;
              if (inst.compas && inst.compas.visible) { Object.assign(inst.compas, { x: o.centre[0], y: o.centre[1], ecart: o.rayon, rotation: norme360(o.depart + v.balayage) }); montrer('compas'); }
            } else if (estLigne(o)) {
              if (k < 1) v.type = 'segment';
              v.b = k < 1 ? [o.a[0] + k * (o.b[0] - o.a[0]), o.a[1] + k * (o.b[1] - o.a[1])] : o.b;
              if (inst.crayon) { inst.crayon.visible = true; mener(v.b); }
            }
            if (g) g.parentNode.removeChild(g);
            g = MEP.dessinerObjet(v, calque.correction);
            placerNom(g, place, k === 1);
          }, function () { tracer(liste, i + 1, suite); });
        };
        const jouer = function (i) {
          if (i >= etapes.length) { cacherInstruments(ranger); cadre.setAttribute('data-correction', 'finie'); return; }
          const s = etapes[i], mouvements = [];
          dire(calme ? etapes.map(function (e) { return e.texte; }).join(' ') : (etapes.length > 1 ? 'Étape ' + (i + 1) + ' sur ' + etapes.length + ' : ' : '') + s.texte);
          (s.cacher || []).forEach(function (n) { if (inst[n]) { inst[n].visible = false; montrer(n); } });
          Object.keys(s.instruments || {}).forEach(function (n) {
            if (!inst[n]) return;
            const de = Object.assign({}, inst[n]), a = s.instruments[n];
            inst[n].visible = true;
            mouvements.push(function (k) {
              ['x', 'y', 'ecart', 'glisse'].forEach(function (c) { if (a[c] !== undefined) inst[n][c] = de[c] + k * (a[c] - de[c]); });
              if (a.rotation !== undefined) inst[n].rotation = norme360(k < 1 ? de.rotation + k * geo.ecartAngle(de.rotation, a.rotation) : a.rotation);
              montrer(n);
            });
          });
          interpoler(calme || !mouvements.length ? 0 : 900, jeton, function (k) { mouvements.forEach(function (f) { f(k); }); }, function () {
            tracer(s.objets || [], 0, function () {
              if (calme || i === etapes.length - 1 && !ranger) { jouer(i + 1); return; }
              setTimeout(function () { if (jeton === suiteAnim && cadre.isConnected) jouer(i + 1); }, 1400);
            });
          });
        };
        jouer(0);
      }
    };

    if (opt.actif) activer(opt.actif);
    Object.keys(inst).forEach(function (n) { montrer(n); });
    actualiser();
    ajuster();
    return plan;
  };

  /* ================================================================
   * 4. PRISE EN MAIN D'UN INSTRUMENT (exercices 6G0s1ex1 à 6G0s1ex6)
   * Cinq questions, comme dans l'original : montrer, ranger, poser sur
   * l'empreinte, poser sur l'empreinte tournée, puis utiliser.
   * ================================================================ */

  const maj = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
  /*
   * c : id, titre, instrument, article (« la règle »), aide (textes), plan (options communes),
   *     poser(numero, alea) -> pose de l'empreinte des questions 3 et 4,
   *     quatrieme (facultatif) et cinquieme : { tirer(alea), consigne, options(q), verifier(q, r), etapes(q), explication }
   *     messages : codes d'erreur en plus.
   */
  MEP.priseEnMain = function (c) {
    const n = c.instrument, nom = NOMS[n], bouton = '« ' + nom + ' »';
    const etape = {
      1: {
        tirer: function () { return {}; }, consigne: 'Active ' + c.article + '.', options: function () { return {}; },
        verifier: function (q, r) { return r.instruments[n].visible ? 'juste' : 'cache'; },
        etapes: function () { const i = {}; i[n] = {}; return [{ texte: 'Un appui sur le bouton ' + bouton + ' fait apparaître ' + c.article + '.', instruments: i }]; },
        explication: 'Il suffit de toucher le bouton ' + bouton + '.'
      },
      2: {
        tirer: function () { return {}; }, consigne: 'Masque ' + c.article + '.',
        options: function () { const i = {}; i[n] = { visible: true }; return { instruments: i, actif: n }; },
        verifier: function (q, r) { return r.instruments[n].visible ? 'montre' : 'juste'; },
        etapes: function () { return [{ texte: 'Un nouvel appui sur le bouton ' + bouton + ' range ' + c.article + '.', cacher: [n] }]; },
        explication: 'Il suffit de toucher à nouveau le bouton ' + bouton + '.'
      },
      3: {
        tirer: function (alea, numero) { return { pose: c.poser(numero, alea) }; },
        consigne: 'Amène ' + c.article + ' sur son empreinte (en pointillés).',
        options: function (q) { return { empreintes: [Object.assign({ instrument: n }, q.pose)] }; },
        verifier: function (q, r) {
          const e = r.instruments[n];
          if (!e.visible) return 'cache';
          if (geo.poseJuste(e, q.pose)) return 'juste';
          return geo.poseJuste(e, { x: q.pose.x, y: q.pose.y }) ? 'tourne' : 'place';
        },
        etapes: function (q) { const i = {}; i[n] = q.pose; return [{ texte: maj(c.article) + ' recouvre exactement son empreinte.', instruments: i }]; },
        explication: 'Regarde comment ' + c.article + ' recouvre son empreinte.'
      }
    };
    etape[4] = c.quatrieme || etape[3];
    etape[5] = c.cinquieme;
    const exo = {
      id: c.id,
      titre: c.titre,
      questions: 5,
      essais: 3, // l'original laissait recommencer sans limite, sans jamais montrer la réponse
      messages: Object.assign({
        cache: 'Il faut d’abord toucher le bouton ' + bouton + ' pour voir ' + c.article + '.',
        montre: 'On voit encore ' + c.article + ' !',
        place: 'Ce n’est pas au bon endroit !',
        tourne: 'L’endroit est bon, mais il faut encore tourner ' + c.article + ' !',
        faux: 'Faux !'
      }, c.messages),
      tirer: function (numero, alea) {
        const k = (numero - 1) % 5 + 1;
        return Object.assign({ etape: k }, etape[k].tirer(alea, k));
      },
      // reponse : ce que renvoie plan.lire()
      verifier: function (q, reponse) {
        if (!reponse || !reponse.instruments || !reponse.gestes) return 'vide';
        return etape[q.etape].verifier(q, reponse);
      },
      solution: function () { return undefined; },
      etapes: function (q) { return etape[q.etape].etapes(q); },
      explication: function (q) { return etape[q.etape].explication; },
      consigne: function (q) { return etape[q.etape].consigne; },
      saisie: [], // tout se fait sur la figure
      modules: ['rapporteur', 'instruments'],
      styles: ['instruments'],
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, Object.assign({ outils: [n], modes: [] }, c.plan, etape[q.etape].options(q)));
        return {
          lire: function () { return plan.lire(); },
          corriger: function () { plan.animer(exo.etapes(q)); },
          bloquer: plan.bloquer,
          plan: plan
        };
      },
      aide: function (zone) { zone.append(MEP.html('ol', {}, c.aide.map(function (t) { return MEP.html('li', {}, t); }))); }
    };
    exo.regles = exo.aide; // l'original donne le mode d'emploi dès le début (le « ? »)
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
