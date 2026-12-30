/*
 * exercices/communs/5G2droites.js — médiatrices, bissectrices, hauteurs, médianes, centre du cercle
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
  const T = MEP.t5 = MEP.t5 || {};
  const DE = { mediatrice: 'médiatrice', bissectrice: 'bissectrice', hauteur: 'hauteur', mediane: 'médiane' };
  const DEF = {
    mediatrice: 'La médiatrice d’un côté est la droite qui est perpendiculaire à ce côté et qui passe par son milieu.',
    bissectrice: 'La bissectrice issue d’un sommet est la droite qui passe par ce sommet et qui partage l’angle en deux angles de même mesure.',
    hauteur: 'La hauteur issue d’un sommet est la droite qui passe par ce sommet et qui est perpendiculaire au côté opposé.',
    mediane: 'La médiane issue d’un sommet est la droite qui passe par ce sommet et par le milieu du côté opposé.'
  };
  T.NATURES = Object.keys(DE);
  T.definition = function (nature) { return DEF[nature]; };

  /* ---------- Géométrie : la droite de cette nature qui correspond au sommet de rang i ---------- */

  T.elements = function (q, i) { const n = q.noms || []; return { s: q.pts[i], a: q.pts[(i + 1) % 3], b: q.pts[(i + 2) % 3], ns: n[i], na: n[(i + 1) % 3], nb: n[(i + 2) % 3] }; };
  T.dansFeuille = function (pts, m) { return pts.every(function (p) { return p[0] >= m && p[0] <= 720 - m && p[1] >= m && p[1] <= 420 - m; }); };
  const loin = function (p, pts, d) { return pts.every(function (o) { return MEP.g3.distance(p, o) >= d; }); };
  // Écartement au compas pour la médiatrice de [ab] : croisements dans la feuille, à distance des autres points ; 0 si c'est impossible.
  T.hauteurArcs = function (a, b, eviter, centre) {
    for (let h = 95; h >= 45; h -= 5) {
      const k = MEP.g6.croiser({ a: a, b: b }, h);
      if (T.dansFeuille(k, 18) && k.every(function (p) { return loin(p, eviter, 24) && (!centre || loin(p, [centre], 42)); })) return h;
    }
    return 0;
  };
  T.bissectrice = function (q, i) {
    const e = T.elements(q, i), G = MEP.g3, u = G.cap(e.s, e.a), d = MEP.geo.ecartAngle(u, G.cap(e.s, e.b));
    return { moyen: 'compas', s: e.s, cap: u + d / 2, demi: Math.abs(d) / 2 };
  };
  T.pied = function (e) { return MEP.g3.arrondi(MEP.geo.projete(e.s, e.a, e.b)); };
  T.poseHauteur = function (e) { const h = T.pied(e); return { x: h[0], y: h[1], rotation: MEP.normaliser(MEP.g3.cap(h, e.s) + 90) }; };
  // La construction de la correction tient-elle dans la feuille ?
  T.faisable = function (q, nature, i) {
    const G = MEP.g3, e = T.elements(q, i);
    if (nature === 'mediatrice') return T.hauteurArcs(e.a, e.b, q.pts) > 0;
    if (nature === 'bissectrice') {
      const b = T.bissectrice(q, i), k = MEP.g6.pointsBissectrice(b);
      return b.demi >= 15 && G.distance(e.s, e.a) > 125 && G.distance(e.s, e.b) > 125 && T.dansFeuille([k.K, G.vers(e.s, 200, b.cap)], 18) && loin(k.K, q.pts, 24);
    }
    if (nature === 'hauteur') { const h = T.pied(e), d = G.distance(h, e.s); return T.dansFeuille([h], 30) && loin(h, [e.a, e.b], 25) && d > 60 && d < 190; }
    return Math.round(G.distance(e.a, e.b) / 3) % 2 === 0;
  };
  // Hauteur, bissectrice et médiane issues du même sommet : au moins 4° entre celle qui est demandée et les deux autres, pour qu'aucune ne passe pour une autre.
  T.distinctes = function (q, nature, i) {
    if (nature === 'mediatrice') return true;
    const G = MEP.g3, e = T.elements(q, i), caps = { hauteur: G.cap(e.a, e.b) + 90, bissectrice: T.bissectrice(q, i).cap, mediane: G.cap(e.s, MEP.geo.milieu(e.a, e.b)) };
    return Object.keys(caps).every(function (n) { return n === nature || Math.abs(MEP.geo.ecartAngle(caps[n], caps[nature], 180)) >= 4; });
  };
  T.estDroite = function (q, nature, i, t) {
    const geo = MEP.geo, e = T.elements(q, i);
    if (nature === 'mediatrice') return geo.estMediatrice(t, e.a, e.b);
    if (!geo.passePar(t, e.s)) return false;
    if (nature === 'hauteur') return geo.perpendiculaires(t, { type: 'droite', a: e.a, b: e.b });
    const m = geo.milieu(e.a, e.b);
    if (nature === 'mediane') return geo.passePar(t, m, geo.TOL.milieu) || Math.abs(geo.ecartAngle(geo.cap(t.a, t.b), geo.cap(e.s, m), 180)) <= geo.TOL.angle;
    return Math.abs(geo.ecartAngle(geo.cap(t.a, t.b), T.bissectrice(q, i).cap, 180)) <= geo.TOL.angle;
  };
  // Une droite d'une autre nature, tracée exactement depuis le même sommet, serait-elle acceptée pour celle qui est demandée ?
  T.trompeuse = function (q, nature, i) {
    if (nature === 'mediatrice') return false;
    const G = MEP.g3, e = T.elements(q, i), caps = { hauteur: G.cap(e.a, e.b) + 90, bissectrice: T.bissectrice(q, i).cap, mediane: G.cap(e.s, MEP.geo.milieu(e.a, e.b)) };
    return Object.keys(caps).some(function (n) { return n !== nature && T.estDroite(q, nature, i, { type: 'droite', a: e.s, b: G.vers(e.s, 200, caps[n]) }); });
  };
  // Droites tracées par l'élève ; celles qui prolongent un côté ne comptent pas.
  T.tracees = function (q, r) {
    const geo = MEP.geo;
    return r.objets.filter(function (o) { return o.type === 'droite' && ![0, 1, 2].some(function (i) { const e = T.elements(q, i); return geo.passePar(o, e.a) && geo.passePar(o, e.b); }); });
  };

  /* ---------- Tirage ---------- */

  // Triangle quelconque : côtés bien différents, aucun angle proche de 90°. demandes : [[nature, rang du sommet]…]
  T.tirerDroites = function (alea, demandes) {
    const G = MEP.g3;
    for (;;) {
      const t = G.tirerTriangle(alea, 45, 80, function () { return alea.entier(-25, 25); }, alea.entier(250, 320)), l = t.l;
      const q = { demandes: demandes, pts: [t.A, t.B, t.C] };
      if ([l.AB - l.AC, l.AB - l.BC, l.AC - l.BC].some(function (d) { return Math.abs(d) < 8; })) continue;
      if ([0, 1, 2].some(function (i) { const e = T.elements(q, i); return Math.abs(G.deg(e.a, e.s, e.b) - 90) < 6; })) continue;
      if (!demandes.every(function (d) { return T.faisable(q, d[0], d[1]); })) continue;
      if (!demandes.some(function (d) { return T.distinctes(q, d[0], d[1]); })) continue; // trois droites demandées : une seule bien distincte suffit à reconnaître une erreur de nature
      if (demandes.length > 1 && demandes.some(function (d) { return T.trompeuse(q, d[0], d[1]); })) continue;
      q.noms = G.lettres(alea, 3, 3);
      return q;
    }
  };

  /* ---------- Correction ---------- */

  // Médiatrice au compas en deux étapes : arcs de la première extrémité, puis arcs de la seconde et droite.
  const deuxTemps = function (l, debut) {
    return [Object.assign({}, l[0], { texte: debut + l[0].texte.charAt(0).toLowerCase() + l[0].texte.slice(1) }), { texte: 'Même écartement, pointe sur l’autre extrémité : deux arcs. La médiatrice passe par les deux croisements.', instruments: l[1].instruments, objets: l[1].objets.concat(l[2].objets) }];
  };
  // bref : une ou deux étapes par droite.
  T.etapesDroite = function (q, nature, i, bref) {
    const G = MEP.g3, geo = MEP.geo, g6 = MEP.g6, e = T.elements(q, i), cote = '[' + e.na + e.nb + ']', m = G.arrondi(geo.milieu(e.a, e.b));
    if (nature === 'mediatrice') {
      const s = { a: e.a, b: e.b, noms: [e.na, e.nb] }, h = T.hauteurArcs(e.a, e.b, q.pts), l = g6.etapesCompas(s, h);
      return bref ? deuxTemps(l, 'Médiatrice de ' + cote + ' : ') : l;
    }
    if (nature === 'bissectrice') {
      const b = T.bissectrice(q, i);
      if (!bref) return g6.exerciceBissectrice({}).etapes(b);
      const p = G.vers(b.s, 200, b.cap);
      return [{ texte: 'Bissectrice issue de ' + e.ns + ' : on mesure l’angle au rapporteur, on marque un point à la moitié de la mesure, puis on trace la droite.', instruments: { rapporteur: { x: b.s[0], y: b.s[1], rotation: MEP.normaliser(b.cap + b.demi) } }, objets: [{ type: 'point', p: p }, G.droite(b.s, p)] }];
    }
    if (nature === 'hauteur') {
      const h = T.pied(e), dehors = !geo.dansTrace({ type: 'segment', a: e.a, b: e.b }, h), pose = { equerre: T.poseHauteur(e) }, trait = G.droite(h, e.s, 'equerre');
      const long = dehors ? [G.droite(e.a, e.b)] : [];
      if (bref) return [{ texte: 'Hauteur issue de ' + e.ns + ' : un côté de l’angle droit de l’équerre le long de ' + cote + (dehors ? ' prolongé' : '') + ', l’autre passe par ' + e.ns + '.', instruments: pose, objets: long.concat(trait) }];
      return (dehors ? [{ texte: 'La hauteur ne coupe pas le côté ' + cote + ' lui-même : on le prolonge à la règle.', objets: long }] : []).concat([{ texte: 'On pose un côté de l’angle droit de l’équerre le long de ' + cote + (dehors ? ' prolongé' : '') + ', et on la fait glisser jusqu’à ce que l’autre côté passe par ' + e.ns + '.', instruments: pose }, { texte: 'On trace la hauteur le long de l’équerre.', objets: [trait] }]);
    }
    const d = Math.round(G.distance(e.a, e.b) / 3), pose = { regle: G.regle(e.a, e.b) }, dire = cote + ' mesure ' + G.cm(d, 1) + ' : son milieu est à ' + G.cm(d / 2, 1) + ' de ' + e.na + '.';
    if (bref) return [{ texte: 'Médiane issue de ' + e.ns + ' : ' + dire + ' On trace la droite qui passe par ' + e.ns + ' et par ce milieu.', instruments: pose, objets: [{ type: 'point', p: m }, G.droite(e.s, m)] }];
    return [{ texte: dire, instruments: pose, objets: [{ type: 'point', p: m }] }, { texte: 'La médiane est la droite qui passe par ' + e.ns + ' et par ce milieu.', instruments: { regle: G.regle(e.s, m) }, objets: [G.droite(e.s, m)] }];
  };

  /* ---------- Exercices ---------- */

  T.fautive = function (q, t) { // la droite tracée n'est pas la droite demandée : pourquoi ?
    const geo = MEP.geo, n = q.demandes[0][0], i = q.demandes[0][1], e = T.elements(q, i), cote = { type: 'droite', a: e.a, b: e.b };
    if ([0, 1, 2].some(function (k) { return k !== i && T.estDroite(q, n, k, t); })) return 'autre';
    if (T.confusion(q, t)) return 'confusion';
    const s = geo.passePar(t, e.s), m = geo.passePar(t, geo.milieu(e.a, e.b)), p = geo.perpendiculaires(t, cote);
    if (n === 'mediatrice') return p ? 'milieu' : m ? 'perp' : 'faux';
    if (n === 'hauteur') return s ? 'perp' : p ? 'sommet' : 'faux';
    if (n === 'mediane') return s ? 'milieu' : m ? 'sommet' : 'faux';
    return s ? 'angle' : 'sommet';
  };
  T.confusion = function (q, t) { return T.NATURES.filter(function (n) { return n !== q.demandes[0][0] && T.estDroite(q, n, q.demandes[0][1], t); })[0]; };
  const MESSAGES = {
    autre: function (q) { return 'Faux ! C’est bien une ' + DE[q.demandes[0][0]] + ' du triangle, mais pas celle qui est demandée.'; },
    confusion: function (q, r) { return 'Faux ! Tu as tracé une ' + DE[T.confusion(q, T.tracees(q, r)[0])] + ', pas une ' + DE[q.demandes[0][0]] + '.'; },
    milieu: 'Faux ! Ta droite ne passe pas par le milieu du côté.', perp: 'Faux ! Ta droite n’est pas perpendiculaire au côté.', sommet: 'Faux ! Ta droite ne passe pas par le bon sommet.', angle: 'Faux ! Ta droite ne partage pas l’angle en deux angles de même mesure.', faux: 'Faux !',
    aucune: 'Faux ! Aucune de tes droites n’est juste.', uneseule: 'Faux ! Une seule de tes droites est juste.', deux: 'Faux ! Deux de tes droites sont justes, pas la troisième.'
  };
  // codes : messages que cet exercice peut donner
  T.exerciceDroites = function (exo) {
    const G = MEP.g3, messages = {}, codes = { mediatrice: 'autre confusion milieu perp faux', bissectrice: 'autre confusion angle sommet', hauteur: 'autre confusion perp sommet faux', mediane: 'autre confusion milieu sommet faux', toutes: 'aucune uneseule deux' }[exo.nature].split(' ');
    codes.forEach(function (c) { messages[c] = MESSAGES[c]; });
    const une = function (q) { return q.demandes.length === 1; };
    return G.construire(Object.assign({
      modules: ['rapporteur'].concat(G.modules, 'exercices/communs/6G6construire', 'exercices/communs/5G2figures', 'exercices/communs/5G2droites'),
      remarques: {
        vide: function (q) { return une(q) ? 'Il faut tracer la ' + DE[q.demandes[0][0]] + ' demandée !' : 'Il faut tracer les trois droites demandées !'; },
        trop: 'Tu as tracé plus de droites que demandé : efface celles qui ne servent pas !'
      },
      messages: messages,
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const l = T.tracees(q, r);
        if (l.length < q.demandes.length) return 'vide';
        if (l.length > q.demandes.length) return 'trop';
        const n = q.demandes.filter(function (d) { return l.some(function (t) { return T.estDroite(q, d[0], d[1], t); }); }).length;
        return n === q.demandes.length ? 'juste' : une(q) ? T.fautive(q, l[0]) : ['aucune', 'uneseule', 'deux'][n];
      },
      plan: function (q) {
        const P = {}, c = G.centre(q.pts);
        q.noms.forEach(function (n, i) { P[n] = q.pts[i]; });
        return { outils: exo.outilsPlan, modes: exo.modesPlan || ['droite'], objets: G.contour(P, q.noms.join('')).concat(G.donnes(P, q.noms, c)) };
      },
      etapes: function (q) { return q.demandes.reduce(function (l, d) { return l.concat(T.etapesDroite(q, d[0], d[1], !une(q))); }, []); },
      explication: function (q) { return DEF[q.demandes[0][0]] + (exo.enPlus ? ' ' + exo.enPlus(q) : ''); }
    }, exo));
  };
  // Petites figures de l'aide : triangle EFG et une droite en tirets, codée.
  T.figures = function (zone, natures) {
    const G = MEP.g3, l = 250, col = Math.min(2, natures.length), svg = G.feuille(zone, [0, 0, l * col, 205 * Math.ceil(natures.length / 2)], natures.map(function (n) { return n === 'dehors' ? 'hauteur qui tombe en dehors du triangle' : DE[n]; }).join(' ; ') + ' : exemples codés', 'schema');
    natures.forEach(function (n, k) {
      const x = k % 2 * l, y = Math.floor(k / 2) * 205, E = [x + 35, y + 150], F = [x + 215, y + 150], S = n === 'dehors' ? [x + 215, y + 50] : [x + 95, y + 45], f = { points: { E: E, F: n === 'dehors' ? [x + 145, y + 150] : F, G: S }, polygones: ['EFG'], marques: {}, droits: [], angles: {}, lettres: { H: null } }, m = [x + 125, y + 150];
      const axe = function (a, b) { const c = G.cap(a, b), d = G.distance(a, b); MEP.svg('path', { 'class': 'trait', 'stroke-dasharray': '9 5', d: 'M' + G.vers(a, -25, c).join(' ') + 'L' + G.vers(a, d + 25, c).join(' ') }, svg); };
      const egaux = function () { f.points.H = m; f.marques.EH = 2; f.marques.HF = 2; };
      if (n === 'mediatrice') { egaux(); axe([x + 125, y + 40], m); f.points.K = [x + 125, y + 60]; f.droits = ['FHK']; f.lettres.K = null; }
      if (n === 'mediane') { egaux(); axe(S, m); f.lettres.G = [-20, 0]; }
      if (n === 'hauteur') { f.points.H = [S[0], y + 150]; axe(S, f.points.H); f.droits = ['FHG']; f.lettres.G = [-20, 0]; }
      if (n === 'dehors') { f.points.H = [S[0], y + 150]; axe(S, f.points.H); f.tirets = ['FH']; f.droits = ['EHG']; f.lettres.G = [-20, 0]; }
      if (n === 'bissectrice') { const c = (G.cap(S, E) + G.cap(S, F)) / 2; f.points.K = G.vers(S, 105 / Math.sin(c * Math.PI / 180), c); f.lettres.K = null; axe(S, f.points.K); f.angles = { EGK: { traits: 1, rayon: 32 }, KGF: { traits: 1, rayon: 32 } }; f.lettres.G = [-20, 0]; }
      G.dessiner(svg, f);
      G.ecrire([x + 125, y + 192], n === 'dehors' ? 'hauteur issue de G' : DE[n], svg);
    });
  };

  /* ---------- Cercle passant par trois points ---------- */

  // Centre c, rayon entier, trois points du cercle : construction possible dans la feuille. caps : direction des points.
  T.tirerCercle = function (alea, caps, arc) {
    const G = MEP.g3;
    for (;;) {
      const a = caps(), r = alea.entier(85, 150), c = [alea.entier(150, 570), alea.entier(110, 310)], pts = a.map(function (d) { return G.vers(c, r, d); });
      if (arc ? !T.dansFeuille([c].concat(pts, [G.vers(c, r, (a[0] + a[2]) / 2)]), 40) : !T.dansFeuille([[c[0] - r, c[1] - r], [c[0] + r, c[1] + r]], 22)) continue;
      const q = { o: c, r: r, pts: pts, caps: a };
      if (![0, 2].every(function (i) { const e = T.elements(q, i); return G.distance(e.a, e.b) > 60 && T.hauteurArcs(e.a, e.b, pts, c) > 0; })) continue;
      return q;
    }
  };
  // Médiatrice du côté opposé au sommet de rang i, pour trouver un centre.
  T.etapesCentre = function (q, i) {
    const e = T.elements(q, i), l = MEP.g6.etapesCompas({ a: e.a, b: e.b, noms: [e.na, e.nb] }, T.hauteurArcs(e.a, e.b, q.pts, q.o));
    return deuxTemps(l, 'Médiatrice de [' + e.na + e.nb + '] : ');
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
