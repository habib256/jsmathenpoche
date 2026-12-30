/*
 * 3G3s5ex8.js — « Sablier »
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
    id: '3G3s5ex8',
    titre: 'Sablier',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '^', '√'] },
    // c : en dixièmes de centimètre ; IB = 3c, SB = 5c, SI = 4c ; k : rapport en dixièmes. Débit : 0,5 cm³ par seconde.
    preparer: function (alea) {
      const s = {};
      do { s.c = alea.entier(20, 30); s.k = alea.entier(5, 8); s.v = MEP.sections3G3.arrondi(exo.sable(s), 0); } while (!MEP.loinDuMilieu(exo.sable(s), 0));
      return s;
    },
    sable: function (s) { const x = MEP.sections3G3.dix; return '12×' + x(s.c) + '³×' + x(s.k) + '³×π'; },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, n = q.numero, x = S.dix, L = S.lire, cm = function (v) { return L(x(v)) + ' cm'; }, c = x(q.c), k = x(q.k), grand = S.exact('12×' + c + '³'), sa = S.exact('5×' + c + '×' + k), t = 2 * Number(q.v);
      const debut = 'Un sablier est formé de deux cônes de révolution identiques, de même sommet S. Le disque de centre I et de rayon [IB] est la base du cône du haut.', figure = function (zone) { exo.dessiner(q, zone); };
      const minutes = { champs: { min: S.nb(Math.floor(t / 60), { max: 4, etiquette: 'Minutes' }), s: S.nb(t % 60, { max: 4, etiquette: 'Secondes' }) } };
      return [S.temps([,
        { champs: { si: S.nb('4×' + c, { etiquette: 'Hauteur SI' }) }, consigne: function (champ) { return [p(debut), p('IB = ' + cm(3 * q.c) + ' et SB = ' + cm(5 * q.c) + '. Calcule la valeur exacte de la hauteur SI.'), p(['SI = ', S.serre([champ('si'), ' cm'])])]; }, explication: ['Le triangle SIB est rectangle en I. D’après le théorème de Pythagore : SB² = SI² + IB².', S.f('SI² = ' + x(5 * q.c) + '²−' + x(3 * q.c) + '² = ' + S.exact('16×' + c + '²')), 'SI = ' + cm(4 * q.c) + '.'], figure: figure },
        { champs: { v: S.nb('12×' + c + '³', { pi: true, max: 9, etiquette: 'Volume exact' }) }, consigne: function (champ) { return [p(debut), p('IB = ' + cm(3 * q.c) + ' et SI = ' + cm(4 * q.c) + '. Calcule la valeur exacte du volume V du cône du haut.'), p(['V = ', S.serre([champ('v'), ' cm³'])])]; }, explication: [S.f('V = (π×' + x(3 * q.c) + '²×' + x(4 * q.c) + ')/3 = ' + grand + 'π'), 'V = ' + L(grand) + 'π cm³.'], figure: figure },
        { champs: { k: S.nb(k, { etiquette: 'Coefficient de réduction' }) }, consigne: function (champ) { return [p('Le sable remplit le cône du haut jusqu’au point A de [SB]. SB = ' + cm(5 * q.c) + ' et SA = ' + L(sa) + ' cm.'), p(['Le cône de sable est une réduction du cône du haut, de coefficient ', S.serre([champ('k'), ' (nombre décimal).'])])]; }, explication: [S.f('SA/SB = ' + sa + '/' + x(5 * q.c) + ' = ' + k)], figure: figure },
        { champs: { v: S.nb(exo.sable(q), { rang: 0, etiquette: 'Volume du sable' }) }, consigne: function (champ) { return [p('Le volume du cône du haut est ' + L(grand) + 'π cm³. Le cône de sable en est une réduction de coefficient ' + L(k) + '.'), p('Calcule le volume du sable, arrondi au cm³.'), p(['Volume du sable ≈ ', S.serre([champ('v'), ' cm³'])])]; }, explication: ['Les volumes sont multipliés par k³.', S.f(k + '³×' + grand + 'π = ' + S.exact(k + '³') + '×' + grand + 'π'), 'Le volume du sable est d’environ ' + L(q.v) + ' cm³.'], figure: figure },
        { champs: minutes.champs, remarques: { convertir: 'La durée est juste, mais il y a 60 secondes dans une minute : écris moins de 60 secondes !' }, piege: function (r, fautes) { return fautes.length && /^\d+$/.test(r.min) && /^\d+$/.test(r.s) && 60 * Number(r.min) + Number(r.s) === t ? 'convertir' : ''; },
          exemples: [[{ min: '0', s: String(t) }, 'convertir'], [{ min: String(Math.floor(t / 240)), s: String(Math.floor(t / 4) % 60) }, 'faux']],
          consigne: function (champ) { return [p('Le sablier contient ' + L(q.v) + ' cm³ de sable, qui s’écoule à raison de 0,5 cm³ par seconde.'), p('Au bout de combien de temps tout le sable s’est-il écoulé ?'), p([S.serre([champ('min'), ' min']), ' ', S.serre([champ('s'), ' s'])])]; }, explication: [S.f(q.v + '/0,5 = ' + t), t + ' s = ' + Math.floor(t / 60) + ' min ' + t % 60 + ' s, car ' + t + ' = 60 × ' + Math.floor(t / 60) + ' + ' + t % 60 + '.'], figure: figure }
      ][n])];
    },
    dessiner: function (q, zone) {
      const k = q.k / 10, plein = q.numero > 2, pts = { S: [0, 0, 4], I: [0, 0, 8], B: [3, 0, 8] }, svg = MEP.sections3G3.svg(zone, 'Sablier : deux cônes de même sommet S', 420, 460);
      if (plein) pts.A = [3 * k, 0, 4 + 4 * k];
      MEP.dessinerSolide(svg, MEP.solide('assemblage', { parties: [{ genre: 'cone', rayon: 3, hauteur: 4 }, { genre: 'cone', rayon: 3, hauteur: 4, renverse: true }] }), { vue: [0, 16], points: pts, section: plein ? { plan: { hauteur: 4 + 4 * k } } : undefined, segments: [['S', 'I'], ['I', 'B']], droits: [['S', 'I', 'B']] });
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, ['L’axe d’un cône est perpendiculaire à sa base : la hauteur, un rayon de la base et une génératrice forment un triangle rectangle.', ['Exemple : génératrice 13 cm et rayon 5 cm. ', S.f('h² = 13²−5² = 144'), ', donc h = 12 cm. Volume exact : ', S.f('(π×5²×12)/3 = 100π'), ' cm³.'],
        ['Coefficient d’une réduction : petite longueur ÷ grande longueur. Les volumes sont multipliés par k³. Exemple : k = 0,1 donne ', S.f('0,1³ = 0,001'), '.'], 'Durée = volume ÷ débit. Exemple : avec un débit de 2 cm³ par seconde, 170 cm³ s’écoulent en 85 s, soit 1 min 25 s.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
