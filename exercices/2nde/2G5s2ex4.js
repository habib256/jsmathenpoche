/*
 * 2G5s2ex4.js — « Éléments caractéristiques, retrouver le centre »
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
    const image = function (q, p) { return R.tourner(p, q.O, q.angle); };
    const sommets = function (q) { return R.regulier(q.H, RAYON, 6); };
    // Figure des questions 1 à 4. centre : O est montré
    const base = function (q, centre) {
      const o = {}, f = { inerte: true, cache: true }, h = sommets(q), A = h[q.i], ecart = function (p) { return function (g) { const a = g.point('A'); return [a[0] + p[0] - A[0], a[1] + p[1] - A[1]]; }; };
      o.A = ['point', A[0], A[1], { nom: q.a }];
      h.forEach(function (p, i) { o['U' + i] = ['calcul', ecart(p), f]; o['V' + i] = ['calcul', ecart(image(q, p)), f]; });
      const c = image(q, q.H);
      return Object.assign(o, { h: ['polygone', 'U0', 'U1', 'U2', 'U3', 'U4', 'U5', { inerte: true }], k: ['polygone', 'V0', 'V1', 'V2', 'V3', 'V4', 'V5', { style: '2', inerte: true }], M1: ['calcul', ecart(q.H), f], M2: ['calcul', ecart(c), f], x: ['texte', 'M1', '1'], y: ['texte', 'M2', '2'],
        I: ['calcul', ecart(image(q, A)), { nom: q.a + '’' }], B: ['calcul', ecart(h[q.j]), { nom: q.b }], J: ['calcul', ecart(image(q, h[q.j])), { nom: q.b + '’' }] }, centre ? { O: ['calcul', ecart(q.O), { nom: 'O' }] } : { Z: ['calcul', ecart(q.O), f] });
    };
    const seuls = function (q) { // question 5 : quatre points
      const c = q.cinq, f = { inerte: true, cache: true }, z = [c.O[0] - c.A[0], c.O[1] - c.A[1]], r = [Math.abs(c.angle), R.nomSens(c.angle)];
      return { A: ['point', c.A[0], c.A[1], { nom: c.a }], B: ['point', c.B[0], c.B[1], { nom: c.b }], Z: ['calcul', function (g) { const a = g.point('A'); return [a[0] + z[0], a[1] + z[1]]; }, f], I: ['image', 'A', 'rotation', 'Z', r[0], r[1], { nom: c.a + '’' }], J: ['image', 'B', 'rotation', 'Z', r[0], r[1], { nom: c.b + '’' }] };
    };
    const depart = function (q) {
      return q.numero === 4 ? { objets: base(q), mobiles: ['A'], garder: ['A', 'B', 'I', 'J', 'Z'] }
        : { objets: seuls(q), mobiles: ['A', 'B'], garder: ['A', 'B', 'I', 'J', 'Z'], accepte: function (g) { const e = g.angle('A', 'Z', 'B'); return e > 25 && e < 155 && g.distance('Z', 'B') > 70; } };
    };
    const outils = function (q, m1, m2) {
      return {
        saisie: { type: 'figure-dynamique:outils', nom: 'figure', outils: ['segment', 'milieu', 'perpendiculaire', 'mediatrice', 'droite', 'cercle', 'intersection', 'nommer'], noms: ['O'], depart: depart(q) },
        solution: MEP.ecrireConstruction({ m1: ['mediatrice', 'A', 'I'], m2: ['mediatrice', 'B', 'J'], O: ['intersection', 'm1', 'm2'] }),
        verifier: function (r) { return MEP.verifierConstruction(depart(q), r.figure, function (g) { return !g.existe('O') ? 'absent' : R.distance(g.point('O'), g.point('Z')) < .5 || (Math.abs(g.distance('O', 'A') - g.distance('O', 'I')) < .5 || Math.abs(g.distance('O', 'B') - g.distance('O', 'J')) < .5 ? 'une' : false); }); }
      };
    };
    return R.exercice({
      id: '2G5s2ex4',
      titre: 'Éléments caractéristiques, retrouver le centre',
      modules: R.MODULES.concat('rapporteur'), styles: ['transformations'],
      preparer: function (alea) {
        const un = R.jusque(function () {
          const n = alea.parmi(2, R.LETTRES), q = { a: n[0], b: n[1], O: R.centre(alea), H: R.dansZone(alea), angle: R.angle(alea), i: alea.entier(0, 5) };
          q.j = (q.i + alea.entier(2, 4)) % 6;
          const h = sommets(q), A = h[q.i], B = h[q.j], t = h.concat(h.map(function (p) { return image(q, p); })), e = Math.abs(MEP.direction(q.O, A) - MEP.direction(q.O, B)), v = Math.min(e, 360 - e);
          return t.every(function (p) { return p[0] > 35 && p[0] < 685 && p[1] > 35 && p[1] < 385 && R.distance(p, q.O) > 70; }) && R.distance(q.H, image(q, q.H)) > 95 && v > 14 && q;
        });
        return Object.assign(un, { cinq: R.centreCache(alea) });
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
      depart: depart,
      page: function (q) {
        const n = q.numero, a = q.a, b = q.b, m = Math.abs(q.angle), s = q.angle > 0 ? 'direct' : 'indirect', A = sommets(q)[q.i], I = image(q, A), L = ['O', a, b].sort().concat('’');
        if (n === 1) return {
          fig: function (zone) {
            const svg = MEP.svg('svg', { viewBox: '0 0 720 420', 'class': 'mobile' }, zone), scene = MEP.svg('g', { id: 'scene' }, svg), barre = MEP.html('div', { 'class': 'outils', role: 'group', 'aria-label': 'Tourner le rapporteur' });
            zone.append(barre);
            const h = sommets(q), c = image(q, q.H);
            MEP.tracerFormes(scene, [['polygone', h], ['texte', q.H, '1']]);
            MEP.tracerFormes(scene, [['polygone', h.map(function (p) { return image(q, p); })], ['texte', c, '2']], { classe: 'tr-image' });
            const r = MEP.creerRapporteur(svg, scene, { largeur: 720, hauteur: 420, position: [q.O[0] < 360 ? 560 : 160, 395], cible: q.O }, barre), cotes = MEP.svg('g', { 'class': 'cotes' }, scene);
            [A, I].forEach(function (p) { MEP.trait(q.O, MEP.polaire(q.O[0], q.O[1], 235, MEP.direction(q.O, p)), cotes); });
            MEP.tracerFormes(cotes, [['point', A, a], ['point', I, a + '’'], ['point', q.O, 'O']], { loin: q.O });
            return { bloquer: r.bloquer, corriger: function () { r.poser(q.O, MEP.normaliser(MEP.direction(q.O, A) + (q.angle > 0 ? 0 : 180))); } };
          },
          texte: ['La figure 2 est l’image de la figure 1 par une rotation de centre O. ' + a + '’ est l’image de ' + a + ' par cette rotation.', 'Choisis le sens, puis mesure l’angle avec le rapporteur.', 'Sens {a}', 'Angle : {b}°'],
          att: { a: R.liste(s, [['direct', 'direct'], ['indirect', 'indirect']]), b: R.mesure(m, 2) },
          juger: function (r) { return r.a !== s && /^\d+$/.test(r.b) && Math.abs(Number(r.b) - 360 + m) <= 2 ? 'juste' : r.a === s && /^\d+$/.test(r.b) && m !== 90 && Math.abs(Number(r.b) - 180 + m) <= 2 ? 'ligne' : null; },
          autres: [{ a: s === 'direct' ? 'indirect' : 'direct', b: String(360 - m) }].concat([-2, -1, 1, 2].map(function (d) { return { a: s, b: String(m + d) }; })), plus: [[{ a: s, b: String(180 - m) }, 'ligne'], [{ a: s, b: String(m + 3) }, 'faux']],
          exp: 'Pour aller de ' + a + ' à ' + a + '’, on tourne de ' + m + '° dans le ' + R.sens(q.angle) + '. En tournant dans l’autre sens, l’angle mesure ' + (360 - m) + '° : on préfère une mesure d’angle inférieure à 180°.'
        };
        if (n === 2) return { fig: { objets: Object.assign(base(q, true), { s: ['segment', 'O', 'A'], t: ['segment', 'O', 'I'], u: ['segment', 'A', 'I', { style: 'tirets' }] }), mobiles: [], titre: 'Figures 1 et 2, centre O, points ' + a + ' et ' + a + '’' }, texte: ['Sachant que O' + a + ' = O' + a + '’,', 'le point O est sur la {a}', 'du segment [' + a + a + '’].'], att: { a: R.mot('médiatrice') },
          exp: 'Un point situé à égale distance des extrémités d’un segment est sur la médiatrice de ce segment.' };
        if (n === 3) return { fig: { objets: Object.assign(base(q, true), { u: ['segment', 'A', 'I', { style: 'tirets' }], v: ['segment', 'B', 'J', { style: 'tirets' }] }), mobiles: [], titre: 'Figures 1 et 2, centre O, points ' + [a, b, a + '’', b + '’'].join(', ') }, texte: [a + '’ et ' + b + '’ sont les images de ' + a + ' et ' + b + '.', 'Le point O appartient aux médiatrices', 'des segments [{a}]', 'et [{b}].'],
          att: { a: R.segment(a + a + '’', L), b: R.segment(b + b + '’', L) }, echange: [['a', 'b']], exp: 'O' + a + ' = O' + a + '’ et O' + b + ' = O' + b + '’ : O est sur les médiatrices de [' + a + a + '’] et de [' + b + b + '’].' };
        const c = n === 4 ? q : q.cinq;
        return { figure: outils(q), texte: n === 4 ? 'Trace les deux médiatrices et place le point O, centre de la rotation qui transforme la figure 1 en la figure 2.' : ['Les points ' + c.a + '’ et ' + c.b + '’ sont les images de ' + c.a + ' et ' + c.b + ' par une rotation.', 'Construis le centre O de cette rotation.'],
          exp: 'O est le point d’intersection des médiatrices de [' + c.a + c.a + '’] et de [' + c.b + c.b + '’].' };
      },
      toujoursExpliquer: function (q) { return q.numero === 1; },
      remarques: { vide: function (q) { return q.numero > 3 ? 'Il faut construire le point O !' : 'Il faut compléter la réponse !'; }, incomplet: function (q) { return q.numero === 1 ? 'Il faut choisir le sens et compléter la mesure de l’angle !' : 'Il faut compléter toute la réponse !'; }, absent: 'Je ne vois pas le point O ! Donne-lui son nom avec l’outil « Nommer ».' },
      messages: { ligne: 'Tu t’es trompé de graduation : cet angle est-il aigu ou obtus ?', une: 'Le point O est sur une des médiatrices, mais pas sur l’autre !', deforme: 'Le point O n’est placé qu’à l’œil : construis-le avec les médiatrices !' },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        if (n === 1) {
          R.voirAngle(zone, 'Le point P tourne de 55° autour de O et arrive en P’', 55, 1, ['P', 'P’']);
          R.puces(zone, ['Pose le centre du rapporteur sur le centre de la rotation, un zéro sur l’un des côtés de l’angle.', 'Pars de ce zéro et suis la même graduation jusqu’à l’autre côté.', 'Un angle aigu mesure moins de 90° ; un angle obtus mesure plus de 90°.']);
          R.aideSens(zone);
        } else if (n === 2) { // le nom de la droite est la réponse : l'aide la décrit sans la nommer
          const s = R.svg(zone, 'Le point K est à égale distance de P et de S : il est sur la droite qui coupe [PS] en son milieu, à angle droit', 460, 250), P = [110, 190], S = [350, 190], K = [230, 60];
          MEP.tracerFormes(s, [['segment', P, S], ['segment', [230, 20], [230, 235]], ['segment', K, P], ['segment', K, S], ['point', P, 'P', [-22, -4]], ['point', S, 'S', [22, -4]], ['point', K, 'K', [22, -4]]]);
          MEP.svg('path', { 'class': 'trait', fill: 'none', style: 'stroke-width:2', d: 'M230 178h12v12' }, s);
          R.puces(zone, ['Si KP = KS, alors le point K est sur la droite qui coupe le segment [PS] en son milieu, à angle droit.', 'Cherche le nom de cette droite.']);
        } else R.aideCentre(zone);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
