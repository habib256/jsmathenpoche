/*
 * 4G3s4ex4.js — « Centre d’un cercle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas', 'exercices/communs/4G3tangentes'];

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s4ex4',
      titre: 'Centre d’un cercle',
      questions: 5,
      modules: Q.modules.concat('exercices/communs/4G3tangentes'),
      messages: { perp: 'Faux ! O doit être sur la perpendiculaire à la tangente qui passe par le point de contact.', faux: 'Faux ! O n’est pas à égale distance des points du cercle.' },
      remarques: { absent: 'Il faut placer le point O ! Marque-le avec le crayon, en mode « Point ».' },
      tirer: function (numero, alea) {
        for (;;) {
          const O = [360 + alea.entier(-80, 80), 210 + alea.entier(-20, 20)], r = alea.entier(26, 38) * 3, c = alea.entier(0, 359), e = alea.entier(65, 130), n = Q.nommer('AB', Q.noms(alea, 2)), deux = numero < 4;
          const pts = [Q.polaire(O, r, c)].concat(deux ? [Q.polaire(O, r, c + e)] : []);
          if (Math.abs(c % 90 - 45) < 40 && Math.abs((c + e) % 90 - 45) < 40 && Q.tient({ c: O, r: r }, 12) && pts.every(function (p, i) { const d = c + i * e; return G.dedans([Q.polaire(p, 75, d + 90), Q.polaire(p, 75, d - 90), Q.polaire(p, 72, d)], 14); })) return { genre: 'centre', O: O, r: r, caps: deux ? [c, c + e] : [c], pts: pts, n: n };
        }
      },
      genres: {
        centre: {
          vide: 'Il faut placer le point O !',
          consigne: function (q) { return (q.pts.length > 1 ? 'Les deux droites sont tangentes au cercle, en ' + q.n.A + ' et en ' + q.n.B : 'La droite est tangente au cercle en ' + q.n.A) + '. Construis le centre du cercle et marque-le : c’est le point O.'; },
          plan: function (q) {
            return { modes: ['droite', 'point'], noms: ['O'], objets: [Q.cercleDonne(q.O, q.r)].concat(q.pts.map(function (p, i) { return G.droite(p, Q.polaire(p, 100, q.caps[i] + 90)); }), q.pts.map(function (p, i) { return { type: 'point', p: p, nom: q.n['AB'[i]], lettre: Q.polaire([0, 0], 24, q.caps[i] + 25) }; })) };
          },
          verifier: function (q, r) {
            if (!r.gestes) return 'vide';
            const o = G.place(r, 'O');
            if (!o) return 'absent';
            if (G.distance(o, q.O) <= 5) return 'juste';
            return q.pts.some(function (p) { return Q.ecart(o, p, q.O) > 5; }) ? 'perp' : 'faux';
          },
          point: function (q) { return q.O; },
          etapes: function (q) {
            const p = q.pts, n = q.n, l = Q.etapesPerp(p[0], q.caps[0] + 90, 'On construit la perpendiculaire à la tangente en ' + n.A);
            if (p.length > 1) return l.concat(Q.etapesPerp(p[1], q.caps[1] + 90, 'On construit la perpendiculaire à la tangente en ' + n.B), { texte: 'Le centre O est à l’intersection de ces deux perpendiculaires.', objets: [Q.point(q.O, 'O')] });
            const F = Q.polaire(q.O, q.r, q.caps[0] + 180);
            return l.concat(Q.etapesMediatrice(p[0], F, 'Cette perpendiculaire recoupe le cercle : on obtient un diamètre. On construit sa médiatrice', 55), { texte: 'Le centre O est le milieu de ce diamètre.', objets: [Q.point(q.O, 'O')] });
          },
          explication: function (q) { return 'Une tangente est perpendiculaire au rayon qui passe par le point de contact : le centre est donc sur ' + (q.pts.length > 1 ? 'ces deux perpendiculaires.' : 'cette perpendiculaire.'); }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.tangente(), 'La tangente au cercle en T est perpendiculaire au rayon [OT]. Le centre O est donc sur la perpendiculaire à la tangente qui passe par T.',
          ['Avec deux tangentes : les deux perpendiculaires se coupent au centre.', 'Avec une seule tangente : la perpendiculaire recoupe le cercle. Elle porte un diamètre, et le centre en est le milieu.', 'Pour trouver un milieu au compas, trace la médiatrice : elle passe aussi par le centre.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
