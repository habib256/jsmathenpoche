/*
 * 5G2s5ex6.js — « Conjecture de l’orthocentre »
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
  const T = triangle([[190, 40], [130, 370], [550, 310]]);
  const PIEDS = { H: ['projete', 'A', 'BC', { cache: true, inerte: true }], K: ['projete', 'C', 'AB', { cache: true, inerte: true }], L: ['projete', 'B', 'AC', { cache: true, inerte: true }] };
  const H1 = { h1: ['perpendiculaire', 'BC', 'A', { style: '2' }], a1: ['angle', 'A', 'H', 'C', { mesure: false }] }, H2 = { h2: ['perpendiculaire', 'AB', 'C', { style: '2' }], a2: ['angle', 'C', 'K', 'B', { mesure: false }] };
  const H3 = { h3: ['perpendiculaire', 'AC', 'B', { style: '2' }], a3: ['angle', 'B', 'L', 'A', { mesure: false }] }, O = { O: ['intersection', 'h1', 'h2'] };
  const FIGURES = {
    1: { objets: plus(T, PIEDS, { d: ['droite', 'B', 'C', { style: 'fin' }], M: ['sur', 'd', 0.6], v: ['droite', 'A', 'M', { style: '1' }], x: ['texte', 500, 60, function (g) { return 'Les droites (BC) et (AM) sont ' + (g.perpendiculaire('v', 'd') ? 'perpendiculaires.' : 'sécantes.'); }] }), mobiles: ['M'], garder: ['M'], aimants: ['H'] },
    2: { objets: plus(T, PIEDS, H1, { d: ['droite', 'A', 'B', { style: 'fin' }], N: ['sur', 'd', 0.75], v: ['perpendiculaire', 'AB', 'N', { style: '1', nom: '(d’)' }], x: ['texte', 510, 60, 'La droite (d’) est perpendiculaire à (AB).'] }), mobiles: ['N'], garder: ['N'], aimants: ['K'] }
  };
  const nommee = function (o, n, nom) { const r = plus(o); r[n] = o[n].slice(0, 3).concat([plus(o[n][3], { nom: nom })]); return r; };
  const depart = { objets: plus(T, PIEDS, nommee(H1, 'h1', '(d)'), nommee(H2, 'h2', '(d’)'), O), mobiles: [], deformer: ['A', 'B', 'C'] };
  const finale = function (mobiles) { return { objets: plus(T, PIEDS, H1, H2, H3, O), mobiles: mobiles, garder: ['A', 'B', 'C', 'O'], accepte: large, titre: 'Le triangle ABC et ses trois hauteurs' }; };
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
    id: '5G2s5ex6',
    titre: 'Conjecture de l’orthocentre (Tracenpoche)',
    questions: 5,
    essais: 2,
    note: 'dernier',
    modules: ['figures', 'figure-dynamique', 'choix', 'deroulement'],
    tirer: function (numero) { return { n: numero }; },
    depart: depart,
    fig: function (q) { return FIGURES[q.n]; },
    juger: function (r) { // la troisième hauteur, tracée avec l'outil « perpendiculaire »
      const l = objetsTraces(r.figure, 'perpendiculaire');
      if (l.length > 1) return 'plusieurs';
      const code = MEP.verifierConstruction(depart, r.figure, function (g) { return g.unTrace(function (n) { return g.memeDroite(n, 'BL') || (g.sur('B', n) && g.perpendiculaire(n, 'AC')); }); });
      return code === 'juste' && /,O\)$/.test(l[0]) ? 'sommet' : code;
    },
    temps: function (q) {
      if (q.n < 3) return [{
        consigne: q.n === 1 ? 'En déplaçant le point M, ajuste la droite (AM) pour qu’elle soit la hauteur issue de A.' : 'En déplaçant le point N, ajuste la droite (d’) pour qu’elle soit la hauteur issue de C.',
        saisie: plus({ type: 'figure-dynamique' }, FIGURES[q.n]), figure: function (q, zone, champ) { zone.append(champ('figure')); },
        remarques: { vide: 'Il faut déplacer le point ' + (q.n === 1 ? 'M' : 'N') + ' !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { if (!r.figure) return 'vide'; const g = MEP.figureDe(FIGURES[q.n], r.figure); return (q.n === 1 ? g.perpendiculaire('v', 'd') : g.sur('C', 'v')) ? 'juste' : 'faux'; },
        solution: function (q) { const g = MEP.figureDe(FIGURES[q.n], ''); return { figure: MEP.ecrireFigure(FIGURES[q.n], q.n === 1 ? { M: g.point('H') } : { N: g.point('K') }) }; },
        explication: q.n === 1 ? 'La hauteur issue de A passe par A et elle est perpendiculaire au côté [BC].' : 'La hauteur issue de C passe par C et elle est perpendiculaire au côté [AB].'
      }];
      if (q.n === 3) return [{
        consigne: 'Trace la troisième hauteur du triangle ABC.', essais: 2,
        saisie: { type: 'figure-dynamique:outils', outils: ['perpendiculaire'], depart: depart }, figure: function (q, zone, champ) { zone.append(champ('figure')); },
        remarques: { vide: 'Il faut tracer une droite !', sommet: 'Trace cette droite à partir d’un sommet : par définition, une hauteur passe par un sommet.' },
        messages: { faux: 'Faux !', plusieurs: 'Il faut tracer une seule droite !' },
        verifier: function (q, r) { return exo.juger(r); },
        solution: function () { return { figure: MEP.ecrireConstruction({ d1: ['perpendiculaire', 'AC', 'B'] }) }; },
        explication: 'La troisième hauteur passe par B et elle est perpendiculaire au côté [AC].'
      }, {
        consigne: 'Cette droite semble-t-elle passer par le point O ?', essais: 1,
        saisie: { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 },
        remarques: { vide: 'Il faut choisir une réponse !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { return !r ? 'vide' : r === 'oui' ? 'juste' : 'faux'; }, solution: 'oui', explication: 'Les trois hauteurs semblent passer par le même point O.'
      }];
      if (q.n === 4) return [{
        consigne: ['Déplace les points A et C.', MEP.html('p', {}, 'Les trois hauteurs restent-elles concourantes en O ?')], essais: 1,
        figure: function (q, zone) { return { bloquer: MEP.creerFigure(zone, finale(['A', 'C'])).bloquer }; },
        saisie: { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 },
        remarques: { vide: 'Il faut choisir une réponse !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { return !r ? 'vide' : r === 'oui' ? 'juste' : 'faux'; }, solution: 'oui', explication: 'Quand on déplace A et C, les trois hauteurs passent toujours par O.'
      }];
      return [{
        consigne: function (q, champ) { return ['Complète la conjecture : « Les trois hauteurs d’un triangle sont ', champ('reponse'), ' ».', MEP.html('p', {}, 'Tu peux encore déplacer les points A, B et C.')]; }, essais: 2,
        figure: function (q, zone) { return { bloquer: MEP.creerFigure(zone, finale(['A', 'B', 'C'])).bloquer }; },
        saisie: { type: 'deroulement:mot' }, remarques: { vide: 'Il faut écrire un mot !', accent: 'C’est le bon mot, mais vérifie les accents !' },
        messages: { faux: 'Faux !', deux: '« Sécantes » se dit pour deux droites qui se coupent. Cherche le mot pour trois droites qui passent par le même point.' },
        verifier: function (q, r) { const c = MEP.comparerMot(r, ['concourantes', 'concourante']); return c === 'faux' && ['juste', 'accent'].indexOf(MEP.comparerMot(r, ['sécantes', 'sécante'])) >= 0 ? 'deux' : c; },
        solution: 'concourantes', explication: 'Trois droites qui passent par un même point sont concourantes.',
        exemples: function () { return [['sécantes', 'deux'], ['parallèles', 'faux']]; }, autresJustes: function () { return ['concourante']; }
      }];
    },
    aide: function (zone) { aideTriangle(zone, 'hauteur'); aideConcourantes(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
