/*
 * exercices/communs/5G1construire.js — symétrie centrale : placer des points avec les instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  // À appeler dans une fonction : MEP.geo n'existe qu'une fois instruments.js chargé.
  const gc = MEP.gc = MEP.gc || {};
  const L = 720, H = 420, TOL = gc.TOL = 5, PRESQUE = gc.PRESQUE = 10; // 5 unités : moins de 2 mm sur la feuille
  const MARGE = 45;
  const g5 = function () { return MEP.g5; };
  gc.surFeuille = function (p) { return g5().dedans(p, MARGE, L, H); };
  const autour = gc.autour = function (o, d, cap) { return g5().arrondi(MEP.polaire(o[0], o[1], d, cap)); };
  // Direction qui n'est ni horizontale ni verticale, pour que la règle serve vraiment.
  gc.oblique = function (alea) { let c; do { c = alea.entier(0, 359); } while (c % 90 < 6 || c % 90 > 84); return c; };

  /* ---------- Feuille de départ ---------- */

  // o : { points: [{ p, nom }], segments: [[a, b]], droites: [{ a, b, nom }], reserves: [[x, y]] }
  gc.objets = function (o) {
    const segments = o.segments || [], droites = o.droites || [], n = g5().noms({ points: o.points, droites: droites, traits: segments, reserves: (o.reserves || []).reduce(function (l, p) { return l.concat([p, [p[0] + 12, p[1] - 14]]); }, []) });
    const ecart = function (a, b) { return g5().arrondi([a[0] - b[0], a[1] - b[1]]); };
    return segments.map(function (s) { return { type: 'segment', a: s[0], b: s[1] }; })
      .concat(droites.map(function (d, i) { return { type: 'droite', a: d.a, b: d.b, nom: d.nom, lettre: ecart(n.droites[i], MEP.geo.milieu(d.a, d.b)) }; }),
        o.points.map(function (p, i) { return { type: 'point', p: p.p, nom: p.nom, lettre: ecart(n.points[i], p.p) }; }));
  };
  gc.cotes = function (t) { return t.map(function (p, i) { return [p, t[(i + 1) % t.length]]; }); };

  /* ---------- Choisir le nom du prochain point (d'après 6G5construire) ---------- */

  const choisirNom = function (zone, noms) {
    const ordre = noms.slice(), boite = MEP.html('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;padding:4px', role: 'group', 'aria-label': 'Nom du prochain point' });
    let pris = [], bloque = false;
    const boutons = ordre.map(function (n) {
      const b = MEP.html('button', { type: 'button', 'data-nom': n, style: 'min-width:64px;min-height:44px;margin:3px;font-size:18px' }, n);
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

  /* ---------- Correction animée ---------- */

  const pose = gc.pose = function (c, vers) { return { x: c[0], y: c[1], rotation: MEP.normaliser(MEP.direction(c, vers)) }; };
  const arc = function (c, p) { return { type: 'arc', centre: c, rayon: gc.dist(c, p), depart: MEP.direction(c, p) - 14, balayage: 28 }; };
  const cm = gc.cm = function (d) { const mm = Math.round(d / 3); return (Math.abs(mm * 3 - d) < 0.2 ? '' : 'environ ') + MEP.decimal(mm, 1).texte() + ' cm'; };
  // Symétrique de A (nom a) par rapport à O (nom o). methode : 'regle' (on mesure) ou 'compas' (on reporte).
  gc.etapesPoint = function (methode, A, O, S, a, o, s, lettre) {
    const point = Object.assign({ type: 'point', p: S, nom: s }, lettre ? { lettre: lettre } : {}), d = gc.dist(A, O);
    if (d < 0.1) return [{ texte: 'Le point ' + o + ' est le centre de la symétrie : il est son propre symétrique. ' + s + ' est au même endroit.', objets: [point] }];
    if (methode === 'regle') return [
      { texte: 'Avec la règle, on mesure ' + a + o + ' : ' + cm(d) + '.', instruments: { regle: pose(A, O) } },
      { texte: 'Sur la droite (' + a + o + '), on place ' + s + ' à la même distance de ' + o + ', de l’autre côté.', instruments: { regle: pose(O, S) }, objets: [point] }
    ];
    return [
      { texte: 'On trace la droite (' + a + o + ').', cacher: ['regle', 'requerre', 'compas'], objets: [{ type: 'droite', a: A, b: O }] },
      { texte: 'Pointe en ' + o + ', on écarte le compas jusqu’à ' + a + '.', instruments: { compas: Object.assign(pose(O, A), { ecart: d }) } },
      { texte: 'Avec le même écartement, on coupe la droite de l’autre côté de ' + o + ' : c’est ' + s + '.', instruments: { compas: Object.assign(pose(O, S), { ecart: d }) }, objets: [arc(O, S), point] }
    ];
  };

  /* ---------- Partie commune ---------- */

  // methode : pour les outils ; o : { objets, noms, instruments, modes } ; etapes(lu) : correction.
  const OUTILS = gc.OUTILS = { regle: ['crayon', 'gomme', 'regle'], compas: ['crayon', 'gomme', 'requerre', 'compas'], crayon: ['crayon', 'gomme'], requerre: ['crayon', 'gomme', 'requerre'] };
  gc.feuille = function (zone, o) {
    const noms = o.noms.slice();
    let choix = null, dernier = null;
    const plan = MEP.creerPlan(zone, { outils: o.outils || OUTILS[o.methode], modes: o.modes || ['point', 'droite'], objets: o.objets, noms: noms, instruments: o.instruments || {}, changement: function (lu) { dernier = lu; if (choix) choix.changer(lu); } });
    if (noms.length > 1) choix = choisirNom(zone, noms);
    return { lire: function () { return plan.lire(); }, corriger: function () { if (choix) choix.bloquer(); plan.animer(o.etapes(dernier)); }, bloquer: function () { if (choix) choix.bloquer(); plan.bloquer(); } };
  };
  gc.pointsPoses = function (r) { return r.objets.filter(function (o) { return o.type === 'point'; }); };
  const regles = function (plusieurs) {
    return function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Touche un instrument pour le montrer, puis fais-le glisser. La poignée ronde le fait tourner ; les boutons le règlent degré par degré.'),
        h('p', {}, 'Le crayon s’accroche aux points, au bord des instruments et aux croisements. Pour tracer une droite, choisis « Droite », puis touche deux points. Marque ta réponse en mode « Point ».'));
      if (plusieurs) zone.append(h('p', {}, 'Tu peux placer les points dans l’ordre que tu veux : choisis d’abord le nom du prochain point, sous la feuille.'));
    };
  };
  const base = { essais: 2, modules: ['nombres', 'instruments', 'exercices/communs/6G5', 'exercices/communs/5G1', 'exercices/communs/5G1construire'], styles: ['instruments'], saisie: [], solution: function () { return undefined; } };
  const AUCUN = 'Je ne vois aucun point : choisis « Point » avec le crayon et marque ta réponse !';
  gc.AVEC = { regle: 'Sers-toi de la règle graduée.', compas: 'Sers-toi du compas. La règle-équerre n’a pas de graduations : elle sert seulement à tracer.' };

  // Un point à placer. q : { but, nomBut, donnes: [{ p, nom }], methode } ; exo.erreur(p, q) donne le code.
  gc.unPoint = function (exo) {
    const moi = Object.assign({}, base, {
      remarques: { vide: function (q) { return 'Il faut placer le point ' + q.nomBut + ' !'; }, aucun: AUCUN, trop: 'Il y a trop de points : efface ceux qui ne servent pas !' },
      messages: Object.assign({ precision: 'Presque ! Ton point n’est pas assez précis.' }, gc.MESSAGES),
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        let l = gc.pointsPoses(r);
        if (!l.length) return 'aucun';
        if (l.length > 1) l = l.filter(function (o) { return !q.donnes.some(function (d) { return gc.dist(d.p, o.p) <= TOL; }); }); // points donnés, marqués une deuxième fois
        if (!l.length) l = gc.pointsPoses(r).slice(-1);
        if (l.length !== 1) return 'trop';
        const d = gc.dist(l[0].p, q.but);
        return d <= TOL ? 'juste' : d <= PRESQUE ? 'precision' : moi.erreur(l[0].p, q);
      },
      erreur: function (p, q) { return gc.erreur(p, q, TOL); },
      figure: function (q, zone) { return gc.feuille(zone, { methode: q.methode, outils: q.outils, modes: q.modes, objets: moi.objets(q), noms: [q.nomBut], etapes: function () { return moi.etapes(q); } }); },
      objets: function (q) { return gc.objets({ points: q.donnes, reserves: [q.but] }); },
      regles: regles(false)
    }, exo);
    return moi;
  };
  // Symétrique d'un point : q complété à partir de A, O et des trois noms.
  gc.poserSymetrique = function (q) {
    q.S = gc.image(q.A, q.O);
    return Object.assign(q, { but: q.S, nomBut: q.noms[2], donnes: [{ p: q.A, nom: q.noms[0] }, { p: q.O, nom: q.noms[1] }] });
  };
  gc.tirerSymetrique = function (alea, methode, min, max, gauche) {
    for (;;) {
      const O = [alea.entier(200, 520), alea.entier(110, 310)], cap = gc.oblique(alea), q = { O: O, A: autour(O, 3 * alea.entier(min / 3, max / 3), cap), methode: methode };
      if (!gc.surFeuille(q.A) || !gc.surFeuille(gc.image(q.A, O)) || gauche && q.A[0] > O[0] - 20) continue;
      q.noms = alea.lettres(3);
      return gc.poserSymetrique(q);
    }
  };

  // Un triangle. q : { points, images, O, centre, noms, nomsImages, nomO, methode, deja: rang d'une image donnée ou -1 }
  gc.tirerTriangle = function (alea, o) { // o : { cote: -1, 1 ou 0 ; min, max : distances au centre ; centre: rang du sommet ou -1 ; deja }
    for (;;) {
      const q = { O: [alea.entier(320, 400), alea.entier(190, 230)], centre: o.centre === undefined ? -1 : o.centre, deja: o.deja === undefined ? -1 : o.deja };
      q.points = [0, 1, 2].map(function (i) { return i === q.centre ? q.O : autour(q.O, 3 * alea.entier(o.min / 3, o.max / 3), gc.oblique(alea)); });
      q.images = q.points.map(function (p) { return gc.image(p, q.O); });
      const hors = gc.enlever(q.points, q.centre), sym = gc.enlever(q.images, q.centre), x = q.points.map(function (p) { return p[0] - q.O[0]; }), y = q.points.map(function (p) { return p[1] - q.O[1]; });
      const signes = function (l) { return l.some(function (v) { return v > 15; }) && l.some(function (v) { return v < -15; }); };
      if (!q.points.concat(q.images).every(gc.surFeuille) || g5().hauteur(q.points) < 50) continue;
      if (!g5().ecartes(hors.concat(sym, [q.O]), 50)) continue;
      if (o.cote ? x.some(function (v) { return v * o.cote < 25; }) : q.centre < 0 && !(signes(x) && signes(y))) continue;
      return q;
    }
  };
  gc.triangle = function (exo) {
    const cherches = function (q) { return [0, 1, 2].filter(function (i) { return i !== q.deja; }); };
    const poses = function (q, r) { return cherches(q).map(function (i) { const o = gc.pointsPoses(r).filter(function (t) { return t.nom === q.nomsImages[i]; })[0]; return o ? o.p : null; }); };
    const manque = function (q, r) { const p = poses(q, r); return cherches(q).filter(function (i, k) { return !p[k]; }).map(function (i) { return q.nomsImages[i]; }); };
    const partie = function (q) { const c = cherches(q), f = function (l) { return c.map(function (i) { return l[i]; }); }; return Object.assign({}, q, { points: f(q.points), images: f(q.images) }); };
    const moi = Object.assign({}, base, {
      questions: 5,
      remarques: { vide: 'Il faut placer les points demandés !', aucun: AUCUN, incomplet: function (q, r) { const m = manque(q, r); return 'Je ne vois pas ' + (m.length > 1 ? 'les points ' : 'le point ') + g5().liste(m) + ' !'; } },
      messages: Object.assign({ precision: 'Presque ! Tes points ne sont pas assez précis.' }, gc.MESSAGES_TRIANGLE, { un: 'Un des points est mal placé !', deux: 'Deux des points sont mal placés !' }),
      cherches: cherches,
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        if (!gc.pointsPoses(r).length) return 'aucun';
        return manque(q, r).length ? 'incomplet' : gc.jugerTriangle(poses(q, r), partie(q), TOL, PRESQUE);
      },
      explication: gc.expliquerTriangle,
      consigne: function (q) {
        const h = MEP.html, c = cherches(q);
        if (q.deja < 0) return [h('p', {}, gc.consigneTriangle(q)), h('p', {}, gc.AVEC[q.methode])];
        return [h('p', {}, 'Le point ' + q.nomsImages[q.deja] + ', symétrique du point ' + q.noms[q.deja] + ' par rapport au point ' + q.nomO + ', est déjà placé.'),
          h('p', {}, 'Place les points ' + g5().liste(c.map(function (i) { return q.nomsImages[i]; })) + ', symétriques respectifs des points ' + g5().liste(c.map(function (i) { return q.noms[i]; })) + ' par rapport au point ' + q.nomO + ', afin d’obtenir le symétrique du triangle ' + q.noms.join('') + '.'), h('p', {}, gc.AVEC[q.methode])];
      },
      objets: function (q) {
        const pts = q.points.map(function (p, i) { return { p: p, nom: q.noms[i] }; }).concat(q.centre < 0 ? [{ p: q.O, nom: q.nomO }] : [], q.deja < 0 ? [] : [{ p: q.images[q.deja], nom: q.nomsImages[q.deja] }]);
        return gc.objets({ points: pts, segments: gc.cotes(q.points), reserves: cherches(q).map(function (i) { return q.images[i]; }) });
      },
      etapes: function (q) {
        const G = [0, 1].map(function (k) { return (q.images[0][k] + q.images[1][k] + q.images[2][k]) / 3; });
        return cherches(q).reduce(function (l, i) {
          return l.concat(gc.etapesPoint(q.methode, q.points[i], q.O, q.images[i], q.noms[i], q.nomO, q.nomsImages[i], g5().arrondi(MEP.polaire(0, 0, 24, MEP.direction(G, q.images[i])))));
        }, []).concat([{ texte: 'Le triangle ' + q.nomsImages.join('') + ' est le symétrique du triangle ' + q.noms.join('') + ' par rapport à ' + q.nomO + '.', objets: gc.cotes(q.images).map(function (c) { return { type: 'segment', a: c[0], b: c[1] }; }) }]);
      },
      figure: function (q, zone) { return gc.feuille(zone, { methode: q.methode, objets: moi.objets(q), noms: cherches(q).map(function (i) { return q.nomsImages[i]; }), instruments: q.regle ? { regle: q.regle } : {}, etapes: function () { return moi.etapes(q); } }); },
      regles: regles(true),
      aide: function (zone) { gc.aideConstruction(zone, exo.methode, true, exo.sommet); }
    }, exo);
    return moi;
  };

  /* ---------- Aide : une autre figure, étape par étape ---------- */

  gc.aideConstruction = function (zone, methode, plusieurs, sommet) {
    const s = MEP.svg, E = [40, 48], M = [98, 82], F = [156, 116], svg = s('svg', { viewBox: '0 0 600 165', 'class': 'schema', role: 'img', 'aria-label': 'Construction du point F, symétrique du point E par rapport au point M, en trois étapes' }, zone);
    const c = MEP.direction(E, F), rond = function (g, p) { const r = gc.dist(M, p), d = MEP.direction(M, p), a = MEP.polaire(M[0], M[1], r, d - 18), b = MEP.polaire(M[0], M[1], r, d + 18); s('path', { d: 'M' + a.join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + b.join(' '), fill: 'none', stroke: '#a81414', 'stroke-width': 2.5 }, g); };
    for (let i = 0; i < 3; i++) {
      const g = s('g', { transform: 'translate(' + 200 * i + ' 0)' }, svg);
      s('text', { x: 6, y: 18, 'font-size': 16, 'font-weight': 'bold' }, g, (i + 1) + '.');
      MEP.trait(MEP.polaire(E[0], E[1], -20, c), MEP.polaire(F[0], F[1], 20, c), g);
      [E, M].concat(i === 2 ? [F] : []).forEach(function (p, k) { MEP.croix(p[0], p[1], g); MEP.lettre(p[0] - 6, p[1] - 22, 'EMF'[k], g); }); // à l'écart de la droite et des arcs
      if (methode === 'compas') { if (i === 1) rond(g, E); if (i === 2) rond(g, F); }
      else if (i) (i === 1 ? [E] : [E, F]).forEach(function (p) { s('text', { x: (M[0] + p[0]) / 2 - 16, y: (M[1] + p[1]) / 2 + 24, 'font-size': 15, 'font-weight': 'bold' }, g, '2,2 cm'); });
    }
    g5().puces(zone, methode === 'compas' ? ['Trace la droite qui passe par le point E et par le centre M.', 'Pointe le compas sur le centre M et écarte-le jusqu’au point E.', 'Garde cet écartement : coupe la droite de l’autre côté du centre. M est le milieu de [EF].']
      : ['Pose la règle le long de la droite qui passe par le point E et par le centre M.', 'Mesure la distance de E à M. Ici, 2,2 cm.', 'Reporte cette distance de l’autre côté du centre, sans quitter la droite. M est le milieu de [EF].'], 'ol');
    if (plusieurs) zone.append(MEP.html('p', {}, 'Fais-le pour chaque sommet : on peut commencer par n’importe lequel. Attention au nom de chaque image !'));
    if (sommet) zone.append(MEP.html('p', {}, 'Un des sommets est le centre de la symétrie. Le demi-tour ne le fait pas bouger : il est son propre symétrique.'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
