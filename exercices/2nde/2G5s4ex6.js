/*
 * 2G5s4ex6.js — « Placer l’image d’une figure »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations', 'exercices/communs/2G5s3transformations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5, T = MEP.transfo2G5, COL = 15, LIG = 12, G = 120 / 27; // G : 120 unités de l'original, en carreaux
    const CONTOUR = [[-1, -.95], [-.85, .1], [-.5, .9], [0, .4], [.45, .9], [.5, 0], [1, -.15], [.5, -.85], [0, -.2]]; // sans axe ni centre de symétrie
    const cocotte = function (g, pas, n) {
      MEP.svg('path', { d: 'M' + CONTOUR.map(function (p) { return p[0] * pas + ' ' + p[1] * pas; }).join('L') + 'Z', fill: n === 1 ? '#d4e6f5' : '#f7d9a0', stroke: n === 1 ? '#0b4f9e' : '#8a4b00', 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
      MEP.svg('circle', { cx: .55 * pas, cy: -.5 * pas, r: 2.6, fill: '#1c2733' }, g);
      MEP.svg('circle', { cx: 0, cy: 0, r: 4.5, fill: '#1c2733' }, g);
    };
    const POSES = { translation: function () { return [0, 0]; }, axiale: function (t) { return t[1][0] === t[2][0] ? [0, 1] : [4, 1]; }, centrale: function () { return [4, 0]; }, rotation: function (t) { return [t[3] === 'direct' ? 6 : 2, 0]; } };
    const exo = {
      id: '2G5s4ex6',
      titre: 'Placer l’image d’une figure',
      questions: 5,
      essais: 2,
      modules: ['nombres', 'pieces', 'quadrillage', 'formules', 'transformations'].concat(T.COMMUNS),
      remarques: { vide: 'Il faut placer la figure 2 dans le quadrillage !' },
      messages: { sens: 'La figure 2 n’est pas tournée ou retournée comme il faut !', place: 'La figure 2 est bien orientée, mais elle n’est pas bien placée !' },
      preparer: function (alea) { return { genres: alea.melange(T.GENRES.concat('rotation')), sens: R.sens(alea) }; },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, genre = s.genres[numero - 1], e = alea.entier, dans = function (p) { return p[0] >= 1 && p[0] <= COL - 1 && p[1] >= 1 && p[1] <= LIG - 1; };
        const sens = numero % 2 ? s.sens : s.sens === 'direct' ? 'indirect' : 'direct'; // le sens change d'une question à l'autre
        for (;;) {
          const A = [e(1, 13), e(1, 10)], c = [e(3, 10), e(4, 8)];
          let t;
          if (genre === 'translation') { const B = [e(1, 14), e(1, 11)]; if (B[0] === A[0] || B[1] === A[1] || R.dist(A, B) <= G) continue; t = T.placerVecteur(alea, [B[0] - A[0], B[1] - A[1]], [0, 0, COL, LIG], [A], 1); if (!t || R.auSegment(A, t[0], t[1]) < 1.8) continue; t = [genre].concat(t); }
          if (genre === 'axiale') t = alea.un([true, false]) ? [genre, [c[0], 0], [c[0], LIG]] : [genre, [0, c[1]], [COL, c[1]]];
          if (genre === 'centrale') t = [genre, c];
          if (genre === 'rotation') t = [genre, [e(0, 13), e(1, 11)], 90, sens];
          const B = MEP.image(A, t), d = [Math.abs(A[0] - B[0]), Math.abs(A[1] - B[1])];
          if (!dans(B) || genre === 'axiale' && d[0] + d[1] < 100 / 27 || genre === 'centrale' && (d[0] < 100 / 27 || d[1] < 100 / 27) || genre === 'rotation' && (R.dist(A, B) <= G || !d[0] || !d[1])) continue;
          if (genre !== 'translation' && genre !== 'axiale' && (R.dist(A, t[1]) < 2 || R.dist(B, t[1]) < 2)) continue;
          return { genre: genre, t: t, A: A, bonne: B.concat(POSES[genre](t)).join(';') };
        }
      },
      verifier: function (q, r) { const v = r && r.fig2; return !v ? 'vide' : v === q.bonne ? 'juste' : v.split(';').slice(2).join() === q.bonne.split(';').slice(2).join() ? 'place' : 'sens'; },
      fautes: function () { return ['fig2']; },
      solution: function (q) { return { fig2: q.bonne }; },
      explication: function (q) {
        const c = function (n) { return n + (n > 1 ? ' carreaux' : ' carreau'); }, d = q.genre === 'translation' ? [q.t[2][0] - q.t[1][0], q.t[2][1] - q.t[1][1]] : null;
        return [T.p({
          translation: d && 'La figure glisse sans tourner : ' + c(Math.abs(d[0])) + (d[0] > 0 ? ' vers la droite' : ' vers la gauche') + ' et ' + c(Math.abs(d[1])) + (d[1] > 0 ? ' vers le bas' : ' vers le haut') + '.',
          axiale: 'La figure se retourne. L’axe (Δ) est à la même distance des deux gros points, et perpendiculaire au segment qui les joint.',
          centrale: 'La figure fait un demi-tour. Le point O est le milieu du segment qui joint les deux gros points.',
          rotation: 'La figure fait un quart de tour dans le sens ' + q.t[3] + '. Les deux gros points sont à la même distance de O.'
        }[q.genre])];
      },
      consigne: function (q) { return [MEP.html('p', {}, ['Place la figure 2, image de la figure 1 par '].concat(T.dire(q.t), '.'))]; },
      saisie: function (q) {
        return { type: 'pieces', colonnes: COL, lignes: LIG, droite: 3, boutons: ['gauche', 'droite', 'retourner', 'basculer'], demiTour: 90,
          fond: function (g, place) {
            const p = place(q.A[0], q.A[1]), pas = place(1, 0)[0] - place(0, 0)[0], o = place(0, 0), H = place(COL, LIG);
            cocotte(MEP.svg('g', { transform: 'translate(' + p.join(' ') + ')' }, g), pas, 1);
            const e = MEP.svg('text', { x: p[0] - .5 * pas, y: p[1] - .3 * pas, dy: '.35em', 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#0b2f5e' }, g); e.textContent = '1';
            const t = [q.t[0], place(q.t[1][0], q.t[1][1])].concat(q.t.length === 3 ? [place(q.t[2][0], q.t[2][1])] : q.t.slice(2)), coin = [[1.2, 1], [COL - 1.2, 1], [1.2, LIG - .5], [COL - 1.2, LIG - .5]].filter(function (c) { return R.dist(c, q.A) > 2.4 && (q.genre !== 'rotation' || R.dist(c, q.t[1]) > 1.8); })[0];
            T.dessiner(g, t, { L: H[0], H: H[1], fleche: place(coin[0], coin[1]), A: null });
          },
          pieces: { fig2: { dessin: function (g, pas) { cocotte(g, pas, 2); const e = MEP.svg('text', { x: -.5 * pas, y: -.3 * pas, dy: '.35em', 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#5a3000' }, g); e.textContent = '2'; }, prise: [-1.1, -1.1, 2.2, 2.2], depart: '16.5;6;0;0', etiquette: 'figure 2' } } };
      },
      figure: function (q, zone, champ) { zone.append(champ('pieces')); },
      aide: function (zone) { T.aide(zone, ['Commence par le gros point : cherche son image en comptant les carreaux. Oriente ensuite la figure avec les boutons.']); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
