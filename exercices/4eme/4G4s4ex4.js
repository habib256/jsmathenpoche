/*
 * 4G4s4ex4.js — « Problèmes concrets »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  const TITRES = ['', 'Échelle appuyée contre un mur', 'Rivière et trajet de la nageuse, vus de dessus', 'Lac vu de dessus', 'Tour et théodolite', 'Terrain vu de dessus : la joueuse, la ligne de but et les deux poteaux'];
  const exo = {
    id: '4G4s4ex4',
    titre: 'Problèmes concrets',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    // A, B, C : triangle rectangle en C du schéma de correction. h est l'inconnue.
    tirer: function (numero, alea) {
      const K = MEP.cos4G4, v = { rang: numero, n: K.noms(alea, numero === 5 ? 4 : 3) };
      let x;
      do {
        if (numero === 1) { v.m = alea.entier(73, 82); v.l = MEP.saisi(MEP.decimal(alea.entier(60, 75), 1)); x = K.resultat(v.l + '×cos(' + (90 - v.m) + ')', 2); }
        if (numero === 2) { v.m = alea.entier(15, 27); v.l = alea.entier(20, 65); x = K.resultat(v.l + '/cos(' + v.m + ')', 2); }
        if (numero === 3) { v.m = alea.entier(35, 70); v.l = alea.entier(200, 650); x = K.resultat(v.l + '×tan(' + v.m + ')', 0); }
        if (numero === 4) { v.m = alea.entier(25, 44); v.l = alea.entier(20, 65); x = K.resultat(v.l + '×tan(' + v.m + ')+1,5', 1); }
        if (numero === 5) { v.l = alea.entier(5, 7); v.p = v.l + 3; v.g = v.l + 7 + alea.entier(0, 2); x = K.resultat('acos(' + v.l + '/' + v.g + ')−acos(' + v.l + '/' + v.p + ')', 0); }
      } while (v.m === 45 || !K.net(x.calcul, x.rang));
      v.att = { x: x };
      return v;
    },
    verifier: function (q, r) { return MEP.cos4G4.verifier(q, r); },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { return MEP.cos4G4.exemples(q); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    consigne: function (q, champ) {
      const K = MEP.cos4G4;
      if (q.rang === 1) return [K.p('Trouve la hauteur h atteinte par cette échelle, longue de ' + MEP.nb(q.l).texte() + ' m et appuyée contre un mur vertical. Le sol est horizontal.'), K.p(K.f('h ≈ {x} "m"', champ), ' (au centimètre près)')];
      if (q.rang === 2) return [K.p('Une nageuse veut traverser une rivière large de ' + q.l + ' m. Le courant la fait dévier de ' + q.m + '° par rapport au trajet le plus court (en pointillés), perpendiculaire aux rives. Trouve la longueur L qu’elle parcourt.'), K.p(K.f('L ≈ {x} "m"', champ), ' (au centimètre près)')];
      if (q.rang === 3) return [K.p('Une observatrice est située à ' + q.l + ' m du bord gauche de ce lac. Elle voit le lac tout entier sous un angle de ' + q.m + '°. Trouve la largeur L de ce lac.'), K.p(K.f('L ≈ {x} "m"', champ), ' (au mètre près)')];
      if (q.rang === 4) return [K.p('Un théodolite est un appareil qui mesure les angles. Celui-ci est à 1,5 m du sol et à ' + q.l + ' m de la tour. Il donne l’angle entre l’horizontale et le sommet de la tour. Quelle est la hauteur h de la tour ?'), K.p(K.f('h ≈ {x} "m"', champ), ' (au décimètre près)')];
      return [K.p('Une joueuse est située à ' + q.l + ' m de la ligne de but, à ' + q.p + ' m du premier poteau et à ' + q.g + ' m du second. Quel est son angle de tir a ? C’est l’angle formé par sa position et les deux poteaux.'), K.p(K.f('a ≈ {x}"°"', champ), K.auDegre)];
    },
    explication: function (q) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, x = K.solution(q).x, tri = 'Sur le schéma, le triangle ' + n('ABC') + ' est rectangle en ' + n('C') + '. ', c = 90 - q.m, comp = [K.f(K.ang(q, 'BAC') + ' = 90−' + q.m + ' = ' + c), ' (en degrés).'];
      if (q.rang === 1) return K.lignes([[tri].concat(comp), [K.f('h = ' + n('AC') + ' = ' + q.l + '×cos(' + c + ') ≈ ' + x), '.']]);
      if (q.rang === 2) return K.lignes([[tri, 'Le trajet est son hypoténuse [' + n('AB') + '].'], [K.f('cos(' + q.m + ') = ' + n('BC') + '/' + n('AB')), ', donc ', K.f('L = ' + q.l + '/cos(' + q.m + ') ≈ ' + x), '.']]);
      const hyp = [K.f(n('AB') + ' = ' + n('BC') + '/cos(' + q.m + ') = ' + q.l + '/cos(' + q.m + ')'), '.'];
      if (q.rang === 3) return K.lignes([[tri].concat(hyp), comp.concat(' Donc ', K.f('L = ' + n('AC') + ' = ' + n('AB') + '×cos(' + c + ') ≈ ' + x), '.'), ['On peut aussi finir avec le théorème de Pythagore. On n’arrondit qu’à la fin.']]);
      if (q.rang === 4) return K.lignes([[tri].concat(hyp), comp.concat(' Donc ', K.f(n('AC') + ' = ' + n('AB') + '×cos(' + c + ')'), '.'), ['On ajoute la hauteur de l’appareil : ', K.f('h = ' + n('AC') + '+1,5 ≈ ' + x), '. On n’arrondit qu’à la fin.']]);
      return K.lignes([['Sur le schéma, les triangles ' + n('ABC') + ' et ' + n('DBC') + ' sont rectangles en ' + n('C') + '.'], [K.f(K.ang(q, 'ABC') + ' = acos(' + q.l + '/' + q.g + ')'), ' et ', K.f(K.ang(q, 'DBC') + ' = acos(' + q.l + '/' + q.p + ')'), '.'], ['L’angle de tir est leur différence : ', K.f('a ≈ ' + x + '"°"'), '.']]);
    },
    // L'illustration ; à la correction, le triangle utile y est nommé. Les angles et les proportions sont exacts (épaisseurs et personnages mis à part).
    figure: function (q, zone) {
      const K = MEP.cos4G4, T = MEP.t4, G = MEP.g3, r = Math.PI / 180, svg = G.feuille(zone, [0, 0, 600, 380], TITRES[q.rang]), S = function (nom, o) { return MEP.svg(nom, o, svg); };
      const tr = function (d, plus) { return S('path', Object.assign({ 'class': 'trait', d: d, fill: 'none' }, plus)); }, m = function (v) { return MEP.nb(String(v)).texte() + String.fromCharCode(160) + 'm'; }, L = function (a, b, plus) { return tr('M' + T.arrondi(a).join(' ') + 'L' + T.arrondi(b).join(' '), plus); };
      const fond = function (d, couleur) { S('path', { d: d, fill: couleur, stroke: 'none' }); };
      let P, places;
      if (q.rang === 1) {
        const h = 270, c = h / Math.tan(q.m * r); P = { A: [330, 335 - h], B: [330 - c, 335], C: [330, 335] };
        fond('M330 30H372V335H330Z', '#e6e1d8'); fond('M120 335H480V352H120Z', '#d9e4d2'); L([330, 30], [330, 335]); L([120, 335], [480, 335]);
        const v = [Math.sin(q.m * r) * 5, Math.cos(q.m * r) * 5]; [-1, 1].forEach(function (s) { L([P.B[0] + s * v[0], P.B[1] + s * v[1]], [P.A[0] + s * v[0] - 5, P.A[1] + s * v[1]]); });
        for (let i = 1; i < 14; i++) { const p = T.sur(P.B, P.A, i / 14); L([p[0] - v[0] - 2, p[1] - v[1]], [p[0] + v[0] - 2, p[1] + v[1]]); }
        T.fleche(svg, [400, 335], [400, 335 - h], 'h', 20, 0); G.ecrire([P.B[0] + c / 2 - 55, 190], m(q.l), svg); T.angle(svg, [120, 335], P.B, P.B, '', 1); T.angle(svg, P.C, P.B, P.A, '', 26); G.ecrire([P.B[0] - 40, 315], q.m + '°', svg);
        places = { A: [-14, -14], B: [-6, 24], C: [18, 26] };
      }
      if (q.rang === 2) {
        const h = 240, c = h * Math.tan(q.m * r); P = { B: [230, 310], C: [230, 310 - h], A: [230 + c, 310 - h] };
        fond('M40 70H560V310H40Z', '#dbeaf4'); L([40, 70], [560, 70]); L([40, 310], [560, 310]);
        [120, 175, 230].forEach(function (y) { tr('M430 ' + y + 'H500M488 ' + (y - 7) + 'L500 ' + y + 'L488 ' + (y + 7)); }); G.ecrire([465, 270], 'courant', svg);
        L(P.B, P.C, { 'stroke-dasharray': '6 5' }); L(P.B, P.A, { 'stroke-width': 4 }); T.angle(svg, P.C, P.B, P.A, q.m + '°', 60); T.fleche(svg, [110, 310], [110, 70], m(q.l), -42, 0); G.ecrire([P.A[0] - 8, 160], 'L', svg);
        G.ecrire([500, 335], 'rive de départ', svg); G.ecrire([500, 45], 'rive d’arrivée', svg);
        places = { A: [8, -22], B: [0, 24], C: [-8, -22] };
      }
      if (q.rang === 3) {
        const k = Math.min(210, 400 / Math.tan(q.m * r)), l = k * Math.tan(q.m * r), x0 = 300 - l / 2; P = { C: [x0, 90], A: [x0 + l, 90], B: [x0, 90 + k] };
        S('ellipse', { cx: 300, cy: 90, rx: l / 2, ry: 32, fill: '#cfe3f1', stroke: '#3b6f94' });
        L(P.B, P.C); L(P.B, P.A); L(P.C, P.A, { 'stroke-dasharray': '6 5' }); G.dessiner(svg, { points: P, lettres: false, droits: ['ACB'] }); T.angle(svg, P.C, P.B, P.A, q.m + '°', 34);
        T.fleche(svg, [x0, 45], [x0 + l, 45], 'L', 0, -16); G.ecrire([x0 - 40, 90 + k / 2 + 10], m(q.l), svg); MEP.croix(P.B[0], P.B[1], svg); G.ecrire([x0 + 70, 118 + k], 'observatrice', svg); G.ecrire([300, 104], 'lac', svg);
        places = { A: [20, 6], B: [-18, 6], C: [-18, -6] };
      }
      if (q.rang === 4) {
        const total = q.l * Math.tan(q.m * r) + 1.5, k = Math.min(250 / total, 380 / q.l), b = 345, bas = b - 1.5 * k, x0 = 80; P = { B: [x0, bas], C: [x0 + q.l * k, bas], A: [x0 + q.l * k, b - total * k] };
        fond('M' + P.C[0] + ' ' + P.A[1] + 'h46V' + b + 'h-46Z', '#e6e1d8'); tr('M' + P.C[0] + ' ' + b + 'V' + P.A[1] + 'h46V' + b); L([x0 - 6, b], [570, b]); // la mesure 1,5 m est écrite à gauche, sans trait dessous
        [[0, -10], [18, 0], [36, 10]].forEach(function (d) { fond('M' + (P.C[0] + d[0]) + ' ' + P.A[1] + 'v-8h10v8Z', '#8a8375'); });
        L([x0, b], P.B, { 'stroke-width': 4 }); S('circle', { cx: x0, cy: bas, r: 5, fill: '#13293d' });
        L(P.B, P.A, { 'stroke-dasharray': '6 5' }); L(P.B, P.C, { 'stroke-dasharray': '6 5' }); T.angle(svg, P.C, P.B, P.A, q.m + '°', 40);
        T.fleche(svg, [P.C[0] + 62, b], [P.C[0] + 62, P.A[1]], 'h', 16, 0); T.fleche(svg, [x0, b + 12], [P.C[0], b + 12], m(q.l), 0, 14); G.ecrire([x0 - 36, (b + bas) / 2 - 2], m('1,5'), svg);
        places = { A: [-16, -10], B: [-2, -20], C: [-16, -14] };
      }
      if (q.rang === 5) {
        const y1 = Math.sqrt(q.p * q.p - q.l * q.l), y2 = Math.sqrt(q.g * q.g - q.l * q.l), k = 290 / y2, X = 400, Y = 335; P = { B: [X - q.l * k, Y], C: [X, Y], D: [X, Y - y1 * k], A: [X, Y - y2 * k] };
        fond('M150 25H' + X + 'V355H150Z', '#e3efdc'); L([X, 25], [X, 355]); tr('M' + X + ' ' + P.A[1].toFixed(1) + 'h34V' + P.D[1].toFixed(1) + 'h-34'); G.ecrire([X + 66, (P.A[1] + P.D[1]) / 2], 'but', svg);
        L(P.B, P.A); L(P.B, P.D); L(P.B, P.C, { 'stroke-dasharray': '6 5' }); G.dessiner(svg, { points: { A: P.A, B: P.B, C: P.C }, lettres: false, droits: ['ACB'] }); MEP.croix(P.B[0], P.B[1], svg);
        const a1 = Math.atan2(y1, q.l) / r, a2 = Math.atan2(y2, q.l) / r, moy = (a1 + a2) / 2; T.angle(svg, P.D, P.B, P.A, '', 80); G.ecrire([P.B[0] + 98 * Math.cos(moy * r), Y - 98 * Math.sin(moy * r)], 'a', svg);
        T.cotePlace(svg, P.B, P.A, P.D, m(q.g)); T.cotePlace(svg, P.B, P.D, P.A, m(q.p)); T.cotePlace(svg, P.B, P.C, P.A, m(q.l)); G.ecrire([P.B[0] - 45, Y + 22], 'joueuse', svg);
        places = { A: [18, -10], B: [-20, -4], C: [20, 4], D: [18, 16] };
      }
      const nommer = function () { Object.keys(P).forEach(function (n) { MEP.svg('text', { 'class': 'lettre', x: (P[n][0] + places[n][0]).toFixed(1), y: (P[n][1] + places[n][1]).toFixed(1), dy: '.35em', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }, svg, q.n[n]); }); G.dessiner(svg, { points: { A: P.A, B: P.B, C: P.C }, polygones: ['ABC'], lettres: false, droits: ['ACB'] }); };
      return { corriger: nommer, bloquer: function () {} };
    },
    aide: function (zone) {
      const K = MEP.cos4G4;
      zone.append(K.p('Fais un schéma et cherche un triangle rectangle : un mur vertical et un sol horizontal sont perpendiculaires, par exemple.'));
      K.exemple(zone);
      K.liste(zone, [
        ['Dans le triangle DFG rectangle en D : ', K.f('cos(ang(GFD)) = FD/FG'), '. Les deux angles aigus sont complémentaires.'],
        'Si l’on connaît FD et l’angle de sommet F, et si l’on cherche GD : calcule d’abord FG avec le cosinus. Trouve ensuite GD avec l’angle de sommet G, ou avec le théorème de Pythagore.',
        'Si l’on connaît deux longueurs, la touche cos⁻¹ donne l’angle. Un angle peut être la différence de deux autres.',
        'N’arrondis qu’à la fin du calcul. Vérifie que ta réponse est possible dans la situation.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
