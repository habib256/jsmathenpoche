/*
 * 2G5s1ex3.js — « Angle, sens »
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
    const cap = function (q) { return MEP.direction(q.O, q.X); };
    const but = function (q) { return cap(q) - q.sens * q.angle; }; // y vers le bas : le sens direct fait diminuer la direction
    const pose = function (q) { return { x: q.O[0], y: q.O[1], rotation: MEP.normaliser(cap(q) + (q.sens > 0 ? 0 : 180)) }; };
    const exo = R.exercice({
      id: '2G5s1ex3',
      titre: 'Angle, sens',
      modules: R.MODULES.concat('instruments'), styles: ['instruments', 'transformations'],
      tirer: function (numero, alea, partie) {
        if (!partie.ordre) { const m = function (l) { return alea.melange(l); }; partie.ordre = m([1, 2]).concat(m([3, 4]), alea.un([5, 6])); }
        const t = partie.ordre[numero - 1];
        return R.jusque(function () {
          const e = function (a, n) { return a + alea.entier(0, n - 1); }, haut = t < 3, O = haut ? [t === 1 ? e(270, 60) : 500 - e(0, 40), e(260, 50)] : [e(360, 60), e(190, 30)], gauche = t === 2 || t === 4 || t === 5;
          const X = haut ? [O[0] + (gauche ? -1 : 1) * e(100, 100), e(240, 90)] : [O[0] + (gauche ? -1 : 1) * e(50, 50), e(260, 90)];
          return Math.abs(X[1] - O[1]) >= 10 && { numero: numero, O: O, X: X, sens: t === 1 || t === 3 || t === 5 ? 1 : -1, angle: alea.entier(0, 1) ? e(30, 50) : e(100, 50) };
        });
      },
      toujoursExpliquer: true,
      pose: pose, but: but,
      page: function (q) {
        return { texte: ['Trace la demi-droite [Oy) telle que ^xOy^ = ' + q.angle + '°, dans le sens indiqué par la flèche.', 'Seule la dernière demi-droite tracée compte.'], exp: 'Le sens de la flèche est le ' + (q.sens > 0 ? 'sens contraire des aiguilles d’une montre. On parle parfois de sens direct ou de sens positif (+).' : 'sens des aiguilles d’une montre. On parle parfois de sens indirect ou de sens négatif (−).') };
      },
      saisie: [],
      verifier: function (q, plan) {
        const l = plan && plan.gestes ? plan.objets.filter(function (o) { return o.type === 'demi-droite'; }) : [], d = l[l.length - 1];
        if (!d) return 'vide';
        if (R.distance(d.a, q.O) > 5) return 'origine';
        const c = MEP.direction(d.a, d.b), ecart = function (v) { return Math.abs(((c - v) % 360 + 540) % 360 - 180); };
        return ecart(but(q)) <= 3 ? 'juste' : ecart(cap(q) + q.sens * q.angle) <= 3 ? 'sens' : ecart(cap(q) - q.sens * (180 - q.angle)) <= 3 ? 'ligne' : 'faux';
      },
      fautes: function () { return []; }, solution: function () { return undefined; }, autresJustes: function () { return []; }, exemples: function () { return []; },
      etapes: function (q) {
        return [{ texte: 'Le centre du rapporteur est en O, un zéro sur [Ox). On compte ' + q.angle + '° dans le sens de la flèche et on trace [Oy).', instruments: { rapporteur: pose(q) }, objets: [{ type: 'demi-droite', a: q.O, b: MEP.geo.polaire(q.O, 110, but(q)), nom: 'y' }], garder: true }];
      },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'rapporteur'], modes: ['demi-droite'], objets: [{ type: 'demi-droite', a: q.O, b: q.X }, { type: 'point', p: q.O, nom: 'O' }] });
        const loupe = zone.querySelector('.plan-loupe'), g = MEP.svg('g', { 'pointer-events': 'none' });
        R.fleche(g, q.sens, cap(q) - q.sens * 22, { centre: q.O, rayon: 58, ouverture: 44 });
        const x = MEP.polaire(q.O[0], q.O[1], 105, cap(q)), y = MEP.polaire(x[0], x[1], 20, cap(q) + q.sens * 90);
    MEP.svg('text', { 'class': 'lettre tr-nom', x: y[0].toFixed(1), y: (y[1] + 7).toFixed(1), 'text-anchor': 'middle' }, g, 'x');
    loupe.parentNode.insertBefore(g, loupe);
        return { lire: function () { return plan.lire(); }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      remarques: { vide: 'Il faut tracer une demi-droite !' },
      messages: { origine: 'La demi-droite doit partir du point O !', sens: 'Tu n’as pas tourné dans le sens de la flèche !', ligne: 'Tu n’as pas suivi la bonne graduation : pars du zéro placé sur [Ox) !', faux: 'Faux !' },
      aide: function (zone) {
        R.voirAngle(zone, 'Angle de 55° entre deux demi-droites, dans le sens direct', 55, 1, ['u', 'v']);
        R.puces(zone, ['Pose le centre du rapporteur sur l’origine des demi-droites, un zéro sur la demi-droite déjà tracée.', 'Pars de ce zéro et suis la même graduation, dans le sens de la flèche.', 'Un angle aigu mesure moins de 90° ; un angle obtus mesure plus de 90°.']);
        R.aideSens(zone);
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
