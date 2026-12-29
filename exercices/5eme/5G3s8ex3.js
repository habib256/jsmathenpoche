/*
 * 5G3s8ex3.js — « Les trois parallélogrammes (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PAS = 20; // unités de la feuille pour un carreau du tirage
  const TOLERANCE = 7; // celle de l'original : 2 mm environ

  const definir = function () {
    const G = MEP.g3, T = MEP.troisParas;
    const exo = G.construire({
      id: '5G3s8ex3',
      titre: 'Les trois parallélogrammes (bis)',
      modules: G.modules.concat('exercices/communs/6G2figures', 'exercices/communs/6G2tracer', 'exercices/communs/5G3trois'),
      remarques: { vide: 'Place d’abord les trois points !', absent: function (q, r) { return G.direManque(G.manquants(r, T.cherches(q))) + ' ' + G.ordre(T.cherches(q)); } },
      messages: T.messages,
      // Les quatre dispositions dans le désordre, puis de nouveau la première, avec d'autres longueurs.
      preparer: function (alea) { const l = alea.melange([1, 2, 3, 4]); return l.concat(l[0]); },
      tirer: function (numero, alea, partie) {
        const q = T.tirer(alea, partie.serie[numero - 1]), marge = [720, 420].map(function (t, k) { return (t - PAS * q.taille[k]) / 2; });
        const dx = Math.round(marge[0]) + alea.entier(-40, 40), dy = Math.round(marge[1]) + (marge[1] > 80 ? alea.entier(-20, 20) : 0);
        q.P = T.deplacer(q.P, function (p) { return [PAS * p[0] + dx, PAS * p[1] + dy]; });
        q.outil = numero < 3 ? 'requerre' : 'compas';
        return q;
      },
      consigne: function (q) { return T.consigne(q) + ' Tu as ' + (q.outil === 'compas' ? 'le compas.' : 'la règle-équerre.'); },
      plan: function (q) {
        const l = T.donnes(q);
        return { outils: ['crayon', 'gomme', q.outil], modes: q.outil === 'compas' ? ['point'] : ['point', 'segment', 'droite'], objets: G.donnes(q.P, l, G.centre(l.map(function (n) { return q.P[n]; }))), noms: T.cherches(q) };
      },
      verifier: function (q, r) {
        const l = T.cherches(q);
        if (!r.gestes) return 'vide';
        if (G.manquants(r, l).length) return 'absent';
        return T.code(l.filter(function (n) { return MEP.geo.distance(G.place(r, n), q.P[n]) <= TOLERANCE; }).length);
      },
      // Pour chaque point donné : la parallèle au côté opposé du triangle, et les deux points cherchés qui s'y trouvent.
      paralleles: function (q) {
        const l = T.donnes(q);
        return l.map(function (n) {
          const c = l.filter(function (m) { return m !== n; });
          return { P: q.P[n], a: q.P[c[0]], b: q.P[c[1]], point: n, cote: c[0] + c[1], sur: T.cherches(q).filter(function (x, i) { return T.tour(q, i)[2] !== n; }) };
        });
      },
      etapes: function (q) {
        const P = q.P, geo = MEP.geo, l = T.cherches(q), d = T.donnes(q), e = [], fin = G.liste(q.quads) + ' sont des parallélogrammes.', trouves = l.map(function (n) { return G.point(P[n], n); });
        if (q.outil === 'compas') {
          exo.paralleles(q).forEach(function (t) { // le côté [ab], reporté à partir du troisième point, dans les deux sens
            e.push({ texte: 'On prend avec le compas la longueur ' + t.cote + '.', instruments: { compas: G.compas(t.a, t.b) } },
              { texte: 'On la reporte à partir de ' + t.point + ' : ' + t.sur.map(function (x) { return t.point + x + ' = ' + t.cote; }).join(' et ') + '.', instruments: { compas: G.compas(t.P, P[t.sur[0]]) }, objets: t.sur.map(function (x) { return G.arc(t.P, P[x]); }) });
          });
          e.push({ texte: 'Les arcs se coupent en ' + G.liste(l) + '. ' + fin, objets: trouves.concat(G.contour(P, d.join('')), G.contour(P, l.join(''))) });
        } else {
          e.push({ texte: 'On trace le triangle ' + d.join('') + '.', objets: G.contour(P, d.join('')) });
          exo.paralleles(q).forEach(function (t) {
            const r = MEP.g2.poseRequerre(t), cap = geo.cap(t.a, t.b);
            e.push({ texte: 'Un côté de l’équerre se pose sur (' + t.cote + ').', instruments: { requerre: Object.assign({ glisse: r.droite }, r.pose) } },
              { texte: 'L’équerre glisse jusqu’à ' + t.point + ' : on trace la parallèle à (' + t.cote + ') passant par ' + t.point + '.', instruments: { requerre: Object.assign({ glisse: r.point }, r.pose) }, objets: [G.droite(geo.polaire(t.P, 60, cap + 180), geo.polaire(t.P, 60, cap), 'requerre')] });
          });
          e.push({ texte: 'Les parallèles se coupent en ' + G.liste(l) + '. ' + fin, objets: trouves });
        }
        return e;
      },
      explication: function (q) {
        const t = T.tour(q, 0);
        return 'Par exemple, ' + q.quads[0] + ' est un parallélogramme : ' + (q.outil === 'compas' ? t[0] + t[1] + ' = ' + t[3] + t[2] + ' et ' + t[0] + t[3] + ' = ' + t[1] + t[2] + '.' : '(' + t[0] + t[1] + ') est parallèle à (' + t[3] + t[2] + ') et (' + t[0] + t[3] + ') est parallèle à (' + t[1] + t[2] + ').');
      },
      aide: function (zone) {
        const h = MEP.html, P = { R: [60, 100], S: [200, 40], T: [130, 170], V: [270, 110] }, base = { points: P, segments: ['RS', 'RT'], lettres: { S: [16, -14], T: [8, 22], V: [30, 5] } };
        zone.append(h('p', {}, 'Exemple : R, S et T sont donnés. On cherche V pour que RSVT soit un parallélogramme.'), h('p', { style: 'font-weight:bold' }, 'Avec la règle-équerre'));
        const dessin = function (titre) { const d = h('div', { style: 'max-width:360px' }); zone.append(d); return G.feuille(d, [20, 5, 300, 195], titre, 'schema'); };
        let svg = dessin('La parallèle à (RS) passant par T et la parallèle à (RT) passant par S se coupent en V');
        [[[60, 200], [310, 92.9]], [[172, 12], [298, 138]]].forEach(function (s) { MEP.trait(s[0], s[1], svg).setAttribute('stroke-dasharray', '6 5'); });
        G.dessiner(svg, base);
        zone.append(h('p', {}, 'Les côtés opposés sont parallèles. Trace la parallèle à (RS) passant par T, puis la parallèle à (RT) passant par S. Elles se coupent en V.'), h('p', { style: 'font-weight:bold' }, 'Avec le compas'));
        svg = dessin('Un arc de centre T et de rayon RS et un arc de centre S et de rayon RT se coupent en V');
        [[P.T, P.V], [P.S, P.V]].forEach(function (s) { const r = G.distance(s[0], s[1]), c = MEP.direction(s[0], s[1]), a = MEP.polaire(s[0][0], s[0][1], r, c - 14), b = MEP.polaire(s[0][0], s[0][1], r, c + 14); MEP.svg('path', { 'class': 'arc', d: 'M' + a.join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + b.join(' ') }, svg); });
        G.dessiner(svg, base);
        zone.append(h('p', {}, 'Les côtés opposés ont la même longueur : TV = RS et SV = RT. Trace l’arc de centre T et de rayon RS, puis l’arc de centre S et de rayon RT. V est à leur croisement, du bon côté : RSVT ne doit pas être croisé.'),
          h('p', {}, T.verification), h('p', {}, 'Le crayon, en mode « Point », nomme les points dans l’ordre de la consigne.'));
      }
    });
    return exo;
  };

  // Ces fichiers sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '5G3trois'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G3trois.js
