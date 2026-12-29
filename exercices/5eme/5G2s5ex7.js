/*
 * 5G2s5ex7.js — « Conjecture du centre de gravité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Figure fixe de l'original : 30 unités de la feuille pour une graduation.
  const triangle = function (l) { return { A: ['point'].concat(l[0]), B: ['point'].concat(l[1]), C: ['point'].concat(l[2]), t: ['polygone', 'A', 'B', 'C'] }; };
  const plus = function () { return Object.assign.apply(null, [{}].concat(Array.prototype.slice.call(arguments))); };
  const objetsTraces = function (texte, type) { return (MEP.ecrireConstruction && texte ? texte.split(' ') : []).filter(function (t) { return t.indexOf('=' + type + '(') > 0; }); };
  const large = function (g) { return g.angle('B', 'A', 'C') >= 20 && g.angle('A', 'B', 'C') >= 20 && g.angle('A', 'C', 'B') >= 20 && g.distance('A', 'B') >= 90 && g.distance('A', 'C') >= 90 && g.distance('B', 'C') >= 90; };
  const T = triangle([[550, 250], [130, 370], [190, 40]]);
  const M1 = { M: ['milieu', 'A', 'B'], c1: ['codage', 'A', 'M', 1], c2: ['codage', 'M', 'B', 1], m1: ['droite', 'C', 'M', { style: '2' }] };
  const M2 = { N: ['milieu', 'A', 'C'], c3: ['codage', 'A', 'N', 2], c4: ['codage', 'N', 'C', 2], m2: ['droite', 'B', 'N', { style: '2' }] };
  const M3 = { P: ['milieu', 'B', 'C'], c5: ['codage', 'B', 'P', 3], c6: ['codage', 'P', 'C', 3], m3: ['droite', 'A', 'P', { style: '2' }] }, O = { O: ['intersection', 'm1', 'm2'] };
  const FIGURES = {
    1: { objets: plus(T, { s: ['segment', 'A', 'B', { style: 'fin' }], J: ['milieu', 'A', 'B', { cache: true }], M: ['sur', 's', 0.8], v: ['droite', 'C', 'M', { style: '1' }] }), mobiles: ['M'], aimants: ['J'],
      mesures: [{ nom: 'AM', valeur: function (g) { return g.distance('A', 'M'); }, unite: 'cm' }, { nom: 'BM', valeur: function (g) { return g.distance('B', 'M'); }, unite: 'cm' }] },
    2: { objets: plus(T, M1, { N: M2.N, c3: M2.c3, c4: M2.c4, X: ['point', 520, 150, { nom: '' }], v: ['droite', 'N', 'X', { style: '1', nom: '(d1)' }] }), mobiles: ['X'], conseil: 'Fais glisser le rond. Pour finir au plus juste, utilise les flèches.', garder: ['X'], aimants: ['B'], accepte: function (g) { return g.distance('N', 'X') >= 60; } }
  };
  const depart = { objets: plus(T, M1, M2, O), mobiles: [], deformer: ['A', 'B', 'C'] };
  const finale = function (mobiles) { return { objets: plus(T, M1, M2, M3, O), mobiles: mobiles, garder: ['A', 'B', 'C'], accepte: large, titre: 'Le triangle ABC et ses trois médianes' }; };
  const aideTriangle = function (zone, quoi) { // une hauteur ou une médiane
    const svg = MEP.svg('svg', { viewBox: '0 0 400 190', 'class': 'schema', role: 'img', 'aria-label': 'Un triangle EFG et sa ' + quoi + ' issue de E' }, zone), pied = quoi === 'hauteur' ? 150 : 210;
    const trait = function (d, o) { MEP.svg('path', Object.assign({ d: d, fill: 'none', stroke: '#1c2733', 'stroke-width': 2.5 }, o), svg); };
    trait('M150 35L60 155H360Z');
    const p = function (y) { return (150 + (pied - 150) * (y - 35) / 120).toFixed(1) + ' ' + y; };
    trait('M' + p(8) + 'L' + p(180), { stroke: '#a81414' });
    trait(quoi === 'hauteur' ? 'M150 141H164V155' : 'M130 147v16M136 147v16M282 147v16M288 147v16', { 'stroke-width': 2 });
    [['E', 172, 32], ['F', 42, 160], ['G', 378, 160]].forEach(function (n) { MEP.lettre(n[1], n[2], n[0], svg); });
    zone.append(MEP.html('p', {}, quoi === 'hauteur' ? 'Une hauteur d’un triangle est une droite qui passe par un sommet et qui est perpendiculaire au côté opposé. Ici, c’est la hauteur issue de E, ou hauteur relative au côté [FG].' : 'Une médiane d’un triangle est une droite qui passe par un sommet et par le milieu du côté opposé. Ici, c’est la médiane issue de E, ou médiane relative au côté [FG].'));
  };
  const aideConcourantes = function (zone) {
    const svg = MEP.svg('svg', { viewBox: '0 0 440 170', 'class': 'schema', role: 'img', 'aria-label': 'À gauche, trois droites concourantes en M ; à droite, trois droites qui se coupent en trois points' }, zone);
    MEP.svg('path', { d: 'M20 80H190M50 10L160 150M160 10L50 150M240 60H420M270 10L380 160M400 10L280 160', fill: 'none', stroke: '#1c2733', 'stroke-width': 2.5 }, svg);
    MEP.lettre(105, 52, 'M', svg);
    zone.append(MEP.html('p', {}, 'Trois droites (ou plus) sont concourantes en un point quand elles ont ce seul point en commun. À gauche, les trois droites sont concourantes en M. À droite, elles ne sont pas concourantes.'));
  };
  const exo = {
    id: '5G2s5ex7',
    titre: 'Conjecture du centre de gravité (Tracenpoche)',
    questions: 5,
    essais: 2,
    note: 'dernier',
    modules: ['figures', 'figure-dynamique', 'choix', 'deroulement'],
    tirer: function (numero) { return { n: numero }; },
    depart: depart,
    fig: function (q) { return FIGURES[q.n]; },
    juger: function (r) { // la troisième médiane : le milieu de [BC], puis la droite
      const l = objetsTraces(r.figure, 'droite');
      if (r.figure && !l.length) return 'droite';
      if (l.length > 1) return 'plusieurs';
      let milieu = false;
      const code = MEP.verifierConstruction(depart, r.figure, function (g) {
        milieu = g.eleve.some(function (n) { return g.objet(n) && g.estMilieu(n, 'B', 'C'); });
        return milieu ? g.unTrace(function (n) { return g.memeDroite(n, ['droite', 'A', ['milieu', 'B', 'C']]); }) : 'milieu';
      });
      return (code === 'juste' || code === 'milieu') && /[(,]O[,)]/.test(l[0]) ? 'definition' : code;
    },
    temps: function (q) {
      if (q.n === 1) return [{
        consigne: 'En déplaçant le point M, ajuste la droite (CM) pour qu’elle soit la médiane issue du sommet C.',
        saisie: plus({ type: 'figure-dynamique' }, FIGURES[1]), figure: function (q, zone, champ) { zone.append(champ('figure')); },
        remarques: { vide: 'Il faut déplacer le point M !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { if (!r.figure) return 'vide'; const g = MEP.figureDe(FIGURES[1], r.figure); return g.estMilieu('M', 'A', 'B') || g.mesure('AM').texte() === g.mesure('BM').texte() ? 'juste' : 'faux'; },
        solution: function () { return { figure: MEP.ecrireFigure(FIGURES[1], { M: 0.5 }) }; },
        explication: 'La médiane issue de C passe par le milieu du côté [AB] : il faut AM = BM.'
      }];
      if (q.n === 2) return [{
        consigne: 'En déplaçant le rond, ajuste la droite (d1) pour qu’elle soit la médiane issue du sommet B.',
        saisie: plus({ type: 'figure-dynamique' }, FIGURES[2]), figure: function (q, zone, champ) { zone.append(champ('figure')); },
        remarques: { vide: 'Il faut ajuster la droite (d1) !' }, messages: { faux: 'Le point B n’appartient pas à la droite (d1) !' },
        verifier: function (q, r) { return !r.figure ? 'vide' : MEP.figureDe(FIGURES[2], r.figure).sur('B', 'v') ? 'juste' : 'faux'; },
        solution: function () { return { figure: MEP.ecrireFigure(FIGURES[2], { X: [190, 315] }) }; },
        explication: 'La médiane issue de B passe par B et par N, le milieu du côté [AC].'
      }];
      if (q.n === 3) return [{
        consigne: 'Trace la troisième médiane du triangle ABC.', essais: 2,
        saisie: { type: 'figure-dynamique:outils', outils: ['milieu', 'droite'], noms: ['P', 'Q', 'R'], depart: depart }, figure: function (q, zone, champ) { zone.append(champ('figure')); },
        remarques: { vide: 'Il faut tracer une droite !', droite: 'Il faut tracer une droite !', definition: 'Trace cette droite sans te servir du point O : par définition, une médiane passe par un sommet et par le milieu du côté opposé.' },
        messages: { faux: 'Faux !', plusieurs: 'Il faut tracer une seule droite !', milieu: 'Tu dois construire le milieu du segment [BC] !' },
        verifier: function (q, r) { return exo.juger(r); },
        solution: function () { return { figure: MEP.ecrireConstruction({ P: ['milieu', 'B', 'C'], d1: ['droite', 'A', 'P'] }) }; },
        explication: 'La troisième médiane passe par A et par le milieu du côté [BC].'
      }, {
        consigne: 'Cette droite semble-t-elle passer par le point O ?', essais: 1,
        saisie: { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 },
        remarques: { vide: 'Il faut choisir une réponse !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { return !r ? 'vide' : r === 'oui' ? 'juste' : 'faux'; }, solution: 'oui', explication: 'Les trois médianes semblent passer par le même point O.'
      }];
      if (q.n === 4) return [{
        consigne: ['Déplace les points B et C.', MEP.html('p', {}, 'Les trois médianes restent-elles concourantes en O ?')], essais: 1,
        figure: function (q, zone) { return { bloquer: MEP.creerFigure(zone, finale(['B', 'C'])).bloquer }; },
        saisie: { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 },
        remarques: { vide: 'Il faut choisir une réponse !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { return !r ? 'vide' : r === 'oui' ? 'juste' : 'faux'; }, solution: 'oui', explication: 'Quand on déplace B et C, les trois médianes passent toujours par O.'
      }];
      return [{
        consigne: function (q, champ) { return ['Complète la conjecture : « Les trois médianes d’un triangle sont ', champ('reponse'), ' ».', MEP.html('p', {}, 'Tu peux encore déplacer les points A, B et C.')]; }, essais: 2,
        figure: function (q, zone) { return { bloquer: MEP.creerFigure(zone, finale(['A', 'B', 'C'])).bloquer }; },
        saisie: { type: 'deroulement:mot' }, remarques: { vide: 'Il faut écrire un mot !', accent: 'C’est le bon mot, mais vérifie les accents !' },
        messages: { faux: 'Faux !', deux: '« Sécantes » se dit pour deux droites qui se coupent. Cherche le mot pour trois droites qui passent par le même point.' },
        verifier: function (q, r) { const c = MEP.comparerMot(r, ['concourantes', 'concourante']); return c === 'faux' && ['juste', 'accent'].indexOf(MEP.comparerMot(r, ['sécantes', 'sécante'])) >= 0 ? 'deux' : c; },
        solution: 'concourantes', explication: 'Trois droites qui passent par un même point sont concourantes.',
        exemples: function () { return [['sécantes', 'deux'], ['parallèles', 'faux']]; }, autresJustes: function () { return ['concourante']; }
      }];
    },
    aide: function (zone) { aideTriangle(zone, 'médiane'); aideTriangle(zone, 'hauteur'); aideConcourantes(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
