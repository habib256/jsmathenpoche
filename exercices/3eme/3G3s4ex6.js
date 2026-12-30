/*
 * 3G3s4ex6.js — « Pyramide »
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
    id: '3G3s4ex6',
    titre: 'Pyramide',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'figure-dynamique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q) { return q.numero > 1 ? ['calculatrice-scientifique'] : []; },
    preparer: function (alea) { return { k: alea.entier(3, 8) }; },
    tirer: function (numero, alea, partie) { return { numero: numero, k: partie.serie.k }; }, // rapport en dixièmes ; SO = 12 cm, AB = 8 cm
    temps: function (q) {
      const S = MEP.sections3G3, c = { h: 12, base: 8, depart: 10, texte: 'On coupe une pyramide régulière SABCD, de base le carré ABCD de centre O, par un plan parallèle à la base. SO = 12 cm. Le plan coupe [SO] en H.' };
      return [q.numero === 1 ? S.placer(c, S.dix(12 * q.k)) : S.temps(exo.fiche(q, c))];
    },
    fiche: function (q, c) {
      const S = MEP.sections3G3, p = S.p, k = S.dix(q.k), sh = S.dix(12 * q.k), T = ['S', 'O', 'H', 'A', 'B', 'C', 'D', '’'], n = function (x) { return [x, S.envers(x)]; };
      const figure = function (zone) { S.reduit(S.svg(zone, 'Pyramide régulière coupée par un plan parallèle à sa base : la section est A’B’C’D’', 420, 420), c, q.k / 10, { cotes: [['A', 'B', '8 cm']] }); };
      // Quotients vrais, mais qui ne servent pas ici : remarque, comme dans l'original.
      const vrais = function (l) { return function (r, fautes) { return fautes.length && fautes.indexOf('k') < 0 && l.some(function (x) { return n(x[0]).indexOf(r.num) >= 0 && n(x[1]).indexOf(r.den) >= 0; }) ? 'autre' : ''; }; };
      const quotient = function (gauche, num, den, autres, texte, phrases, raisons) {
        return {
          champs: { num: S.nom(num, T, { etiquette: 'Numérateur' }), den: S.nom(den, T, { etiquette: 'Dénominateur' }), k: S.nb(k, { etiquette: 'Valeur du quotient' }) }, piege: vrais(autres), remarques: { autre: texte },
          exemples: [[{ num: autres[0][0], den: autres[0][1] }, 'autre'], [{ num: den, den: num }, 'faux']],
          consigne: function (champ) { return phrases.map(p).concat([p([S.f(gauche + ' = {num}/{den} = {k}', champ)])]); }, explication: raisons, figure: figure
        };
      };
      if (q.numero === 2) return quotient('SA’/SA', 'SH', 'SO', [['HA’', 'OA'], ['A’B’', 'AB'], ['SB’', 'SB'], ['SC’', 'SC'], ['SD’', 'SD']], 'Ce quotient ne permet pas de calculer SA’/SA ! Cherche deux longueurs connues.',
        ['On donne : SO = 12 cm et SH = ' + S.lire(sh) + ' cm. Dans le triangle SOA, les droites (HA’) et (OA) sont parallèles.', 'Complète avec un quotient de longueurs connues, puis avec un nombre décimal.'], ['D’après le théorème de Thalès dans le triangle SOA :', S.f('SA’/SA = SH/SO = ' + sh + '/12 = ' + k)]);
      if (q.numero === 3) return quotient('A’B’/AB', 'SA’', 'SA', [['SB’', 'SB'], ['SH', 'SO'], ['HA’', 'OA'], ['SC’', 'SC'], ['SD’', 'SD']], 'Ce quotient est bien égal à A’B’/AB, mais utilise celui que tu viens de calculer !',
        ['Tu viens de calculer SA’/SA. Dans le triangle SAB, les droites (A’B’) et (AB) sont parallèles.', 'Complète avec un quotient de longueurs, puis avec un nombre décimal.'], ['D’après le théorème de Thalès dans le triangle SAB :', S.f('A’B’/AB = SA’/SA = ' + k)]);
      const debut = 'SO = 12 cm, AB = 8 cm et SH = ' + S.lire(sh) + ' cm. Le rapport de la réduction est ' + S.lire(k) + '.';
      return S.reduction(q.numero === 4 ? { exposant: 2, k: k, unite: 'cm²', base: '8²', formule: '8²', un: 'Aire de ABCD', deux: 'Aire de A’B’C’D’', phrase: 'Le carré A’B’C’D’ est une réduction du carré ABCD', debut: debut, figure: figure }
        : { exposant: 3, k: k, unite: 'cm³', base: '8²×12/3', formule: '(8²×12)/3', un: 'Volume de SABCD', deux: 'Volume de SA’B’C’D’', phrase: 'La pyramide SA’B’C’D’ est une réduction de la pyramide SABCD', debut: debut, figure: figure });
    },
    aide: function (zone) {
      const S = MEP.sections3G3, svg = MEP.svg('svg', { viewBox: '0 0 360 300', 'class': 'figure', role: 'img', 'aria-label': 'Triangle SOA rectangle en O et parallèle (MN) à (OA)' });
      S.aide(zone, ['La section d’une pyramide par un plan parallèle à sa base est un polygone de même forme que la base. Le petit solide du haut est une réduction du grand.']);
      zone.append(svg);
      S.trait(svg, [80, 30], [80, 260]); S.trait(svg, [80, 260], [290, 260]); S.trait(svg, [80, 30], [290, 260]); S.trait(svg, [80, 76], [122, 76]);
      [['E', 62, 26], ['P', 62, 270], ['R', 308, 270], ['M', 58, 78], ['N', 142, 70]].forEach(function (x) { MEP.svg('text', { 'class': 'lettre', x: x[1], y: x[2], dy: '.35em' }, svg, x[0]); });
      S.aide(zone, [['Dans le triangle EPR, (MN) est parallèle à (PR). D’après le théorème de Thalès : ', S.f('EM/EP = EN/ER = MN/PR'), '.'], ['Exemple : EM = 2 cm et EP = 10 cm. ', S.f('EM/EP = 2/10 = 0,2'), '. Le rapport de la réduction est 0,2.'],
        ['Dans une réduction de rapport k, les longueurs sont multipliées par k, les aires par k² et les volumes par k³. Ici : ', S.f('0,2² = 0,04'), ' et ', S.f('0,2³ = 0,008'), '.'], 'Aire d’un disque : π × rayon². Aire d’un carré : côté². Volume d’un cône ou d’une pyramide : aire de la base × hauteur ÷ 3.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
