/*
 * 2G5s2ex10.js — « Angle de 60° »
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
    const R = MEP.rotations2G5, RAYON = 37.5;
    const hexagone = function (c) { return R.regulier(c, RAYON, 6); };
    const image = function (q, p) { return R.tourner(p, q.O, 60); };
    const figure = function (q, segment) {
      const o = {}, f = { inerte: true, cache: true }, I = image(q, q.C), h = hexagone(q.C), A = h[q.pos], B = image(q, A);
      h.forEach(function (p, i) { const v = image(q, p); o['U' + i] = ['point', p[0], p[1], f]; o['V' + i] = ['point', v[0], v[1], f]; });
      Object.assign(o, { h: ['polygone', 'U0', 'U1', 'U2', 'U3', 'U4', 'U5'], k: ['polygone', 'V0', 'V1', 'V2', 'V3', 'V4', 'V5', { style: '2' }], x: ['texte', q.C[0], q.C[1], '1'], y: ['texte', I[0], I[1], '2'],
        O: ['point', q.O[0], q.O[1]], A: ['point', A[0], A[1], { nom: q.a }], B: ['point', B[0], B[1], { nom: q.a + '’' }], s: ['segment', 'O', 'A'], t: ['segment', 'O', 'B'], w: ['angle', 'A', 'O', 'B', { rayon: 34 }] });
      if (segment) o.u = ['segment', 'A', 'B'];
      return { objets: o, mobiles: [], titre: 'Figure 1, figure 2, son image par la rotation de centre O et d’angle 60°' };
    };
    const depart = function (q) { return { objets: { O: ['point', q.O5[0], q.O5[1]], A: ['point', q.A5[0], q.A5[1], { nom: 'A' }] }, mobiles: ['O', 'A'], accepte: function (g) { return g.distance('O', 'A') > 60 && g.distance('O', 'A') < 190; } }; };
    const condition = function (q) {
      return function (g) {
        if (!g.existe('B')) return 'absent';
        const vers = function (s) { return R.distance(g.point('B'), R.tourner(g.point('A'), g.point('O'), 60 * s)) < .5; };
        return vers(q.sens) || (vers(-q.sens) ? 'sens' : false);
      };
    };
    const cercles = function (q, sens) { // l'intersection des deux cercles qui convient
      const f = function (k) { return MEP.ecrireConstruction({ c1: ['cercle', 'O', 'A'], c2: ['cercle', 'A', 'O'], B: ['intersection', 'c1', 'c2', k] }); };
      return [1, 2].map(f).filter(function (t) { return R.distance(MEP.figureDe(depart(q), t).point('B'), R.tourner(q.A5, q.O5, 60 * sens)) < 1; })[0];
    };
    const exo = R.exercice({
      id: '2G5s2ex10',
      titre: 'Angle de 60°',
      gratuites: { precis: 1 },
      preparer: function (alea) {
        const dedans = function (p) { return p[0] > 60 && p[0] < 660 && p[1] > 60 && p[1] < 360; }, zones = [[70, 99, 190, 229], [70, 104, 110, 149], [315, 359, 110, 149], [315, 359, 190, 229]];
        const un = R.jusque(function () { const q = { a: alea.un(R.LETTRES), O: R.centre(alea), C: R.dansZone(alea, zones), pos: alea.entier(0, 5) }; return dedans(q.C) && dedans(image(q, q.C)) && q; });
        const cinq = R.jusque(function () { const O = R.centre(alea), A = R.dansZone(alea, zones), s = alea.signe(); return dedans(R.tourner(A, O, 60 * s)) && { O5: O, A5: A, sens: s }; });
        return Object.assign(un, cinq);
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
      depart: depart, cercles: cercles,
      page: function (q) {
        const n = q.numero, a = q.a;
        if (n === 1) return {
          figure: { verifier: function (r) { return MEP.comparerCalque(r, 60, { nom: 'figure' }) === 'sens' ? 'juste' : MEP.comparerCalque(r, 60, { nom: 'figure' }); }, solution: '60', saisie: { type: 'transformations:calque', nom: 'figure', pas: 5, angle: true, centre: q.O, figure: [['polygone', hexagone(q.C)], ['segment', q.O, q.C]], fond: function (g) { MEP.tracerFormes(g, [['texte', [q.C[0] + 8, q.C[1] - 16], '1']]); } } },
          autres: [{ figure: '-60' }], plus: [[{ figure: '120' }, 'faux'], [{ figure: '55' }, 'faux']],
          texte: 'Fais tourner le calque pour former la figure 2, image de la figure 1 par la rotation de centre O et d’angle 60° (peu importe le sens).',
          exp: 'Le calque doit tourner de 60°, dans un sens ou dans l’autre. La correction montre la rotation dans le sens direct.'
        };
        if (n === 2) return { fig: figure(q), texte: ['La figure 2 est l’image de la figure 1 par la rotation de centre O et d’angle 60° dans le sens direct. Le point ' + a + '’ est l’image de ' + a + ' par cette rotation.', 'Complète :', 'O' + a + ' = {a}', 'et ^' + a + 'O' + a + '’^ = {b}°.'],
          att: { a: R.segment('O' + a + '’', ['O', a, '’']), b: R.nombre(60) }, exp: a + ' tourne de 60° autour de O en restant à la même distance de O : O' + a + ' = O' + a + '’ et ^' + a + 'O' + a + '’^ = 60°.' };
        if (n === 3) return { fig: figure(q, true), texte: ['Donc le triangle ' + a + 'O' + a + '’ est {a}', 'car il possède deux côtés de même longueur et un angle de 60°.'], att: { a: R.mot(['équilatéral', 'équilatérale'], ['isocèle', 'isocèle en O', 'acutangle']) },
          exp: 'O' + a + ' = O' + a + '’ et ^' + a + 'O' + a + '’^ = 60°. Les deux autres angles sont égaux et mesurent (180° − 60°) ÷ 2 = 60° : le triangle est équilatéral.' };
        if (n === 4) return { texte: ['Pour construire l’image d’un point par une rotation d’angle 60°, il suffit de construire le troisième sommet d’un triangle {a}.'], att: { a: R.mot(['équilatéral'], ['isocèle']) },
          exp: 'Le centre, le point et son image sont les sommets d’un triangle équilatéral.' };
        return { texte: ['*Application :* construis à l’aide du compas (outil « Cercle » ou « Compas ») le point B, image du point A par la rotation de centre O et d’angle 60°, dans le sens ' + R.nomSens(q.sens) + '.'],
          figure: { saisie: { type: 'figure-dynamique:outils', nom: 'figure', outils: ['cercle', 'compas', 'segment', 'droite', 'intersection', 'nommer'], noms: ['B', 'C', 'D'], depart: depart(q) }, verifier: function (r) { return MEP.verifierConstruction(depart(q), r.figure, condition(q)); }, solution: cercles(q, q.sens) },
          exp: 'Les cercles de centre O passant par A et de centre A passant par O se coupent en deux points. Avec chacun d’eux, O et A forment un triangle équilatéral. B est celui que l’on atteint en tournant dans le sens ' + R.nomSens(q.sens) + '.' };
      },
      remarques: { vide: function (q) { return q.numero === 1 ? 'Il faut former une figure 2 !' : q.numero === 5 ? 'Il faut construire le point B !' : 'Il faut compléter la réponse !'; }, absent: 'Je ne vois pas le point B ! Donne-lui son nom avec l’outil « Nommer ».' },
      messages: { precis: 'Ta réponse n’est pas assez précise !', sens: 'Le point B n’est pas placé dans le bon sens !', deforme: 'Le point B n’est placé qu’à l’œil : construis-le avec le compas !' },
      aide: function (zone) {
        const s = R.svg(zone, 'Deux cercles de même rayon se coupent en P’ : le triangle RPP’ est équilatéral', 460, 290), O = [170, 170], P = [290, 170], Q = R.tourner(P, O, 60);
        const arc = function (c, a, b) { const u = MEP.polaire(c[0], c[1], 120, a), v = MEP.polaire(c[0], c[1], 120, b); MEP.svg('path', { 'class': 'trait', fill: 'none', style: 'stroke-width:1.5;stroke-dasharray:6 4', d: 'M' + u.join(' ') + 'A120 120 0 0 1 ' + v.join(' ') }, s); };
        arc(O, -85, -35); arc(P, -145, -95);
        MEP.tracerFormes(s, [['polygone', [O, P, Q]], ['point', O, 'R'], ['point', P, 'P'], ['point', Q, 'P’']], { loin: [230, 140] });
        R.puces(zone, ['Construire l’image P’ d’un point P par une rotation de centre R et d’angle 60° revient à placer P’ tel que RPP’ soit un triangle dont les trois côtés ont la même longueur.', 'On trace le cercle de centre R qui passe par P et le cercle de centre P qui passe par R.', 'Ils se coupent en deux points : on choisit celui qui est dans le bon sens.', 'Rappel : la somme des angles d’un triangle est 180° ; dans un triangle isocèle, les angles à la base sont égaux.']);
        R.aideSens(zone);
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
