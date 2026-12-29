/*
 * 5G2s1ex3.js — « Droites remarquables »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const DROITES = { mediane: 'médiane', hauteur: 'hauteur', bissectrice: 'bissectrice', mediatrice: 'médiatrice' };
  const DEFINITIONS = {
    mediane: 'Dans un triangle, une droite qui passe par un sommet et par le milieu du côté opposé à ce sommet s’appelle une {nom}.',
    hauteur: 'Dans un triangle, une droite qui passe par un sommet et qui est perpendiculaire au côté opposé à ce sommet s’appelle une {nom}.',
    bissectrice: 'Dans un triangle, une droite qui passe par un sommet en partageant l’angle en ce sommet en deux angles de même mesure s’appelle une {nom}.',
    mediatrice: 'Dans un triangle, une droite qui passe par le milieu d’un côté et qui est perpendiculaire à ce côté s’appelle une {nom}.'
  };
  // Rangs des lettres : 0, 1, 2 le triangle ; 3 milieu de [12] ; 4 pied de la hauteur ; 5 pied de la bissectrice ; 6 autre point de la médiatrice.
  const LECTURES = [
    { d: '03', nom: 'mediane', suite: 'issue de', de: '0' }, { d: '03', nom: 'mediane', suite: 'relative au côté', de: '12' },
    { d: '04', nom: 'hauteur', suite: 'issue de', de: '0' }, { d: '04', nom: 'hauteur', suite: 'relative au côté', de: '12' },
    { d: '05', nom: 'bissectrice', suite: 'issue de', de: '0' }, { d: '36', nom: 'mediatrice', suite: 'du côté', de: '12' }
  ];
  const RAISONS = {
    mediane: '(03) passe par le sommet 0 et par le milieu 3 de [12].', hauteur: '(04) passe par le sommet 0 et elle est perpendiculaire à [12].',
    bissectrice: '(05) passe par le sommet 0 et partage l’angle ^102^ en deux angles de même mesure.', mediatrice: '(36) passe par le milieu 3 de [12] et elle est perpendiculaire à [12].'
  };
  // [sommet 0, bout de gauche, bout de droite] : trois figures
  const FIGURES = [[[160, 60], [55, 325], [650, 325]], [[540, 50], [40, 325], [640, 325]], [[165, 95], [60, 330], [660, 330]]];
  const nommer = function (q, t) { return t.replace(/[0-6]/g, function (c) { return q.lettres[c]; }); };
  const attendu = function (q) { const l = LECTURES[q.lecture]; return nommer(q, l.de); };

  const exo = {
    id: '5G2s1ex3',
    titre: 'Droites remarquables',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/6G3figures'],
    get remarques() { const r = MEP.g3.remarquesNom; return { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: r.ecriture, double: r.double }; },
    messages: { faux: 'Faux !', deux: 'Deux erreurs !' },
    preparer: function (alea) { return alea.melange(Object.keys(DROITES)).concat(alea.melange([0, 1, 2, 3, 4, 5])); },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1], q = { ordre: alea.melange(Object.keys(DROITES)) };
      if (numero < 5) q.nom = s;
      else { q.lecture = s; q.nom = LECTURES[s].nom; q.lettres = MEP.g3.lettres(alea, 7, 7); q.figure = alea.entier(0, 2); }
      return q;
    },
    saisie: function (q) {
      const champs = { nom: { choix: q.ordre.map(function (n) { return [n, DROITES[n]]; }), etiquette: 'Nom de la droite' } };
      if (q.lettres) champs.de = { max: 4, etiquette: 'Sommet ou côté' };
      return { type: 'champs', touches: q.lettres ? q.lettres.slice().sort().concat('[', ']') : [], majuscules: true, champs: champs };
    },
    verifier: function (q, r) {
      if (!q.lettres) return !r.nom ? 'vide' : r.nom === q.nom ? 'juste' : 'faux';
      if (!r.nom && !r.de) return 'vide';
      if (!r.nom || !r.de) return 'incomplet';
      const c = MEP.g3.jugerNom([attendu(q)], r.de);
      if (c === 'double' || c === 'ecriture' && !(attendu(q).length === 2 && /^[A-Z]$/.test(r.de))) return c;
      return r.nom === q.nom ? c === 'juste' ? 'juste' : 'faux' : c === 'juste' ? 'faux' : 'deux';
    },
    fautes: function (q, r) { const l = r.nom === q.nom ? [] : ['nom']; return q.lettres && MEP.g3.jugerNom([attendu(q)], r.de) !== 'juste' ? l.concat('de') : l; },
    solution: function (q) { return q.lettres ? { nom: q.nom, de: MEP.g3.ecrireNom(attendu(q)) } : { nom: q.nom }; },
    autresJustes: function (q) { return q.lettres ? MEP.g3.autresNoms([attendu(q)]).map(function (n) { return { nom: q.nom, de: n }; }) : []; },
    exemples: function (q) {
      const autre = q.ordre.filter(function (n) { return n !== q.nom; })[0];
      if (!q.lettres) return [[{ nom: autre }, 'faux']];
      const s = exo.solution(q).de, segment = s.length > 1, faux = segment ? '[' + q.lettres[0] + q.lettres[1] + ']' : q.lettres[1];
      return [[{ nom: autre, de: s }, 'faux'], [{ nom: q.nom, de: faux }, 'faux'], [{ nom: autre, de: faux }, 'deux'], [{ nom: q.nom, de: segment ? q.lettres[0] : '[' + q.lettres[1] + q.lettres[2] + ']' }, 'faux'],
        [{ nom: q.nom, de: '[' + q.lettres[1] + q.lettres[1] + ']' }, 'double'], [{ nom: q.nom, de: '[' + q.lettres[1] }, 'ecriture'], [{ nom: q.nom, de: '' }, 'incomplet'], [{ nom: '', de: s }, 'incomplet']];
    },
    explication: function (q) { return q.lettres ? MEP.g3.phrase(nommer(q, RAISONS[q.nom])) : 'Retiens bien cette définition.'; },
    consigne: function (q, champ) {
      if (!q.lettres) return MEP.g3.phrase(DEFINITIONS[q.nom], champ);
      const l = LECTURES[q.lecture];
      return MEP.g3.phrase(nommer(q, 'Pour le triangle 012, la droite (' + l.d + ') est la ') + '{nom} ' + l.suite + ' {de}', champ);
    },
    figure: function (q, zone) {
      if (!q.lettres) { zone.hidden = true; return; }
      const f = FIGURES[q.figure], n = q.lettres, A = f[0], B = f[1], C = f[2], ab = MEP.g3.distance(A, B), ac = MEP.g3.distance(A, C), y = B[1];
      const D = [(B[0] + C[0]) / 2, y], E = [A[0], y], F = [Math.round(B[0] + (C[0] - B[0]) * ab / (ab + ac)), y], M = [D[0], 45], P = {}, lettres = {}, angles = {}, marques = {};
      [A, B, C, D, E, F, M].forEach(function (p, i) { P[n[i]] = p; });
      [[A[0] < D[0] ? -20 : 20, -10], [-14, 14], [14, 14], [0, 26], [0, 26], [0, 26], [20, 6]].forEach(function (d, i) { lettres[n[i]] = d; });
      const c = function (s) { return nommer(q, s); }, svg = MEP.g3.feuille(zone, [20, 10, 680, 360], c('Triangle 012 et quatre droites : (03), (04), (05) et (36)'));
      [[A, D], [A, E], [A, F], [M, D]].forEach(function (d) { // chaque droite dépasse un peu sous le triangle
        const l = MEP.g3.distance(d[0], d[1]), k = 14 / l;
        MEP.svg('path', { 'class': 'trait', 'stroke-width': 1.3, d: 'M' + (d[0][0] - (d[1][0] - d[0][0]) * k).toFixed(1) + ' ' + (d[0][1] - (d[1][1] - d[0][1]) * k).toFixed(1) + 'L' + (d[1][0] + (d[1][0] - d[0][0]) * k).toFixed(1) + ' ' + (d[1][1] + (d[1][1] - d[0][1]) * k).toFixed(1) }, svg);
      });
      angles[c('105')] = { traits: 1, rayon: 44 };
      angles[c('502')] = { traits: 1, rayon: 50 };
      marques[c('13')] = 2;
      marques[c('32')] = 2;
      MEP.g3.dessiner(svg, { points: P, polygones: [c('012')], marques: marques, angles: angles, droits: [c(E[0] < D[0] ? '041' : '042'), c(E[0] < D[0] ? '632' : '631')], lettres: lettres });
      MEP.croix(M[0], M[1], svg);
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 800, 175], 'Quatre triangles RST, chacun avec une droite remarquable', 'schema');
      ['médiane', 'hauteur', 'bissectrice', 'médiatrice'].forEach(function (t, i) {
        const x = 200 * i, R = [x + 70, 30], S = [x + 30, 125], U = [x + 165, 125], rs = MEP.g3.distance(R, S), ru = MEP.g3.distance(R, U), pied = [[x + 97.5, 125], [x + 70, 125], [x + 30 + 135 * rs / (rs + ru), 125], [x + 97.5, 125]][i], P = { R: R, S: S, T: U, P: pied, H: [x + 97.5, 25] };
        const f = { points: P, polygones: ['RST'], tirets: [i === 3 ? 'HP' : 'RP'], lettres: { P: null, H: null } };
        if (i === 0 || i === 3) f.marques = { SP: 1, PT: 1 };
        if (i === 1) f.droits = ['RPT'];
        if (i === 3) f.droits = ['HPT'];
        if (i === 2) f.angles = { SRP: { traits: 1, rayon: 26 }, PRT: { traits: 1, rayon: 32 } };
        MEP.g3.dessiner(svg, f);
        MEP.svg('text', { 'class': 'legende', x: x + 97, y: 165 }, svg, t);
      });
      ['Médiane : elle passe par un sommet et par le milieu du côté opposé.', 'Hauteur : elle passe par un sommet et elle est perpendiculaire au côté opposé.', 'Bissectrice : elle partage l’angle d’un sommet en deux angles de même mesure.', 'Médiatrice : elle passe par le milieu d’un côté et elle est perpendiculaire à ce côté. En général, elle ne passe pas par un sommet.',
        'La médiane qui passe par R est « issue de R » ; on dit aussi « relative au côté [ST] », car [ST] est le côté opposé à R. C’est pareil pour une hauteur.'].forEach(function (t) { zone.append(h('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
