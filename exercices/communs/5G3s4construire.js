/*
 * exercices/communs/5G3s4construire.js — construire un parallélogramme : sommets manquants, avec ou sans le centre (série 5G3s4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g3 = MEP.g3 || {}, C = MEP.g5c = MEP.g5c || {};
  const h = MEP.html, LETTRES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  C.COMMUNS = ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'];
  C.MODULES = ['figures', 'nombres', 'instruments'].concat(C.COMMUNS.map(function (f) { return 'exercices/communs/' + f; }));
  C.COLONNES = 16; C.LIGNES = 10;

  /* ---------- Tirages ---------- */

  // n lettres qui se suivent ; O est évité (on le lirait zéro, ou centre).
  C.suite = function (alea, n) { for (;;) { const i = alea.entier(0, 20), l = LETTRES.slice(i, i + n).split(''); if (l.length === n && l.indexOf('O') < 0) return l; } };
  // Variantes de l'original : ordre des lettres dans le nom, puis rang des sommets à placer.
  C.UN = [['1234', '4'], ['1234', '3'], ['1234', '2'], ['1234', '1'], ['1432', '4'], ['1234', '1'], ['1243', '3'], ['2134', '1'], ['1243', '3'], ['1243', '4']];
  C.DEUX = [['1234', '43'], ['1234', '21'], ['1234', '32'], ['1243', '43'], ['2134', '21']];
  // Quatre sommets autour de O, en carreaux : deux petits écarts, puis deux grands (comme l'original), symétrie comprise.
  C.contour = function (alea, bouge) {
    for (;;) {
      const s = alea.signe(), j = function () { return bouge ? alea.entier(-9, 9) / 30 : 0; };
      const u = [-alea.entier(2, 3) * s, -alea.entier(2, 3)], v = [alea.entier(3, 4) * s, -alea.entier(3, 4)];
      if (u[1] === v[1]) continue;
      const a = [u[0] + j(), u[1] + j()], b = [v[0] + j(), v[1] + j()], l = [a, b, [-a[0], -a[1]], [-b[0], -b[1]]], k = alea.entier(0, 3);
      return l.map(function (p, i) { return l[(i + k) % 4]; });
    }
  };
  // q : nom, manque [lettres à placer], P { lettre: point }, centre, O (lettre du centre, si elle est donnée)
  C.nommer = function (q, S) { q.nom.split('').forEach(function (n, i) { q.P[n] = S[i]; }); return q; };
  C.tirer = function (alea, variante, lettres, feuille) { // feuille : { pas, bouge, x: [min, max], y: [min, max] } en carreaux
    const f = feuille || C.FEUILLE, S = C.contour(alea, f.bouge), o = [alea.entier(f.x[0], f.x[1]), alea.entier(f.y[0], f.y[1])];
    const lettre = function (c) { return lettres[Number(c) - 1]; }, place = function (p) { return p.map(function (v, i) { return Math.round((o[i] + v) * f.pas * 100) / 100; }); };
    const q = { nom: variante[0].split('').map(lettre).join(''), manque: variante[1].split('').map(lettre), P: {}, centre: place([0, 0]) };
    if (lettres[4]) { q.O = lettres[4]; q.P[q.O] = q.centre; }
    return C.nommer(q, S.map(place));
  };
  C.FEUILLE = { pas: 30, bouge: true, x: [7, 17], y: [6, 8] };
  C.CARREAUX = { pas: 30, bouge: false, x: [7, 17], y: [6, 8] };
  C.GRILLE = { pas: 1, bouge: false, x: [5, 11], y: [5, 5] };
  // Le contour, écrit en finissant par X : voisin, sommet opposé, voisin, X.
  C.tour = function (nom, X, sens) { const i = nom.indexOf(X), t = [1, 2, 3, 4].map(function (k) { return nom[(i + k) % 4]; }).join(''); return sens ? t[2] + t[1] + t[0] + X : t; };
  C.donnees = function (q) { return q.nom.split('').filter(function (n) { return q.manque.indexOf(n) < 0; }); };
  C.points = function (l) { return (l.length > 1 ? 'les points ' : 'le point ') + G.liste(l); };

  /* ---------- Sur un quadrillage ---------- */

  const pas = function (n, un, plus) { return n + ' carreau' + (n > 1 ? 'x' : '') + ' vers ' + (un ? 'la droite' : plus); };
  C.trajet = function (a, b, unite) { // « 3 carreaux vers la droite et 2 carreaux vers le haut »
    const x = Math.round((b[0] - a[0]) / (unite || 1)), y = Math.round((b[1] - a[1]) / (unite || 1)), l = [];
    if (x) l.push(pas(Math.abs(x), x > 0, 'la gauche'));
    if (y) l.push(pas(Math.abs(y), false, y > 0 ? 'le bas' : 'le haut'));
    return l.join(' et ');
  };
  C.expliquerTrajet = function (q) {
    const t = C.tour(q.nom, q.manque[0]), P = q.P;
    return 'Les côtés opposés d’un parallélogramme sont parallèles et de même longueur. Pour aller de ' + t[1] + ' à ' + t[0] + ', on avance de ' + C.trajet(P[t[1]], P[t[0]]) + '. On fait le même trajet pour aller de ' + t[2] + ' à ' + t[3] + '.';
  };
  C.grille = function (exo) {
    return Object.assign({
      essais: 2,
      modules: ['quadrillage'].concat(C.COMMUNS.slice(2).map(function (f) { return 'exercices/communs/' + f; })),
      remarques: { vide: function (q) { return 'Il faut placer le point ' + q.manque[0] + ' !'; } },
      messages: { ordre: function (q) { return 'Faux ! Ton quadrilatère est bien un parallélogramme, mais il ne se nomme pas ' + q.nom + ' : l’ordre des lettres suit le contour.'; }, faux: 'Faux !' },
      verifier: function (q, r) {
        if (!r.point) return 'vide';
        const p = MEP.lirePoints(r.point)[0], X = q.manque[0], t = C.tour(q.nom, X), P = q.P;
        const vaut = function (b) { return p[0] === b[0] && p[1] === b[1]; }, quatrieme = function (a, s, c) { return [P[a][0] + P[c][0] - P[s][0], P[a][1] + P[c][1] - P[s][1]]; };
        return vaut(P[X]) ? 'juste' : vaut(quatrieme(t[0], t[2], t[1])) || vaut(quatrieme(t[1], t[0], t[2])) ? 'ordre' : 'faux';
      },
      solution: function (q) { return { point: MEP.ecrirePoints([q.P[q.manque[0]]]) }; },
      consigne: function (q) { return 'Place le point ' + q.manque[0] + ' pour que le quadrilatère ' + q.nom + ' soit un parallélogramme.'; },
      explication: C.expliquerTrajet,
      saisie: function (q) {
        const donnes = C.donnees(q), ecart = function (n) { const m = G.versExterieur(q.P[n], q.centre, 0.55); return m; };
        const formes = MEP.formes(donnes.map(function (n) { return ['point', q.P[n]]; }).concat(donnes.map(function (n) { return ['texte', ecart(n), n]; })));
        return { type: 'quadrillage', colonnes: C.COLONNES, lignes: C.LIGNES, champs: { point: { genre: 'point', etiquette: q.manque[0] } },
          fond: function (g, place) { C.place = place; formes(g, place); } };
      },
      figure: function (q, zone, champ) {
        const e = champ('quadrillage');
        zone.append(e);
        let fait = false;
        const finir = function () { // le parallélogramme demandé, dessous
          const g = e.querySelector('.imprime-svg');
          if (fait || !g) return;
          fait = true;
          const p = q.nom.split('').map(function (n) { return C.place(q.P[n][0], q.P[n][1]); });
          const groupe = MEP.svg('g', {});
          MEP.svg('path', { 'class': 'trait codage', fill: 'none', d: 'M' + p.map(function (v) { return v.join(' '); }).join('L') + 'Z' }, groupe);
          g.insertBefore(groupe, g.firstChild);
        };
        return { corriger: finir, bloquer: finir };
      },
      aide: function (zone) {
        const d = h('div', { style: 'max-width:440px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerQuadrillage(d, { colonnes: 10, lignes: 6, titre: 'Trajet de E à F, puis le même trajet à partir de H', fond: MEP.formes([['segment', [2, 5], [3, 1]], ['segment', [2, 5], [7, 4]], ['axe', [7, 4], [8, 0]],
          ['point', [2, 5]], ['point', [3, 1]], ['point', [7, 4]], ['point', [8, 0]], ['texte', [1.5, 5.3], 'E'], ['texte', [2.5, .8], 'F'], ['texte', [8.5, .4], 'G'], ['texte', [7.6, 4.3], 'H']]) });
        G.liseAide(zone, 'Exemple : on cherche G pour que EFGH soit un parallélogramme.', ['Repère le contour : E, F, G, H, puis retour en E. Les côtés opposés sont [EF] et [HG], [FG] et [EH].', 'Pour aller de E à F, on avance de 1 carreau vers la droite et de 4 carreaux vers le haut.', 'Fais le même trajet à partir de H : tu arrives en G.'], 'Vérifie ton point en faisant le tour du quadrilatère dans l’ordre des lettres.');
      }
    }, exo);
  };

  /* ---------- Sur la feuille, avec les instruments ---------- */

  const seg = function (P, a, b) { return G.seg(P[a], P[b]); };
  // Droite (d) qui passe par p et q ; son nom est écrit du côté de p, loin de la figure.
  C.droiteNommee = function (p, q, nom, centre) {
    const c = G.cap(p, q), m = G.milieu(p, q), l = [70, 100, 130, 160, 45].reduce(function (t, d) { return t.concat([90, -90].map(function (n) { return MEP.polaire(MEP.polaire(p[0], p[1], d, c + 180)[0], MEP.polaire(p[0], p[1], d, c + 180)[1], 18, c + n); })); }, []);
    const ok = l.filter(function (v) { return v[0] > 30 && v[0] < 690 && v[1] > 25 && v[1] < 395; });
    const v = (ok.length ? ok : l).slice(0, 2).sort(function (a, b) { return G.distance(b, centre) - G.distance(a, centre); })[0];
    return { type: 'droite', a: p, b: q, nom: nom, lettre: [Math.round(v[0] - m[0]), Math.round(v[1] - m[1])] };
  };
  // q : cotes (les côtés connus sont tracés), aide 'd' ((d) passe par t[0], parallèle à [t[1]t[2]]) ou 'diagonales', tracer (le quadrilatère est à tracer)
  C.objets = function (q) {
    const l = [], n = C.donnees(q), P = q.P;
    if (q.cotes) n.forEach(function (a, i) { n.slice(i + 1).forEach(function (b) { const e = Math.abs(q.nom.indexOf(a) - q.nom.indexOf(b)); if (e !== 2) l.push(seg(P, a, b)); }); });
    if (q.aide === 'd') l.push(C.droiteNommee(P[q.tour[0]], P[q.tour[3]], '(d)', q.centre));
    if (q.aide === 'diagonales') n.forEach(function (a) { l.push(G.droite(P[a], q.centre)); });
    return l.concat(q.aide === 'diagonales' ? n.map(function (a) { return C.aCote(q, n, a); }) : G.donnes(P, n, q.centre), q.O ? [{ type: 'point', p: q.centre, nom: q.O, lettre: C.pres(q) }] : []);
  };
  // Nom d'un sommet placé sur une diagonale tracée : à côté du trait, à l'opposé de l'autre sommet donné.
  C.aCote = function (q, n, a) {
    const p = q.P[a], c = G.cap(q.centre, p), b = q.P[n[1 - n.indexOf(a)]];
    const v = [90, -90].map(function (d) { return MEP.polaire(0, 0, 24, c + d).map(Math.round); }).sort(function (x, y) { return G.distance([p[0] + y[0], p[1] + y[1]], b) - G.distance([p[0] + x[0], p[1] + x[1]], b); })[0];
    return { type: 'point', p: p, nom: a, lettre: v };
  };
  // Nom du centre : du côté où il n'y a pas de diagonale.
  C.pres = function (q) {
    const caps = q.nom.split('').map(function (n) { return G.cap(q.centre, q.P[n]); }), note = function (a) { return Math.min.apply(null, caps.map(function (c) { return Math.abs(MEP.geo.ecartAngle(a, c)); })); };
    let mieux = 0;
    for (let a = 0; a < 360; a += 5) if (note(a) > note(mieux)) mieux = a;
    return MEP.polaire(0, 0, 24, mieux).map(Math.round);
  };
  const lienDe = function (q, n) { return C.tour(q.nom, n)[1]; }; // sommet opposé
  C.distances = function (q, r) { return q.manque.map(function (n) { return G.distance(G.place(r, n), q.P[n]); }); };
  // Chaque côté est couvert par un trait, à 8 unités près : le point et le bout du trait ont chacun leur petit écart.
  C.estTrace = function (q, r) {
    const deja = C.objets(q).filter(function (o) { return o.type === 'segment'; }); // côtés donnés : inutile de les repasser
    return q.nom.split('').every(function (n, i) {
      const a = q.P[n], b = q.P[q.nom[(i + 1) % 4]];
      return deja.concat(r.objets).some(function (o) { return /^(segment|droite|demi-droite)$/.test(o.type) && MEP.geo.surTrace(o, a, 8) && MEP.geo.surTrace(o, b, 8); });
    });
  };
  C.construire = function (exo) {
    const tol = exo.tolerance || 5, M = function (q) { return C.points(q.manque); };
    const moi = G.construire(Object.assign({
      modules: C.MODULES,
      remarques: {
        vide: function (q) { return 'Il faut placer ' + M(q) + ' !'; },
        absent: function (q, r) { return G.direManque(G.manquants(r, q.manque)) + ' Marque ce qui manque avec le crayon, en mode « Point ».'; },
        trace: function (q) { return (q.manque.length > 1 ? 'Tes points sont bien placés' : 'Le point ' + q.manque[0] + ' est bien placé') + '. Il faut maintenant tracer ' + (q.cotes ? 'les côtés qui manquent' : 'les quatre côtés') + ' du quadrilatère ' + q.nom + ', dans l’ordre des lettres !'; }
      },
      messages: {
        presque: function (q) { return 'Presque ! ' + (q.manque.length > 1 ? 'Tes points ne sont' : 'Le point ' + q.manque[0] + ' n’est') + ' pas tout à fait au bon endroit : sois plus précis.'; },
        inverse: function (q) { return 'Tu as inversé les deux points ' + G.liste(q.manque) + ' !'; },
        un: 'Un seul point est bien placé !',
        faux: 'Faux !'
      },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        if (G.manquants(r, q.manque).length) return 'absent';
        const d = C.distances(q, r), bons = d.filter(function (v) { return v <= tol; }).length;
        if (bons === d.length) return q.tracer && !C.estTrace(q, r) ? 'trace' : 'juste';
        if (bons) return 'un';
        if (d.length === 2 && q.manque.every(function (n, i) { return G.distance(G.place(r, n), q.P[q.manque[1 - i]]) <= tol; })) return 'inverse';
        return d.every(function (v) { return v <= tol + 8; }) ? 'presque' : 'faux';
      },
      plan: function (q) { return { outils: ['crayon', 'gomme'].concat(q.outils), modes: q.modes || ['point', 'segment', 'droite'], noms: q.manque.slice(), objets: C.objets(q) }; }
    }, exo));
    return moi;
  };

  /* ---------- Étapes de la correction ---------- */

  const fin = function (q, texte) { return { texte: texte + ' On trace ' + q.nom + '.', objets: q.manque.map(function (n) { return G.point(q.P[n], n); }).concat(G.contour(q.P, q.nom)) }; };
  C.prendre = function (P, a, b) { return { texte: 'On prend l’écartement ' + a + b + ' avec le compas.', instruments: { compas: G.compas(P[a], P[b]) } }; };
  C.arcVers = function (P, c, X) { return { texte: 'Pointe en ' + c + ', on trace un arc.', instruments: { compas: G.compas(P[c], P[X]) }, objets: [G.arc(P[c], P[X])] }; };
  C.etapesCompas = function (q) {
    const t = q.tour, P = q.P;
    if (q.aide === 'd') return [C.prendre(P, t[1], t[2]), C.arcVers(P, t[0], t[3]), fin(q, 'L’arc coupe (d) en ' + t[3] + ' : [' + t[0] + t[3] + '] et [' + t[1] + t[2] + '] sont parallèles et de même longueur.')];
    return [C.prendre(P, t[1], t[2]), C.arcVers(P, t[0], t[3]), C.prendre(P, t[1], t[0]), C.arcVers(P, t[2], t[3]), fin(q, 'Les deux arcs se coupent en ' + t[3] + ' : les côtés opposés ont la même longueur.')];
  };
  C.etapesParallele = function (q) { // (d) est déjà là : on trace l'autre parallèle
    const t = q.tour, P = q.P;
    const d = { rel: 'par', P: P[t[2]], a: P[t[1]], b: P[t[0]], point: t[2], droite: '(' + t[1] + t[0] + ')' };
    return MEP.g2.exerciceTracer('requerre', {}).etapes({ demandes: [d] }).concat(fin(q, 'Cette droite et (d) se coupent en ' + t[3] + ' : les côtés opposés sont parallèles.'));
  };
  C.etapesCentre = function (q) {
    const O = q.O, P = q.P;
    return q.manque.reduce(function (l, n) {
      const a = lienDe(q, n), suite = [];
      if (q.aide !== 'diagonales') suite.push({ texte: 'On trace la droite (' + a + O + ').', instruments: { regle: G.regle(P[a], P[n]) }, objets: [G.droite(P[a], P[O], 'regle')] });
      return l.concat(suite, C.prendre(P, O, a), { texte: 'Avec le même écartement, on coupe la droite de l’autre côté de ' + O + ' : c’est ' + n + ', le symétrique de ' + a + ' par rapport à ' + O + '.', instruments: { compas: G.compas(P[O], P[n]) }, objets: [G.arc(P[O], P[n])] });
    }, []).concat(fin(q, O + ' est le milieu des deux diagonales.'));
  };
  C.etapesCarreaux = function (q) {
    return q.manque.map(function (n) {
      const a = lienDe(q, n);
      return { texte: 'Pour aller de ' + a + ' à ' + q.O + ' : ' + C.trajet(q.P[a], q.centre, 30) + '. On refait le même trajet à partir de ' + q.O + ' : c’est ' + n + '.', objets: [G.seg(q.P[a], q.P[n]), G.point(q.P[n], n)] };
    }).concat({ texte: q.O + ' est le milieu des deux diagonales. On trace ' + q.nom + '.', objets: G.contour(q.P, q.nom) });
  };

  /* ---------- Aides ---------- */

  const E4 = { E: [70, 145], F: [110, 40], G: [290, 40], H: [250, 145] };
  C.dessin = function (zone, titre, f) { const d = h('div', { style: 'max-width:380px;margin:0 auto' }); zone.append(d); const svg = G.feuille(d, [0, 0, 360, 185], titre, 'schema'); G.dessiner(svg, Object.assign({ points: E4, centre: [180, 92] }, f)); return svg; };
  C.arcsAide = function (svg, l) {
    l.forEach(function (c) {
      const a = G.arc(c[0], c[1], 13), p = [a.depart, a.depart + a.balayage].map(function (d) { return MEP.polaire(a.centre[0], a.centre[1], a.rayon, d).map(function (v) { return v.toFixed(1); }).join(' '); });
      MEP.svg('path', { 'class': 'arc', d: 'M' + p[0] + 'A' + a.rayon.toFixed(1) + ' ' + a.rayon.toFixed(1) + ' 0 0 1 ' + p[1] }, svg);
    });
  };
  C.aideCompas = function (zone) {
    const svg = C.dessin(zone, 'Parallélogramme EFGH : G est au croisement de deux arcs', { segments: ['EF', 'EH'], tirets: ['FG', 'GH'], marques: { EF: 1, GH: 1, EH: 2, FG: 2 } });
    C.arcsAide(svg, [[E4.F, E4.G], [E4.H, E4.G]]);
    G.liseAide(zone, 'Exemple : E, F et H sont donnés. On cherche G pour que EFGH soit un parallélogramme. Ses côtés opposés ont la même longueur : HG = EF et FG = EH.', ['Prends l’écartement EF avec le compas, place la pointe en H et trace un arc.', 'Prends l’écartement EH, place la pointe en F et trace un autre arc.', 'G est au croisement des deux arcs, du bon côté : les lettres doivent suivre le contour.'],
      'Si une droite (d) est déjà tracée, parallèle à un côté et passant par un sommet, un seul arc suffit : le point cherché est aussi sur (d).');
  };
  C.aideCentre = function (zone, carreaux) {
    C.dessin(zone, 'Parallélogramme EFGH de centre I : I est le milieu des diagonales [EG] et [FH]', { points: Object.assign({ I: [180, 92.5] }, E4), segments: ['EF'], tirets: ['FG', 'GH', 'HE', 'EG', 'FH'], marques: { EI: 1, IG: 1, FI: 2, IH: 2 }, lettres: { I: [0, 25] } });
    G.liseAide(zone, 'Exemple : E, F et le centre I sont donnés. On cherche G et H pour que EFGH soit un parallélogramme de centre I.', ['Le centre est le milieu des diagonales [EG] et [FH].', 'G est donc le symétrique de E par rapport à I : trace la droite (EI), puis reporte la longueur EI de l’autre côté de I avec le compas.' + (carreaux === true ? ' Sur des carreaux, refais plutôt à partir de I le trajet qui va de E à I.' : ''), 'De la même façon, H est le symétrique de F par rapport à I.'], 'Attention à ne pas échanger les deux points : dans EFGH, E est en face de G, et F est en face de H.');
  };
  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
