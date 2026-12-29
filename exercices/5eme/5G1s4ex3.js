/*
 * 5G1s4ex3.js — « Utilisation du parallélisme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/5G1', 'exercices/communs/5G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc, g5 = MEP.g5;
    return gc.unPoint({
      id: '5G1s4ex3',
      titre: 'Utilisation du parallélisme',
      questions: 5,
      messages: Object.assign({}, gc.MESSAGES, {
        precision: 'Presque ! Ton point n’est pas assez précis.',
        droite: function (q) { return 'Ton point est bien sur la droite (d’), mais il n’est pas aligné avec ' + q.noms[0] + ' et ' + q.noms[1] + ' !'; },
        distance: function (q) { return 'Ton point est bien aligné avec ' + q.noms[0] + ' et ' + q.noms[1] + ', mais il n’est pas sur la droite (d’) !'; }
      }),
      // (d) passe par le point donné, (d') par son symétrique : ni graduations ni compas.
      tirer: function (numero, alea) {
        const geo = MEP.geo;
        for (;;) {
          const q = gc.tirerSymetrique(alea, 'requerre', 90, 201, false), c = alea.entier(0, 179), e = Math.abs(geo.ecartAngle(c, geo.cap(q.A, q.S), 180));
          if (e < 40 || Math.abs(geo.ecartAngle(c, 0, 90)) < 5) continue;
          q.d = [q.A, gc.autour(q.A, 100, c)];
          q.d2 = q.d.map(function (p) { return gc.image(p, q.O); });
          q.outils = gc.OUTILS.requerre;
          return q;
        }
      },
      erreur: function (p, q) { const e = gc.erreur(p, q, gc.TOL); return (e === 'faux' || e === 'aligne') && g5.loin(p, { a: q.d2[0], b: q.d2[1] }) <= gc.TOL ? 'droite' : e; },
      consigne: function (q) { return [MEP.html('p', {}, 'Sachant que les droites (d) et (d’) sont symétriques par rapport au point ' + q.noms[1] + ', place l’image ' + q.noms[2] + ' du point ' + q.noms[0] + ' dans cette symétrie centrale.'), MEP.html('p', {}, 'La règle-équerre n’a pas de graduations et tu n’as pas de compas.')]; },
      explication: function (q) { const n = q.noms; return n[2] + ' est à la fois sur la droite (d’) et sur la droite (' + n[0] + n[1] + ') : il est à l’intersection de ces deux droites.'; },
      objets: function (q) {
        const geo = MEP.geo, visible = function (d) { // le nom de la droite se place vers le milieu de sa partie visible
          const e = g5.bouts({ a: d[0], b: d[1] }, 720, 420), m = geo.milieu(e[0], e[1]);
          return { a: g5.arrondi(m), b: gc.autour(m, 100, geo.cap(d[0], d[1])) };
        };
        const donnees = [q.d, q.d2].map(function (d, i) { return Object.assign(visible(d), { nom: i ? '(d’)' : '(d)' }); });
        const n = g5.noms({ points: q.donnes, droites: donnees, traits: [], reserves: [q.S, [q.S[0] + 12, q.S[1] - 14]] });
        return [q.d, q.d2].map(function (d, i) { const m = geo.milieu(d[0], d[1]); return { type: 'droite', a: d[0], b: d[1], nom: donnees[i].nom, lettre: g5.arrondi([n.droites[i][0] - m[0], n.droites[i][1] - m[1]]) }; })
          .concat(q.donnes.map(function (p, i) { return { type: 'point', p: p.p, nom: p.nom, lettre: g5.arrondi([n.points[i][0] - p.p[0], n.points[i][1] - p.p[1]]) }; }));
      },
      etapes: function (q) {
        const n = q.noms;
        return [{ texte: n[0] + ' est sur (d), donc son symétrique ' + n[2] + ' est sur (d’).', cacher: ['requerre'] },
          { texte: n[0] + ', ' + n[1] + ' et ' + n[2] + ' sont alignés : on trace la droite (' + n[0] + n[1] + ').', objets: [{ type: 'droite', a: q.A, b: q.O }] },
          { texte: n[2] + ' est à l’intersection des droites (d’) et (' + n[0] + n[1] + ').', objets: [{ type: 'point', p: q.S, nom: n[2] }] }];
      },
      aide: function (zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 440 180', 'class': 'schema', role: 'img', 'aria-label': 'Deux droites parallèles (r) et (r’), symétriques par rapport au point K, et un point E sur (r)' }, zone);
        MEP.trait([20, 80], [250, 20], svg); MEP.trait([190, 160], [420, 100], svg);
        [[[135, 50], 'E', 0, -20], [[220, 90], 'K', 14, -16]].forEach(function (p) { MEP.croix(p[0][0], p[0][1], svg); MEP.lettre(p[0][0] + p[2], p[0][1] + p[3], p[1], svg); });
        MEP.lettre(32, 58, '(r)', svg); MEP.lettre(404, 84, '(r’)', svg);
        g5.puces(zone, ['Ici, (r) et (r’) sont symétriques par rapport au point K. Le point E est sur (r).', 'Quand un point est sur une droite, son symétrique est sur la droite symétrique.', 'Un point, son symétrique et le centre sont toujours alignés.', 'Avec ces deux renseignements, tu peux trouver le symétrique de E sans rien mesurer.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
