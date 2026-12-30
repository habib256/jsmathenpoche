/*
 * 2G5s5ex3.js — « Composer deux symétries axiales »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations', 'exercices/communs/2G5s3demonstrations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5, P = MEP.preuves2G5, p = P.p, h = MEP.html, COL = 19, LIG = 14, O = [7.5, 3.5];
    // En carreaux : (d1) est la verticale de O, (d2) passe par O à 45°
    const parD1 = function (a) { return [15 - a[0], a[1]]; }, parD2 = function (a) { return [a[1] + 4, a[0] - 4]; };
    const cotes = function (t) { return [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]; };
    const cle = function (s) { return s.map(function (a) { return a.join(','); }).sort().join(' '); };
    const COULEURS = [['#cfe2f5', '#0b4f9e', ''], ['#d3ecd2', '#1d6b2a', '9 5'], ['#f6d2cd', '#a3231a', '3 5']];
    const texte = function (g, x, y, t, o) { const e = MEP.svg('text', Object.assign({ x: x, y: y, dy: '.35em', 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#1c2733' }, o), g); e.textContent = t; return e; };
    const dessiner = function (g, q, place, trois, axes) {
      const v = function (x, y) { return place(x, y).join(' '); }, axe = function (a, b) { MEP.svg('path', { d: 'M' + v(a[0], a[1]) + 'L' + v(b[0], b[1]), stroke: '#7a1f1f', 'stroke-width': 2, 'stroke-dasharray': '12 4 3 4', fill: 'none' }, g); };
      q.triangles.slice(0, trois).forEach(function (t, i) {
        const c = COULEURS[i], m = place((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3);
        MEP.svg('path', { d: 'M' + t.map(function (a) { return v(a[0], a[1]); }).join('L') + 'Z', fill: c[0], stroke: c[1], 'stroke-width': 2.5, 'stroke-dasharray': c[2] || 'none', 'stroke-linejoin': 'round' }, g);
        texte(g, m[0], m[1], String(i + 1), { fill: c[1], 'font-size': 17 });
      });
      axe([O[0], 0], [O[0], axes ? 14.4 : 14]); axe([4, 0], axes ? [18.4, 14.4] : [18, 14]);
      const a = trois === 3 && !axes ? place(8.4, 7.5) : place(8.3, .6), b = place(2.9, .6);
      texte(g, a[0], a[1], '(d₁)'); texte(g, b[0], b[1], '(d₂)');
    };
    const pointO = function (g, place) { const o = place(O[0], O[1]), t = place(8.25, 3.1); MEP.svg('circle', { cx: o[0], cy: o[1], r: 4.5, fill: '#1c2733' }, g); texte(g, t[0], t[1], 'O'); };
    const PAS = 27, ici = function (x, y) { return [103.5 + PAS * x, 14 + PAS * y]; };
    const grille = function (g) { for (let i = 0; i <= COL; i++) for (let j = 0; j <= LIG; j++) { const a = ici(i, j); MEP.svg('circle', { cx: a[0], cy: a[1], r: 1.6, fill: '#8a97a3' }, g); } };
    const angles = function (q) { return { a1: ['xO' + q.n[1], q.n[1] + 'Ox'], a2: ['yO' + q.n[2], q.n[2] + 'Oy'] }; };
    const memes = function (q) { return { s: ['O' + q.n[0], q.n[0] + 'O'], a1: [q.n[0] + 'Ox', 'xO' + q.n[0]], a2: [q.n[1] + 'Oy', 'yO' + q.n[1]] }; };
    const longueur = function (q, s) { return ['', 1, 2].filter(function (i) { return i && s && P.deux('O' + q.n[i]).indexOf(s) >= 0; })[0] || 0; };
    const DEUXA = ['2a', '2×a', 'a×2', 'a+a'];
    const exo = {
      id: '2G5s5ex3',
      titre: 'Composer deux symétries axiales',
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // la propriété finale s'affiche dans tous les cas
      modules: P.MODULES.concat('quadrillage'),
      remarques: {
        vide: function (q) { return ['Il faut tracer trois segments !', 'Il faut tracer trois segments !', 'Il faut faire tourner le triangle !', 'Il faut compléter les quatre réponses !', 'Il faut compléter la réponse !'][q.numero - 1]; },
        nombre: function (q, r) { const n = MEP.lireSegments(r.figure).length; return 'Tu as construit ' + n + (n > 1 ? ' segments' : ' segment') + ' : il faut tracer trois segments !'; },
        meme: 'C’est ce qui est déjà écrit à gauche du signe = : trouve une autre écriture !', deuxfois: 'Tu as écrit deux fois la même longueur !', fonction: 'Donne la réponse en fonction de a, pour n’importe quel angle entre les axes !'
      },
      messages: { faux: 'Faux !', aucun: 'Aucun segment n’est correct !', un: 'Un seul segment est correct !', deux: 'Deux segments sont corrects !', sens: 'Tu n’as pas tourné dans le bon sens !' },
      preparer: function (alea) {
        const e = alea.entier, x = e(6, 7), bleu = [[x, 14], [x - 4 - e(0, 1), 14], [x - 1 - e(0, 1), 12 - e(0, 1)]], vert = bleu.map(parD1);
        return { triangles: [bleu, vert, vert.map(parD2)], n: alea.melange('ABCDEF'.split('')).slice(0, 3) };
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
      verifier: function (q, r) {
        if (q.numero < 3) {
          const l = r && r.figure ? MEP.lireSegments(r.figure).map(cle) : [], b = cotes(q.triangles[q.numero]).map(cle).filter(function (s) { return l.indexOf(s) >= 0; }).length;
          return !l.length ? 'vide' : l.length !== 3 ? 'nombre' : ['aucun', 'un', 'deux', 'juste'][b];
        }
        if (q.numero === 3) return MEP.comparerCalque(r, 90);
        if (q.numero === 5) return !r.t ? 'vide' : DEUXA.indexOf(r.t) >= 0 ? 'juste' : r.t.indexOf('a') < 0 ? 'fonction' : 'faux';
        if (!r.s1 || !r.s2 || !r.a1 || !r.a2) return 'vide';
        const m = memes(q);
        if (m.s.indexOf(r.s1) >= 0 || m.s.indexOf(r.s2) >= 0 || m.a1.indexOf(r.a1) >= 0 || m.a2.indexOf(r.a2) >= 0) return 'meme';
        const i = longueur(q, r.s1);
        if (i && i === longueur(q, r.s2)) return 'deuxfois';
        return exo.fautes(q, r).length ? 'faux' : 'juste';
      },
      fautes: function (q, r) {
        if (q.numero !== 4) return [[], ['figure'], ['figure'], ['calque'], [], ['t']][q.numero];
        const a = angles(q);
        return ['s1', 's2'].filter(function (n) { return !longueur(q, r[n]); }).concat(['a1', 'a2'].filter(function (n) { return a[n].indexOf(r[n]) < 0; }));
      },
      solution: function (q) {
        const a = angles(q);
        return q.numero < 3 ? { figure: MEP.ecrireSegments(cotes(q.triangles[q.numero])) } : [{ calque: '90' }, { s1: 'O' + q.n[1], s2: 'O' + q.n[2], a1: a.a1[0], a2: a.a2[0] }, { t: '2a' }][q.numero - 3];
      },
      autresJustes: function (q) {
        const a = angles(q);
        return q.numero === 4 ? [{ s1: q.n[2] + 'O', s2: q.n[1] + 'O', a1: a.a1[1], a2: a.a2[1] }] : q.numero === 5 ? DEUXA.slice(1).map(function (t) { return { t: t }; }) : [];
      },
      exemples: function (q) {
        const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
        if (q.numero === 4) return [[avec({ s1: q.n[0] + q.n[1] }), 'faux'], [avec({ a1: 'xO' + q.n[2] }), 'faux'], [avec({ a2: 'xOy' }), 'faux'], [avec({ s2: s.s1 }), 'deuxfois'], [avec({ a1: q.n[0] + 'Ox' }), 'meme'], [avec({ s1: 'O' + q.n[0] }), 'meme'], [avec({ a2: '' }), 'vide']];
        if (q.numero === 3) return [[{ calque: '-90' }, 'sens'], [{ calque: '45' }, 'faux'], [{ calque: '180' }, 'faux']];
        return q.numero === 5 ? [[{ t: 'a' }, 'faux'], [{ t: '3a' }, 'faux'], [{ t: '90' }, 'fonction'], [{ t: '' }, 'vide']] : [];
      },
      saisie: function (q) {
        if (q.numero < 3) return { type: 'quadrillage', colonnes: COL, lignes: LIG, papier: 'points', champs: { figure: { genre: 'segments' } }, fond: function (g, place) { dessiner(g, q, place, q.numero); } };
        if (q.numero === 3) return { type: 'transformations:calque', centre: ici(O[0], O[1]), nomCentre: 'O', pas: 5, angle: true, figure: function () { return [['polygone', q.triangles[0].map(function (a) { return ici(a[0], a[1]); })]]; }, fond: function (g) { grille(g); dessiner(g, q, ici, 3); } };
        if (q.numero === 5) return { type: 'champs', touches: '1234567890'.split('').concat('a', '×', '+'), champs: { t: { max: 4, etiquette: 'Mesure de l’angle, en fonction de a' } } };
        const c = function (max, e) { return { max: max, etiquette: e }; };
        return { type: 'champs', touches: q.n.slice().sort().concat('O', 'x', 'y'), champs: { s1: c(2, 'Première longueur égale à O' + q.n[0]), s2: c(2, 'Deuxième longueur égale à O' + q.n[0]), a1: c(3, 'Angle égal à ' + q.n[0] + 'Ox'), a2: c(3, 'Angle égal à ' + q.n[1] + 'Oy') } };
      },
      figure: function (q, zone, champ) {
        if (q.numero < 4) { zone.append(champ(q.numero === 3 ? 'calque' : 'quadrillage')); return; }
        const svg = MEP.svg('svg', { viewBox: '0 0 720 420', role: 'img', 'aria-label': 'Triangles 1, 2 et 3, axes (d1) et (d2) sécants en O, points ' + q.n.join(', ') });
        grille(svg); dessiner(svg, q, ici, 3, true); pointO(svg, ici);
        const o = ici(O[0], O[1]), pts = q.triangles.map(function (t) { return t[1]; });
        pts.forEach(function (a, i) {
          const b = ici(a[0], a[1]), d = [[-.6, 0], [.6, 0], [.35, .7]][i], t = ici(a[0] + d[0], a[1] + d[1]);
          MEP.svg('path', { d: 'M' + o.join(' ') + 'L' + b.join(' '), stroke: '#1c2733', 'stroke-width': 1.8, fill: 'none' }, svg);
          MEP.svg('circle', { cx: b[0], cy: b[1], r: 4, fill: '#1c2733' }, svg);
          texte(svg, t[0], t[1], q.n[i]);
        });
        const x = ici(7.95, 14.55), y = ici(18.75, 14.4);
        texte(svg, x[0], x[1], 'x', { 'font-style': 'italic' }); texte(svg, y[0], y[1], 'y', { 'font-style': 'italic' });
        if (q.numero === 5) {
          const r = 80, k = r * Math.SQRT1_2;
          MEP.svg('path', { d: 'M' + o[0] + ' ' + (o[1] + r) + 'A' + r + ' ' + r + ' 0 0 0 ' + (o[0] + k) + ' ' + (o[1] + k), stroke: '#8a4b00', 'stroke-width': 3, fill: 'none' }, svg);
          texte(svg, o[0] + 63, o[1] + 83, 'a', { 'font-style': 'italic', fill: '#8a4b00', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' });
        }
        zone.append(svg);
      },
      explication: function (q) {
        const n = q.n, a = h('i', {}, 'a');
        return [
          [p('L’axe (d₁) est la médiatrice du segment qui joint chaque sommet à son image : on compte les carreaux de chaque côté de l’axe.')],
          [p('L’axe (d₂) suit les diagonales des carreaux : un déplacement horizontal devient vertical, et un déplacement vertical devient horizontal.')],
          [p('Un quart de tour autour de O, dans le sens direct, amène le triangle bleu sur le triangle rouge.')],
          [p('Une symétrie axiale conserve les longueurs et les mesures d’angles, et O est sur les deux axes. Donc O' + n[0] + ' = O' + n[1] + ' = O' + n[2] + '.'), p([P.angle(n[0] + 'Ox'), ' = ', P.angle('xO' + n[1]), ' et ', P.angle(n[1] + 'Oy'), ' = ', P.angle('yO' + n[2]), '.'])],
          [p([P.angle('xO' + n[1]), ' + ', P.angle(n[1] + 'Oy'), ' = ', a, ', et chacun de ces angles est compté deux fois dans ', P.angle(n[0] + 'O' + n[2]), ', qui mesure donc 2', a.cloneNode ? a.cloneNode(true) : 'a', '.']),
            p(['Propriété : O' + n[0] + ' = O' + n[2] + ' et ', P.angle(n[0] + 'O' + n[2]), ' = 2a, donc la figure rouge est l’image de la figure bleue par la rotation de centre O et d’angle 2a.'])]
        ][q.numero - 1];
      },
      consigne: function (q, champ) {
        const n = q.n;
        return [
          function () { return [p('En traçant seulement trois segments, trace l’image du triangle bleu (n° 1) par la symétrie d’axe (d₁).')]; },
          function () { return [p('En traçant seulement trois segments, trace l’image du triangle vert (n° 2), que tu viens d’obtenir, par la symétrie d’axe (d₂).')]; },
          function () { return [p('Fais tourner le triangle bleu (n° 1) autour du point O pour le superposer au triangle rouge (n° 3).')]; },
          function () { return [p(n[0] + ' est un point de la figure initiale. ' + n[1] + ' est l’image de ' + n[0] + ' par la symétrie d’axe (d₁) et ' + n[2] + ' est l’image de ' + n[1] + ' par la symétrie d’axe (d₂). Complète :'), p(['O' + n[0] + ' = ', champ('s1'), ' = ', champ('s2')]), p([P.angle(n[0] + 'Ox'), ' = ', champ('a1')]), p([P.angle(n[1] + 'Oy'), ' = ', champ('a2')])]; },
          function () { return [p(['On note ', h('i', {}, 'a'), ' la mesure de l’angle ', P.angle('xOy'), ' entre les deux axes.']), p(['L’angle ', P.angle(n[0] + 'O' + n[2]), ' mesure alors : ', champ('t')])]; }
        ][q.numero - 1]();
      },
      aide: function (zone, c) {
        const k = c && c.question ? c.question.numero : 1;
        if (k === 3) R.aideSens(zone);
        R.puces(zone, [
          ['Construis l’image de chaque sommet, puis joins les trois points.', 'Un sommet et son image sont à la même distance de l’axe, de part et d’autre, sur une perpendiculaire à l’axe.'],
          ['L’axe (d₂) est oblique : la perpendiculaire à cet axe suit l’autre diagonale des carreaux.', 'Compte les diagonales de carreaux du sommet jusqu’à l’axe, puis autant de l’autre côté.'],
          ['Tire la poignée, ou sers-toi des boutons, pour faire tourner le calque autour de O.', 'Les deux triangles doivent se recouvrir exactement.'],
          ['Une symétrie axiale conserve les longueurs et les mesures d’angles.', 'Le point O est sur les deux axes : il est sa propre image. Quelle est l’image d’un segment d’extrémité O ?', 'Un angle se note avec trois lettres : le sommet est au milieu.'],
          ['Décompose l’angle cherché en quatre angles, à l’aide des demi-droites tracées.', 'Sers-toi des angles égaux de la question précédente. Lesquels forment ensemble l’angle entre les axes ?']
        ][k - 1]);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
