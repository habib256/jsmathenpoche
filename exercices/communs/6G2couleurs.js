/*
 * exercices/communs/6G2couleurs.js — colorier les droites visiblement parallèles ou perpendiculaires
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const COULEURS = ['bleu', 'rouge', 'vert', 'orange'], NOMBRES = { 2: 'deux', 4: 'quatre', 6: 'six' };

  // Exercices 1 et 2. o : { relation: 'par' | 'perp', mot, modulo, questions: [{ groupes, classes, long, depart }] }
  MEP.g2.exerciceCouleurs = function (o, exo) {
    const liees = function (l, m) { return o.relation === 'par' ? MEP.g2.paralleles(l, m) : MEP.g2.perpendiculaires(l, m); };
    return Object.assign({
      essais: 2,
      modules: ['figures', 'exercices/communs/6G2figures', 'exercices/communs/6G2couleurs'],
      remarques: { vide: 'Colorie des droites avant de valider !', incomplet: 'Ta réponse est incomplète ! Il reste des droites à colorier.' },
      messages: {
        trop: 'Tu as colorié trop de droites !',
        trop_bleu: 'Tu as utilisé plus de deux fois le bleu !', trop_rouge: 'Tu as utilisé plus de deux fois le rouge !',
        trop_vert: 'Tu as utilisé plus de deux fois le vert !', trop_orange: 'Tu as utilisé plus de deux fois l’orange !',
        deux: 'Deux droites sont bien coloriées !', quatre: 'Quatre droites sont bien coloriées !', six: 'Six droites sont bien coloriées !', faux: 'Faux !'
      },
      tirer: function (numero, alea) {
        const s = o.questions[numero - 1], angles = MEP.g2.directions(alea, s.classes, o.modulo, s.depart);
        if (s.ecart) angles[2] = angles[1] + s.ecart; // deux droites isolées, entre elles à angle droit
        const lignes = MEP.g2.semer(alea, s.groupes, { angles: angles, long: s.long });
        return { paires: s.groupes.filter(function (g) { return g[0] === o.relation; }).length, genres: s.groupes.map(function (g) { return g[0]; }), lignes: lignes };
      },
      // reponse : { l0: '1', l1: '', … }, la couleur de chaque droite.
      verifier: function (q, r) {
        const valeurs = q.lignes.map(function (l, i) { return r['l' + i]; }), n = valeurs.filter(Boolean).length;
        if (!n) return 'vide';
        if (n < 2 * q.paires) return 'incomplet';
        if (n > 2 * q.paires) return 'trop';
        let bonnes = 0;
        for (let c = 1; c <= 4; c++) {
          const l = q.lignes.filter(function (x, i) { return valeurs[i] === String(c); });
          if (l.length > 2) return 'trop_' + COULEURS[c - 1];
          if (l.length === 2 && liees(l[0], l[1])) bonnes += 2;
        }
        return bonnes === 2 * q.paires ? 'juste' : NOMBRES[bonnes] || 'faux';
      },
      solution: function (q) {
        const r = {};
        let i = 0, c = 0;
        q.genres.forEach(function (g) { const garde = g === o.relation ? String(++c) : ''; r['l' + i++] = garde; if (g !== 'seul') r['l' + i++] = garde; });
        return r;
      },
      exemples: function (q) {
        const s = exo.solution(q), cles = Object.keys(s), l = [], mis = cles.filter(function (k) { return s[k]; }), libre = cles.filter(function (k) { return !s[k]; });
        const avec = function (plus) { return Object.assign({}, s, plus); };
        l.push([avec({ [mis[0]]: '' }), 'incomplet']);
        if (libre.length) l.push([avec({ [libre[0]]: '1' }), 'trop']);
        if (q.paires === 1) { if (o.relation === 'par' || q.genres.length > 2 || q.genres[1] === 'seul') l.push([avec({ [mis[0]]: '', [libre[0]]: '1' }), exo.verifier(q, avec({ [mis[0]]: '', [libre[0]]: '1' })) === 'juste' ? 'juste' : 'faux']); return l; }
        for (let c = 1; c <= q.paires; c++) { const v = mis.filter(function (k) { return s[k] !== String(c); }); l.push([avec({ [v[0]]: String(c) }), 'trop_' + COULEURS[c - 1]]); }
        const echange = avec({ [mis[0]]: s[mis[2]], [mis[2]]: s[mis[0]] }); // deux paires mélangées
        l.push([echange, q.paires === 2 ? 'faux' : NOMBRES[2 * q.paires - 4]]);
        if (q.paires === 4) l.push([avec({ [mis[0]]: '2', [mis[2]]: '3', [mis[4]]: '1' }), 'deux']);
        if (libre.length) l.push([avec({ [mis[0]]: '', [libre[0]]: s[mis[0]] }), NOMBRES[2 * q.paires - 2]]);
        return l;
      },
      explication: function (q) {
        return (q.paires === 1 ? 'Les deux droites coloriées' : 'Les deux droites d’une même couleur') + (o.relation === 'par'
          ? ' ont la même direction : même prolongées, elles ne se coupent pas.'
          : ' se coupent en formant un angle droit : le coin de l’équerre s’y place exactement.');
      },
      consigne: function (q) {
        return q.paires === 1 ? 'Colorie en bleu deux droites visiblement ' + o.mot + '.'
          : 'Colorie d’une même couleur les paires de droites visiblement ' + o.mot + '. Il y a ' + ['', '', 'deux', 'trois', 'quatre'][q.paires] + ' paires : change de couleur à chaque paire.';
      },
      saisie: [],
      figure: function (q, zone) {
        return MEP.g2.colorier(q, zone, { couleurs: q.paires, solution: exo.solution(q), etiquette: q.lignes.length + ' droites à observer',
          droits: o.relation === 'perp' && function (c) {
            const l = [];
            c.forEach(function (x, i) { const j = c.indexOf(x, i + 1); if (x && j > 0) l.push([i, j]); });
            return l;
          } });
      },
      regles: function (zone) { MEP.g2.reglesCouleurs(zone); }
    }, exo);
  };
  MEP.g2.reglesCouleurs = function (zone) {
    zone.append(MEP.html('p', {}, 'Pour colorier une droite : touche une couleur, puis la droite.'),
      MEP.html('p', {}, 'Pour effacer : touche encore la droite avec la même couleur. Le numéro posé sur la droite rappelle sa couleur.'));
  };
  // Schémas d'aide : deux parallèles, deux perpendiculaires, deux sécantes.
  MEP.g2.schemaPositions = function (zone, lesquels) {
    const l = lesquels.length * 150, svg = MEP.svg('svg', { viewBox: '0 0 ' + l + ' 130', 'class': 'schema', role: 'img', 'aria-label': 'Exemples de droites ' + lesquels.join(', ') }, zone);
    lesquels.forEach(function (n, i) {
      const x = 150 * i;
      if (n === 'parallèles') { MEP.trait([x + 15, 62], [x + 115, 18], svg); MEP.trait([x + 30, 92], [x + 130, 48], svg); }
      else if (n === 'perpendiculaires') {
        MEP.trait([x + 20, 72], [x + 128, 34], svg); MEP.trait([x + 58, 6], [x + 91, 100], svg);
        const c = MEP.g2.croisement({ a: [x + 20, 72], b: [x + 128, 34] }, { a: [x + 58, 6], b: [x + 91, 100] }), u = [0.943, -0.332], v = [0.332, 0.943], k = 11;
        MEP.g2.carre(svg, [[c[0] + k * u[0], c[1] + k * u[1]], [c[0] + k * (u[0] + v[0]), c[1] + k * (u[1] + v[1])], [c[0] + k * v[0], c[1] + k * v[1]]]);
      } else { MEP.trait([x + 15, 80], [x + 135, 30], svg); MEP.trait([x + 25, 30], [x + 130, 88], svg); }
      MEP.svg('text', { x: x + 75, y: 122, 'font-size': 16, 'font-weight': 'bold' }, svg, n);
    });
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
