/*
 * 4G1s5ex3.js — « Constructions de racines carrées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'instruments', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g3 = MEP.g3, g = MEP.g41, O = [430, 300], U = 90, TOL = 3; // 1 u.l. = 90 unités de la feuille
    const P = [O]; // P[k] est à la distance √k de O ; chaque triangle O P[k] P[k+1] est rectangle en P[k]
    for (let k = 1, a = 0; k < 7; k++) { if (k > 1) a -= Math.acos(Math.sqrt((k - 1) / k)) * 180 / Math.PI; const l = U * Math.sqrt(k), t = a * Math.PI / 180; P.push([O[0] + l * Math.cos(t), O[1] + l * Math.sin(t)].map(function (v) { return Math.round(v * 100) / 100; })); }
    const racine2 = function (n) { return '√' + n; }, traits = function (r) { return r.objets.filter(function (o) { return o.type === 'segment'; }); };
    const mesure = function (o, l) { return Math.abs(g3.distance(o.a, o.b) - l) <= TOL; };
    const exo = g3.construire({
      id: '4G1s5ex3',
      titre: 'Constructions de racines carrées',
      modules: g.PLAN,
      remarques: { vide: 'Il faut tracer un segment !', trop: 'Tu ne peux tracer que deux segments ! La gomme peut en effacer.' },
      messages: {
        unite: 'Faux ! Ton segment mesure 1 u.l. : utilise-le pour construire un nouveau triangle rectangle.',
        deja: 'Faux ! Ce segment a la même longueur qu’une hypoténuse déjà tracée.',
        faux: function (q) { return 'Faux ! Aucun de tes segments ne mesure ' + racine2(q.n + 1) + ' u.l.'; }
      },
      tirer: function (numero) { return { n: numero }; },
      verifier: function (q, r) {
        const l = r && r.gestes ? traits(r) : [];
        if (!l.length) return 'vide';
        if (l.length > 2) return 'trop';
        if (l.some(function (o) { return mesure(o, U * Math.sqrt(q.n + 1)); })) return 'juste';
        for (let k = 2; k <= q.n; k++) if (l.some(function (o) { return mesure(o, U * Math.sqrt(k)); })) return 'deja';
        return l.some(function (o) { return mesure(o, U); }) ? 'unite' : 'faux';
      },
      donnees: function (q) {
        const l = [g3.seg(O, P[1]), g3.seg(P[1], P[2])];
        for (let k = 2; k <= q.n; k++) { l.push(g3.seg(O, P[k])); if (k > 2) l.push(g3.seg(P[k - 1], P[k])); }
        return l;
      },
      plan: function (q) { return { outils: ['crayon', 'gomme', 'equerre', 'compas'], modes: ['segment'], objets: exo.donnees(q) }; },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, exo.plan(q)), f = { points: {}, droits: [], marques: { ab: 1, bc: 1 } }, textes = [[[O[0] + U / 2, O[1] + 24], '1 u.l.']], nom = function (k) { return 'abcdefgh'[k]; };
        P.forEach(function (p, k) { f.points[nom(k)] = p; });
        for (let k = 1; k < Math.max(q.n, 2); k++) { f.droits.push('a' + nom(k) + nom(k + 1)); f.marques[nom(k) + nom(k + 1)] = 1; }
        for (let k = 2; k <= q.n; k++) { // √k, dans le triangle, le long de son hypoténuse
          const c = MEP.direction(O, P[k]), m = MEP.polaire(O[0], O[1], U * Math.sqrt(k) * 0.62, c);
          textes.push([MEP.polaire(m[0], m[1], 16, c + 90), racine2(k)]);
        }
        g.coder(zone, f, textes);
        return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      etapes: function (q) {
        const n = q.n, a = P[n], b = P[n + 1], fin = function (p) { return 'Ce segment mesure ' + racine2(p) + ' u.l.'; };
        if (n === 1) return [{ texte: 'On trace l’hypoténuse du triangle rectangle. ' + fin(2), objets: [g3.seg(O, P[2])] }];
        return [{ texte: 'On pose l’équerre au bout de l’hypoténuse de longueur ' + racine2(n) + ' u.l. pour tracer un angle droit.', instruments: { equerre: g3.equerre(a, O, b) } },
          { texte: 'On prend 1 u.l. au compas et on la reporte le long de l’équerre.', instruments: { equerre: g3.equerre(a, O, b), compas: g3.compas(a, b, U) }, objets: [g3.arc(a, b)] },
          { texte: 'On trace le côté de 1 u.l.', objets: [g3.seg(a, b, 'equerre')] },
          { texte: 'On trace l’hypoténuse du nouveau triangle rectangle. ' + fin(n + 1), objets: [g3.seg(O, b)] }];
      },
      explication: function (q) { return 'D’après le théorème de Pythagore, dans un triangle rectangle dont les côtés de l’angle droit mesurent ' + (q.n > 1 ? racine2(q.n) : '1') + ' u.l. et 1 u.l., le carré de l’hypoténuse est ' + (q.n > 1 ? '(' + racine2(q.n) + ')²' : '1²') + ' + 1² = ' + (q.n + 1) + '. L’hypoténuse mesure donc ' + racine2(q.n + 1) + ' u.l.'; },
      consigne: function (q) { return ['À partir de la figure, trace un segment de longueur ' + racine2(q.n + 1) + ' u.l. (unités de longueur).'].concat(q.n > 1 ? 'Attention, tu ne peux tracer que deux segments !' : []).map(function (t) { return MEP.html('p', {}, t); }); },
      aide: function (zone) {
        [ 'Utilise l’hypoténuse d’un triangle rectangle bien choisi !', 'Exemple : si les côtés de l’angle droit mesurent 3 u.l. et 1 u.l., le carré de l’hypoténuse est 9 + 1 = 10. L’hypoténuse mesure √10 u.l.',
          'L’équerre trace un angle droit ; le compas reporte la longueur 1 u.l.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
