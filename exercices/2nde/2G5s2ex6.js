/*
 * 2G5s2ex6.js — « Conservation des mesures (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, U = 30;
    const O = R.cm(1, 0), depuis = function (x, y) { return [O[0] + U * x, O[1] - U * y]; };
    const f = { inerte: true, style: '2' };
    const image = function (q, n) { return ['image', n, 'rotation', 'O', q.angle, 'direct', { inerte: true }]; };
    const cm = function (n) { return MEP.decimal(n, 1).texte(1) + ' cm'; }; // n en millimètres
    const DEPARTS = [[[-4.29, .03], [-2.38, 2.63], [2.42, .75]], [[-4.23, 2.46], [-4.87, -2.4], [-1.27, .9]], [[-4.29, .03], [-2.38, 2.63], [2.42, .75]], [[-1.72, 1.79], [-4.48, -2.16]], [[-1.72, 1.79], [-4.48, -2.16]]];
    const fig = function (q) {
      const n = q.numero, a = q.a, b = q.b, c = q.c, A = a + '’', B = b + '’', C = c + '’', o = { O: n < 4 ? ['point', O[0], O[1], { inerte: true }] : ['point', O[0], O[1]] }, noms = n < 4 ? [a, b, c] : [a, b], m = [];
      noms.forEach(function (x, i) { const p = rond(depuis(DEPARTS[n - 1][i][0], DEPARTS[n - 1][i][1])); o[x] = ['point', p[0], p[1]]; o[x + '’'] = image(q, x); });
      const long = function (nom, x, y) { m.push({ nom: nom, valeur: function (g) { return g.distance(x, y); }, unite: 'cm', arrondi: 1 }); };
      if (n === 1) { Object.assign(o, { s1: ['segment', a, b], s2: ['segment', a, c], t1: ['segment', A, B, f], t2: ['segment', A, C, f] }); long(a + b, a, b); long(A + B, A, B); long(a + c, a, c); long(A + C, A, C); }
      if (n === 2) {
        Object.assign(o, { t1: ['polygone', a, b, c], t2: ['polygone', A, B, C, f] });
        [['de ' + a + b + c, 't1'], ['de ' + A + B + C, 't2']].forEach(function (l) { m.push({ nom: 'Périmètre ' + l[0], valeur: function (g) { return g.perimetre(l[1]); }, unite: 'cm', arrondi: 1 }); });
        [['de ' + a + b + c, 't1'], ['de ' + A + B + C, 't2']].forEach(function (l) { m.push({ nom: 'Aire ' + l[0], valeur: function (g) { return g.aire(l[1]); }, unite: 'cm²', arrondi: 1 }); });
      }
      if (n === 3) {
        Object.assign(o, { d1: ['demi-droite', a, b], d2: ['demi-droite', a, c], e1: ['demi-droite', A, B, f], e2: ['demi-droite', A, C, f], w1: ['angle', b, a, c, { rayon: 32, droit: false }], w2: ['angle', B, A, C, { rayon: 32, droit: false }] });
        [[b, a, c], [B, A, C]].forEach(function (l) { m.push({ nom: 'Angle ' + l.join(''), valeur: function (g) { return g.angle(l[0], l[1], l[2]); }, unite: '°' }); });
      }
      if (n > 3) Object.assign(o, { s: ['segment', a, b], t: ['segment', A, B, { style: '2', inerte: n === 4 }] });
      if (n === 5) { o[A] = image(q, a).slice(0, 6); o[B] = image(q, b).slice(0, 6); }
      if (n === 4) { long(A + 'I’', A, 'I’'); long(B + 'I’', B, 'I’'); m.push({ nom: 'Angle ' + A + 'I’' + B, valeur: function (g) { return g.angle(A, 'I’', B); }, unite: '°' }); }
      return { objets: o, mobiles: noms, garder: noms.concat(noms.map(function (x) { return x + '’'; })), mesures: m, pas: 3, accepte: function (g) { return g.distance(a, b) > 60 && (n > 3 || (g.distance(a, c) > 60 && g.distance(b, c) > 30)); }, titre: 'Figure et son image par la rotation de centre O' };
    };
    // Une position de la grille (1 mm) où la mesure demandée est affichée
    const chercher = function (q, faire) {
      const d = fig(q);
      for (let k = 500; k < 40000; k++) { const p = faire(k); // à plus d'un centimètre de la position de départ
        if (!p) continue; const t = MEP.ecrireFigure(d, p), g = MEP.figureDe(d, t); if (d.accepte(g) && d.garder.every(function (n) { return g.dans(n) && g.point(n)[0] > 25 && g.point(n)[0] < 695 && g.point(n)[1] > 25 && g.point(n)[1] < 395; })) return t; }
      throw new Error('solution introuvable');
    };
    const rond = function (p) { return [Math.round(p[0] / 3) * 3, Math.round(p[1] / 3) * 3]; };
    const proche = function (v, but) { return Math.abs(v - but) < .4; };
    const spirale = function (p, k) { const r = 3 * Math.sqrt(k), t = k * 2.39996; return rond([p[0] + r * Math.cos(t), p[1] + r * Math.sin(t)]); };
    const solution = function (q) {
      const n = q.numero, D = DEPARTS[n - 1].map(function (p) { return rond(depuis(p[0], p[1])); }), r = {}, d = R.distance;
      if (n === 1) {
        const l = [];
        for (let k = 0; k < 40000 && l.length < 60; k++) { const B = spirale(D[1], k); if (proche(d(D[0], B) / 3, q.l1)) l.push(B); }
        return chercher(q, function (k) { const C = spirale(D[2], Math.floor(k / 4)); if (!proche(d(D[0], C) / 3, q.l2)) return null; r[q.a] = D[0]; r[q.b] = l[(k % 4) * 9]; r[q.c] = C; return r; });
      }
      if (n === 2) return chercher(q, function (k) { const C = spirale(D[2], k); if (!proche((d(D[0], D[1]) + d(D[0], C) + d(D[1], C)) / 3, q.p)) return null; r[q.a] = D[0]; r[q.b] = D[1]; r[q.c] = C; return r; });
      if (n === 3) return chercher(q, function (k) { const C = spirale(D[2], k), e = Math.abs(MEP.direction(D[0], D[1]) - MEP.direction(D[0], C)); if (!proche(Math.min(e, 360 - e), q.w)) return null; r[q.a] = D[0]; r[q.b] = D[1]; r[q.c] = C; return r; });
      const o = { I: ['milieu', q.a, q.b] };
      o['I’'] = n === 4 ? ['image', 'I', 'rotation', 'O', q.angle, 'direct'] : ['milieu', q.a + '’', q.b + '’'];
      return MEP.ecrireConstruction(o);
    };
    const egal = function (g, nom, n) { return g.mesure(nom).egale(MEP.decimal(n, 1)); };
    return R.exercice({
      id: '2G5s2ex6',
      titre: 'Conservation des mesures (Tracenpoche)',
      tirer: function (numero, alea) {
        const n = alea.parmi(3, R.LETTRES);
        return { numero: numero, a: n[0], b: n[1], c: n[2], angle: alea.entier(0, 1) ? alea.entier(110, 129) : alea.entier(60, 79), l1: alea.entier(45, 56), l2: alea.entier(65, 79), p: alea.entier(150, 200), w: alea.entier(55, 79) + 50 * alea.entier(0, 1) };
      },
      depart: fig, chercher: chercher,
      page: function (q) {
        const n = q.numero, a = q.a, b = q.b, c = q.c, A = a + '’', B = b + '’', C = c + '’', rot = 'la rotation de centre O et d’angle ' + q.angle + '° dans le sens direct', d = fig(q);
        const tirer = function (texte, verifier, exp) { return { texte: texte, exp: exp, figure: { saisie: Object.assign({ type: 'figure-dynamique', nom: 'figure' }, d), solution: solution(q), verifier: function (r) { return !r.figure ? 'vide' : verifier(MEP.figureDe(d, r.figure)); } } }; };
        if (n === 1) return tirer([A + ', ' + B + ' et ' + C + ' sont les images respectives de ' + a + ', ' + b + ' et ' + c + ' par ' + rot + '.', 'Déplace les points ' + a + ', ' + b + ' et ' + c + ' pour que [' + A + B + '] mesure ' + cm(q.l1) + ' et que [' + A + C + '] mesure ' + cm(q.l2) + '.'],
          function (g) { const x = egal(g, A + B, q.l1), y = egal(g, A + C, q.l2); return x && y ? 'juste' : y ? 'premier' : x ? 'second' : 'faux'; }, '*Propriété :* la rotation conserve les longueurs des segments. Il suffit donc que ' + a + b + ' = ' + cm(q.l1) + ' et que ' + a + c + ' = ' + cm(q.l2) + '.');
        if (n === 2) return tirer(['Le triangle ' + A + B + C + ' est l’image du triangle ' + a + b + c + ' par ' + rot + '.', 'Déplace les points ' + a + ', ' + b + ' et ' + c + ' pour que le périmètre du triangle ' + A + B + C + ' soit égal à ' + cm(q.p) + '.'],
          function (g) { return egal(g, 'Périmètre de ' + A + B + C, q.p) ? 'juste' : 'faux'; }, '*Propriété :* la rotation conserve les périmètres et les aires. Le triangle ' + a + b + c + ' a donc aussi pour périmètre ' + cm(q.p) + '.');
        if (n === 3) return tirer(['Les demi-droites [' + A + B + ') et [' + A + C + ') sont les images respectives de [' + a + b + ') et [' + a + c + ') par ' + rot + '.', 'Déplace les points ' + a + ', ' + b + ' et ' + c + ' pour que ^' + B + A + C + '^ mesure ' + q.w + '°, à un degré près.'],
          function (g) { return Math.abs(Number(g.mesure('Angle ' + B + A + C).texte()) - q.w) <= 1 ? 'juste' : 'faux'; }, '*Propriété :* la rotation conserve les mesures des angles : ^' + b + a + c + '^ = ^' + B + A + C + '^ = ' + q.w + '°.');
        const seg = 'Le segment [' + A + B + '] est l’image de [' + a + b + '] par ' + rot + '.', points = function (g) { const M = [(g.point(A)[0] + g.point(B)[0]) / 2, (g.point(A)[1] + g.point(B)[1]) / 2]; return [g.estMilieu('I', a, b, .5), R.distance(g.point('I’'), M) < .5]; };
        const figure = { saisie: { type: 'figure-dynamique:outils', nom: 'figure', outils: ['point', 'milieu', 'nommer'].concat(n === 4 ? ['rotation'] : []), rotation: { angle: q.angle, sens: 'direct' }, noms: ['I', 'I’'], depart: d }, solution: solution(q),
          verifier: function (r) {
            if (n === 4 && /I’=milieu/.test(r.figure || '')) return 'demande';
            return MEP.verifierConstruction(d, r.figure, function (g) { if (!g.existe('I') || !g.existe('I’')) return 'absent'; const v = points(g); return v[0] && v[1] ? true : v[1] ? 'I' : v[0] ? 'image' : 'deux'; });
          } };
        if (n === 4) return { figure: figure, texte: [seg, 'Place le milieu I du segment [' + a + b + '], puis construis son image I’ par la rotation.', 'Lis les mesures affichées, puis conclus :', 'I’ est le {a}', 'de [' + A + B + '].'], att: { a: R.mot('milieu', ['centre']) }, exp: '*Propriété :* par une rotation, l’image du milieu d’un segment est le milieu du segment image. Ici, ' + A + 'I’ = ' + B + 'I’ et les points ' + A + ', I’ et ' + B + ' sont alignés.' };
        return { figure: figure, texte: [seg, 'Place le milieu I du segment [' + a + b + '], puis construis son image I’ par la rotation.', 'L’outil « Rotation » n’est pas disponible : sers-toi d’une propriété.'], exp: 'Par une rotation, l’image du milieu d’un segment est le milieu du segment image : I’ est le milieu de [' + A + B + '].' };
      },
      toujoursExpliquer: function (q) { return q.numero < 5; },
      remarques: { vide: function (q) { return q.numero < 4 ? 'Il faut déplacer les points de la figure !' : q.numero === 4 ? 'Il faut construire I et I’, puis compléter la phrase !' : 'Il faut construire les points I et I’ !'; }, absent: 'Il faut construire les points I et I’, et leur donner leur nom avec l’outil « Nommer » !', demande: 'Le point I’ n’est pas construit comme le demande l’énoncé : utilise la rotation !', precis: 'C’est l’idée, mais emploie le mot exact pour un segment !' },
      gratuites: { precis: 1 },
      messages: { premier: function (q) { return 'Le segment [' + q.a + '’' + q.b + '’] n’a pas la bonne longueur !'; }, second: function (q) { return 'Le segment [' + q.a + '’' + q.c + '’] n’a pas la bonne longueur !'; }, I: 'Le point I n’est pas bien placé !', image: 'Le point I’ n’est pas bien placé !', deux: 'Les deux points I et I’ ne sont pas bien placés !', deforme: 'Un point n’est placé qu’à l’œil : construis-le avec les outils !', precis: 'Ta réponse n’est pas assez précise !' },
      aide: function (zone) {
        const s = R.svg(zone, 'Un triangle RST et son image R’S’T’ par une rotation de centre O', 520, 300), K = [260, 190], T = [[70, 120], [190, 70], [150, 200]], V = T.map(function (p) { return R.tourner(p, K, -100); });
        MEP.tracerFormes(s, [['polygone', T], ['polygone', V], ['point', K, 'O', [0, 26]]]);
        ['R', 'S', 'T'].forEach(function (n, i) { MEP.tracerFormes(s, [['point', T[i], n], ['point', V[i], n + '’']], { loin: i === 1 ? [150, 150] : [140, 130] }); });
        R.puces(zone, ['Quand on déplace R, S ou T, la figure image se déplace aussi, mais elle garde toujours les mêmes dimensions que la figure de départ.', 'Compare la mesure affichée pour la figure de départ et celle de son image.', 'Déplace un seul point à la fois, puis ajuste : le doigt pour les grands déplacements, les flèches pour les petits.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
