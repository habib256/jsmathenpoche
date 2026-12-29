/*
 * 5G1s5ex4.js — « Placer le centre »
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
    const exo = gc.unPoint({
      id: '5G1s5ex4',
      titre: 'Placer le centre',
      messages: {
        precision: 'Presque ! Ton point n’est pas assez précis.',
        longueur: 'Ton point est bien sur un segment qui joint deux points symétriques, mais il n’est pas en son milieu !', faux: 'Faux !'
      },
      // Un quadrilatère et son symétrique. Q1-2 : deux sommets symétriques nommés, règle graduée ;
      // Q3-5 : quatre sommets nommés, crayon seul ; Q6-10 : aucun sommet nommé.
      tirer: function (numero, alea) {
        const geo = MEP.geo;
        for (;;) {
          const O = [alea.entier(250, 470), alea.entier(150, 270)], cap = alea.entier(0, 359), g = geo.polaire(O, alea.entier(100, 160), cap), a = alea.entier(0, 89);
          const P = [0, 1, 2, 3].map(function (i) { return gc.autour(g, alea.entier(38, 90), a + 90 * i + alea.entier(-22, 22)); });
          if (numero < 3) P[0] = gc.autour(O, 3 * Math.round(gc.dist(O, P[0]) / 3), geo.cap(O, P[0])); // longueur entière en millimètres
          const S = P.map(function (p) { return gc.image(p, O); });
          if (!P.concat(S).every(gc.surFeuille) || !g5.ecartes(P, 48) || P.some(function (p) { return geo.distance(O, geo.projete(p, O, g)) < 30 || Math.abs(geo.ecartAngle(geo.cap(O, p), cap)) > 85; })) continue;
          let paires = [];
          for (let i = 0; i < 4; i++) for (let k = i + 1; k < 4; k++) paires.push([Math.abs(geo.ecartAngle(geo.cap(O, P[i]), geo.cap(O, P[k]), 180)), i, k]);
          paires = paires.sort(function (x, y) { return y[0] - x[0]; })[0];
          if (paires[0] < 32) continue;
          const l = alea.lettres(5), ij = numero < 3 ? [0] : [paires[1], paires[2]], q = { O: O, but: O, nomBut: l[4], P: P, S: S, paires: ij, donnes: [], methode: numero < 3 ? 'regle' : 'crayon', modes: numero < 3 ? ['point'] : ['point', 'droite'] };
          if (numero < 6) ij.forEach(function (i, k) { q.donnes.push({ p: P[i], nom: l[2 * k] }, { p: S[i], nom: l[2 * k + 1] }); });
          return q;
        }
      },
      erreur: function (p, q) { return q.P.some(function (a, i) { return g5.versSegment(p, a, q.S[i]) <= gc.TOL; }) ? 'longueur' : 'faux'; },
      consigne: function (q) {
        const h = MEP.html, d = q.donnes;
        return [h('p', {}, 'Cette figure a un centre de symétrie. Place son centre ' + q.nomBut + '.'), h('p', {}, q.methode === 'regle' ? 'Les points ' + d[0].nom + ' et ' + d[1].nom + ' sont symétriques. Sers-toi de la règle graduée.' : 'Tu n’as pas de règle graduée : trace des droites avec le crayon.')];
      },
      objets: function (q) { return gc.objets({ points: q.donnes, segments: gc.cotes(q.P).concat(gc.cotes(q.S)), reserves: [q.O] }); },
      explication: function (q) { return q.methode === 'regle' ? q.nomBut + ' est le milieu du segment [' + q.donnes[0].nom + q.donnes[1].nom + '].' : 'Les droites qui joignent deux points symétriques passent toutes par le centre : ' + q.nomBut + ' est à leur intersection.'; },
      etapes: function (q) {
        const n = q.donnes.map(function (d) { return d.nom; }), fin = { type: 'point', p: q.O, nom: q.nomBut };
        if (q.methode === 'regle') {
          const A = q.P[0], S = q.S[0], d = gc.dist(A, S), pose = { regle: gc.pose(A, S) };
          return [{ texte: 'Le centre est le milieu du segment [' + n[0] + n[1] + ']. On mesure : ' + n[0] + n[1] + ' = ' + gc.cm(d) + '.', instruments: pose },
            { texte: 'La moitié de ' + gc.cm(d) + ' est ' + gc.cm(d / 2) + ' : on place ' + q.nomBut + '.', instruments: pose, objets: [{ type: 'segment', a: A, b: S }, fin] }];
        }
        return q.paires.map(function (i, k) { return { texte: n.length ? n[2 * k] + ' et ' + n[2 * k + 1] + ' sont symétriques : on trace la droite (' + n[2 * k] + n[2 * k + 1] + ').' : (k ? 'On recommence avec un autre sommet et son symétrique.' : 'On trace la droite qui joint un sommet et son symétrique.'), objets: [{ type: 'droite', a: q.P[i], b: q.S[i] }] }; })
          .concat([{ texte: 'Le centre ' + q.nomBut + ' est à l’intersection de ces deux droites.', objets: [fin] }]);
      },
      aide: function (zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 440 190', 'class': 'schema', role: 'img', 'aria-label': 'Une figure en forme de S ; deux droites joignent des sommets symétriques et se coupent au centre' }, zone);
        const f = [[140, 45], [230, 45], [230, 105], [300, 105], [300, 145], [210, 145], [210, 85], [140, 85]];
        MEP.svg('path', { d: 'M' + f.map(function (p) { return p.join(' '); }).join('L') + 'Z', fill: '#dce8f4', stroke: '#1f4e79', 'stroke-width': 2.5 }, svg);
        [[0, 4], [7, 3]].forEach(function (k) { MEP.trait(f[k[0]], f[k[1]], svg).setAttribute('style', 'stroke:#a81414;stroke-dasharray:6 5'); });
        MEP.croix(220, 95, svg);
        g5.puces(zone, ['Imagine un demi-tour : chaque sommet vient à la place d’un autre sommet. Ces deux sommets sont symétriques.', 'Le centre est le milieu du segment qui joint deux sommets symétriques. Avec une règle graduée, on mesure ce segment et on prend la moitié.', 'Sans règle graduée, on joint deux sommets symétriques, puis deux autres : les deux droites se coupent au centre.']);
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
