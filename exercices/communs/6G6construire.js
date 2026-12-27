/*
 * exercices/communs/6G6construire.js — construire des médiatrices et des bissectrices avec les instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g6 = MEP.g6 = MEP.g6 || {};
  const COMPAS = 'Dans la feuille : écarte le compas avec sa poignée « écarter », trace l’arc avec « tracer ». Le crayon s’accroche au croisement des arcs.';
  const h = MEP.html;
  const normal = function (a) { return Math.round(((a % 360) + 360) % 360 * 100) / 100; };
  const dehors = function (points) { return points.reduce(function (s, p) { return s + Math.max(0, 8 - p[0], p[0] - 712) + Math.max(0, 8 - p[1], p[1] - 412); }, 0); };
  const arrondi = function (p) { return p.map(function (v) { return Math.round(v * 100) / 100; }); };
  g6.arc = function (centre, p, demi) { const geo = MEP.geo; return { type: 'arc', centre: centre, rayon: geo.distance(centre, p), depart: geo.cap(centre, p) - (demi || 14), balayage: 2 * (demi || 14) }; };
  const compas = function (centre, p) { const geo = MEP.geo; return { x: centre[0], y: centre[1], ecart: geo.distance(centre, p), rotation: normal(geo.cap(centre, p)) }; };

  /* ---------- Ce qui est tracé ---------- */

  const deType = function (plan, types) { return plan.objets.filter(function (o) { return types.indexOf(o.type) >= 0; }); };
  // Croisements d'arcs de compas situés sur la droite t.
  const croisements = function (plan, t) {
    const geo = MEP.geo, a = deType(plan, ['arc', 'cercle']), l = [];
    a.forEach(function (u, i) { a.slice(i + 1).forEach(function (v) {
      if (geo.distance(u.centre, v.centre) < 5) return;
      geo.intersections(u, v).forEach(function (p) { if (geo.passePar(t, p, 8) && l.every(function (k) { return geo.distance(k, p) > 20; })) l.push(p); });
    }); });
    return l;
  };
  const COMMUN = {
    essais: 2,
    modules: ['rapporteur', 'instruments', 'exercices/communs/6G6construire'],
    styles: ['instruments'],
    saisie: [],
    solution: function () { return ''; }
  };
  const figure = function (exo) {
    return function (q, zone) {
      const plan = MEP.creerPlan(zone, exo.plan(q));
      return { lire: function () { return plan.lire(); }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    };
  };
  // Nombre de droites tracées : une seule est attendue.
  const compter = function (plan) {
    if (!plan || !plan.gestes) return 'vide';
    const n = deType(plan, ['droite']).length;
    return n === 0 ? 'aucune' : n > 1 ? 'trop' : '';
  };

  /* ---------- Médiatrice ---------- */

  // Segment dont la moitié est un nombre entier de millimètres (3 unités) ; angle en degrés.
  g6.tirerSegment = function (numero, alea) {
    const geo = MEP.geo, d = alea.entier(17, 44) * 3, c = [360 + alea.entier(-60, 60), 210 + alea.entier(-25, 25)], a = numero < 4 ? 0 : alea.signe() * alea.entier(10, 35);
    return { a: arrondi(geo.polaire(c, d, a + 180)), b: arrondi(geo.polaire(c, d, a)), noms: numero < 6 ? ['A', 'B'] : alea.lettres(2) };
  };
  g6.poseEquerre = function (q) { // coin au milieu, un côté de l'angle droit sur le segment
    const geo = MEP.geo, m = geo.milieu(q.a, q.b), c = geo.cap(q.a, q.b);
    return [c, c + 180].map(function (r) { const p = { x: m[0], y: m[1], rotation: normal(r) }; return [dehors([geo.versPlan(p, [0, -200])]), p]; }).sort(function (u, v) { return u[0] - v[0]; })[0][1];
  };
  // Les deux points où se croisent des arcs de même rayon, de centres a et b.
  g6.croiser = function (q, hauteur) {
    const geo = MEP.geo, m = geo.milieu(q.a, q.b), c = geo.cap(q.a, q.b);
    return [geo.polaire(m, hauteur, c - 90), geo.polaire(m, hauteur, c + 90)];
  };
  g6.etapesCompas = function (q, hauteur) {
    const k = g6.croiser(q, hauteur), arcs = function (c) { return [g6.arc(c, k[0]), g6.arc(c, k[1])]; };
    return [{ texte: 'On écarte le compas de plus de la moitié du segment. Pointe en ' + q.noms[0] + ', on trace un arc de chaque côté.', instruments: { compas: compas(q.a, k[0]) }, objets: arcs(q.a) },
      { texte: 'Avec le même écartement, pointe en ' + q.noms[1] + ', on trace deux autres arcs.', instruments: { compas: compas(q.b, k[0]) }, objets: arcs(q.b) },
      { texte: 'Les arcs se coupent en deux points, équidistants de ' + q.noms[0] + ' et de ' + q.noms[1] + '. La droite qui passe par ces deux points est la médiatrice.', objets: [{ type: 'droite', a: k[0], b: k[1] }] }];
  };
  const extremites = g6.extremites = function (q) {
    const geo = MEP.geo, c = geo.cap(q.a, q.b), l = function (d) { return arrondi(geo.polaire([0, 0], 22, d)); };
    return [{ type: 'segment', a: q.a, b: q.b }, { type: 'point', p: q.a, nom: q.noms[0], lettre: l(c + 180) }, { type: 'point', p: q.b, nom: q.noms[1], lettre: l(c) }];
  };
  g6.jugerCompas = function (q, plan) { // juste, compas (rien ne prouve la construction), ecart ou faux
    const geo = MEP.geo, t = deType(plan, ['droite'])[0];
    if (geo.estMediatrice(t, q.a, q.b)) return croisements(plan, t).length > 1 ? 'juste' : 'compas';
    const rayons = [q.a, q.b].map(function (p) { return deType(plan, ['arc', 'cercle']).filter(function (o) { return geo.distance(o.centre, p) <= 3; }).map(function (o) { return o.rayon; }); });
    const differents = rayons[0].length && rayons[1].length && rayons[0].every(function (r) { return rayons[1].every(function (s) { return Math.abs(r - s) > 3; }); });
    return differents ? 'ecart' : 'faux';
  };
  g6.messagesCompas = { compas: 'Tu n’as pas utilisé le compas correctement !', ecart: 'Faux ! Garde le même écartement pour les arcs tracés de chaque extrémité.', faux: 'Faux ! Ce n’est pas la médiatrice.' };
  g6.exerciceMediatrice = function (exo) {
    const auCompas = exo.compas;
    return Object.assign({}, COMMUN, {
      questions: 10,
      remarques: { vide: 'Il faut tracer la médiatrice du segment !', aucune: 'Il faut tracer la médiatrice du segment ! Trace-la avec le crayon.', trop: 'Tu as tracé plusieurs droites : efface celles qui ne servent pas !' },
      messages: auCompas ? g6.messagesCompas : { mal: 'Tes instruments sont mal placés !', milieu: 'Faux ! Ta droite ne passe pas par le milieu du segment.', perp: 'Faux ! Ta droite n’est pas perpendiculaire au segment.', faux: 'Faux !' },
      tirer: g6.tirerSegment,
      verifier: function (q, plan) {
        const c = compter(plan);
        if (c) return c;
        if (auCompas) return g6.jugerCompas(q, plan);
        const geo = MEP.geo, t = deType(plan, ['droite'])[0], s = { type: 'droite', a: q.a, b: q.b }, perp = geo.perpendiculaires(t, s), milieu = geo.passePar(t, geo.milieu(q.a, q.b)), e = t.poses && t.poses.equerre;
        // L'angle droit doit venir de l'équerre, que le trait suive son bord ou celui de la règle.
        const equerre = e && Math.abs(geo.ecartAngle(e.rotation, geo.cap(q.a, q.b), 90)) <= 2 && (t.bord === 'equerre' || t.bord === 'regle');
        return perp && milieu ? equerre ? 'juste' : 'mal' : perp ? 'milieu' : milieu ? 'perp' : 'faux';
      },
      plan: function (q) {
        return { outils: ['crayon', 'gomme'].concat(auCompas ? ['compas'] : ['regle', 'equerre']), modes: auCompas ? ['droite'] : ['point', 'droite'], objets: extremites(q) };
      },
      figure: figure(exo),
      etapes: function (q) {
        const geo = MEP.geo;
        if (auCompas) return g6.etapesCompas(q, 95);
        const d = Math.round(geo.distance(q.a, q.b) / 3), m = geo.milieu(q.a, q.b), e = g6.poseEquerre(q), zero = Math.abs(geo.ecartAngle(e.rotation, geo.cap(q.a, q.b))) < 90 ? q.a : q.b, cm = function (mm) { return String(mm / 10).replace('.', ',') + String.fromCharCode(160) + 'cm'; }, s = '[' + q.noms.join('') + ']';
        return [{ texte: s + ' mesure ' + cm(d) + '. La moitié de ' + cm(d) + ' est ' + cm(d / 2) + ' : on marque le milieu.', instruments: { regle: { x: zero[0], y: zero[1], rotation: e.rotation } }, objets: [{ type: 'point', p: m }] },
          { texte: 'Le coin de l’équerre se pose sur ce milieu, un côté de l’angle droit le long du segment.', instruments: { equerre: e } },
          { texte: 'On trace la médiatrice le long de l’autre côté de l’angle droit.', objets: [{ type: 'droite', a: m, b: geo.polaire(m, 150, e.rotation - 90), bord: 'equerre' }] }];
      },
      consigne: function (q) { return (auCompas ? 'Avec le compas, trace' : 'Avec la règle graduée et l’équerre, trace') + ' la médiatrice du segment [' + q.noms.join('') + '].' + (auCompas ? ' Laisse tes arcs : ils montrent ta construction.' : ''); },
      explication: function () { return auCompas ? 'Deux points équidistants des extrémités suffisent pour tracer la médiatrice.' : 'La médiatrice est perpendiculaire au segment et passe par son milieu.'; }
    }, exo);
  };
  g6.aideCompas = function (zone) { // segment oblique, quatre arcs, droite
    const s = MEP.svg('svg', { viewBox: '0 0 420 190', 'class': 'schema', role: 'img', 'aria-label': 'Quatre arcs de même rayon, de centres E et F, se coupent en deux points ; une droite passe par ces deux points' }, zone);
    const E = [120, 95], F = [300, 95], r = Math.hypot(90, 65);
    MEP.trait(E, F, s);
    [[E, 0], [F, 180]].forEach(function (c) { [-1, 1].forEach(function (k) {
      const a = Math.atan2(65 * k, c[1] ? -90 : 90), p = [-.28, .28].map(function (d) { return (c[0][0] + r * Math.cos(a + d)) + ' ' + (c[0][1] + r * Math.sin(a + d)); });
      MEP.svg('path', { 'class': 'arc', d: 'M' + p[0] + 'A' + r + ' ' + r + ' 0 0 1 ' + p[1] }, s);
    }); });
    MEP.svg('path', { 'class': 'axe', d: 'M210 5L210 185' }, s);
    MEP.croix(E[0], E[1], s); MEP.croix(F[0], F[1], s); MEP.lettre(100, 95, 'E', s); MEP.lettre(320, 95, 'F', s);
    zone.append(h('ol', {}, ['Écarte le compas de plus de la moitié du segment [EF].', 'Pointe en E, trace un arc de chaque côté du segment.', 'Garde le même écartement, pointe en F et recommence.', 'Trace la droite qui passe par les deux croisements.'].map(function (t) { return h('li', {}, t); })), h('p', {}, COMPAS));
  };

  /* ---------- Bissectrice : toujours une droite, comme dans l'original ---------- */

  // q.moyen : 'oeil', 'rapporteur', 'compas' ou 'choix' (compas ou rapporteur). q.cap : direction de la bissectrice ; q.demi : moitié de l'angle.
  g6.tirerAngle = function (alea, moyen) {
    const geo = MEP.geo, demi = alea.entier(15, 75), cap = alea.entier(0, 359), s = arrondi(geo.polaire([360, 210], 90, cap + 180));
    return { moyen: moyen, demi: demi, cap: cap, s: s };
  };
  const cotes = g6.cotesAngle = function (q) { return [q.cap + q.demi, q.cap - q.demi].map(function (c) { return arrondi(MEP.geo.polaire(q.s, 150, c)); }); };
  g6.pointsBissectrice = function (q) { // I, J sur les côtés, K au croisement de deux arcs de rayon 110
    const geo = MEP.geo, a = q.demi * Math.PI / 180;
    return { I: geo.polaire(q.s, 100, q.cap + q.demi), J: geo.polaire(q.s, 100, q.cap - q.demi), K: geo.polaire(q.s, 100 * Math.cos(a) + Math.sqrt(12100 - 10000 * Math.sin(a) * Math.sin(a)), q.cap) };
  };
  g6.exerciceBissectrice = function (exo) {
    return Object.assign({}, COMMUN, {
      questions: 5,
      remarques: { vide: 'Il faut tracer la bissectrice de l’angle !', aucune: 'Il faut tracer la bissectrice de l’angle ! Trace-la avec le crayon.', trop: 'Tu as tracé plusieurs droites : efface celles qui ne servent pas !' },
      verifier: function (q, plan) {
        const c = compter(plan);
        if (c) return c;
        const geo = MEP.geo, t = deType(plan, ['droite'])[0], oeil = q.moyen === 'oeil';
        if (!geo.passePar(t, q.s, oeil ? 8 : 3)) return 'sommet';
        if (Math.abs(geo.ecartAngle(geo.cap(t.a, t.b), q.cap, 180)) > (oeil ? 5 : 2)) return 'faux';
        const r = t.poses && t.poses.rapporteur, mesure = q.moyen === 'choix' && r && geo.distance([r.x, r.y], q.s) <= 3;
        if (q.moyen === 'oeil' || q.moyen === 'rapporteur' || mesure) return 'juste';
        return croisements(plan, t).some(function (p) { return geo.distance(p, q.s) > 20; }) ? 'juste' : 'compas';
      },
      plan: function (q) {
        const o = { oeil: [], rapporteur: ['rapporteur'], compas: ['compas'], choix: ['rapporteur', 'compas'] }[q.moyen];
        return { outils: ['crayon', 'gomme'].concat(o), modes: ['rapporteur', 'choix'].indexOf(q.moyen) < 0 ? ['droite'] : ['point', 'droite'], actif: q.moyen === 'oeil' ? 'crayon' : undefined,
          objets: cotes(q).map(function (p) { return { type: 'demi-droite', a: q.s, b: p }; }) };
      },
      figure: figure(exo),
      etapes: function (q) {
        const geo = MEP.geo, P = g6.pointsBissectrice(q), trait = { type: 'droite', a: q.s, b: geo.polaire(q.s, 200, q.cap) };
        if (q.moyen === 'oeil') return [{ texte: 'La bissectrice partage l’angle en deux angles de même mesure : ici ' + q.demi + '° et ' + q.demi + '°.', objets: [trait] }];
        if (q.moyen === 'rapporteur') {
          return [{ texte: 'Le centre du rapporteur se pose sur le sommet, un zéro sur un côté. L’angle mesure ' + 2 * q.demi + '°.', instruments: { rapporteur: { x: q.s[0], y: q.s[1], rotation: normal(q.cap + q.demi) } } },
            { texte: 'La moitié de ' + 2 * q.demi + '° est ' + q.demi + '° : on marque un point devant cette graduation.', objets: [{ type: 'point', p: geo.polaire(q.s, 200, q.cap) }] },
            { texte: 'La bissectrice est la droite qui passe par le sommet et par ce point.', objets: [trait] }];
        }
        const large = { type: 'arc', centre: q.s, rayon: 100, depart: q.cap - q.demi - 8, balayage: 2 * q.demi + 16 };
        return [{ texte: 'Pointe sur le sommet, on trace un arc qui coupe les deux côtés de l’angle.', cacher: ['rapporteur'], instruments: { compas: compas(q.s, P.J) }, objets: [large] },
          { texte: 'Pointe sur l’un de ces deux points, on trace un arc à l’intérieur de l’angle.', instruments: { compas: compas(P.I, P.K) }, objets: [g6.arc(P.I, P.K)] },
          { texte: 'Avec le même écartement, pointe sur l’autre point, on trace un deuxième arc.', instruments: { compas: compas(P.J, P.K) }, objets: [g6.arc(P.J, P.K)] },
          { texte: 'La bissectrice est la droite qui passe par le sommet et par le croisement des deux arcs.', objets: [{ type: 'droite', a: q.s, b: P.K }] }];
      },
      explication: function (q) { return 'Cette droite partage l’angle de ' + 2 * q.demi + '° en deux angles de ' + q.demi + '°.'; }
    }, exo);
  };
  g6.aideBissectrice = function (zone, etapes, arcs) {
    const s = MEP.svg('svg', { viewBox: '0 0 420 180', 'class': 'schema', role: 'img', 'aria-label': 'Un angle de 60 degrés, partagé en deux angles de 30 degrés par une droite' }, zone), S = [110, 140];
    const sur = function (d, r) { return MEP.polaire(S[0], S[1], r, d); };
    if (!arcs) { MEP.secteur(S[0], S[1], 60, -60, 30, s); MEP.secteur(S[0], S[1], 60, -30, 30, s); [[-45, 82], [-15, 84]].forEach(function (t) { const p = sur(t[0], t[1]); MEP.lettre(p[0], p[1], '30°', s); }); }
    [0, -60].forEach(function (d) { MEP.trait(S, sur(d, d ? 150 : 220), s); });
    MEP.svg('path', { 'class': 'axe', d: 'M' + sur(150, 40).join(' ') + 'L' + sur(-30, 230).join(' ') }, s);
    if (arcs) {
      const arc = function (c, r, a, b) { MEP.svg('path', { 'class': 'arc', d: 'M' + MEP.polaire(c[0], c[1], r, a).join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + MEP.polaire(c[0], c[1], r, b).join(' ') }, s); };
      arc(S, 80, -70, 10); arc(sur(0, 80), 80, -75, -45); arc(sur(-60, 80), 80, -15, 15);
    }
    zone.append(h('p', {}, 'La bissectrice d’un angle est la droite qui passe par son sommet et le partage en deux angles de même mesure.'), h('ol', {}, etapes.map(function (t) { return h('li', {}, t); })));
    if (arcs) zone.append(h('p', {}, COMPAS));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
