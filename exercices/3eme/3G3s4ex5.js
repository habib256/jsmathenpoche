/*
 * 3G3s4ex5.js — « Cône »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '3G3s4ex5',
    titre: 'Cône',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'figure-dynamique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q) { return q.numero > 2 ? ['calculatrice-scientifique'] : []; },
    preparer: function (alea) { return { k: alea.entier(3, 8) }; },
    tirer: function (numero, alea, partie) { return { numero: numero, k: partie.serie.k }; }, // rapport en dixièmes ; SO = 24 cm, OA = 9 cm
    temps: function (q) {
      const S = MEP.sections3G3, c = { cone: true, h: 24, base: 9, depart: 20, texte: 'On coupe un cône de sommet S et de base le disque de centre O par un plan parallèle à la base. SO = 24 cm. Le plan coupe [SO] en H.' };
      return [q.numero === 1 ? S.placer(c, S.dix(24 * q.k)) : S.temps(exo.fiche(q, c))];
    },
    fiche: function (q, c) {
      const S = MEP.sections3G3, p = S.p, k = S.dix(q.k), sh = S.dix(24 * q.k), T = ['S', 'O', 'H', 'A', '’'], n = function (x) { return [x, S.envers(x)]; };
      const figure = function (zone) { S.reduit(S.svg(zone, 'Cône coupé par un plan parallèle à sa base', 420, 420), c, q.k / 10, q.numero === 2 ? {} : { cadrer: ['_R'], cotes: [['_P', '_Q', '24 cm', 'fin', 'gauche'], ['O', 'A', '9 cm']] }); };
      if (q.numero === 2) return {
        champs: { d1: S.nom('HA’', T, { etiquette: 'Première droite' }), d2: S.nom('OA', T, { etiquette: 'Deuxième droite' }), th: S.mot('Thalès', { majuscule: 'T', etiquette: 'Nom du théorème' }), den: S.nom('SA', T, { etiquette: 'Dénominateur du premier quotient' }), n1: S.nom('SH', T, { etiquette: 'Numérateur du deuxième quotient' }), b1: S.nom('SO', T, { etiquette: 'Dénominateur du deuxième quotient' }), n2: S.nom('HA’', T, { etiquette: 'Numérateur du troisième quotient' }), b2: S.nom('OA', T, { etiquette: 'Dénominateur du troisième quotient' }) },
        groupes: [{ champs: ['d1', 'd2'], cas: [{ d1: n('HA’'), d2: n('OA') }, { d1: n('OA'), d2: n('HA’') }] }, { champs: ['n1', 'b1', 'n2', 'b2'], cas: [{ n1: n('SH'), b1: n('SO'), n2: n('HA’'), b2: n('OA') }, { n1: n('HA’'), b1: n('OA'), n2: n('SH'), b2: n('SO') }] }],
        consigne: function (champ) { return [p('Le plan parallèle à la base coupe [SO] en H et [SA] en A’.'), p(['Dans le triangle SOA, les droites ', S.serre(['(', champ('d1'), ')']), ' et ', S.serre(['(', champ('d2'), ')']), ' sont parallèles.']), p(['Donc, d’après le théorème de ', champ('th'), ' :']), p([S.f('SA’/{den} = {n1}/{b1} = {n2}/{b2}', champ)])]; },
        explication: ['Le plan de la section est parallèle à la base, donc (HA’) et (OA) sont parallèles.', ['D’après le théorème de Thalès : ', S.f('SA’/SA = SH/SO = HA’/OA'), '.']], figure: figure
      };
      const debut = 'SO = 24 cm, OA = 9 cm et SH = ' + S.lire(sh) + ' cm. Le rapport de la réduction est ' + S.lire(k) + '.';
      if (q.numero === 3) return {
        champs: { k: S.nb(k, { etiquette: 'Valeur des quotients' }) },
        consigne: function (champ) { return [p('On donne : SO = 24 cm et SH = ' + S.lire(sh) + ' cm.'), p('Calcule la valeur des quotients. Écris un nombre décimal.'), p([S.f('SA’/SA = HA’/OA = {k}', champ)])]; },
        explication: [S.f('SA’/SA = HA’/OA = SH/SO = ' + sh + '/24 = ' + k)], figure: figure
      };
      return S.reduction(q.numero === 4 ? { exposant: 2, k: k, pi: true, unite: 'cm²', base: '9²', formule: 'π×9²', un: 'Aire du disque de rayon [OA]', deux: 'Aire du disque de rayon [HA’]', phrase: 'Le disque de rayon [HA’] est une réduction du disque de rayon [OA]', debut: debut, figure: figure }
        : { exposant: 3, k: k, pi: true, unite: 'cm³', base: '9²×24/3', formule: '(π×9²×24)/3', un: 'Volume du grand cône', deux: 'Volume du petit cône', phrase: 'Le petit cône est une réduction du grand cône', debut: debut, figure: figure });
    },
    aide: function (zone) {
      const S = MEP.sections3G3, svg = MEP.svg('svg', { viewBox: '0 0 360 300', 'class': 'figure', role: 'img', 'aria-label': 'Triangle SOA rectangle en O et parallèle (MN) à (OA)' });
      S.aide(zone, ['La section d’un cône de révolution par un plan parallèle à sa base est un cercle. Le petit solide du haut est une réduction du grand.']);
      zone.append(svg);
      S.trait(svg, [80, 30], [80, 260]); S.trait(svg, [80, 260], [290, 260]); S.trait(svg, [80, 30], [290, 260]); S.trait(svg, [80, 76], [122, 76]);
      [['E', 62, 26], ['P', 62, 270], ['R', 308, 270], ['M', 58, 78], ['N', 142, 70]].forEach(function (x) { MEP.svg('text', { 'class': 'lettre', x: x[1], y: x[2], dy: '.35em' }, svg, x[0]); });
      S.aide(zone, [['Dans le triangle EPR, (MN) est parallèle à (PR). D’après le théorème de Thalès : ', S.f('EM/EP = EN/ER = MN/PR'), '.'], ['Exemple : EM = 2 cm et EP = 10 cm. ', S.f('EM/EP = 2/10 = 0,2'), '. Le rapport de la réduction est 0,2.'],
        ['Dans une réduction de rapport k, les longueurs sont multipliées par k, les aires par k² et les volumes par k³. Ici : ', S.f('0,2² = 0,04'), ' et ', S.f('0,2³ = 0,008'), '.'], 'Aire d’un disque : π × rayon². Aire d’un carré : côté². Volume d’un cône ou d’une pyramide : aire de la base × hauteur ÷ 3.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
