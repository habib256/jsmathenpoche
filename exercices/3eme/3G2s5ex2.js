/*
 * 3G2s5ex2.js — « Problèmes concrets »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo'];
  const RAD = Math.PI / 180, TITRES = { 1: 'Échelle appuyée contre un mur', 2: 'Voiture sur une route de montagne', 3: 'Voiture sur une route de montagne', 4: 'Théodolite et tour', 5: 'Personne devant une tour' };
  const exo = {
    id: '3G2s5ex2',
    titre: 'Problèmes concrets',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function (q) { return { lettres: Object.keys(q.n || {}).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    // A, B, C : triangle rectangle en C du schéma de correction (question 5 : aussi D, pied de la tour).
    tirer: function (numero, alea) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, v = { rang: numero, n: K.noms(alea, numero === 5 ? 4 : 3) }, dec = function (n, r) { return MEP.saisi(MEP.decimal(n, r)); };
      let x;
      do {
        if (numero === 1) { v.m = alea.entier(70, 79); v.l = dec(alea.entier(60, 75), 1); x = K.resultat(v.l + '×sin(' + v.m + ')', 2, 'Hauteur'); }
        if (numero === 2) { do { v.e = alea.entier(10, 28); v.l = alea.entier(40, 85); } while (v.e / v.l > .34); x = K.resultat('asin(' + v.e + '/' + v.l + ')', 0, 'Mesure de l’angle'); v.m = Math.round(Math.asin(v.e / v.l) / RAD * 10) / 10; }
        if (numero === 3) { do { v.m = alea.entier(5, 15); v.l = alea.entier(10, 24); } while (v.l * 1000 * Math.sin(v.m * RAD) > 2000); x = K.resultat(v.l + '000×sin(' + v.m + ')', 0, 'Dénivelé'); }
        if (numero === 4) {
          do { v.t = dec(alea.entier(140, 169), 2); v.h = alea.entier(20, 65); v.l = alea.entier(20, 65); v.m = Math.round(Math.atan((v.h - 1.5) / v.l) / RAD); } while (v.m < 20 || v.m > 68);
          x = K.resultat('atan((' + v.h + '−' + v.t + ')/' + v.l + ')', 0, 'Mesure de l’angle');
        }
        if (numero === 5) {
          let yeux;
          do { v.l = alea.entier(50, 69); v.p = dec(alea.entier(13, 22), 1); yeux = v.l * Math.tan(Number(v.p.replace(',', '.')) * RAD); } while (yeux < 1.6 || yeux > 1.85);
          v.m = alea.entier(25, 34); x = K.resultat(v.l + '×tan(' + v.m + ')+' + v.l + '×tan(' + v.p + ')', 2, 'Hauteur');
        }
      } while (v.m === 30 || v.m === 45 || !R.net(x.calcul, x.rang));
      v.att = { x: x };
      return v;
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, m = function (v) { return MEP.nb(String(v)).texte() + String.fromCharCode(160) + 'm'; };
      if (q.rang === 1) return [R.p('Trouve la hauteur h atteinte par cette échelle, longue de ' + m(q.l) + ' et appuyée contre un mur vertical. Le sol est horizontal.'), R.p(R.f('h ≈ {x} "m"', champ), ' (au centimètre près)')];
      if (q.rang === 2) return [R.p('Trouve la mesure de l’angle α que fait cette route de montagne avec l’horizontale, sachant que la voiture s’est élevée de ' + m(q.e) + ' en parcourant ' + m(q.l) + '.'), R.p(R.f('α ≈ {x}"°"', champ), ' (au degré près)')];
      if (q.rang === 3) return [R.p('Une voiture roule pendant ' + q.l + ' km sur une route de montagne qui fait un angle de ' + q.m + '° avec l’horizontale. Trouve la hauteur h dont elle s’est élevée.'), R.p(R.f('h ≈ {x} "m"', champ), ' (au mètre près)')];
      if (q.rang === 4) return [R.p('Un théodolite est un appareil qui mesure les angles. Celui-ci est à ' + m(q.t) + ' du sol et à ' + m(q.l) + ' d’une tour haute de ' + m(q.h) + '. Quel angle α trouve-t-il entre l’horizontale et le sommet de la tour ?'), R.p(R.f('α ≈ {x}"°"', champ), ' (au degré près)')];
      return [R.p('Une personne située à ' + m(q.l) + ' d’une tour voit son pied sous un angle de ' + MEP.nb(q.p).texte() + '° et son sommet sous un angle de ' + q.m + '°. Ces angles sont mesurés depuis l’horizontale. Calcule la hauteur h de la tour.'), R.p(R.f('h ≈ {x} "m"', champ), ' (au centimètre près ; n’arrondis qu’à la fin)')];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, n = function (s) { return R.nom(q, s); }, x = R.solution(q).x, B = R.ang(q, 'ABC'), tri = 'Sur le schéma, le triangle ' + n('ABC') + ' est rectangle en ' + n('C') + '. ';
      if (q.rang === 1) return R.lignes([[tri + 'L’échelle est l’hypoténuse, le mur est le côté opposé à l’angle de ' + q.m + '°.'], [R.f('sin(' + q.m + ') = ' + n('AC') + '/' + n('AB')), ', donc ', R.f('h = ' + q.l + '×sin(' + q.m + ') ≈ ' + x), ' m.']]);
      if (q.rang === 2) return R.lignes([[tri + 'La distance parcourue est l’hypoténuse.'], [R.f('sin(' + B + ') = ' + n('AC') + '/' + n('AB') + ' = ' + q.e + '/' + q.l), ', donc ', R.f('α = asin(' + q.e + '/' + q.l + ') ≈ ' + x + '"°"'), '.']]);
      if (q.rang === 3) return R.lignes([[tri + 'La distance parcourue est l’hypoténuse : ' + q.l + ' km = ' + MEP.nb(q.l + '000').texte() + ' m.'], [R.f('sin(' + q.m + ') = ' + n('AC') + '/' + n('AB')), ', donc ', R.f('h = ' + q.l + '000×sin(' + q.m + ') ≈ ' + x), ' m.']]);
      if (q.rang === 4) { const a = MEP.nb(String(q.h)).moins(MEP.nb(q.t)).texte(); return R.lignes([[tri, R.f(n('AC') + ' = ' + q.h + '−' + q.t + ' = ' + a), ' (en mètres).'], [R.f('tan(' + B + ') = ' + n('AC') + '/' + n('BC') + ' = ' + a + '/' + q.l), ', donc ', R.f('α = atan(' + a + '/' + q.l + ') ≈ ' + x + '"°"'), '.']]); }
      return R.lignes([['Sur le schéma, les triangles ' + n('ABC') + ' et ' + n('DBC') + ' sont rectangles en ' + n('C') + '.'], [R.f(n('AC') + ' = ' + q.l + '×tan(' + q.m + ')'), ' et ', R.f(n('CD') + ' = ' + q.l + '×tan(' + q.p + ')'), '.'], [R.f('h = ' + q.l + '×tan(' + q.m + ')+' + q.l + '×tan(' + q.p + ') ≈ ' + x), ' m.']]);
    },
    // L'illustration ; à la correction, le triangle utile y est nommé. Les angles sont exacts, sauf celui du pied de la tour (question 5).
    figure: function (q, zone) {
      const K = MEP.cos4G4, T = MEP.t4, G = MEP.g3, svg = G.feuille(zone, [0, 0, 600, 380], TITRES[q.rang]), S = function (nom, o) { return MEP.svg(nom, o, svg); };
      const tr = function (d, plus) { return S('path', Object.assign({ 'class': 'trait', d: d, fill: 'none' }, plus)); }, m = function (v, u) { return MEP.nb(String(v)).texte() + String.fromCharCode(160) + (u || 'm'); }, L = function (a, b, plus) { return tr('M' + T.arrondi(a).join(' ') + 'L' + T.arrondi(b).join(' '), plus); };
      const fond = function (d, couleur) { S('path', { d: d, fill: couleur, stroke: 'none' }); }, tirets = { 'stroke-dasharray': '6 5' };
      let P, places;
      if (q.rang === 1) {
        const h = 270, c = h / Math.tan(q.m * RAD); P = { A: [330, 335 - h], B: [330 - c, 335], C: [330, 335] };
        fond('M330 30H372V335H330Z', '#e6e1d8'); fond('M120 335H480V352H120Z', '#d9e4d2'); L([330, 30], [330, 335]); L([120, 335], [480, 335]);
        const v = [Math.sin(q.m * RAD) * 5, Math.cos(q.m * RAD) * 5]; [-1, 1].forEach(function (s) { L([P.B[0] + s * v[0], P.B[1] + s * v[1]], [P.A[0] + s * v[0] - 5, P.A[1] + s * v[1]]); });
        for (let i = 1; i < 14; i++) { const p = T.sur(P.B, P.A, i / 14); L([p[0] - v[0] - 2, p[1] - v[1]], [p[0] + v[0] - 2, p[1] + v[1]]); }
        T.fleche(svg, [400, 335], [400, 335 - h], 'h', 20, 0); G.ecrire([P.B[0] + c / 2 - 55, 190], m(q.l), svg); T.angle(svg, P.C, P.B, P.A, '', 26); G.ecrire([P.B[0] - 40, 315], q.m + '°', svg);
        places = { A: [-14, -14], B: [-6, 24], C: [18, 26] };
      }
      if (q.rang === 2 || q.rang === 3) {
        const l = 400, h = l * Math.tan(q.m * RAD), y = 300; P = { B: [90, y], C: [90 + l, y], A: [90 + l, y - h] };
        fond('M' + P.B.join(' ') + 'L' + T.arrondi(P.A).join(' ') + 'H560V' + (y + 50) + 'H40V' + y + 'Z', '#e3ead9');
        L([40, y], P.B); L(P.B, P.A, { 'stroke-width': 4 }); L(P.A, [560, P.A[1]]); L(P.B, P.C, tirets); L(P.C, P.A, tirets);
        const g = S('g', { transform: 'translate(' + (90 + l * .72).toFixed(1) + ' ' + (y - h * .72 - 3).toFixed(1) + ') rotate(' + (-q.m) + ')' }); // la voiture
        MEP.svg('path', { d: 'M-34 -10V-22H-20L-10 -36H14L24 -22H36V-10Z', fill: '#c7d7e8', 'class': 'trait' }, g); [-18, 20].forEach(function (x) { MEP.svg('circle', { cx: x, cy: -8, r: 7, fill: '#13293d' }, g); });
        T.angle(svg, P.C, P.B, P.A, '', 90); G.ecrire([P.B[0] + 90, y + 17], q.rang === 2 ? 'α' : q.m + '°', svg);
        T.fleche(svg, [P.C[0] + 45, y], [P.C[0] + 45, P.A[1]], q.rang === 2 ? m(q.e) : 'h', q.rang === 2 ? 34 : 18, 0);
        const u = T.dehors(P.B, P.A, P.C, 62), a = T.sur(P.B, P.A, 0), b = T.sur(P.B, P.A, 1);
        T.fleche(svg, T.arrondi([a[0] + u[0], a[1] + u[1]]), T.arrondi([b[0] + u[0], b[1] + u[1]]), m(q.l, q.rang === 3 ? 'km' : 'm'), u[0] * .3, u[1] * .3);
        places = { A: [4, -20], B: [-6, 24], C: [4, 24] };
      }
      if (q.rang === 4) {
        const k = Math.min(260 / q.h, 380 / q.l), b = 335, t = Math.max(1.5 * k, 16), x0 = 90, haut = q.l * k * Math.tan(q.m * RAD); P = { B: [x0, b - t], C: [x0 + q.l * k, b - t], A: [x0 + q.l * k, b - t - haut] };
        fond('M' + P.C[0] + ' ' + P.A[1] + 'h46V' + b + 'h-46Z', '#e6e1d8'); tr('M' + P.C[0] + ' ' + b + 'V' + P.A[1] + 'h46V' + b); L([20, b], [580, b]);
        [[0, 0], [18, 0], [36, 0]].forEach(function (d) { fond('M' + (P.C[0] + d[0]) + ' ' + P.A[1] + 'v-8h10v8Z', '#8a8375'); });
        L([x0, b], P.B, { 'stroke-width': 4 }); S('circle', { cx: x0, cy: b - t, r: 5, fill: '#13293d' });
        L(P.B, P.A, tirets); L(P.B, P.C, tirets); T.angle(svg, P.C, P.B, P.A, 'α', 40);
        T.fleche(svg, [P.C[0] + 62, b], [P.C[0] + 62, P.A[1]], m(q.h), 32, 0); T.fleche(svg, [x0, b + 12], [P.C[0], b + 12], m(q.l), 0, 14); G.ecrire([x0 - 44, b - t / 2 - 6], m(q.t), svg);
        places = { A: [-16, -10], B: [-2, -20], C: [18, -2] };
      }
      if (q.rang === 5) {
        const l = 330, x0 = 90, b = 320, t = 62, haut = l * Math.tan(q.m * RAD); P = { B: [x0, b - t], C: [x0 + l, b - t], A: [x0 + l, b - t - haut], D: [x0 + l, b] };
        fond('M' + P.C[0] + ' ' + P.A[1] + 'h46V' + b + 'h-46Z', '#e6e1d8'); tr('M' + P.C[0] + ' ' + b + 'V' + P.A[1] + 'h46V' + b); L([20, b], [580, b]);
        S('circle', { cx: x0 - 6, cy: b - t, r: 9, fill: '#c7d7e8', 'class': 'trait' }); tr('M' + (x0 - 6) + ' ' + (b - t + 9) + 'V' + (b - 22) + 'l-9 22M' + (x0 - 6) + ' ' + (b - 22) + 'l9 22M' + (x0 - 18) + ' ' + (b - t + 24) + 'h24');
        L(P.B, P.A, tirets); L(P.B, P.C, tirets); L(P.B, P.D, tirets); T.angle(svg, P.C, P.B, P.A, q.m + '°', 60); T.angle(svg, P.C, P.B, P.D, '', 110); G.ecrire([x0 + 140, b - t + 13], MEP.nb(q.p).texte() + '°', svg);
        T.fleche(svg, [P.C[0] + 62, b], [P.C[0] + 62, P.A[1]], 'h', 18, 0); T.fleche(svg, [x0, b + 14], [P.C[0], b + 14], m(q.l), 0, 16); G.ecrire([300, 368], 'Le schéma n’est pas à l’échelle.', svg);
        places = { A: [-16, -12], B: [0, -24], C: [18, -2], D: [18, -14] };
      }
      const nommer = function () {
        G.dessiner(svg, { points: { A: P.A, B: P.B, C: P.C }, polygones: ['ABC'], lettres: false, droits: ['ACB'] });
        Object.keys(P).forEach(function (n) { MEP.svg('text', { 'class': 'lettre', x: (P[n][0] + places[n][0]).toFixed(1), y: (P[n][1] + places[n][1]).toFixed(1), dy: '.35em', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }, svg, q.n[n]); });
      };
      return { bloquer: nommer }; // question finie, juste ou non : l'explication cite ces points
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      zone.append(R.p('Cherche un triangle rectangle : un mur vertical et un sol horizontal sont perpendiculaires, par exemple. Repère l’angle, puis l’hypoténuse, le côté opposé et le côté adjacent.'));
      R.aideRapports(zone);
      R.puces(zone, [
        ['On connaît un angle et un côté : si ', R.f('ang(DFG) = 40"°"'), ' et FG = 3 m, alors ', R.f('DG = 3×sin(40) ≈ 1,93'), ' m.'],
        ['On connaît deux côtés : si DF = 5 m et DG = 2 m, alors ', R.f('ang(DFG) = atan(2/5) ≈ 22"°"'), '.'],
        'Attention aux unités, et à ce qu’il faut ajouter ou enlever : la hauteur des yeux ou celle de l’appareil.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
