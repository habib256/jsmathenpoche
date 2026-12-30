/*
 * 4G1s2ex5.js — « Exercices de démonstrations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PROPRIETES = { cercle: 'si un triangle est inscrit dans un cercle dont le diamètre est l’un des côtés, alors il est rectangle.', rectangle: 'si un triangle est rectangle, alors il est inscrit dans un cercle dont le diamètre est l’hypoténuse.' };
  const ERREURS = ['Aucune erreur !', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !'];
  // Points numérotés, autour du centre (0, 0) ; cercles [x, y, rayon] ; triangle : le sommet de l'angle droit en dernier.
  const FIGURES = [
    { cas: '321', P: { 3: [-65, -47], 1: [0, -80.2], 2: [65, 47], 4: [0, 0] }, cercles: [[0, 0, 80.2]], segments: ['32', '31', '12'], marques: { 34: 2, 42: 2 }, lettres: { 4: [6, 22] },
      enonce: '[32] est un diamètre du cercle de centre 4 et 1 est un point du cercle.' },
    { cas: '123', P: { 1: [-45.7, -32.7], 2: [45.7, 32.7], 3: [50.3, -25.2], 5: [146.3, -17.7], 4: [0, 0] }, cercles: [[0, 0, 56.2]], segments: ['12', '15', '23', '25'], marques: { 13: 2, 35: 2 }, lettres: { 4: [-8, 22], 3: [4, -22] },
      enonce: '[12] est un diamètre du cercle de centre 4 et 3 est un point du cercle. On note 5 le symétrique du point 1 par rapport au point 3.' },
    { cas: '123', P: { 1: [-79, 0], 2: [79, 0], 3: [63.8, 46.6], 5: [-65.5, -44.2], 6: [-11, -78.2], 7: [76.5, -19.7], 4: [0, 0] }, cercles: [[0, 0, 79]], segments: ['12', '63', '57'], marques: {}, lettres: { 4: [0, 22], 7: [20, -8], 2: [20, 6] },
      enonce: '[12] est un diamètre du cercle de centre 4. Les points 3, 5, 6 et 7 appartiennent à ce cercle.' },
    { cas: '123', P: { 1: [-59, 0], 2: [59, 0], 3: [26.7, 52.6], 5: [79.2, 84.8], 6: [25.4, 0], 4: [0, 0] }, cercles: [[0, 0, 59, 'C1', [-55, -50]], [79, 25.4, 59.4, 'C2', [140, -20]]], segments: ['12', '15', '23'], marques: {}, lettres: { 4: [0, -20], 6: [-12, -18], 2: [18, -10], 3: [-6, 24], 5: [0, 24] },
      enonce: 'Le diamètre [12] du cercle (C1) de centre 4 coupe le cercle (C2) en 6. 3 est un des points d’intersection des deux cercles, et 5 est l’autre point d’intersection de la droite (13) avec le cercle (C2).' },
    { cas: '123', P: { 1: [-87, 0], 7: [87, 0], 2: [24.8, 0], 3: [0, -46.45], 4: [0, 0], 5: [0, -87], 9: [0, 87], 6: [48.4, -72.3] }, cercles: [[0, 0, 87, 'C1', [-70, -72]], [-31.1, 0, 55.9, 'C2', [-22, 66]]], segments: ['17', '59', '16', '23'], marques: {}, droits: ['749'], lettres: { 3: [-14, -16], 4: [-14, 18], 2: [14, 18], 5: [0, -20], 9: [0, 22] },
      enonce: '[17] et [59] sont deux diamètres du cercle (C1), perpendiculaires en 4. 2 est un point de [17]. Le cercle (C2) de diamètre [12] coupe [59] en 3. On note 6 le point d’intersection de (C1) et de la droite (13).' }
  ];

  const exo = {
    id: '4G1s2ex5',
    titre: 'Exercices de démonstrations',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['figures', 'champs', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer'],
    tirer: function (numero, alea) {
      let l;
      do l = MEP.g3.lettres(alea, 9, 3); while (l.indexOf('C') >= 0); // C sert à nommer les cercles
      return { f: numero - 1, l: l, ordre: alea.melange(['cercle', 'rectangle']) };
    },
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !' },
    messages: { propriete: 'Cette propriété suppose déjà que le triangle est rectangle !', erreurs: function (q, r) { return ERREURS[exo.fautes(q, r).length]; } },
    noms: function (q) { return [['reponse'], ['nom', 'diametre'], ['nom', 'diametre'], ['nom2', 'sommet'], ['nom', 'diametre', 'nom2', 'sommet']][q.f]; },
    nom: function (q, t) { return MEP.g41.nomsDe(q.l)(t); },
    solution: function (q) {
      if (!q.f) return 'cercle';
      const c = exo.nom(q, FIGURES[q.f].cas), s = { nom: c, diametre: c[0] + c[1], nom2: c, sommet: c[2] }, r = {};
      exo.noms(q).forEach(function (n) { r[n] = s[n]; });
      return r;
    },
    fautes: function (q, r) {
      if (!q.f) return ['reponse'];
      const s = exo.solution(q);
      return exo.noms(q).filter(function (n) { return !MEP.g3.memesLettres(r[n], s[n]); });
    },
    verifier: function (q, r) {
      if (!q.f) return !r ? 'vide' : r === 'cercle' ? 'juste' : 'propriete';
      const l = exo.noms(q), vides = l.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === l.length ? 'vide' : 'incomplet';
      return exo.fautes(q, r).length ? 'erreurs' : 'juste';
    },
    autresJustes: function (q) {
      if (!q.f) return [];
      const s = exo.solution(q), o = {};
      Object.keys(s).forEach(function (n) { o[n] = MEP.g3.retourne(s[n]); });
      return [o];
    },
    exemples: function (q) {
      if (!q.f) return [['rectangle', 'propriete']];
      const s = exo.solution(q), n = exo.noms(q)[1], faux = {}, manque = {};
      faux[n] = q.l[0] + (n === 'diametre' ? q.l[2] : '');
      manque[n] = '';
      return [[Object.assign({}, s, faux), 'erreurs'], [Object.assign({}, s, manque), 'incomplet']];
    },
    explication: function (q) {
      const c = exo.nom(q, FIGURES[q.f].cas);
      return !q.f ? 'On sait que le triangle est inscrit dans un cercle et on veut démontrer qu’il est rectangle : la propriété doit commencer par ce qu’on sait et finir par ce qu’on veut démontrer.'
        : 'Les points ' + c.split('').join(', ').replace(/, (.)$/, ' et $1') + ' sont sur ' + (q.f === 3 ? 'le cercle (C1)' : q.f === 4 ? 'le cercle (C2)' : 'le cercle') + ' de diamètre [' + c[0] + c[1] + ']. L’angle droit est en face de ce diamètre.';
    },
    consigne: function (q, champ) {
      const f = FIGURES[q.f], n = function (t) { return exo.nom(q, t); }, c = n(f.cas), ligne = function (debut, suite) { const p = MEP.g41.ligne(suite, champ); p.insertBefore(MEP.html('strong', {}, debut + ' '), p.firstChild); return p; };
      const texte = f.enonce.split(/(\(C\d\))/).map(function (t) { return t[0] === '(' && t[1] === 'C' ? t : n(t); }).join('');
      const quoi = ['Choisis la bonne propriété pour compléter cette démonstration.', 'Complète les hypothèses de la démonstration.', 'Complète les hypothèses de la démonstration.', 'Complète la conclusion de la démonstration.', 'Complète les hypothèses et la conclusion de la démonstration.'][q.f];
      const l = [MEP.g41.enTete([texte, 'Démontrer que le triangle ' + c + ' est rectangle.', MEP.html('strong', {}, quoi)], function (z) { exo.dessin(q, z); }),
        ligne('On sait que :', q.f && q.f !== 3 ? 'le triangle {nom} est inscrit dans le cercle de diamètre [ {diametre} ].' : 'le triangle ' + c + ' est inscrit dans le cercle de diamètre [' + c[0] + c[1] + '].'),
        ligne('Or,', q.f ? PROPRIETES.cercle : '…')];
      if (!q.f) l.push(champ('reponse'));
      l.push(ligne('Donc', q.f > 2 ? 'le triangle {nom2} est rectangle en {sommet}.' : 'le triangle ' + c + ' est rectangle en ' + c[2] + '.'));
      return l;
    },
    saisie: function (q) {
      if (!q.f) return { type: 'choix', choix: q.ordre.map(function (p) { return [p, PROPRIETES[p][0].toUpperCase() + PROPRIETES[p].slice(1)]; }) };
      const e = { nom: { max: 3, etiquette: 'Nom du triangle' }, diametre: { max: 2, etiquette: 'Diamètre' }, nom2: { max: 3, etiquette: 'Nom du triangle, dans la conclusion' }, sommet: { max: 1, etiquette: 'Sommet de l’angle droit' } }, champs = {};
      exo.noms(q).forEach(function (n) { champs[n] = e[n]; });
      return { type: 'champs', touches: Object.keys(FIGURES[q.f].P).map(function (k) { return q.l[k - 1]; }).sort(), majuscules: true, champs: champs };
    },
    dessin: function (q, zone) {
      const f = FIGURES[q.f], k = [2, 1.9, 2, 1.85, 1.9][q.f], o = [360, 200], svg = MEP.g3.feuille(zone, [0, 0, 720, 400], 'Figure de l’énoncé', 'schema'), P = {};
      if (q.f === 1) o[0] = 270;
      if (q.f === 3) { o[0] = 290; o[1] = 170; }
      f.cercles.forEach(function (c) {
        MEP.svg('circle', { 'class': 'trait', fill: 'none', cx: o[0] + k * c[0], cy: o[1] + k * c[1], r: k * c[2] }, svg);
        if (c[3]) MEP.g3.ecrire([o[0] + k * c[4][0], o[1] + k * c[4][1]], '(' + c[3] + ')', svg);
      });
      Object.keys(f.P).forEach(function (n) { P[n] = [o[0] + k * f.P[n][0], o[1] + k * f.P[n][1]]; });
      MEP.svg('path', { 'class': 'trait', d: 'M' + (o[0] - 6) + ' ' + (o[1] - 6) + 'l12 12m0 -12l-12 12' }, svg);
      MEP.g41.dessinerNumeros(svg, q.l, { points: P, segments: f.segments, marques: f.marques, droits: f.droits || [], lettres: f.lettres, centre: o });
    },
    aide: function (zone) {
      MEP.g41.paragraphes(zone, ['Une propriété s’écrit « si… alors… ». Après « si » : ce qu’on sait. Après « alors » : ce qu’on veut démontrer.',
        'Exemple : K, L et M sont sur un cercle de diamètre [KL]. Le triangle KLM est donc rectangle en M, le point qui n’est pas une extrémité du diamètre.', 'Cherche dans l’énoncé un diamètre et un point du même cercle. Les autres points ne servent pas.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
