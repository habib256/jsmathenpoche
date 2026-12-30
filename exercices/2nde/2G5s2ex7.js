/*
 * 2G5s2ex7.js — « Alignement, images (Tracenpoche) »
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
    const R = MEP.rotations2G5;
    // Points de l'original : [O, premier point, deuxième point], en centimètres
    const POINTS = [[[-.51, 2.3], [-3.67, 1.95], [-2.17, 3.86]], [[.2, -.03], [-2, 3.47], [4.03, .9]], [[.15, -.58], [3.75, -3.49], [2.66, 1.14]], [[.18, .36], [4.28, -.99], [2.97, 1.86]], [[-.35, .39], [-3.61, -2.96], [2.94, -1.42]], [[.28, -.33], [1.97, -3.45], [4.53, 1.74]], [[-.35, .26], [2.44, 1.77], [-2.83, 2.96]], [[0, 0], [.43, -3.56], [4.38, .83]], [[-.07, -.02], [-3.39, -.46], [-1.32, -1.71]], [[-.16, .45], [-3.2, 2.27], [1.56, 2.9]]];
    const GENRES = { 1: 'droite', 2: 'droite', 3: 'demi-droite', 4: 'demi-droite', 5: 'segment', 6: 'segment' };
    const ecrire = function (genre, p, q) { return genre === 'droite' ? '(' + p + q + ')' : genre === 'demi-droite' ? '[' + p + q + ')' : '[' + p + q + ']'; };
    const LE = { droite: 'la droite ', 'demi-droite': 'la demi-droite ', segment: 'le segment ' }, DE = { droite: 'de la droite ', 'demi-droite': 'de la demi-droite ', segment: 'du segment ' };
    const fig = function (q) {
      const n = q.numero, a = q.a, b = q.b, c = q.c, A = a + '’', B = b + '’', P = POINTS[n - 1].map(function (p) { return R.cm(p[0], p[1]); }), f = { style: '2' };
      const im = function (x) { return ['image', x, 'rotation', 'O', q.angle, 'direct']; }, o = { O: ['point', P[0][0], P[0][1]] };
      o[a] = ['point', P[1][0], P[1][1]]; o[b] = ['point', P[2][0], P[2][1]];
      if (n < 7) o.d = [GENRES[n], a, b];
      if (n === 1 || n === 3 || n === 5) { o[A] = im(a); o[B] = im(b); o[c] = ['sur', 'd', n === 1 ? -.45 : .7]; o[c + '’'] = im(c); }
  if (n === 1 || n === 3 || n === 5) return { objets: o, mobiles: [c], garder: [c, c + '’'], mesures: n === 5 ? longueurs(a, b) : [], titre: 'Le point ' + c + ' et son image ' + c + '’', conseil: 'Déplace le point ' + c + ' et observe ' + c + '’.' };
      if (n === 7) { o.d = ['droite', a, b]; o[A] = im(a); o.e = im('d').concat(f); }
      if (n === 8) { o.d = ['segment', a, b]; o[c] = ['sur', 'd', .2]; o[A] = im(a); o[B] = im(b); o.e = ['segment', A, B, f]; }
      if (n === 9) { o.d = ['droite', a, b]; o[c] = ['calcul', function (g) { const u = g.point(a), v = g.point(b); return [u[0] + 1.7 * (v[0] - u[0]), u[1] + 1.7 * (v[1] - u[1])]; }]; o[A] = im(a); o[B] = im(b); o.e = ['droite', A, B, f]; }
      if (n === 10) { o.s = ['segment', a, b]; o[c] = ['sur', 's', .24]; o.d = ['droite', c, 'O', { nom: '(d)' }]; o[A] = im(a); o[B] = im(b); o.t = ['segment', A, B, f]; o.e = im('d').concat({ style: '2', nom: '(d’)' }); }
      const l = Object.keys(o).filter(function (x) { return /^[A-Z]/.test(x) && x !== 'O'; });
      return { objets: o, mobiles: [a, b].concat(n === 8 || n === 10 ? [c] : []), garder: l, mesures: n === 7 ? [{ nom: a + b, valeur: function (g) { return g.distance(a, b); }, unite: 'cm', arrondi: 1 }] : [], accepte: function (g) { return g.distance(a, b) > 60 && g.distance('O', a) > 45 && (n !== 10 || g.distance('O', c) > 40); }, titre: 'Figure à compléter' };
    };
    // Questions 7 à 10 : aucune image ne tombe sur un point déjà marqué (à moins de 9 mm)
    const net = function (q) {
      if (q.numero < 7) return true;
      const d = fig(q), g = MEP.figureDe(d, ''), l = ['O'].concat(d.garder).filter(function (x) { return g.point(x); });
      return l.every(function (x, i) { return l.every(function (y, j) { return i >= j || R.distance(g.point(x), g.point(y)) >= 27; }); });
    };
    const longueurs = function (a, b) { return [[a, b], [a + '’', b + '’']].map(function (l) { return { nom: l[0] + l[1], valeur: function (g) { return g.distance(l[0], l[1]); }, unite: 'cm', arrondi: 1 }; }); };
    const solution = function (q) {
      const n = q.numero, a = q.a, b = q.b, c = q.c, A = a + '’', B = b + '’', C = c + '’', r = {}, d = fig(q);
      if (n < 7 && n % 2) { r[c] = n === 1 ? .5 : .3; return MEP.ecrireFigure(d, r); }
      const im = function (x) { return ['image', x, 'rotation', 'O', q.angle, 'direct']; };
      if (n < 7) { r[A] = im(a); r[B] = im(b); r.d1 = [GENRES[n], A, B]; return MEP.ecrireConstruction(r); }
      if (n === 10) { r[C] = ['intersection', 't', 'e']; return MEP.ecrireConstruction(r); }
      const but = n === 7 ? B : C, x = n === 7 ? b : c;
      return [1, 2].map(function (k) { const t = { c1: ['cercle', A, a, x] }; t[but] = ['intersection', 'e', 'c1', k]; return MEP.ecrireConstruction(t); }).filter(function (t) { const g = MEP.figureDe(d, t), p = g.existe(but) && g.point(but); return p && R.distance(p, R.tourner(g.point(x), g.point('O'), q.angle)) < .5; })[0];
    };
    return R.exercice({
      id: '2G5s2ex7',
      titre: 'Alignement, images (Tracenpoche)',
      questions: 10,
      tirer: function (numero, alea) {
        let n = alea.parmi(3, R.LETTRES);
        if (numero === 8) n = ['A', 'B', 'C'];
        if (numero === 9) n = ['D', 'E', 'F'];
        return R.jusque(function () { const q = { numero: numero, a: n[0], b: n[1], c: n[2], angle: alea.entier(0, 1) ? alea.entier(110, 129) : alea.entier(60, 79), ordre: alea.melange(['image', 'depart', 'cercle']) }; return net(q) && q; });
      },
      depart: fig,
      page: function (q) {
        const n = q.numero, a = q.a, b = q.b, c = q.c, A = a + '’', B = b + '’', C = c + '’', rot = 'la rotation de centre O et d’angle ' + q.angle + '° dans le sens direct', d = fig(q), G = GENRES[n];
        if (n === 1 || n === 3 || n === 5) {
          const LIB = { image: LE[G] + ecrire(G, A, B), depart: LE[G] + ecrire(G, a, b), cercle: 'un cercle de centre O' };
          return { figure: { saisie: Object.assign({ type: 'figure-dynamique', nom: 'figure' }, d), solution: solution(q), verifier: function (r) { return r.figure ? 'juste' : 'vide'; } },
            texte: [A + ', ' + B + ' et ' + C + ' sont les images de ' + a + ', ' + b + ' et ' + c + ' par ' + rot + '.', 'Déplace le point ' + c + ' sur ' + LE[G] + ecrire(G, a, b) + ' et observe le déplacement du point ' + C + '.', 'Le point ' + C + ' se déplace sur {a}'], att: { a: R.liste('image', q.ordre.map(function (x) { return [x, LIB[x]]; })) },
            exp: n === 1 ? '*Propriété :* si ' + c + ' appartient à la droite (' + a + b + '), alors ' + C + ' appartient à la droite (' + A + B + '). Autrement dit, une rotation conserve l’alignement.' : n === 3 ? '*Propriété :* par une rotation, l’image d’une demi-droite est une demi-droite. Ici, l’image de [' + a + b + ') est [' + A + B + ').' : '*Propriété :* par une rotation, l’image d’un segment est un segment de même longueur. Ici, l’image de [' + a + b + '] est [' + A + B + '] et ' + a + b + ' = ' + A + B + '.' };
        }
        const outils = function (l, noms, condition) { return { saisie: { type: 'figure-dynamique:outils', nom: 'figure', outils: l.concat('nommer'), rotation: { angle: q.angle, sens: 'direct' }, noms: noms, depart: d }, solution: solution(q), verifier: function (r) { return MEP.verifierConstruction(d, r.figure, condition); } }; };
        const vrai = function (g, x) { return R.distance(g.point(x + '’'), R.tourner(g.point(x), g.point('O'), q.angle)) < .5; };
        if (n < 7) return { texte: 'Trace l’image ' + DE[G] + ecrire(G, a, b) + ' par ' + rot + ', après avoir construit les images ' + A + ' et ' + B + ' de ' + a + ' et ' + b + '.',
          figure: outils([G, 'rotation'], [A, B], function (g) { if (!g.existe(A) || !g.existe(B)) return 'images'; if (R.distance(g.point(A), R.tourner(g.point(b), g.point('O'), q.angle)) < .5) return 'noms'; return vrai(g, a) && vrai(g, b) ? R.trait(g, G, A, B) || 'trait' : false; }),
          exp: 'L’image ' + DE[G] + ecrire(G, a, b) + ' est ' + LE[G] + ecrire(G, A, B) + '.' };
        const x = n === 7 ? b : c, X = x + '’', placer = function (l) { return outils(l, [X, 'M', 'N'], function (g) { return !g.existe(X) ? 'absent' : vrai(g, x) || (Math.abs(R.distance(g.point(X), g.point(A)) - R.distance(g.point(x), g.point(a))) < .5 ? 'cote' : false); }); };
        if (n === 7) return { figure: placer(['cercle', 'compas', 'intersection']), texte: ['On a tracé l’image de la droite (' + a + b + ') par ' + rot + '. ' + A + ' est l’image de ' + a + ' par cette rotation.', 'À l’aide des outils « Cercle » ou « Compas », place le point ' + B + ', image de ' + b + '.'],
          exp: B + ' est sur l’image de la droite (' + a + b + ') et ' + A + B + ' = ' + a + b + ' : on trace le cercle de centre ' + A + ' et de rayon ' + a + b + '. Parmi ses deux points communs avec la droite image, ' + B + ' est celui pour lequel O' + B + ' = O' + b + '.' };
        if (n < 10) return { figure: placer(['cercle', 'compas', 'intersection']), texte: [(n === 8 ? c + ' est un point du segment [' + a + b + '].' : b + ' est un point du segment [' + a + c + '].') + ' ' + A + ' et ' + B + ' sont les images respectives de ' + a + ' et ' + b + ' par ' + rot + '.', 'À l’aide des outils disponibles, place le point ' + C + ', image de ' + c + ' par cette rotation.'],
          exp: 'La rotation conserve l’alignement et les longueurs : ' + C + ' est sur ' + (n === 8 ? 'le segment [' + A + B + ']' : 'la demi-droite [' + A + B + ')') + ' et ' + A + C + ' = ' + a + c + '. On trace le cercle de centre ' + A + ' et de rayon ' + a + c + '.' };
        return { figure: placer(['cercle', 'compas', 'intersection']), texte: [A + ' et ' + B + ' sont les images respectives de ' + a + ' et ' + b + ' par ' + rot + '. ' + c + ' est un point de [' + a + b + '] et la droite (d) passe par O et ' + c + '. (d’) est l’image de (d) par la rotation.', 'Place le point ' + C + ', image de ' + c + ' par la rotation.'],
          exp: c + ' est à la fois sur [' + a + b + '] et sur (d). Son image ' + C + ' est donc à la fois sur [' + A + B + '] et sur (d’) : c’est leur point d’intersection.' };
      },
      toujoursExpliquer: function (q) { return q.numero < 6 && q.numero % 2 === 1; },
      remarques: {
        vide: function (q) { const n = q.numero; return n < 7 ? n % 2 ? 'Il faut déplacer le point ' + q.c + ' !' : 'Il faut construire les images de ' + q.a + ' et ' + q.b + ' !' : 'Le point ' + (n === 7 ? q.b : q.c) + '’ doit être construit !'; },
        images: function (q) { return 'Il faut construire les images de ' + q.a + ' et ' + q.b + ', et leur donner leur nom avec l’outil « Nommer » !'; }, absent: function (q) { return 'Le point ' + (q.numero === 7 ? q.b : q.c) + '’ doit être construit ! Donne-lui son nom avec l’outil « Nommer ».'; },
        noms: function (q) { return 'Tu as échangé les noms ' + q.a + '’ et ' + q.b + '’ !'; }
      },
      messages: { trait: function (q) { return 'Les points sont justes, mais il faut tracer ' + LE[GENRES[q.numero]] + ecrire(GENRES[q.numero], q.a + '’', q.b + '’') + ' !'; }, cote: 'La distance est bonne, mais le point n’est pas à la bonne place sur la figure image !', deforme: 'Le point n’est placé qu’à l’œil : construis-le avec les outils !' },
      aide: function (zone) {
        const s = R.svg(zone, 'P’ et S’ sont les images de P et S par une rotation de centre O ; M’, sur [P’S’], est l’image de M, sur [PS]', 520, 290), K = [260, 180], P = [70, 200], S = [170, 50], M = [110, 140], t = function (p) { return R.tourner(p, K, -95); };
        MEP.tracerFormes(s, [['segment', P, S], ['segment', t(P), t(S)], ['point', K, 'O', [0, 26]]]);
        MEP.tracerFormes(s, [['point', P, 'P'], ['point', S, 'S'], ['point', M, 'M', [-20, -6]], ['point', t(P), 'P’'], ['point', t(S), 'S’'], ['point', t(M), 'M’', [16, -12]]], { loin: K });
        R.puces(zone, ['Une rotation conserve l’alignement et les longueurs.', 'L’image du segment [PS] est le segment [P’S’], l’image de la droite (PS) est la droite (P’S’), l’image de la demi-droite [PS) est la demi-droite [P’S’).', 'Si M est sur [PS], alors M’ est sur [P’S’] et P’M’ = PM.', 'Si un point est sur deux lignes à la fois, son image est sur les images de ces deux lignes.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
