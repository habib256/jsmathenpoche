/*
 * 4G3s2ex4.js — « Mesurer la distance (quadrillage) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G3commun', 'exercices/communs/4G3distances', 'exercices/communs/4G3schemas'];
  // Toutes les droites : sens, place en carreaux, nom et distance à M en carreaux.
  const tous = function (q) {
    return ['v', 'h'].reduce(function (l, s) { return l.concat(q[s].map(function (p, i) { return { sens: s, rang: i, place: p, n: Math.abs(p - q.M[s === 'v' ? 0 : 1]) }; })); }, []).map(function (x, i) { x.nom = (q.noms || [])[i]; return x; });
  };
  const cherche = function (q) { return tous(q).filter(function (x) { return x.sens === q.vise[0] && x.rang === q.vise[1]; })[0]; };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return {
      id: '4G3s2ex4',
      titre: 'Mesurer la distance (quadrillage)',
      questions: 5,
      essais: 2,
      modules: ['figures', 'nombres', 'champs'],
      remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !' },
      messages: { carreaux: 'Faux ! Tu as compté les carreaux : regarde l’échelle.', autre: 'Faux ! C’est la distance à une autre droite.', faux: 'Faux !' },
      // Positions en carreaux de 0,5 cm. q.v : droites verticales ; q.h : droites horizontales ; q.vise : [sens, rang].
      tirer: function (numero, alea) {
        for (;;) {
          const M = [alea.entier(4, 36), alea.entier(4, 22)], seule = numero < 3, sens = numero === 1 || numero === 4 ? 'v' : numero < 4 ? 'h' : alea.un(['v', 'h']);
          const q = { M: M, nom: alea.un('ABCDEFGK'.split('')), v: [], h: [], vise: [sens, alea.entier(0, 1)] };
          if (!seule || sens === 'v') q.v = [alea.entier(3, 37)].concat(seule ? [] : [alea.entier(3, 37)]);
          if (!seule || sens === 'h') q.h = [alea.entier(3, 23)].concat(seule ? [] : [alea.entier(3, 23)]);
          if (seule) q.vise[1] = 0;
          if (numero === 5) q[sens][q.vise[1]] = M[sens === 'v' ? 0 : 1];
          const e = tous(q);
          if (e.some(function (x) { return x.sens === sens && x.rang === q.vise[1] ? numero < 5 && x.n < 4 : x.n < 3; })) continue;
          if (!seule && (Math.abs(q.v[0] - q.v[1]) < 4 || Math.abs(q.h[0] - q.h[1]) < 4)) continue;
          if (e.some(function (x, i) { return e.some(function (y, j) { return i < j && x.n === y.n; }); })) continue;
          q.noms = seule ? ['(d)'] : alea.melange(['(d1)', '(d2)', '(d3)', '(d4)']);
          return q;
        }
      },
      consigne: function (q) { return 'À l’aide du quadrillage, détermine la distance du point ' + q.nom + ' à la droite ' + cherche(q).nom + ' : {reponse} cm.'; },
      saisie: { type: 'champs', touches: Q.PAVE, max: 5 },
      verifier: function (q, r) {
        const n = cherche(q).n, c = Q.jugerNombre(r, n * 50, 0);
        if (c !== 'faux') return c;
        if (Q.jugerNombre(r, n * 100, 0) === 'juste') return 'carreaux';
        return tous(q).some(function (x) { return Q.jugerNombre(r, x.n * 50, 0) === 'juste'; }) ? 'autre' : 'faux';
      },
      solution: function (q) { return MEP.decimal(cherche(q).n * 5, 1).texte(); },
      exemples: function (q) {
        const c = cherche(q), l = [['0,1', 'faux'], [',,', 'ecriture']];
        if (c.n) l.push([String(c.n), 'carreaux']);
        tous(q).forEach(function (x) { if (x.nom !== c.nom && x.n !== 2 * c.n) l.push([MEP.decimal(x.n * 5, 1).texte(), 'autre']); });
        return l;
      },
      explication: function (q) { const c = cherche(q); return c.n ? 'On compte ' + c.n + ' carreaux sur la perpendiculaire à ' + c.nom + ' passant par ' + q.nom + '. Deux carreaux font 1 cm : la distance est ' + Q.cm(c.n * 5) + '.' : 'Le point ' + q.nom + ' est sur la droite ' + c.nom + ' : la distance est égale à 0 cm.'; },
      figure: function (q, zone) {
        const s = G.feuille(zone, [0, 0, 720, 420], 'Un quadrillage de carreaux de 0,5 cm, le point ' + q.nom + ' et les droites'), M = [15 * q.M[0], 15 * q.M[1]];
        Q.grille(s);
        const lignes = tous(q).map(function (x) { return x.sens === 'v' ? [[15 * x.place, M[1]], 90, x.nom] : [[M[0], 15 * x.place], 0, x.nom]; });
        lignes.forEach(function (l) { const b = Q.bouts(l[0], l[1]); MEP.svg('path', { 'class': 'trait', 'stroke-width': 2.4, d: 'M' + b[0].join(' ') + 'L' + b[1].join(' ') }, s); });
        const sur = MEP.svg('g', {}, s), lettre = Q.lettreLoin(M, lignes);
        Q.etiqueter(lignes, [M, [630, 395]]).forEach(function (l) { G.ecrire(Q.nomDroite(l[0], l[1], l[3], l[4]), l[2], s); });
        MEP.croix(M[0], M[1], s);
        MEP.lettre(M[0] + lettre[0], M[1] + lettre[1], q.nom, s);
        Q.echelle(s, [600, 395]);
        return { corriger: function () {
          const c = cherche(q), H = c.sens === 'v' ? [15 * c.place, M[1]] : [M[0], 15 * c.place];
          if (c.n) MEP.svg('path', { 'class': 'marque', d: 'M' + M.join(' ') + 'L' + H.join(' ') }, MEP.svg('g', { 'class': 'reponse-svg corrige' }, sur));
        } };
      },
      aide: function (zone) {
        const s = MEP.svg('svg', { viewBox: '0 0 420 180', 'class': 'schema', role: 'img', 'aria-label': 'Un point M à huit carreaux d’une droite (d), sur un quadrillage' });
        let t = '';
        for (let x = 0; x <= 420; x += 15) t += 'M' + x + ' 0V180';
        for (let y = 0; y <= 180; y += 15) t += 'M0 ' + y + 'H420';
        MEP.svg('path', { d: t, fill: 'none', stroke: '#b9c6d3', 'stroke-width': 1 }, s);
        MEP.svg('path', { 'class': 'trait', 'stroke-width': 2.4, d: 'M0 150H420' }, s);
        G.dessiner(s, { points: { M: [150, 30], H: [150, 150], K: [200, 150] }, segments: ['MH'], droits: ['MHK'], lettres: { M: [-18, 0], H: [0, 18], K: null } });
        G.ecrire([395, 132], '(d)', s);
        Q.echelle(s, [270, 30]);
        Q.aide(zone, s, 'La distance d’un point M à une droite (d) se mesure sur la perpendiculaire à (d) passant par M. Ici, c’est MH.',
          ['Suis la ligne du quadrillage qui passe par M et qui est perpendiculaire à (d).', 'Compte les carreaux entre M et (d) : ici 8.', 'Regarde l’échelle : ici, deux carreaux font 1 cm, donc MH = 4 cm.'], 'Cas particulier : si M est sur (d), la distance est égale à 0.');
      }
    };
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
