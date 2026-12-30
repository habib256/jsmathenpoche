/*
 * 2G5s3ex1.js — « Construction (assisté) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5, U = 30; // 30 unités pour 1 cm
    const cm = function (n) { return MEP.decimal(n, 1).texte(1) + ' cm'; }; // n en millimètres
    // v : { a: angle (positif dans le sens direct), l: OA’, c: écartement du compas }, en degrés et en centimètres
    const dessin = function (q) {
      return function (v, g) {
        const O = q.O, A = R.pol(O, q.oa / 10 * U, q.cap), d = q.cap - v.a, P = R.pol(O, v.l * U, d), texte = function (x, y, t, gras) { const e = MEP.svg('text', { x: x, y: y, style: 'text-anchor:start', 'font-size': 21, 'font-weight': gras ? 700 : 400, 'class': 'halo-blanc', fill: '#1c2733' }, g); e.textContent = t; };
        MEP.tracerFormes(g, [['segment', O, A]]);
        MEP.tracerFormes(g, [['segment', O, R.pol(O, 235, d)]], { classe: 'tr-cible' });
        if (v.c !== undefined) MEP.svg('circle', { cx: O[0], cy: O[1], r: v.c * U, fill: 'none', stroke: '#5b2a86', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, g);
        if (v.a) MEP.dessinerRotation(g, O, A, Math.abs(v.a), v.a > 0 ? 'direct' : 'indirect', { rayon: 42, texte: false });
        const nom = function (p, n, cap) { const t = R.pol(p, 22, cap); return ['point', p, n, [t[0] - p[0], t[1] - p[1]]]; };
        MEP.tracerFormes(g, [nom(O, q.nomO, q.cap + (v.a > 0 ? 1 : -1) * 90), nom(A, q.nomA, q.cap + (v.a > 0 ? 90 : -90))]);
        MEP.tracerFormes(g, [nom(P, q.nomA + '’', d + (v.a > 0 ? -90 : 90))], { classe: 'tr-cible' });
        texte(14, 30, 'Angle : ' + Math.abs(v.a) + '°' + (v.a % 180 ? ' dans le sens ' + (v.a > 0 ? 'direct' : 'indirect') : ''), true);
        if (!q.compas) { texte(14, 380, q.nomO + q.nomA + ' = ' + cm(q.oa)); texte(14, 408, q.nomO + q.nomA + '’ = ' + cm(Math.round(v.l * 10))); }
      };
    };
    const exo = {
      id: '2G5s3ex1',
      titre: 'Construction (assisté)',
      questions: 10,
      essais: 2,
      modules: ['nombres', 'figure-dynamique', 'transformations', 'exercices/communs/2G5s3rotations'],
      remarques: { vide: function (q) { return 'Il faut déplacer le point ' + q.nomA + '’ !'; } },
      messages: { sens: 'La mesure de l’angle est bonne, mais tu n’as pas tourné dans le bon sens !', angle: 'La distance au centre est bonne, mais pas l’angle !', distance: 'L’angle est bon, mais pas la distance au centre !', faux: 'Faux !' },
      // Q1-5 : longueurs affichées ; Q6-10 : longueurs à comparer au compas
      tirer: function (numero, alea) {
        for (;;) {
          const O = R.centre(alea), n = alea.entier(0, 4), A = R.coin(alea, Math.min(n, 3)), angle = R.angleObtusOuAigu(alea, 60, 20, 110, 20)(), l = alea.lettres(2);
          const q = { O: O, cap: Math.round(R.cap(O, A)), oa: Math.round(R.dist(O, A) / U * 10), angle: angle, sens: R.sens(alea), nomO: l[0], nomA: l[1], compas: numero > 5, depart: alea.signe() * alea.entier(30, 40) };
          if (angle > 100) q.depart = Math.abs(q.depart) * (q.sens === 'direct' ? 1 : -1); // le curseur ne part pas trop loin
          const P = R.pol(O, q.oa / 10 * U, q.cap + (q.sens === 'direct' ? -angle : angle));
          if (P[0] < 165 || P[0] > 680 || P[1] < 45 || P[1] > 375) continue;
          return q;
        }
      },
      bon: function (q) { return q.sens === 'direct' ? q.angle : -q.angle; },
      verifier: function (q, r) {
        if (!r || !r.a) return 'vide';
        const a = Number(r.a), mm = Math.round(Number(r.l) * 10), longueur = Math.abs(mm - q.oa) <= (q.compas ? 1 : 0), b = exo.bon(q);
        return a === b ? (longueur ? 'juste' : 'distance') : a === -b && longueur ? 'sens' : longueur ? 'angle' : 'faux';
      },
      solution: function (q) { const s = { a: String(exo.bon(q)), l: String(q.oa / 10) }; if (q.compas) s.c = s.l; return s; },
      explication: function (q) {
        const O = q.nomO, A = q.nomA, p = function (t) { return MEP.html('p', {}, t); };
        return [MEP.html('p', {}, ['L’angle ', MEP.chapeau(A + O + A + '’'), ' mesure ' + q.angle + '°, dans le sens ' + q.sens + ' : ' + R.montre(q.sens) + '.']), p(O + A + '’ = ' + O + A + (q.compas ? ' : le cercle de centre ' + O + ' qui passe par ' + A + ' passe aussi par ' + A + '’.' : ' = ' + cm(q.oa) + '.'))];
      },
      consigne: function (q) {
        const O = q.nomO, A = q.nomA, fin = ', image de ' + A + ' par ' + R.rotation(q) + ', dans le sens ' + q.sens + '.';
        return [MEP.html('p', {}, (q.compas ? 'Fais tourner la demi-droite autour du point ' + O + ' et sers-toi du compas pour placer le point ' : 'Fais tourner la demi-droite autour du point ' + O + ' et fais glisser le point ' + A + '’ sur elle. Place le point ') + A + '’' + fin)];
      },
      saisie: function (q) {
        const g = { a: { nom: 'Angle (− : sens indirect)', min: -179, max: 180, pas: 1, initial: q.depart, unite: '°' }, l: { nom: 'Longueur ' + q.nomO + q.nomA + '’', min: 1, max: 7.5, pas: .1, initial: Math.round(q.oa * .6) / 10, unite: 'cm' } };
        if (q.compas) g.c = { nom: 'Écartement du compas (pointe en ' + q.nomO + ')', min: 1, max: 7.5, pas: .1, initial: 1.5, unite: 'cm' };
        return { type: 'figure-dynamique:reglage', grandeurs: g, dessin: dessin(q), titre: 'Demi-droite tournante et point mobile' };
      },
      figure: function (q, zone, champ) { zone.append(champ('reglage')); },
      aide: function (zone) { R.aideSens(zone); R.aidePoint(zone, 55); R.puces(zone, ['Règle d’abord l’angle, puis la longueur. Avec le compas : ouvre-le jusqu’au point de départ, puis place l’image sur le cercle en pointillés.']); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
