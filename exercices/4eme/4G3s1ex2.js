/*
 * 4G3s1ex2.js — « Bissectrice au compas »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas'];

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s1ex2',
      titre: 'Bissectrice au compas',
      questions: 5,
      codes: [],
      messages: { sommet: 'Faux ! La bissectrice passe par le sommet de l’angle.', autre: 'Faux ! Cette droite partage l’autre angle, celui qui n’est pas marqué.' },
      preparer: function (alea) { return alea.melange(['aigu', 'aigu', 'aigu', 'obtus', 'obtus']); },
      tirer: function (numero, alea, partie) {
        const demi = (partie.serie[numero - 1] === 'aigu' ? alea.entier(38, 84) : alea.entier(98, 132)) / 2;
        return { genre: 'angle', demi: demi, cap: alea.entier(0, 359), s: [360 + alea.entier(-40, 40), 210 + alea.entier(-20, 20)] };
      },
      genres: {
        angle: {
          consigne: function () { return 'Trace la bissectrice de l’angle marqué. ' + Q.SEULE; },
          plan: function (q) {
            const c = [q.cap + q.demi, q.cap - q.demi].map(function (d) { return Q.polaire(q.s, 150, d); });
            return { objets: [G.droite(q.s, c[0]), G.droite(q.s, c[1]), Q.arcAngle(q.s, c[0], c[1], 32), Q.arcAngle(q.s, c[0], c[1], 27)] };
          },
          cible: function (q) { return { droites: [[q.s, Q.polaire(q.s, 150, q.cap)]] }; },
          verifier: function (q, r) {
            const code = Q.juger(r, { droites: [[q.s, Q.polaire(q.s, 150, q.cap)]] }), geo = MEP.geo;
            if (code !== 'faux') return code;
            const t = r.objets.filter(function (o) { return o.type === 'droite'; }).pop();
            return !geo.passePar(t, q.s, 6) ? 'sommet' : Math.abs(geo.ecartAngle(geo.cap(t.a, t.b), q.cap + 90, 180)) < 3 ? 'autre' : 'faux';
          },
          etapes: function (q) { return Q.etapesBissectrice(q.s, Q.polaire(q.s, 150, q.cap + q.demi), Q.polaire(q.s, 150, q.cap - q.demi), 'Bissectrice', 'droite', 100); },
          explication: function (q) { return 'L’angle marqué mesure ' + 2 * q.demi + '°. Sa bissectrice le partage en deux angles de ' + String(q.demi).replace('.', ',') + '°.'; }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.bissectrice(), 'La bissectrice d’un angle est la droite qui le partage en deux angles de même mesure.',
          ['Pointe sur le sommet S : un arc coupe les deux côtés en I et en J.', 'Pointe en I, puis en J, avec le même écartement : les deux arcs se croisent.', 'Trace la droite qui passe par S et par ce croisement.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
