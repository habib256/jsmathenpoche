/*
 * exercices/communs/6G3deplacer.js — figure dont on déplace des points, et exercices qui mêlent figure à déplacer et construction
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g3 = MEP.g3 || {};
  const h = MEP.html;
  const PORTEE = 40; // on prend le point rond le plus proche du doigt

  const rayonNom = function (n, mobiles) { return mobiles.indexOf(n) < 0 ? 20 : 27; };
  const VIRAGE = 8; // un nom glisse autour de son point, d'au plus 8° par image : il ne saute pas
  // Place d'une lettre autour de son point : loin des traits et des autres points, plutôt vers l'extérieur.
  // avant : direction visée jusqu'ici, gardée tant qu'une autre n'est pas nettement meilleure. Renvoie une direction, en degrés.
  const degager = function (n, P, lignes, centre, mobiles, avant) {
    const p = P[n], r = rayonNom(n, mobiles), dehors = MEP.direction(centre, p);
    let choix = 0, mieux = -1e9;
    for (let c = 0; c < 360; c += 15) {
      const m = MEP.polaire(p[0], p[1], r, c);
      const libre = Math.min.apply(null, lignes.map(function (l) { return MEP.geo.distanceObjet({ type: 'segment', a: l[0], b: l[1] }, m); })
        .concat(Object.keys(P).map(function (k) { return k === n ? 99 : G.distance(P[k], m) - (mobiles.indexOf(k) < 0 ? 4 : 12); })));
      const note = Math.min(libre, 14) + 3 * Math.cos((c - dehors) * Math.PI / 180) - (m[0] < 14 || m[0] > 706 || m[1] < 14 || m[1] > 406 ? 30 : 0) + (c === avant ? 3 : 0);
      if (note > mieux) { mieux = note; choix = c; }
    }
    return choix;
  };

  /*
   * o : etat (données simples), points(etat) -> { A: [x, y] }, mobiles ['B', 'D'], bouger(etat, nom, p) -> nouvel état, ou null si le
   *     mouvement est impossible, dessin(P, vus) -> figure de G.dessiner, avec en plus croix, cercles [[centre, point]], droites [[a, b]], textes [[place, texte]],
   *     mesures(P) -> textes, boutons { cercle: 'Cercle…' } (à montrer ou à cacher : vus.cercle), noms { M: 'le point gris' }.
   * La feuille est celle des instruments, sans instrument.
   */
  G.deplacer = function (zone, o) {
    const plan = MEP.creerPlan(zone, { outils: [], modes: [] }), svg = plan.svg, cadre = plan.element, vus = {};
    const reglages = cadre.querySelector('.plan-reglages'), conseil = cadre.querySelector('.plan-conseil'), mesures = h('p', { style: 'margin:4px 6px;min-height:28px;font-size:18px;line-height:1.5' });
    const dessin = MEP.svg('g', {}, svg), prises = {};
    let etat = JSON.parse(JSON.stringify(o.etat)), gestes = 0, choisi = o.mobiles[0], bloque = false, corrige = false, image = 0;
    const tour = {}; // nom -> { but, cap } : direction visée, direction affichée
    cadre.querySelector('.plan-barre').hidden = true;
    cadre.insertBefore(mesures, svg);
    const dire = function (n) { return (o.noms || {})[n] || 'le point ' + n; };
    const prolonger = function (a, b) { const c = MEP.direction(a, b); return 'M' + MEP.polaire(a[0], a[1], -900, c).join(' ') + 'L' + MEP.polaire(a[0], a[1], 900, c).join(' '); };
    const afficher = function () {
      const P = o.points(etat), f = o.dessin(P, vus), g = corrige ? MEP.svg('g', { 'class': 'reponse-svg corrige' }) : null;
      MEP.vider(dessin);
      (f.droites || []).forEach(function (d) { MEP.svg('path', { 'class': 'trait', d: prolonger(d[0], d[1]), 'stroke-width': 1.2, 'stroke-dasharray': '9 5' }, dessin); });
      (f.cercles || []).forEach(function (c) { MEP.svg('circle', { 'class': 'trait', cx: c[0][0], cy: c[0][1], r: G.distance(c[0], c[1]).toFixed(1), fill: 'none', 'stroke-dasharray': '6 5' }, dessin); });
      if (corrige) {
        dessin.append(g);
        f.polygones.forEach(function (n) { MEP.svg('path', { 'class': 'marque', d: 'M' + n.split('').map(function (k) { return P[k].join(' '); }).join('L') + 'Z' }, g); });
      }
      const centre = f.centre || G.centre(f.polygones[0].split('').map(function (n) { return P[n]; })), lettres = {};
      const lignes = [].concat.apply([], f.polygones.map(function (n) { return n.split('').map(function (k, i) { return [P[k], P[n[(i + 1) % n.length]]]; }); }))
        .concat((f.segments || []).concat(f.tirets || []).map(function (s) { return [P[s[0]], P[s[1]]]; }), (f.droites || []).map(function (d) { const c = MEP.direction(d[0], d[1]); return [MEP.polaire(d[0][0], d[0][1], -900, c), MEP.polaire(d[0][0], d[0][1], 900, c)]; }));
      Object.keys(P).forEach(function (n) { 
        if (f.lettres && f.lettres[n] !== undefined) { lettres[n] = f.lettres[n]; return; }
        const t = tour[n] || (tour[n] = {}), but = t.but = degager(n, P, lignes, centre, o.mobiles, t.but);
        const reste = t.cap === undefined || bloque ? 0 : MEP.geo.ecartAngle(t.cap, but);
        t.cap = Math.abs(reste) <= VIRAGE ? but : t.cap + (reste < 0 ? -VIRAGE : VIRAGE);
        if (t.cap !== but && !image) image = window.requestAnimationFrame(function () { image = 0; if (cadre.isConnected && !bloque) afficher(); });
        lettres[n] = MEP.polaire(0, 0, rayonNom(n, o.mobiles), t.cap);
      });
      G.dessiner(dessin, Object.assign({ points: P, centre: centre }, f, { lettres: lettres }));
      (f.textes || []).forEach(function (t) { G.ecrire([Math.max(24, Math.min(696, t[0][0])), Math.max(14, Math.min(406, t[0][1]))], t[1], dessin); }); // jamais coupé par le bord
      (f.croix || []).forEach(function (n) { MEP.croix(P[n][0], P[n][1], dessin); });
      o.mobiles.forEach(function (n) {
        prises[n].setAttribute('transform', 'translate(' + P[n].map(function (v) { return v.toFixed(2); }).join(' ') + ')');
        prises[n].lastChild.setAttribute('stroke-width', n === choisi && !bloque ? 5 : 2);
      });
      if (corrige) { // la figure ne bouge plus : les ronds disparaissent et chaque nom va du côté le plus libre
        o.mobiles.forEach(function (n) { prises[n].setAttribute('display', 'none'); });
        [].forEach.call(dessin.querySelectorAll('.lettre'), function (t) { if (P[t.textContent]) t.setAttribute('data-ancre', P[t.textContent].join(' ')); });
        MEP.placerNoms(svg, { exclure: '.calque-instruments,.calque-crayon,.plan-loupe,.toucher', dessus: MEP.svg('g', {}, dessin) });
      }
      MEP.vider(mesures);
      (o.mesures ? o.mesures(P) : []).forEach(function (t) { // largeur fixe : la feuille ne doit pas bouger sous le doigt
        mesures.append(h('span', { style: 'display:inline-block;white-space:nowrap;width:' + (t.indexOf('angle') ? 7 : 8.6) + 'em' }, MEP.nomMesure(t)));
      });
    };
    const mener = function (n, p) {
      const e = o.bouger(etat, n, p);
      if (!e) return;
      etat = e;
      gestes++;
      afficher();
    };
    const decaler = function (dx, dy) { const p = o.points(etat)[choisi]; mener(choisi, [p[0] + dx, p[1] + dy]); };
    const choisir = function (n) { choisi = n; nom.textContent = n in (o.noms || {}) ? 'Déplacer ' + dire(n) + ' :' : 'Déplacer ' + n + ' :'; afficher(); };
    o.mobiles.forEach(function (n) {
      const g = prises[n] = MEP.svg('g', { 'data-mobile': n, role: 'button', tabindex: 0, 'aria-label': 'Déplacer ' + dire(n) + ' avec les flèches', style: 'cursor:grab' }, svg);
      MEP.svg('circle', { 'class': 'toucher', r: 28 }, g);
      MEP.svg('circle', { r: 11, fill: '#fff6e6', 'fill-opacity': 0.5, stroke: '#b36b00' }, g);
      g.addEventListener('focus', function () { if (!bloque && choisi !== n) choisir(n); });
      g.addEventListener('keydown', function (e) {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], k = e.shiftKey ? 10 : 1;
        if (!d || bloque) return;
        e.preventDefault();
        e.stopPropagation();
        decaler(d[0] * k, d[1] * k);
      });
    });
    const lirePoint = function (e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; };
    let doigt = null, ecart = null;
    svg.addEventListener('pointerdown', function (e) {
      if (bloque || doigt !== null || e.button) return;
      const p = lirePoint(e), P = o.points(etat), n = o.mobiles.slice().sort(function (a, b) { return G.distance(P[a], p) - G.distance(P[b], p); })[0];
      if (G.distance(P[n], p) > PORTEE) return;
      e.preventDefault();
      doigt = e.pointerId;
      ecart = [P[n][0] - p[0], P[n][1] - p[1]];
      svg.setPointerCapture(doigt);
      choisir(n);
    });
    svg.addEventListener('pointermove', function (e) { if (e.pointerId === doigt) { const p = lirePoint(e); mener(choisi, [p[0] + ecart[0], p[1] + ecart[1]]); } });
    ['pointerup', 'pointercancel'].forEach(function (t) { svg.addEventListener(t, function (e) { if (e.pointerId === doigt) doigt = null; }); });

    // Boutons : flèches pour finir au plus juste, lignes d'aide à montrer.
    MEP.vider(reglages);
    const nom = h('span', { style: 'padding:0 8px;font-weight:bold' });
    reglages.append(nom);
    [['←', -1, 0, 'à gauche'], ['↑', 0, -1, 'vers le haut'], ['↓', 0, 1, 'vers le bas'], ['→', 1, 0, 'à droite']].forEach(function (b) {
      reglages.append(h('button', { type: 'button', 'class': 'touche fleche-plan', 'aria-label': 'Déplacer un peu ' + b[3], clic: function () { if (!bloque) decaler(b[1], b[2]); } }, b[0]));
    });
    Object.keys(o.boutons || {}).forEach(function (cle) {
      const b = h('button', { type: 'button', 'class': 'touche', 'aria-pressed': 'false', 'data-montrer': cle, clic: function () { if (bloque) return; vus[cle] = !vus[cle]; b.setAttribute('aria-pressed', String(vus[cle])); afficher(); } }, o.boutons[cle]);
      reglages.append(b);
    });
    conseil.textContent = 'Fais glisser les points ronds au doigt. Pour finir au plus juste, touche un point, puis utilise les flèches.';
    choisir(choisi);
    return {
      lire: function (texte) { return JSON.parse(JSON.stringify({ gestes: gestes, etat: etat, texte: typeof texte === 'string' ? texte : '' })); },
      corriger: function (etapes) {
        bloque = corrige = true;
        if (o.but) etat = JSON.parse(JSON.stringify(o.but));
        Object.keys(o.boutons || {}).forEach(function (cle) { vus[cle] = true; });
        plan.animer(etapes, true);
        reglages.hidden = true;
        afficher();
      },
      bloquer: function () { bloque = true; plan.bloquer(); reglages.hidden = true; afficher(); }
    };
  };

  /* ---------- Exercices : q.mobile (figure à déplacer) ou construction aux instruments ---------- */

  // exo : mobile(q), jugerMobile(q, P, etat, texte), juger(q, P) pour une construction.
  //   q.P points d'une figure juste, q.donnes points donnés, q.traits segments donnés, q.noms points à placer
  const REMARQUES = {
    vide: function (q) { return q.mobile ? 'Il faut déplacer les points !' : 'Il faut construire la figure !'; },
    absent: function (q, r) { return G.direManque(G.manquants(r, q.noms)) + ' Marque-le avec le crayon, en mode « Point ».'; },
    trace: 'Il faut tracer le quadrilatère ABCD !',
    confondus: 'Deux sommets sont presque au même endroit : il faut un vrai quadrilatère !'
  };
  G.mixte = function (exo) {
    const moi = G.construire(Object.assign({
      modules: G.modules.concat('exercices/communs/6G3deplacer'),
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        if (q.mobile) {
          const P = moi.mobile(q).points(r.etat);
          return G.confondus(P, ['A', 'B', 'C', 'D']) ? 'confondus' : moi.jugerMobile(q, P, r.etat);
        }
        const P = G.releve(r, G.choisis(q.P, q.donnes), q.noms);
        if (!P) return 'absent';
        if (G.confondus(P, ['A', 'B', 'C', 'D'])) return 'confondus';
        return G.estTrace(r, P, 'ABCD') ? moi.juger(q, P) : 'trace';
      },
      plan: function (q) {
        const c = G.centre('ABCD'.split('').map(function (n) { return q.P[n]; }));
        return { outils: q.outils || ['crayon', 'gomme', 'regle', 'equerre', 'compas'], modes: ['point', 'segment', 'droite'], noms: q.noms,
          objets: (q.traits || []).map(function (s) { return G.seg(q.P[s[0]], q.P[s[1]]); }).concat(G.donnes(q.P, q.donnes, c)) };
      },
      etapes: function (q) { return q.mobile ? [{ texte: 'Voici une figure qui convient.' }] : moi.tracer(q); },
      figure: function (q, zone) {
        if (q.mobile) { const f = G.deplacer(zone, moi.mobile(q)); return { lire: f.lire, corriger: function () { f.corriger(moi.etapes(q)); }, bloquer: f.bloquer }; }
        const plan = MEP.creerPlan(zone, moi.plan(q));
        return { lire: plan.lire, corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer };
      }
    }, exo, { remarques: Object.assign({}, REMARQUES, exo.remarques) }));
    return moi;
  };
  G.choisis = function (P, noms) { const r = {}; noms.forEach(function (n) { r[n] = P[n]; }); return r; };
  // Ce qu'on lit sous « Dans la feuille » pour une construction.
  G.dansLaFeuille = function (q) { return h('p', {}, G.ordre(q.noms) + ' Trace ensuite les quatre côtés de ABCD.'); };
  G.etapeContour = function (P, texte, noms) { return { texte: texte, objets: (noms || []).map(function (n) { return G.point(P[n], n); }).concat(G.contour(P, 'ABCD')) }; };

  /* ---------- Jugements sur les diagonales ---------- */

  // Codes : milieu, longueur (diagonales inégales), perp. t : tolérance, en unités de la feuille.
  G.jugerCentre = function (P, rectangle, perpendiculaire, t) {
    const T = MEP.geo.TOL, u = t || T.milieu;
    if (G.distance(G.milieu(P.A, P.C), G.milieu(P.B, P.D)) > u) return 'milieu';
    if (rectangle && Math.abs(G.distance(P.A, P.C) - G.distance(P.B, P.D)) > (t || T.longueur)) return 'longueur';
    if (perpendiculaire && Math.abs(G.angleDiagonales(P) - 90) > T.angle) return 'perp';
    return 'juste';
  };
  G.angleDiagonales = function (P) { return G.deg([P.C[0] - P.A[0], P.C[1] - P.A[1]], [0, 0], [P.D[0] - P.B[0], P.D[1] - P.B[1]]); };
  G.diagonales = {
    milieu: 'Faux ! Les diagonales n’ont pas le même milieu.',
    longueur: 'Faux ! Les diagonales n’ont pas la même longueur.',
    perp: 'Faux ! Les diagonales ne sont pas perpendiculaires.'
  };
  G.etapeMilieu = function (P, a, b, nom) { return { texte: '[' + a + b + '] mesure ' + G.mesure(P[a], P[b]) + ' : on place son milieu ' + nom + ' à ' + MEP.decimal(Math.round(G.distance(P[a], P[b]) / 3) * 5, 2).texte() + String.fromCharCode(160) + 'cm de ' + a + '.', instruments: { regle: G.regle(P[a], P[b]) }, objets: [G.point(P[nom], nom)] }; };
  G.etapePerpendiculaire = function (P, a, i, b) { return { texte: 'Avec l’équerre, on trace la perpendiculaire à (' + a + i + ') passant par ' + i + '.', instruments: { equerre: G.equerre(P[i], P[a], P[b]) }, objets: [G.droite(P[i], P[b], 'equerre')] }; };
  G.etapeCercle = function (P, i, b, texte) { return { texte: texte, instruments: { compas: G.compas(P[i], P[b]) }, objets: [G.cercle(P[i], P[b])] }; };

  /* ---------- Rectangle ou carré par les diagonales (6G3s6ex7 et ex9) ---------- */

  // aides : ce que montrent les questions 1 à 3 : [{ angles, mesures, cercle, perpendiculaire, boutons }]
  G.parDiagonales = function (exo) {
    const carre = exo.carre, nature = carre ? 'carré' : 'rectangle';
    const moi = G.mixte(Object.assign({
      messages: carre ? G.diagonales : { milieu: G.diagonales.milieu, longueur: G.diagonales.longueur },
      tirer: function (numero, alea) {
        const d = alea.entier(27, 33) * 6, cap = alea.signe() * alea.entier(15, 32), I = [360, 210], f = carre ? 90 : alea.un([alea.entier(48, 72), alea.entier(108, 132)]), s = alea.signe();
        const P = { A: G.vers(I, d / 2, cap + 180), C: G.vers(I, d / 2, cap), B: G.vers(I, d / 2, cap + s * f), D: G.vers(I, d / 2, cap + s * f + 180), I: I };
        if (numero < 4) return { mobile: true, rang: numero, P: P, depart: { B: G.vers(I, 62, cap + s * 68), D: G.vers(I, 135, cap + s * 118 + 100) } };
        const donnees = numero === 4 ? ['A', 'C'] : ['B', 'D'];
        return { P: P, donnes: donnees, traits: [donnees.join('')], noms: numero === 4 ? ['B', 'D'] : ['A', 'C'], tourne: s };
      },
      mobile: function (q) {
        const a = exo.aides[q.rang - 1], fixe = G.choisis(q.P, ['A', 'C']);
        return {
          etat: q.depart, but: { B: q.P.B, D: q.P.D }, mobiles: ['B', 'D'], boutons: a.boutons,
          points: function (e) { return Object.assign({}, fixe, e, { I: G.milieu(fixe.A, fixe.C), J: G.milieu(e.B, e.D) }); },
          bouger: function (e, n, p) { const s = Object.assign({}, e); s[n] = G.arrondi(p); return G.dedans([p], 20) ? s : null; },
          dessin: function (P, vus) {
            const u = [P.I[0] - (P.C[1] - P.A[1]), P.I[1] + P.C[0] - P.A[0]], f = { polygones: ['ABCD'], segments: ['AC', 'BD'], croix: ['A', 'C', 'I'].concat(a.mesures ? ['J'] : []), lettres: a.mesures && G.distance(P.I, P.J) > 4 ? {} : { J: null } };
            f.cercles = a.cercle || vus.cercle ? [[P.I, P.A]] : [];
            f.droites = a.perpendiculaire || vus.perpendiculaire ? [[P.I, u]] : [];
            return f;
          },
          mesures: function (P) {
            const l = [], angle = function (x, s, y) { return 'angle ' + s + ' : ' + Math.round(G.deg(P[x], P[s], P[y])) + '°'; };
            if (a.mesures) l.push('AC = ' + G.mesure(P.A, P.C), 'BD = ' + G.mesure(P.B, P.D), 'IJ = ' + G.mesure(P.I, P.J));
            if (a.angles) l.push(angle('D', 'A', 'B'), angle('A', 'B', 'C'), angle('B', 'C', 'D'), angle('C', 'D', 'A'));
            return l;
          }
        };
      },
      jugerMobile: function (q, P) { return G.jugerCentre(P, true, carre, q.rang === 3 ? 5 : 3); },
      juger: function (q, P) { return G.jugerCentre(P, true, carre); },
      tracer: function (q) {
        const P = q.P, a = q.donnes[0], c = q.donnes[1], b = q.noms[0], d = q.noms[1];
        const l = [G.etapeMilieu(P, a, c, 'I'), G.etapeCercle(P, 'I', a, 'On trace le cercle de centre I et de diamètre [' + a + c + '] : les deux diagonales ont la même longueur.')];
        l.push(carre ? G.etapePerpendiculaire(P, a, 'I', b) : { texte: 'On trace une autre droite passant par I.', instruments: { regle: G.regle(G.vers(P.I, 190, G.cap(P.I, P[b])), P.I) }, objets: [G.droite(P[b], P[d], 'regle')] });
        return l.concat(G.etapeContour(P, 'Elle coupe le cercle en ' + b + ' et en ' + d + '. On trace ABCD.', [b, d]));
      },
      explication: function () { return 'Les diagonales d’un ' + nature + (carre ? ' ont le même milieu et la même longueur, et elles sont perpendiculaires.' : ' ont le même milieu et la même longueur.'); },
      consigne: function (q) {
        if (q.mobile) return 'Déplace B et D pour que ABCD soit un ' + nature + '. I est le milieu de [AC]' + (exo.aides[q.rang - 1].mesures ? ' et J est le milieu de [BD].' : '.');
        return ['Construis les points ' + q.noms.join(' et ') + ' pour que ABCD soit un ' + nature + '.', G.dansLaFeuille(q)];
      },
      aide: function (zone) {
        const P = { E: [80, 40], F: [80, 140], G: [carre ? 180 : 260, 140], H: [carre ? 180 : 260, 40] }, O = [carre ? 130 : 170, 90];
        G.dessiner(G.feuille(zone, [0, 0, 340, 180], 'Croquis d’un ' + nature + ' EFGH et de ses diagonales codées', 'schema'), { croquis: true, points: Object.assign({ O: O }, P), polygones: ['EFGH'], segments: ['EO', 'OG', 'FO', 'OH'], marques: { EO: 1, OG: 1, FO: 1, OH: 1 }, droits: carre ? ['EOF'] : [], lettres: { O: carre ? [22, 0] : [0, -20] } });
        G.liseAide(zone, 'Les diagonales d’un ' + nature + ' ont le même milieu et la même longueur' + (carre ? ', et elles sont perpendiculaires.' : '.'), [
          'Cherche le milieu de la diagonale connue : c’est aussi le milieu de l’autre diagonale.',
          'Les quatre sommets sont à la même distance de ce milieu : ils sont sur un même cercle.',
          carre ? 'Les deux diagonales forment un angle droit.' : 'Une droite qui passe par le milieu coupe ce cercle en deux points : les deux autres sommets.']);
      }
    }, exo));
    return moi;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
