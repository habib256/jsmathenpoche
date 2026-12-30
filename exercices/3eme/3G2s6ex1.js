/*
 * 3G2s6ex1.js — « Relation fondamentale »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo', 'figure-dynamique'];
  const exo = {
    id: '3G2s6ex1',
    titre: 'Relation fondamentale',
    questions: 5,
    essais: 2,
    modules: MODULES,
    remarques: { bouge: 'Place d’abord les points A et B !', vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return q.att ? MEP.trigo3G2s4.erreurs(q, r) : 'Faux !'; }, oa: 'Faux ! Le point A est mal placé : OA doit mesurer 1 dm.', droit: 'Faux ! Le triangle OAB doit être rectangle en B, et non en A.', angle: 'Faux ! Le point B est mal placé : le triangle OAB doit être rectangle en B.' },
    preparer: function (alea) { return { a: alea.entier(22, 32) }; }, // les cinq questions portent sur la même figure
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, q = { rang: numero, n: { O: 'O', A: 'A', B: 'B' }, a: partie && partie.serie && partie.serie.a || alea.entier(22, 32) };
      if (numero === 2) q.att = { n: K.longueur(q, 'OB', 'Numérateur'), d: K.longueur(q, 'OA', 'Dénominateur'), x: K.longueur(q, 'OB', 'Longueur égale au cosinus') };
      if (numero === 3) q.att = { n: K.longueur(q, 'AB', 'Numérateur'), d: K.longueur(q, 'OA', 'Dénominateur'), x: K.longueur(q, 'AB', 'Longueur égale au sinus') };
      if (numero > 3) { q.att = { n: K.longueur(q, 'OB', 'Première longueur'), d: K.longueur(q, 'AB', 'Deuxième longueur') }; q.ech = [['n', 'd']]; }
      if (numero === 5) { q.att.h = K.longueur(q, 'OA', 'Hypoténuse'); q.att.x = K.nombre(1, 'Résultat'); }
      return q;
    },
    // Question 1 : A sur [Ox) et B sur [Oy), à déplacer ; 1 dm = 500 unités de la feuille.
    description: function (q) {
      const r = q.a * Math.PI / 180, x0 = 60, y0 = 380;
      return {
        echelle: 500,
        objets: {
          O: ['point', x0, y0, { lettre: [-18, 8] }], X: ['point', x0 + 600, y0, { cache: true }], Y: ['point', x0 + 600 * Math.cos(r), y0 - 600 * Math.sin(r), { cache: true }],
          x: ['demi-droite', 'O', 'X', { style: 'fin' }], y: ['demi-droite', 'O', 'Y', { style: 'fin' }], sx: ['segment', 'O', 'X', { cache: true }], sy: ['segment', 'O', 'Y', { cache: true }],
          A: ['sur', 'sx', .5, { lettre: [0, 24] }], B: ['sur', 'sy', .75, { lettre: [-6, -22] }], t: ['polygone', 'O', 'A', 'B'], a: ['angle', 'A', 'O', 'B', { rayon: 60 }],
          tx: ['texte', x0 + 620, y0 + 24, 'x'], ty: ['texte', x0 + 610 * Math.cos(r) - 24 * Math.sin(r), y0 - 610 * Math.sin(r) - 24 * Math.cos(r), 'y'] // à côté des demi-droites
        },
        mobiles: ['A', 'B'], pas: { A: 5, B: 1 }, titre: 'Demi-droites [Ox) et [Oy), avec les points A et B à placer',
        mesures: [{ nom: 'OA', valeur: function (g) { return g.distance('O', 'A'); }, unite: 'dm', arrondi: 2 }, { nom: 'Angle OBA', valeur: function (g) { return g.angle('O', 'B', 'A'); }, unite: '°' }]
      };
    },
    verifier: function (q, r) {
      if (q.att) return MEP.trigo3G2s4.verifier(q, r);
      if (!r || !r.figure) return 'bouge';
      const g = MEP.figureDe(exo.description(q), r.figure);
      if (!g.mesure('OA').egale(MEP.nb('1'))) return 'oa';
      return g.angleEgal(['O', 'B', 'A'], 90, 1.2) ? 'juste' : g.angleEgal(['O', 'A', 'B'], 90, 1.2) ? 'droit' : 'angle';
    },
    fautes: function (q, r) { return q.att ? MEP.trigo3G2s4.fautes(q, r) : exo.verifier(q, r) === 'oa' ? ['figure:A'] : ['figure:B']; },
    solution: function (q) { return q.att ? MEP.trigo3G2s4.solution(q) : { figure: MEP.ecrireFigure(exo.description(q), { A: 5 / 6, B: Math.round(500 * Math.cos(q.a * Math.PI / 180)) / 600 }) }; },
    exemples: function (q) { return q.att ? MEP.trigo3G2s4.exemples(q) : []; },
    autresJustes: function (q) { return q.att ? MEP.trigo3G2s4.autresJustes(q) : []; },
    saisie: function (q) { return q.att ? MEP.trigo3G2s4.saisie(q) : Object.assign({ type: 'figure-dynamique' }, exo.description(q)); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, carre = function (n) { return [champ(n), '²']; }, bloc = function (l) { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, l); };
      if (q.rang === 1) return [R.p('Place le point A sur la demi-droite [Ox) tel que OA = 1 dm.'), R.p('Place ensuite le point B sur la demi-droite [Oy) tel que le triangle OAB soit rectangle en B.')];
      const debut = R.p('Le triangle OAB est rectangle en B et OA = 1 dm. Les longueurs sont en décimètres. On note α l’angle ', MEP.chapeau('AOB'), '.');
      if (q.rang < 4) return [debut, R.p(R.egalite(q.rang === 2 ? 'cos' : 'sin', 'α', champ('n'), champ('d')), ' ', bloc(['= ', champ('x')]))];
      if (q.rang === 4) return [debut, R.p('D’après le théorème de Pythagore :'), R.p(bloc(['OA² = '].concat(carre('n'), ' + ', carre('d'))))];
      return [debut, R.p('On sait que cos α = OB et sin α = AB. Donc :'), R.p('(cos α)² + (sin α)²'), R.p(bloc(['= '].concat(carre('n'), ' + ', carre('d')))), R.p(bloc(['= '].concat(carre('h'), ' = ', champ('x'))))];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4;
      if (q.rang === 1) return 'OA = 1 dm. L’angle droit est en B : (AB) est perpendiculaire à [Oy), et [OA] est l’hypoténuse.';
      if (q.rang < 4) { const cos = q.rang === 2; return R.lignes([['[OA] est l’hypoténuse, ' + (cos ? '[OB] est le côté adjacent' : '[AB] est le côté opposé') + ' à l’angle α.'], [R.f((cos ? 'cos(α) = OB' : 'sin(α) = AB') + '/OA'), ' et OA = 1, donc ' + (cos ? 'cos α = OB' : 'sin α = AB') + '.']]); }
      if (q.rang === 4) return R.lignes([['[OA] est l’hypoténuse : ', R.f('OA² = OB²+AB²'), '.']]);
      return R.lignes([['D’après la question précédente, ', R.f('OB²+AB² = OA²'), ' et ', R.f('OA² = 1² = 1'), '.'], 'Pour tout angle aigu α : (cos α)² + (sin α)² = 1.']);
    },
    figure: function (q, zone, champ) {
      if (!q.att) { zone.append(champ('figure')); return undefined; }
      const r = q.a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
      MEP.cos4G4.figure(zone, { n: {} }, { titre: 'Triangle OAB rectangle en B', points: { O: [0, 0], A: [1, 0], B: [c * c, c * s], X: [1.18, 0], Y: [1.12 * c, 1.12 * s] }, muets: ['X', 'Y'], polygones: ['OAB'], segments: ['AX', 'BY'], droits: ['OBA'], angles: [['AOB', 'α', 50]], mesures: [['OA', '1 dm', 'B']], cadre: [60, 60, 480, 250], lettres: { O: [-18, 8], A: [0, 24], B: [-8, -20] },
        plus: function (svg, P) { MEP.g3.ecrire([P.X[0] + 12, P.X[1] + 2], 'x', svg); MEP.g3.ecrire([P.Y[0] + 12, P.Y[1] - 4], 'y', svg); } });
      return undefined;
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      R.puces(zone, ['L’hypoténuse est le côté opposé à l’angle droit.', ['Quand l’hypoténuse mesure 1, les quotients sont simples : ', R.f('DF/1 = DF'), '.'], ['Théorème de Pythagore dans ce triangle : ', R.f('FG² = DF²+DG²'), '.'], 'Pour placer un point au plus juste, utilise les flèches.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
