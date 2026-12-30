/*
 * 2G5s2ex1.js — « Découverte »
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
    const image = function (q, p) { return R.tourner(p, q.O, q.angle); };
    const depart = function (q) { // question 3 : B’ à poser sur la figure 2
      return Object.assign(base(q, {}), { mobiles: ['M'], pas: 1, titre: 'Figures 1 et 2, et le point ' + q.b + '’ à placer', conseil: 'Tire le point ' + q.b + '’ à sa place.' });
    };
    const base = function (q, o) {
      const A = image(q, q.A), H = image(q, q.H), h1 = R.regulier(q.H, 37.5, 6), h2 = h1.map(function (p) { return image(q, p); }), f = { inerte: true, cache: true }, d = {};
      h1.forEach(function (p, i) { d['U' + i] = ['point', p[0], p[1], f]; d['V' + i] = ['point', h2[i][0], h2[i][1], f]; });
      Object.assign(d, {
        h: ['polygone', 'U0', 'U1', 'U2', 'U3', 'U4', 'U5'], k: ['polygone', 'V0', 'V1', 'V2', 'V3', 'V4', 'V5', { style: '2' }],
        O: ['point', q.O[0], q.O[1]], A: ['point', q.A[0], q.A[1], { nom: q.a }], I: ['point', A[0], A[1], { nom: q.a + '’' }],
        s: ['segment', 'O', 'A'], t: ['segment', 'O', 'I'], w: ['angle', 'A', 'O', 'I', { rayon: 34, droit: false, mesure: true }], x: ['texte', q.H[0], q.H[1], '1'], y: ['texte', H[0], H[1], '2']
      });
      if (o.B || !o.sans) { const B = h1[q.pos], C = h2[q.pos]; d.B = ['point', B[0], B[1], { nom: q.b }]; if (o.B) { d.J = ['point', C[0], C[1], { nom: q.b + '’' }]; d.u = ['segment', 'O', 'B', { style: 'tirets' }]; d.v = ['segment', 'O', 'J', { style: 'tirets' }]; } else d.M = ['point', 640, 380, { nom: q.b + '’' }]; }
      return { objets: d, mobiles: [], titre: 'Figure 1, figure 2 et centre O' };
    };
    return R.exercice({
      id: '2G5s2ex1',
      titre: 'Découverte',
      preparer: function (alea) {
        return R.jusque(function () {
          const n = alea.parmi(3, R.LETTRES), O = R.centre(alea), bas = alea.entier(0, 1), g = alea.entier(0, 1), y = bas ? [50, 89] : [-95, -56], x = g ? [60, 94] : [325, 369];
          const A = [R.vers([alea.entier(x[0], x[1]), 0])[0], O[1] + 1.25 * alea.entier(y[0], y[1])], a = R.angle(alea, 5), q = { a: n[0], b: n[1], c: n[2], O: O, A: A, angle: a, H: [A[0] - 37.5, A[1]], pos: alea.un([1, 2, 4, 5]) }, I = image(q, A);
          const libre = R.regulier(q.H, 37.5, 6).every(function (p) { const v = image(q, p); return [p, v].every(function (z) { return z[0] > 30 && z[0] < 690 && z[1] > 30 && z[1] < 390; }) && R.distance(v, [640, 380]) > 60 && R.distance(p, [640, 380]) > 60; });
          return libre && R.dansCadre(I, 60, 390, 60, 270) && !(I[0] > 510 && I[1] < 116) && R.distance(q.H, image(q, q.H)) > 95 && q;
        });
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
      page: function (q) {
        const n = q.numero, A = image(q, q.A), a = Math.abs(q.angle), s = q.angle > 0 ? 1 : -1, l = ['O', q.a, q.b, q.c].sort().concat('’');
        const deux = function (x) { return '^' + x + 'O' + x + '’^'; };
        if (n === 1) return {
          figure: { verifier: function (r) { return MEP.comparerCalque(r, q.angle, { nom: 'figure' }); }, solution: String(q.angle), saisie: { type: 'transformations:calque', nom: 'figure', pas: 5, centre: q.O, figure: [['polygone', [q.A, [q.A[0] + (q.O[0] - q.A[0]) * .75, q.A[1]], [q.A[0] + (q.O[0] - q.A[0]) * .75, q.A[1] + (q.O[1] - q.A[1]) * .5], [q.A[0], q.A[1] + (q.O[1] - q.A[1]) * .5]]], ['point', q.A, q.a]],
            fond: function (g) { MEP.tracerFormes(g, [['point', A, q.a + '’']], { loin: q.O }); R.fleche(g, s, MEP.direction(q.O, q.A) - s * a / 2, { centre: q.O, rayon: Math.min(75, R.distance(q.O, q.A) - 60), ouverture: 60 }); } } },
          plus: [[{ figure: String(-q.angle) }, 'sens']], texte: 'Fais tourner le papier calque dans le sens indiqué par la flèche, autour du point O, pour amener ' + q.a + ' sur ' + q.a + '’.',
          exp: 'Il faut faire tourner le calque de ' + a + '° autour de O, dans le ' + R.sens(s) + '.'
        };
        if (n === 2) return { fig: base(q, { sans: true }), texte: ['On a ' + deux(q.a) + ' = ' + a + '°. On dit que la figure 2 est l’image de la figure 1 par la rotation de centre O et d’angle ' + a + '°, dans le ' + R.sens(s) + '.', 'Complète : O' + q.a + ' = {a}'], att: { a: R.segment('O' + q.a + '’', l) },
          exp: 'Le point ' + q.a + ' tourne autour de O en restant à la même distance de O : O' + q.a + ' = O' + q.a + '’.' };
        if (n === 3) return { texte: 'Place le point ' + q.b + '’, image de ' + q.b + ' par la rotation de centre O qui transforme la figure 1 en la figure 2.',
          figure: { saisie: Object.assign({ type: 'figure-dynamique', nom: 'figure' }, depart(q)), solution: MEP.ecrireFigure(depart(q), { M: R.regulier(q.H, 37.5, 6).map(function (p) { return image(q, p); })[q.pos] }),
            verifier: function (r) { if (!r.figure) return 'vide'; const g = MEP.figureDe(depart(q), r.figure); return R.distance(g.point('M'), g.point('V' + q.pos)) <= 6 ? 'juste' : [0, 1, 2, 3, 4, 5].some(function (i) { return R.distance(g.point('M'), g.point('V' + i)) <= 6; }) ? 'sommet' : 'faux'; } },
          exp: 'Sur la figure 2, ' + q.b + '’ occupe la même place par rapport à ' + q.a + '’ que ' + q.b + ' par rapport à ' + q.a + ' sur la figure 1.' };
        const X = n === 4 ? q.b : q.c;
        return { fig: base(q, { B: true }), texte: [q.a + '’ et ' + q.b + '’ sont les images respectives de ' + q.a + ' et ' + q.b + ' par la rotation de centre O qui transforme la figure 1 en la figure 2. On sait que ' + deux(q.a) + ' = ' + a + '°.',
          n === 4 ? 'On obtient ainsi :' : 'Si ' + X + '’ est l’image d’un point ' + X + ' par cette rotation, on obtient :', 'O' + X + ' = {a}', 'et ' + deux(X) + ' = {b}°.'], att: { a: R.segment('O' + X + '’', l), b: R.nombre(a) },
          exp: 'Tous les points tournent du même angle autour de O, en restant à la même distance de O : O' + X + ' = O' + X + '’ et ' + deux(X) + ' = ' + a + '°.' };
      },
      remarques: { vide: function (q) { return q.numero === 1 ? 'Il faut faire tourner le calque !' : q.numero === 3 ? 'Il faut déplacer le point ' + q.b + '’ !' : 'Il faut compléter la réponse !'; } },
      messages: { sens: 'Tu n’as pas tourné dans le sens de la flèche !', sommet: 'Ce sommet n’est pas l’image de ce point !' },
      aide: function (zone) {
        R.voirAngle(zone, 'Le point P tourne de 55° autour de O et arrive en P’', 55, 1, ['P', 'P’']);
        R.puces(zone, ['Si on fait tourner le point P autour de O, de 55° dans le sens de la flèche, on obtient P’, image de P par la rotation de centre O et d’angle 55°, dans le sens direct.', 'Les distances OP et OP’ sont égales.', 'L’angle ^POP’^ mesure 55°.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
