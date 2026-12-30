/*
 * 2G5s2ex9.js — « Demi-tour, quart de tour »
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
    const R = MEP.rotations2G5, COTE = 62.5;
    const triangle = function (p) { return [p, [p[0] - COTE, p[1]], [p[0] - COTE / 2, p[1] - COTE * Math.sqrt(3) / 2]]; };
    const demi = function (O, p) { return [2 * O[0] - p[0], 2 * O[1] - p[1]]; };
    const cache = { inerte: true, cache: true };
    // Première partie : un triangle et son image par un demi-tour
    const figure1 = function (q) {
      const o = {}, t = triangle(q.T), u = t.map(function (p) { return demi(q.O, p); }), c = function (l) { return [(l[0][0] + l[1][0] + l[2][0]) / 3, (l[0][1] + l[1][1] + l[2][1]) / 3]; };
      t.forEach(function (p, i) { o['U' + i] = ['point', p[0], p[1], cache]; o['V' + i] = ['point', u[i][0], u[i][1], cache]; });
      return { objets: Object.assign(o, { h: ['polygone', 'U0', 'U1', 'U2'], k: ['polygone', 'V0', 'V1', 'V2', { style: '2' }], x: ['texte', c(t)[0], c(t)[1], '1'], y: ['texte', c(u)[0], c(u)[1], '2'],
        A: ['point', t[q.pos][0], t[q.pos][1], { nom: q.a }], B: ['point', u[q.pos][0], u[q.pos][1], { nom: q.a + '’' }], s: ['segment', 'A', 'B'], O: ['point', q.O[0], q.O[1]], w: ['angle', 'A', 'O', 'B', { rayon: 30, droit: false, mesure: true }] }), mobiles: [], titre: 'Figure 1 et figure 2, son image par la rotation de centre O et d’angle 180°' };
    };
    // Seconde partie : la droite (d) et son image par un quart de tour
    const base2 = function (q) {
      return { O: ['point', q.Q[0], q.Q[1]], X: ['point', q.X[0], q.X[1], cache], Y: ['point', q.Y[0], q.Y[1], cache], d: ['droite', 'X', 'Y', { nom: '(d)' }], X1: ['image', 'X', 'rotation', 'O', 90, R.nomSens(q.sens), cache], Y1: ['image', 'Y', 'rotation', 'O', 90, R.nomSens(q.sens), cache],
        e: ['droite', 'X1', 'Y1', { nom: '(d’)', style: '2' }], M: ['projete', 'O', 'd', { nom: q.m }], f: ['droite', 'O', 'M'], a1: ['angle', 'O', 'M', q.repere, { droit: true, rayon: 18 }] };
    };
    const depart = function (q) { return { objets: base2(q), mobiles: ['O'], pas: 3, accepte: function (g) { return g.distance('O', 'd') > 60; } }; };
    const figure2 = function (q, plus) { return { objets: Object.assign(base2(q), { N: ['projete', 'O', 'e', { nom: q.m + '’' }] }, plus), mobiles: [], titre: 'Droite (d), son image (d’) par la rotation de centre O et d’angle 90°, point ' + q.m + ' et son image' }; };
    const angles = { g: ['droite', 'O', 'N'], a2: ['angle', 'M', 'O', 'N', { droit: true, rayon: 18 }] }, troisieme = { K: ['intersection', 'd', 'e', cache], a3: ['angle', 'O', 'N', 'K', { droit: true, rayon: 18 }] };
    const pied = { d1: ['perpendiculaire', 'e', 'O'], N: ['intersection', 'd1', 'e'] };
    return R.exercice({
      id: '2G5s2ex9',
      titre: 'Demi-tour, quart de tour',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 10,
      gratuites: { precis: 1 },
      preparer: function (alea) {
        const un = R.jusque(function () { const T = R.dansZone(alea), O = R.centre(alea), t = triangle(T); return R.dansCadre(demi(O, T), 60, 350, 60, 270) && t.concat(t.map(function (p) { return demi(O, p); })).every(function (p) { return p[0] > 40 && p[0] < 680 && p[1] > 40 && p[1] < 380; }) && { T: T, O: O, a: alea.un(R.LETTRES), pos: alea.entier(0, 2) }; });
        const deux = R.jusque(function () {
          const Q = R.centre(alea), X = R.dansZone(alea), Y = R.dansZone(alea), l = R.distance(X, Y), sens = alea.signe();
          if (l < 100) return null;
          const h = ((Y[0] - X[0]) * (Q[1] - X[1]) - (Y[1] - X[1]) * (Q[0] - X[0])) / l, M = [Q[0] + (Y[1] - X[1]) * h / l, Q[1] - (Y[0] - X[0]) * h / l], N = R.tourner(M, Q, 90 * sens), I = [M[0] + N[0] - Q[0], M[1] + N[1] - Q[1]];
          const ok = [M, N, I].every(function (p) { return p[0] > 60 && p[0] < 660 && p[1] > 50 && p[1] < 370; });
          return Math.abs(h) > 90 && ok && { Q: Q, X: X, Y: Y, sens: sens, repere: R.distance(X, M) > R.distance(Y, M) ? 'X' : 'Y' };
        });
        const n = alea.parmi(2, R.LETTRES);
        return Object.assign(un, deux, { m: n[0], x: n[1], i: alea.un(['I', 'J']), ordre: alea.melange(['longueurs', 'alignement', 'angles', 'milieux']) });
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
      depart: depart,
      page: function (q) {
        const n = q.numero, a = q.a, m = q.m, i = q.i, L1 = ['O', a, '’'], L2 = ['O', m, 'd', '’'];
        const deux = 'La figure 2 est l’image de la figure 1 par la rotation de centre O et d’angle 180°. Le point ' + a + '’ est l’image de ' + a + ' par cette rotation.';
        const quart = '(d’) est l’image de (d) par la rotation de centre O et d’angle 90° dans le ' + R.sens(q.sens) + '. La perpendiculaire à (d) passant par O coupe (d) en ' + m + '.', image = m + '’ est l’image de ' + m + ' par cette rotation.', court = '(d’) et ' + m + '’ sont les images de (d) et ' + m + ' par la rotation de centre O et d’angle 90°, dans le ' + R.sens(q.sens) + '.';
        if (n === 1) return {
          figure: { saisie: { type: 'transformations:calque', nom: 'figure', pas: 5, angle: true, centre: q.O, figure: [['polygone', triangle(q.T)]] }, verifier: function (r) { return MEP.comparerCalque(r, 180, { nom: 'figure' }); }, solution: '180' },
          texte: 'Fais tourner le calque pour former la figure 2, image de la figure 1 par la rotation de centre O et d’angle 180° (peu importe le sens).', plus: [[{ figure: '90' }, 'faux']], exp: 'En tournant de 180° dans un sens ou dans l’autre, on arrive au même endroit.'
        };
        if (n === 2) return { fig: figure1(q), texte: [deux, 'Complète :', 'O' + a + ' = {a}', 'et ^' + a + 'O' + a + '’^ = {b}°.'], att: { a: R.segment('O' + a + '’', L1), b: R.nombre(180) }, exp: 'La rotation conserve la distance au centre : O' + a + ' = O' + a + '’. L’angle de la rotation est ^' + a + 'O' + a + '’^ = 180°.' };
        if (n === 3) return { fig: figure1(q), texte: [a + '’ est l’image de ' + a + ' par la rotation de centre O et d’angle 180° : O' + a + ' = O' + a + '’ et ^' + a + 'O' + a + '’^ = 180°.', 'Donc le point O est le {a}', 'du segment [{b}].', 'Autrement dit, les points ' + a + ' et ' + a + '’ sont {c}', 'par rapport à O.'],
          att: { a: R.mot('milieu', ['centre']), b: R.segment(a + a + '’', L1), c: R.mot(['symétriques', 'symétrique']) }, exp: 'O est sur le segment [' + a + a + '’], à égale distance de ses extrémités : c’est son milieu. Les points ' + a + ' et ' + a + '’ sont donc symétriques par rapport à O.' };
        if (n === 4) return { texte: ['*Conclusion :* une symétrie centrale est une rotation particulière. C’est une rotation d’angle {a}°.'], att: { a: R.nombre(180) }, exp: 'Une symétrie centrale est une rotation d’angle 180°. On parle de demi-tour pour qualifier cette rotation.' };
        if (n === 5) return {
          figure: { saisie: { type: 'transformations:calque', nom: 'figure', pas: 5, angle: true, centre: q.Q, figure: [['droite', q.X, q.Y], ['point', q.X, q.x]] }, verifier: function (r) { return MEP.comparerCalque(r, 90, { nom: 'figure', ordre: 2 }); }, solution: '90' },
          autres: [{ figure: '-90' }], plus: [[{ figure: '45' }, 'faux'], [{ figure: '180' }, 'faux']],
          texte: ['Fais faire un quart de tour à la droite (d), qui passe par ' + q.x + ', autour du point O (c’est-à-dire une rotation d’angle 90°, peu importe le sens).'], exp: 'Deux droites sont possibles, selon le sens de la rotation. La correction montre le quart de tour dans le sens direct.'
        };
        if (n === 6) return {
          figure: { saisie: { type: 'figure-dynamique:outils', nom: 'figure', outils: ['droite', 'perpendiculaire', 'cercle', 'intersection', 'nommer'], noms: ['N', 'P', 'R'], depart: depart(q) }, solution: MEP.ecrireConstruction(pied),
            verifier: function (r) { return MEP.verifierConstruction(depart(q), r.figure, function (g) { return !g.existe('N') ? 'absent' : R.distance(g.point('N'), R.tourner(g.point('M'), g.point('O'), 90 * q.sens)) < .5; }); } },
          texte: [quart, 'Construis le point N, image de ' + m + ' par cette rotation.'], exp: 'L’image de ' + m + ' est sur (d’), et la droite (ON) est perpendiculaire à (O' + m + '), avec ON = O' + m + '. La perpendiculaire à (d’) passant par O coupe (d’) en N. Le cercle de centre O passant par ' + m + ' touche aussi (d’) en N.'
        };
        if (n === 7) return { fig: figure2(q, { g: angles.g }), texte: [quart + ' ' + image, 'On obtient alors ^' + m + 'O' + m + '’^ = {a}°.'], att: { a: R.nombre(90) }, exp: m + '’ est l’image de ' + m + ' par la rotation d’angle 90°, donc ^' + m + 'O' + m + '’^ = 90°.' };
        if (n === 8) {
          const LIB = { longueurs: 'les longueurs', alignement: 'l’alignement', angles: 'les mesures d’angles', milieux: 'les milieux' };
          return { fig: figure2(q, angles), texte: [court, 'Les droites (d) et (O' + m + ') sont perpendiculaires,', 'donc les droites images (d’) et ({a})', 'sont aussi {b}', 'car la rotation conserve {c}'], att: { a: R.segment('O' + m + '’', L2.filter(function (x) { return x !== 'd'; })), b: R.mot(['perpendiculaires', 'perpendiculaire']), c: R.liste('angles', q.ordre.map(function (x) { return [x, LIB[x]]; })) },
            exp: 'L’image de (d) est (d’) et l’image de (O' + m + ') est (O' + m + '’). La rotation conserve les mesures d’angles, donc l’angle droit : (d’) et (O' + m + '’) sont perpendiculaires.' };
        }
        if (n === 9) return { fig: figure2(q, Object.assign({}, angles, troisieme, { I: ['intersection', 'd', 'e', { nom: i }] })), texte: [court, 'On note ' + i + ' le point d’intersection de (d) et (d’). Le quadrilatère O' + m + i + m + '’ possède trois angles droits, donc c’est au moins un {a}', 'On en déduit que ^' + m + i + m + '’^ = {b}°.'],
          att: { a: R.mot('rectangle', ['carré', 'parallélogramme', 'trapèze', 'quadrilatère']), b: R.nombre(90) }, exp: 'Un quadrilatère qui a trois angles droits est un rectangle. Son quatrième angle est donc droit : ^' + m + i + m + '’^ = 90°. (Comme O' + m + ' = O' + m + '’, c’est même un carré.)' };
        return { fig: figure2(q, Object.assign({}, angles, troisieme, { I: ['intersection', 'd', 'e', { nom: i }], a4: ['angle', 'M', 'I', 'N', { droit: true, rayon: 18 }] })), texte: ['*Conclusion :* si deux droites sont images l’une de l’autre par un quart de tour (une rotation d’angle 90°), alors elles sont {a}'], att: { a: R.mot(['perpendiculaires', 'perpendiculaire'], ['sécantes']) }, exp: 'Une droite et son image par une rotation d’angle 90° sont perpendiculaires.' };
      },
      toujoursExpliquer: function (q) { return q.numero === 4; },
      remarques: { vide: function (q) { return { 1: 'Il faut former une figure 2 !', 5: 'Il faut faire tourner la droite (d) !', 6: 'Il faut construire le point N !' }[q.numero] || 'Il faut compléter la réponse !'; }, absent: 'Je ne vois pas le point N ! Donne-lui son nom avec l’outil « Nommer ».',
        precis: function (q) { return q.numero === 3 ? 'C’est l’idée, mais emploie le mot exact pour un segment !' : q.numero === 9 ? 'C’est vrai, mais quel nom donnent exactement les trois angles droits ?' : 'C’est vrai, mais sois plus précis !'; } },
      messages: { precis: 'Ta réponse n’est pas assez précise !', deforme: 'Le point N n’est placé qu’à l’œil : construis-le avec les outils !' },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        if (n === 1 || n === 2 || n === 5 || n === 7) { R.voirAngle(zone, 'Le point P tourne de 55° autour de O et arrive en P’', 55, 1, ['P', 'P’']); R.puces(zone, ['P’ est l’image de P par la rotation de centre O et d’angle 55° dans le sens direct : OP = OP’ et ^POP’^ = 55°.']); }
        if (n < 5) R.puces(zone, ['Un angle plat a ses deux côtés dans le prolongement l’un de l’autre.', 'Si K partage un segment en deux segments de même longueur, alors chaque extrémité du segment est l’image de l’autre par la symétrie de centre K.', 'Dire que S est l’image de R par la symétrie de centre K revient à dire que R tourne d’un demi-tour autour de K.']);
        else R.puces(zone, ['Une rotation conserve l’alignement, les longueurs, les milieux et les mesures d’angles.', 'L’image d’un point d’une droite est sur l’image de cette droite.', 'Un tour complet mesure 360° ; un quart de tour est le quart d’un tour complet.', 'Pour reconnaître un quadrilatère particulier, compte ses angles droits et ses côtés parallèles.']);
        if (n > 4 && n < 9) R.aideSens(zone);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
