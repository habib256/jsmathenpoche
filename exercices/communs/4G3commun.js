/*
 * exercices/communs/4G3commun.js — cercles, bissectrices, distances et tangentes (chapitre 4G3)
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
  const Q = MEP.q3 = MEP.q3 || {};
  const G = MEP.g3 = MEP.g3 || {};
  const h = MEP.html;
  const NB = String.fromCharCode(160);
  Q.communs = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas'];
  Q.modules = ['nombres', 'champs', 'choix', 'instruments'].concat(Q.communs);

  /* ---------- Tirages et calculs ---------- */

  const polaire = Q.polaire = function (p, d, cap) { return G.arrondi(MEP.polaire(p[0], p[1], d, cap)); };
  Q.noms = function (alea, n) { return alea.parmi(n, 'ABCDEFGKLMNRST'.split('')); };
  // Noms de l'énoncé : q.n = { A: 'K', … } ; Q.dire(q, 'AB') -> 'KR'.
  Q.dire = function (q, texte) { return texte.split('').map(function (c) { return q.n[c] || c; }).join(''); };
  Q.nommer = function (cles, noms) { const r = {}; cles.split('').forEach(function (c, i) { r[c] = noms[i]; }); return r; };
  Q.angle = function (a, s, b) { return G.deg(a, s, b); };
  Q.intersection = function (a, b, c, d) { return MEP.geo.intersections({ type: 'droite', a: a, b: b }, { type: 'droite', a: c, b: d })[0]; };
  Q.pied = function (p, a, b) { const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [a[0] + t * u[0], a[1] + t * u[1]]; };
  Q.ecart = function (p, a, b) { return G.distance(p, Q.pied(p, a, b)); };
  Q.inscrit = function (P) { // centre et rayon du cercle inscrit
    const a = G.distance(P.B, P.C), b = G.distance(P.A, P.C), c = G.distance(P.A, P.B), s = a + b + c;
    const i = [0, 1].map(function (k) { return (a * P.A[k] + b * P.B[k] + c * P.C[k]) / s; });
    return { c: i, r: Q.ecart(i, P.A, P.B) };
  };
  Q.exinscrit = function (P, s) { // cercle exinscrit opposé au sommet s
    const l = { A: G.distance(P.B, P.C), B: G.distance(P.A, P.C), C: G.distance(P.A, P.B) };
    l[s] = -l[s];
    const t = l.A + l.B + l.C, i = [0, 1].map(function (k) { return (l.A * P.A[k] + l.B * P.B[k] + l.C * P.C[k]) / t; });
    return { c: i, r: Q.ecart(i, P.A, P.B) };
  };
  Q.circonscrit = function (P) {
    const m = G.milieu(P.A, P.B), n = G.milieu(P.A, P.C), t = function (o, a, b) { return [o[0] - (b[1] - a[1]), o[1] + b[0] - a[0]]; };
    const c = Q.intersection(m, t(m, P.A, P.B), n, t(n, P.A, P.C));
    return { c: c, r: G.distance(c, P.A) };
  };
  Q.tient = function (k, marge) { return k.c[0] - k.r > marge && k.c[0] + k.r < 720 - marge && k.c[1] - k.r > marge && k.c[1] + k.r < 420 - marge; };
  Q.cm = function (mm) { return MEP.decimal(mm, 1).texte() + NB + 'cm'; };
  Q.lu = function (unites) { return Q.cm(Math.round(unites / 3)); }; // longueur sur la feuille, au millimètre

  /* ---------- Juger ---------- */

  const droites = function (plan, type) { return plan.objets.filter(function (o) { return o.type === (type || 'droite'); }); };
  // cible : { droites: [[a, b], …], n: nombre de traits attendus, type } ou { cercles: [{ c, r }, …] }.
  // Comme dans l'original, seuls les derniers traits comptent : les autres servent à la construction.
  Q.juger = function (plan, cible) {
    const geo = MEP.geo;
    if (!plan || !plan.gestes) return 'vide';
    if (cible.cercles) {
      const l = plan.objets.filter(function (o) { return o.type === 'arc' || o.type === 'cercle'; }), o = l[l.length - 1];
      if (!o) return 'vide';
      if (geo.couverture(plan.objets, o.centre, o.rayon) < 354) return 'partiel';
      const centre = cible.cercles.filter(function (c) { return geo.distance(c.c, o.centre) <= 4; });
      return centre.some(function (c) { return Math.abs(c.r - o.rayon) <= 3; }) ? 'juste' : centre.length ? 'rayon' : 'centre';
    }
    const n = cible.n || 1, l = droites(plan, cible.type).slice(-n), pris = [];
    if (l.length < n) return 'vide';
    l.forEach(function (t) {
      for (let i = 0; i < cible.droites.length; i++) {
        const d = cible.droites[i];
        if (pris.indexOf(i) >= 0 || !(cible.type === 'demi-droite' ? geo.estDemiDroite(t, d[0], d[1], 5) : geo.passePar(t, d[0], 5) && geo.passePar(t, d[1], 5))) continue;
        pris.push(i);
        return;
      }
    });
    return pris.length === n ? 'juste' : n === 1 ? 'faux' : ['', 'une', 'deux', 'trois'][n - pris.length];
  };
  // Nombre écrit, en centièmes, à moins de « tolerance » centièmes de la mesure (0 : exact).
  Q.jugerNombre = function (texte, centiemes, tolerance) {
    const lu = MEP.lireNombre(texte || '');
    if (lu.code === 'vide') return 'vide';
    if (!lu.valeur) return 'ecriture';
    if (!tolerance) return lu.valeur.egale(MEP.decimal(centiemes, 2)) ? 'juste' : 'faux';
    return lu.valeur.compare(MEP.decimal(centiemes + tolerance, 2)) < 0 && lu.valeur.compare(MEP.decimal(Math.max(0, centiemes - tolerance), 2)) >= (centiemes > tolerance ? 1 : 0) ? 'juste' : 'faux';
  };
  Q.MESSAGES = {
    faux: 'Faux !', une: 'Faux ! Tu as une mauvaise réponse.', deux: 'Faux ! Tu as deux mauvaises réponses.', trois: 'Faux ! Tu as trois mauvaises réponses.',
    centre: 'Faux ! Ton cercle n’a pas le bon centre.', rayon: 'Faux ! Le centre est bien placé, mais pas le rayon.'
  };
  Q.PAVE = '1234567890'.split('').concat(',');

  /* ---------- Exercice dont les questions sont de plusieurs genres ---------- */

  // exo.genres[q.genre] : consigne, explication, etapes(q), et
  //   cible(q), plan(q) : construction aux instruments ;
  //   mobile(q), jugerMobile(q, P, etat, texte) : figure à déplacer ;
  //   saisie(q), solution(q), verifier(q, r) : réponse écrite (r.texte), seule ou avec la figure ;
  //   decor(q, svg) : dessin ajouté sous la figure ; vide(q) : remarque quand rien n'est fait.
  Q.mixte = function (exo) {
    const genre = function (q) { return moi.genres[q.genre]; };
    const vide = function (q) {
      const t = genre(q), c = t.cible && t.cible(q);
      return t.vide ? typeof t.vide === 'function' ? t.vide(q) : t.vide : !c ? 'Il faut donner une réponse !' : c.cercles ? 'Il faut tracer un cercle !' :
        c.type === 'demi-droite' ? 'Il faut tracer une demi-droite !' : 'Il faut tracer ' + ['', 'une droite', 'deux droites', 'les trois droites'][c.n || 1] + ' !';
    };
    const messages = {};
    ['faux'].concat(exo.codes || []).forEach(function (c) { messages[c] = Q.MESSAGES[c]; });
    const moi = G.construire(Object.assign({
      modules: Q.modules,
      verifier: function (q, r) {
        const t = genre(q);
        if (!r) return 'vide';
        if (t.verifier) return t.verifier(q, r);
        if (!t.mobile) return Q.juger(r, t.cible(q));
        return r.gestes ? t.jugerMobile(q, t.mobile(q).points(r.etat), r.etat, r.texte) : 'vide';
      },
      saisie: function (q) { return genre(q).saisie ? genre(q).saisie(q) : []; },
      solution: function (q) { return genre(q).solution ? genre(q).solution(q) : undefined; },
      etapes: function (q) { // ce que la correction a montré reste en place (les instruments sont transparents) ; seuls ceux de l'élève se rangent
        const vus = {};
        return genre(q).etapes(q).map(function (e) {
          const s = e.cacher ? Object.assign({}, e, { cacher: e.cacher.filter(function (n) { return !vus[n]; }) }) : e;
          Object.keys(e.instruments || {}).forEach(function (n) { vus[n] = true; });
          return s;
        });
      },
      cible: function (q) { return genre(q).cible ? genre(q).cible(q) : null; },
      ecrits: function (q) { return genre(q).ecrits ? genre(q).ecrits(q) : []; }, // pour les tests : [[réponse écrite, code], …]
      point: function (q) { return genre(q).point ? genre(q).point(q) : null; }, // un point à marquer convenable (nommé O, sauf nomPoint)
      nomPoint: function (q) { return genre(q).nomPoint ? genre(q).nomPoint(q) : 'O'; },
      leurre: function (q) { return genre(q).leurre ? genre(q).leurre(q) : null; }, // pour les tests : tracé et texte d'une réponse fausse
      mobile: function (q) { return genre(q).mobile ? genre(q).mobile(q) : null; },
      figure: function (q, zone) {
        const t = genre(q);
        let f, plan;
        if (t.mobile) f = G.deplacer(zone, t.mobile(q));
        else f = plan = MEP.creerPlan(zone, Object.assign({ outils: ['crayon', 'gomme', 'compas'], modes: ['droite'] }, t.plan(q)));
        if (t.decor && plan) {
          const sous = MEP.svg('g', { 'class': 'decor' }, plan.svg), sur = MEP.svg('g', { 'class': 'decor', 'pointer-events': 'none' }, plan.svg);
          plan.svg.insertBefore(sous, plan.svg.firstChild);
          t.decor(q, sous, sur);
        }
        return {
          lire: function (texte) { return Object.assign(f.lire(), { texte: texte === undefined ? '' : texte }); },
          corriger: function () { if (t.mobile) f.corriger(moi.etapes(q)); else plan.animer(moi.etapes(q)); },
          bloquer: f.bloquer
        };
      }
    }, exo, {
      messages: Object.assign(messages, exo.messages),
      consigne: function (q, champ) { return genre(q).consigne(q, champ); },
      explication: function (q, r) { return genre(q).explication(q, r); },
      remarques: Object.assign({ vide: vide, partiel: 'Le cercle doit être tracé entièrement !', ecriture: 'Ton nombre est mal écrit !', incomplet: 'Il faut compléter toutes les réponses !' }, exo.remarques)
    }));
    return moi;
  };

  /* ---------- Figures à déplacer ---------- */

  // Bouts de la droite qui passe par p dans la direction cap, au bord de la feuille.
  Q.bouts = function (p, cap) {
    const u = MEP.polaire(0, 0, 1, cap), t = [];
    [[0, 6, 714], [1, 6, 414]].forEach(function (b) { [b[1], b[2]].forEach(function (v) {
      if (Math.abs(u[b[0]]) < 1e-6) return;
      const k = (v - p[b[0]]) / u[b[0]], m = [p[0] + k * u[0], p[1] + k * u[1]];
      if (m[0] > 5.9 && m[0] < 714.1 && m[1] > 5.9 && m[1] < 414.1) t.push([k, m]);
    }); });
    t.sort(function (a, b) { return a[0] - b[0]; });
    return [t[0][1], t[t.length - 1][1]];
  };
  // Nom d'une droite, près de l'un de ses bouts.
  Q.nomDroite = function (p, cap, fin, cote) {
    const b = Q.bouts(p, cap)[fin ? 1 : 0], e = MEP.polaire(b[0], b[1], 34, fin ? cap + 180 : cap);
    return MEP.polaire(e[0], e[1], 20, cap + 90 * (cote || 1));
  };
  // Donnée pour creerPlan : droite avec son nom près d'un bout. l : [p, cap, nom, fin, cote].
  Q.donneeDroite = function (l) {
    const b = Q.bouts(l[0], l[1]), m = G.milieu(b[0], b[1]), n = Q.nomDroite(l[0], l[1], l[3], l[4]);
    return { type: 'droite', a: b[0], b: b[1], nom: l[2], repere: n, lettre: [n[0] - m[0], n[1] - m[1]] };
  };
  const ALPHA = 'abcdefghijklmnopqrstuvwxyz';
  // m.lignes(P) : [[p, cap, nom, fin, cote], …] traits pleins ; m.ecarts(P) : [[nom du point, a, b], …] distances du point à la droite (ab), codées et mesurées ;
  // m.dessin(P, vus) : le reste (voir G.deplacer).
  Q.mobile = function (m) {
    let P0 = null;
    return Object.assign({}, m, m.mesures ? {
      // Une seule ligne : « L à (BD) : 0,6 cm ; à (BG) : 4,4 cm ». Les cases de G.deplacer sont trop étroites pour ces textes.
      mesures: function (P) { return [m.mesures(P).map(function (t, i) { return i ? t.replace(/^.* à \(/, 'à (') : t; }).join(' ; ')]; }
    } : {}, {
      dessin: function (P, vus) {
        const f = Object.assign({ polygones: [], centre: [360, 210] }, m.dessin ? m.dessin(P, vus) : {});
        ['segments', 'tirets', 'textes', 'droits'].forEach(function (k) { f[k] = (f[k] || []).slice(); });
        f.lettres = Object.assign({}, f.lettres);
        let rang = 0;
        const cache = function (p) { const n = ALPHA[rang++]; P[n] = p; f.lettres[n] = null; return n; };
        (m.lignes ? m.lignes(P) : []).forEach(function (l) {
          const b = Q.bouts(l[0], l[1]);
          f.segments.push(cache(b[0]) + cache(b[1]));
          if (l[2]) f.textes.push([Q.nomDroite(l[0], l[1], l[3], l[4]), l[2]]);
        });
        (m.ecarts ? m.ecarts(P) : []).forEach(function (e) {
          const p = P[e[0]], H = Q.pied(p, e[1], e[2]), d = G.distance(p, H);
          if (d > 6) {
            const n = cache(H), c = cache(MEP.polaire(H[0], H[1], 30, MEP.direction(e[1], e[2]) + (e[4] || 0)));
            f.tirets.push(e[0] + n);
            if (d > 20) f.droits.push(e[0] + n + c);
          }
          if (e[3] === false) return;
          const t = MEP.direction(p, H) + 90, k = G.milieu(p, H), v = Math.abs(Math.cos(t * Math.PI / 180));
          f.textes.push([MEP.polaire(k[0], k[1], 16 + 22 * v, d > 6 ? t : 45), Q.lu(d)]);
        });
        P0 = P;
        return f;
      }
    });
  };
  // Les flèches décalent d'une unité exactement : renvoie [dx, dy], ou null si c'est le doigt qui mène.
  Q.fleche = function (p, c) { const d = [p[0] - c[0], p[1] - c[1]], n = function (v) { return Math.abs(v) < 1e-6; }; return n(d[0]) && n(Math.abs(d[1]) - 1) || n(d[1]) && n(Math.abs(d[0]) - 1) ? d : null; };
  Q.bougerDans = function (marge) { return function (e, n, p) { const s = Object.assign({}, e); s[n] = G.arrondi(p); return G.dedans([p], marge || 24) ? s : null; }; };

  Q.nomme = function (q, P) { const r = {}; Object.keys(P).forEach(function (k) { r[q.n[k] || k] = P[k]; }); return r; }; // les clés deviennent les noms affichés
  Q.dedansTriangle = function (p, P) { // strictement à l'intérieur
    const s = [['A', 'B'], ['B', 'C'], ['C', 'A']].map(function (c) { const a = P[c[0]], b = P[c[1]]; return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); });
    return s.every(function (v) { return v > 0; }) || s.every(function (v) { return v < 0; });
  };
  // Mot à choisir dans une liste ; l'ordre est tiré avec la question.
  Q.liste = function (mots, etiquette) { return { etiquette: etiquette || 'Mot manquant', choix: mots.map(function (m) { return [m, m]; }) }; };
  // Phrase à trous : { mot: valeur }. Codes : vide, incomplet, juste, faux ou une, deux, trois.
  Q.jugerMots = function (attendus, r) {
    const l = Object.keys(attendus), un = l.length === 1 && l[0] === 'reponse', v = l.map(function (k) { return un ? r : (r || {})[k]; }), vides = v.filter(function (x) { return !x; }).length;
    if (vides) return vides === l.length ? 'vide' : 'incomplet';
    const n = l.filter(function (k, i) { return v[i] !== attendus[k]; }).length;
    return !n ? 'juste' : l.length === 1 ? 'faux' : ['', 'une', 'deux', 'trois', 'quatre'][n];
  };

  /* ---------- Données d'une construction ---------- */

  Q.point = function (p, nom, centre) { return { type: 'point', p: p, nom: nom, lettre: G.lettreVers(p, centre || [360, 210]) }; };
  Q.triangle = function (q) { // côtés et sommets
    const P = q.P, c = G.centre([P.A, P.B, P.C]);
    return [G.seg(P.A, P.B), G.seg(P.B, P.C), G.seg(P.A, P.C)].concat('ABC'.split('').map(function (n) { return Q.point(P[n], q.n[n], c); }));
  };
  Q.arcAngle = function (s, a, b, r) { // petit arc qui marque l'angle asb
    const d = MEP.geo.ecartAngle(MEP.direction(s, a), MEP.direction(s, b));
    return { type: 'arc', centre: s, rayon: r || 34, depart: MEP.direction(s, a), balayage: d };
  };

  /* ---------- Étapes de la correction ---------- */

  // Bissectrice de l'angle usv, au compas ; k : point par lequel la droite est tracée. type : 'droite' ou 'demi-droite'.
  // court : les deux arcs qui se croisent en une seule étape, pour une deuxième bissectrice.
  Q.etapesBissectrice = function (s, u, v, texte, type, r1, court) {
    const geo = MEP.geo, a = MEP.direction(s, u), e = geo.ecartAngle(a, MEP.direction(s, v)), demi = Math.abs(e) / 2, cap = a + e / 2, r = r1 || 70, x = demi * Math.PI / 180;
    const rho = Math.max(60, r * Math.sin(x) + 22), I = MEP.polaire(s[0], s[1], r, a), K2 = MEP.polaire(s[0], s[1], r, a + e);
    const K = MEP.polaire(s[0], s[1], r * Math.cos(x) + Math.sqrt(rho * rho - r * r * Math.sin(x) * Math.sin(x)), cap);
    const l = [
      { texte: texte + ' : pointe sur le sommet, un arc coupe les deux côtés de l’angle.', instruments: { compas: G.compas(s, I) }, objets: [{ type: 'arc', centre: s, rayon: r, depart: Math.min(a, a + e) - 8, balayage: Math.abs(e) + 16 }] },
      { texte: 'Pointe sur l’un de ces deux points, on trace un arc.', instruments: { compas: G.compas(I, K) }, objets: [G.arc(I, K)] },
      { texte: 'Même écartement, pointe sur l’autre point : les deux arcs se coupent.', instruments: { compas: G.compas(K2, K) }, objets: [G.arc(K2, K)] },
      { texte: 'La bissectrice passe par le sommet et par ce croisement.', objets: [{ type: type || 'droite', a: s, b: K }] }];
    if (court) l.splice(1, 2, { texte: 'Avec un même écartement, un arc depuis chacun de ces deux points : les deux arcs se coupent.', instruments: l[1].instruments, objets: l[1].objets.concat(l[2].objets) });
    return l;
  };
  Q.etapesMediatrice = function (a, b, texte, haut) {
    const m = G.milieu(a, b), c = MEP.direction(a, b), k = [MEP.polaire(m[0], m[1], haut || 60, c - 90), MEP.polaire(m[0], m[1], haut || 60, c + 90)];
    return [{ texte: texte + ' : pointe sur la première extrémité, on trace deux arcs.', instruments: { compas: G.compas(a, k[0]) }, objets: [G.arc(a, k[0]), G.arc(a, k[1])] },
      { texte: 'Même écartement, pointe sur l’autre extrémité.', instruments: { compas: G.compas(b, k[0]) }, objets: [G.arc(b, k[0]), G.arc(b, k[1])] },
      { texte: 'La médiatrice passe par les deux croisements.', objets: [G.droite(k[0], k[1])] }];
  };
  Q.etapeCercle = function (c, p, texte, nom) {
    return { texte: texte, cacher: ['equerre', 'regle'], instruments: { compas: G.compas(c, p) }, objets: (nom ? [Q.point(c, nom)] : []).concat(G.cercle(c, p)) };
  };
  // L'équerre donne le pied H de la perpendiculaire à (ab) passant par p.
  Q.etapePied = function (p, a, b, texte) {
    const H = Q.pied(p, a, b), loin = MEP.polaire(H[0], H[1], 40, MEP.direction(a, b));
    return { texte: texte, cacher: ['compas'], instruments: { equerre: G.equerre(H, loin, p) }, objets: [G.seg(p, H, 'equerre'), { type: 'point', p: H }] };
  };
  Q.lancer = function (definir) { MEP.lancer(definir()); };
  Q.SEULE = 'Seule la dernière droite tracée compte : les autres peuvent servir à ta construction.';
  Q.DERNIER = 'Seul le dernier cercle tracé compte.';
  Q.aide = function (zone, dessin, texte, etapes, fin) {
    if (dessin) zone.append(dessin);
    G.liseAide(zone, texte, etapes, fin);
  };
  Q.PRATIQUE = G.PRATIQUE;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
