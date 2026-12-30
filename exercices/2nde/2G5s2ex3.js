/*
 * 2G5s2ex3.js — « Retrouver l’image d’un point »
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
    const R = MEP.rotations2G5, O = [360, 210], RAYONS = [185, 134, 90];
    // Positions 1 à 8 sur chaque cercle, puis images possibles de chacune, dans le sens direct et dans le sens indirect.
    const IMAGES = [[[2, 4], [8, 6]], [[3, 4, 5], [1, 8, 7]], [[4, 6], [2, 8]], [[5, 6, 7], [3, 2, 1]], [[6, 8], [4, 2]], [[7, 8, 1], [5, 4, 3]], [[8, 2], [6, 4]], [[1, 2, 3], [7, 6, 5]]];
    const degres = function (q) { return [0, q.a1, 90, 180 - q.a2, 180, 180 + q.a1, 270, 360 - q.a2]; };
    const nom = function (q, k) { return q.noms[8 * q.cercle + k - 1]; };
    const angle = function (q) { const d = degres(q), e = d[q.but - 1] - d[q.depart - 1]; return ((q.sens * e) % 360 + 360) % 360; };
    const place = function (deg, r) { return MEP.polaire(O[0], O[1], r, -deg); };
    const dessiner = function (q, zone, correction) {
      const s = R.svg(zone, 'Trois cercles de centre O, coupés par quatre droites passant par O'), d = degres(q);
      MEP.tracerFormes(s, RAYONS.map(function (r) { return ['cercle', O, r]; }).concat([0, 1, 2, 3].map(function (i) { return ['segment', place(d[i], 205), place(d[i] + 180, 205)]; })));
      MEP.dessinerRotation(s, O, [500, 210], q.a1, 'direct', { rayon: 34 });
      MEP.dessinerRotation(s, O, [500, 210], q.a2, 'indirect', { rayon: 34 });
      MEP.svg('path', { 'class': 'trait', fill: 'none', d: 'M' + (O[0] - 16) + ' ' + O[1] + 'v-16h16' }, s);
      q.noms.forEach(function (n, i) { // chaque nom à côté de son point, hors du cercle et de la droite
        const r = RAYONS[Math.floor(i / 8)], p = place(d[i % 8] + (i < 8 ? 6 : i < 16 ? 8 : 12), r + 15);
        const u = place(d[i % 8], r);
          MEP.svg('circle', { cx: u[0].toFixed(1), cy: u[1].toFixed(1), r: 4, fill: '#1c2733' }, s);
          MEP.svg('text', { 'class': 'lettre tr-nom', x: p[0].toFixed(1), y: p[1].toFixed(1), dy: '.35em', 'text-anchor': 'middle' }, s, n);
      });
      MEP.svg('text', { 'class': 'lettre tr-nom', x: O[0] - 30, y: O[1] + 21, 'text-anchor': 'middle' }, s, 'O');
      if (correction) MEP.dessinerRotation(s, O, place(d[q.depart - 1], 100), angle(q), R.nomSens(q.sens), { rayon: RAYONS[q.cercle], texte: false });
      if (q.numero < 7) MEP.dessinerRotation(s, [90, 90], q.sens > 0 ? [160, 90] : [20, 90], 120, R.nomSens(q.sens), { rayon: 50, texte: false });
    };
    return R.exercice({
      id: '2G5s2ex3',
      titre: 'Retrouver l’image d’un point',
      questions: 10,
      tirer: function (numero, alea) {
        const q = { numero: numero, noms: alea.parmi(24, 'ABCDEFGHIJKLMNPQRSTUVWXYZ'.split('')), cercle: alea.entier(0, 2), sens: alea.signe() }, grand = alea.entier(0, 1);
        q.a1 = grand ? 60 : 45; q.a2 = grand ? 45 : 60;
        q.depart = numero === 1 ? 1 : numero < 5 || numero === 7 ? alea.un([1, 5]) : alea.un([2, 3, 4, 6, 7, 8]);
        q.but = alea.un(IMAGES[q.depart - 1][q.sens > 0 ? 0 : 1]);
        return q;
      },
      page: function (q) {
        const n = q.noms, a = angle(q);
        return {
          fig: function (zone) { dessiner(q, zone); }, corrige: function (zone) { dessiner(q, zone, true); },
          texte: ['Les droites (' + n[0] + n[4] + '), (' + n[6] + n[2] + '), (' + n[1] + n[5] + ') et (' + n[3] + n[7] + ') sont sécantes en O. Le nom de chaque point est écrit juste à l’extérieur de son cercle.',
            'L’image du point ' + nom(q, q.depart) + ' par la rotation de centre O, d’angle ' + a + '°, dans le ' + (q.numero < 7 ? 'sens indiqué par la flèche' : R.sens(q.sens)) + ' :', 'c’est le point {a}.'],
          att: { a: R.lettre(nom(q, q.but), n.slice().sort()) },
          exp: 'On part de ' + nom(q, q.depart) + ' et on parcourt ' + a + '° dans le ' + R.sens(q.sens) + ', sans quitter le cercle de centre O qui passe par ' + nom(q, q.depart) + ' : on arrive en ' + nom(q, q.but) + '.'
        };
      },
      remarques: { vide: 'Il faut écrire une réponse !' },
      aide: function (zone) {
        const s = R.svg(zone, 'Trois demi-droites d’origine O : B est tourné de 135° dans le sens direct et arrive en G', 460, 250), C = [230, 190], B = [360, 190], G = R.tourner(B, C, 135), H = R.tourner(B, C, 90);
        MEP.tracerFormes(s, [['cercle', C, 130], ['segment', C, B], ['segment', C, G], ['segment', C, H], ['point', B, 'B'], ['point', G, 'G'], ['point', C, 'O', [0, 20]]], { loin: C });
        MEP.dessinerRotation(s, C, B, 135, 'direct', { rayon: 60 });
        R.puces(zone, ['Exemple : pour trouver l’image de B par la rotation de centre O et d’angle 135°, dans le sens de la flèche, on repère le point B.', 'On parcourt 135° dans ce sens, en suivant le cercle de centre O qui passe par B : l’image est G.', 'Les rayons tracés permettent de repérer les angles : ici, 90° + 45° = 135°.']);
        R.aideSens(zone);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
