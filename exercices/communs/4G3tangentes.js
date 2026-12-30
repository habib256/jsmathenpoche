/*
 * exercices/communs/4G3tangentes.js — tangentes à un cercle : tirages et étapes (chapitre 4G3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const Q = MEP.q3 = MEP.q3 || {};
  const G = MEP.g3 = MEP.g3 || {};

  // Cercle donné (en trait plein) : centre O et rayon.
  Q.cercleDonne = function (c, r) { return { type: 'cercle', centre: c, rayon: r }; };
  // Perpendiculaire à la droite qui passe par a dans la direction cap, au compas, passant par a.
  Q.etapesPerp = function (a, cap, texte) {
    const u = MEP.polaire(a[0], a[1], 60, cap), v = MEP.polaire(a[0], a[1], 60, cap + 180), k = [MEP.polaire(a[0], a[1], 66, cap - 90), MEP.polaire(a[0], a[1], 66, cap + 90)];
    return [{ texte: texte + ' : pointe en ce point, deux arcs de même rayon coupent la droite de chaque côté.', instruments: { compas: G.compas(a, u) }, objets: [G.arc(a, u, 10), G.arc(a, v, 10)] },
      { texte: 'On écarte un peu plus le compas. Pointe sur l’un de ces deux croisements, on trace deux arcs.', instruments: { compas: G.compas(u, k[0]) }, objets: [G.arc(u, k[0]), G.arc(u, k[1])] },
      { texte: 'Même écartement, pointe sur l’autre croisement.', instruments: { compas: G.compas(v, k[0]) }, objets: [G.arc(v, k[0]), G.arc(v, k[1])] },
      { texte: 'La perpendiculaire passe par les croisements des arcs.', objets: [G.droite(k[0], k[1])] }];
  };
  // Cercle de centre O et point A dessus, avec de la place pour prolonger [OA) (questions sur la tangente en A).
  Q.tirerTangente = function (alea, numero) {
    for (;;) {
      const q = { genre: 'tangente', O: [360 + alea.entier(-90, 90), 210 + alea.entier(-30, 30)], r: alea.entier(24, 36) * 3, cap: alea.entier(0, 359), n: { A: alea.un('ABCDEFGKLMN'.split('')) }, prolonge: numero < 3 };
      q.A = Q.polaire(q.O, q.r, q.cap);
      if (Math.abs(q.cap % 90 - 45) < 38 && Q.tient({ c: q.O, r: q.r }, 12) && G.dedans([Q.polaire(q.O, q.r + 80, q.cap), Q.polaire(q.A, 90, q.cap + 90), Q.polaire(q.A, 90, q.cap - 90)], 24)) return q;
    }
  };
  Q.tangente = function (equerre) {
    return {
      consigne: function (q) { return 'Trace ' + (equerre ? '' : 'au compas ') + 'la tangente en ' + q.n.A + ' au cercle de centre O. ' + Q.SEULE; },
      plan: function (q) {
        const o = [Q.cercleDonne(q.O, q.r)].concat(q.prolonge ? [{ type: 'demi-droite', a: q.O, b: q.A }] : []);
        return { outils: equerre ? ['crayon', 'gomme', 'regle', 'equerre'] : ['crayon', 'gomme', 'compas'], modes: ['droite'],
          objets: o.concat(Q.point(q.O, 'O', q.A), { type: 'point', p: q.A, nom: q.n.A, lettre: Q.polaire([0, 0], 24, q.cap + 45) }) };
      },
      cible: function (q) { return { droites: [[q.A, Q.polaire(q.A, 100, q.cap + 90)]] }; },
      verifier: function (q, r) {
        const code = Q.juger(r, { droites: [[q.A, Q.polaire(q.A, 100, q.cap + 90)]] });
        if (code !== 'faux') return code;
        const t = r.objets.filter(function (o) { return o.type === 'droite'; }).pop();
        return MEP.geo.passePar(t, q.A, 5) ? 'perp' : 'point';
      },
      etapes: function (q) {
        const T = Q.polaire(q.A, 100, q.cap + 90), n = q.n.A, d = q.prolonge ? [] : [{ texte: 'On trace la droite (O' + n + ').', objets: [G.droite(q.O, q.A)] }];
        if (equerre) return [{ texte: 'La tangente en ' + n + ' est perpendiculaire au rayon [O' + n + '] : le coin de l’équerre se pose en ' + n + ', un côté le long de [O' + n + '].', instruments: { equerre: G.equerre(q.A, q.O, T) }, objets: [G.droite(q.A, T, 'equerre')] }];
        return d.concat(Q.etapesPerp(q.A, q.cap, 'On construit la perpendiculaire à (O' + n + ') passant par ' + n));
      },
      explication: function (q) { return 'La tangente en ' + q.n.A + ' au cercle est la perpendiculaire au rayon [O' + q.n.A + '] passant par ' + q.n.A + '.'; }
    };
  };
  Q.messagesTangente = { perp: 'Faux ! Ta droite n’est pas perpendiculaire au rayon.', point: function (q) { return 'Faux ! Ta droite ne passe pas par ' + q.n.A + '.'; } };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
