/*
 * 6G5s4ex4.js — « Conservation du parallélisme et de la perpendicularité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G2figures', 'exercices/communs/6G2tracer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5, g2 = MEP.g2;
    const exo = {
      id: '6G5s4ex4',
      titre: 'Conservation du parallélisme et de la perpendicularité',
      questions: 5,
      modules: ['figures', 'exercices/communs/6G5', 'exercices/communs/6G2figures', 'exercices/communs/6G2tracer', 'instruments'],
      remarques: {
        vide: function (q) { return 'Il faut tracer l’image de la droite ' + q.droite + ' !'; }, aucune: function (q) { return 'Il faut tracer l’image de la droite ' + q.droite + ' !'; },
        trop: 'Tu as tracé trop de droites : efface celles qui ne servent pas !'
      },
      messages: {
        point: function (q) { return 'Ta droite a la bonne direction, mais elle ne passe pas par le point ' + q.demandes[0].point + ' !'; },
        confusion: 'Tu confonds parallèle et perpendiculaire !',
        faux: 'Faux !'
      },
      // Q1 : axe vertical, Q2 : horizontal, Q5 : oblique, avec deux droites parallèles ; Q3-4 : axe oblique, deux droites perpendiculaires.
      tirer: function (numero, alea) {
        const geo = MEP.geo, perp = numero === 3 || numero === 4;
        for (;;) {
          const m = [alea.entier(300, 420), alea.entier(180, 240)], cap = numero === 1 ? 90 : numero === 2 ? 0 : alea.un([alea.entier(30, 65), alea.entier(115, 150)]);
          const axe = { a: m, b: g5.arrondi(geo.polaire(m, 100, cap)) }, axes = [axe];
          if (numero === 5) { const x = m[0] + 30 * alea.signe(); axes.unshift({ a: [x, 0], b: [x, 100] }); }
          const A = [alea.entier(60, 660), alea.entier(55, 365)], c = alea.entier(0, 179), B = g5.arrondi(geo.polaire(A, alea.entier(90, 170), c));
          const P = perp ? B : g5.arrondi(geo.polaire(A, alea.entier(50, 110), c + 90 * alea.signe())), sens = perp ? c + 90 : c; // la deuxième droite passe par P
          const donnee = { a: P, b: g5.arrondi(geo.polaire(P, 100, sens)) }, image = { a: g5.arrondi(g5.sym(donnee.a, axe)), b: g5.arrondi(g5.sym(donnee.b, axe)) };
          const A1 = g5.arrondi(g5.sym(A, axe)), B1 = g5.arrondi(g5.sym(B, axe)), pied = geo.projete(A1, image.a, image.b);
          const ecart = Math.abs(geo.ecartAngle(c, cap, 180));
          if (![A, B, A1, B1, pied, P].every(function (p) { return g5.dedans(p, 50); }) || ecart < 20 || ecart > 70) continue;
          if (g5.loin(A, axe) < 45 || g5.loin(B, axe) < 20 || !g5.ecartes([A, B, A1, B1], 45) || geo.distance(A1, pied) > 180) continue;
          if (numero === 5 && [A, B, A1].some(function (p) { return g5.loin(p, axes[0]) < 18; })) continue;
          if (Math.abs(geo.ecartAngle(c, 7, 180)) < 6 || Math.abs(geo.ecartAngle(2 * cap - c, 7, 180)) < 6) continue;
          const l = alea.lettres(3), ab = '(' + l[0] + l[1] + ')';
          axes.forEach(function (d, i) { d.nom = g5.AXES[i]; });
          donnee.nom = '(m)'; image.nom = '(m’)';
          const droites = axes.concat([donnee, image]), lignes = droites.concat([{ a: A, b: B }]);
          const n = g5.noms({ points: [{ p: A, nom: l[0] }, { p: B, nom: l[1] }, { p: A1, nom: l[2] }], droites: droites, traits: [g5.bouts({ a: A, b: B }, 720, 420)] });
          const coin = perp ? [geo.polaire(B, 13, c + 180), geo.polaire(geo.polaire(B, 13, c + 180), 13, sens), geo.polaire(B, 13, sens)].map(g5.arrondi) : null;
          return {
            perp: perp, droite: ab, axe: axe.nom, noms: l, cote: g5.loin(A, axe), image: { a: A1, b: B1 }, outils: ['crayon', 'gomme', 'equerre', 'requerre'],
            lignes: lignes.map(function (d) { return [d.a, d.b]; }),
            objets: droites.map(function (d, i) { const k = geo.milieu(d.a, d.b); return { type: 'droite', a: d.a, b: d.b, nom: d.nom, lettre: g5.arrondi([n.droites[i][0] - k[0], n.droites[i][1] - k[1]]) }; })
              .concat([{ type: 'droite', a: A, b: B }], coin ? [{ type: 'libre', points: coin }] : [], [A, B, A1].map(function (p, i) { return { type: 'point', p: p, nom: l[i], lettre: g5.arrondi([n.points[i][0] - p[0], n.points[i][1] - p[1]]) }; })),
            demandes: [{ rel: perp ? 'perp' : 'par', P: A1, a: image.a, b: image.b, point: l[2], droite: '(m’)' }]
          };
        }
      },
      consigne: function (q) {
        const p = MEP.html;
        return [p('p', {}, 'Codage : ' + q.droite + (q.perp ? ' ⊥ (m), ces deux droites sont perpendiculaires.' : ' // (m), ces deux droites sont parallèles.') + ' La droite (m’) est la symétrique de (m) par rapport à l’axe ' + q.axe + '.'),
          p('p', {}, q.noms[2] + ' est le symétrique de ' + q.noms[0] + ' par rapport à l’axe ' + q.axe + '. À l’aide du codage, trace le symétrique de la droite ' + q.droite + ' par rapport à l’axe ' + q.axe + '.')];
      },
      explication: function (q) {
        return q.droite + ' et (m) sont ' + (q.perp ? 'perpendiculaires' : 'parallèles') + ', donc leurs symétriques le sont aussi : on trace la ' + (q.perp ? 'perpendiculaire' : 'parallèle') + ' à (m’) qui passe par ' + q.noms[2] + '.';
      },
      aide: function (zone) {
        const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 460 170', 'class': 'schema', role: 'img', 'aria-label': 'Deux droites perpendiculaires et leurs symétriques, elles aussi perpendiculaires' }, zone);
        const axe = { a: [230, 0], b: [230, 170] }, s = function (p) { return g5.sym(p, axe); };
        MEP.trait([230, 5], [230, 165], svg).setAttribute('style', 'stroke-dasharray:14 5 3 5');
        MEP.lettre(246, 18, '(n)', svg);
        const c = [110, 90], dir = 20;
        [function (p) { return p; }, s].forEach(function (f, i) {
          [dir, dir + 90].forEach(function (d) { MEP.trait(f(MEP.polaire(c[0], c[1], -80, d)), f(MEP.polaire(c[0], c[1], 80, d)), svg); });
          const u = MEP.polaire(c[0], c[1], 12, dir), v = MEP.polaire(u[0], u[1], 12, dir + 90), w = MEP.polaire(c[0], c[1], 12, dir + 90);
          MEP.svg('path', { 'class': 'arc', d: 'M' + [u, v, w].map(function (p) { return f(p).join(' '); }).join('L') }, svg);
          const e = f([28, 42]), k = f([62, 150]);
          MEP.lettre(e[0], e[1], i ? '(r’)' : '(r)', svg);
          MEP.lettre(k[0], k[1], i ? '(s’)' : '(s)', svg);
        });
        zone.append(h('ul', {}, ['Si deux droites sont perpendiculaires, leurs symétriques par rapport à un axe sont perpendiculaires.', 'Si deux droites sont parallèles, leurs symétriques par rapport à un axe sont parallèles.', 'La droite que tu cherches passe par le symétrique du point. Regarde le codage pour savoir comment elle est placée par rapport à (m’).'].map(function (t) { return h('li', {}, t); })));
      }
    };
    return Object.assign(exo, g2.exerciceTracer('libre', exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
