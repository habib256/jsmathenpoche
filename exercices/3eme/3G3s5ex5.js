/*
 * 3G3s5ex5.js — « Cônes de liquide (verre à moitié plein) »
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
    id: '3G3s5ex5',
    titre: 'Cônes de liquide (verre à moitié plein)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '^', '√'] },
    tirer: function (numero) { return { numero: numero }; }, // verre fixe : diamètre 8 cm, hauteur 7,5 cm, rempli à mi-hauteur
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, n = q.numero, verre = 'Un verre a la forme d’un cône de révolution de diamètre 8 cm et de hauteur 7,5 cm.', moitie = 'On le remplit jusqu’à la moitié de sa hauteur.';
      const figure = function (zone) { S.verre(S.svg(zone, 'Verre conique posé sur sa pointe', 420, 400), 4, 7.5, n > 1 ? .5 : 0, ['8 cm', '7,5 cm']); };
      return [S.temps([,
        { champs: { v: S.nb('4²×7,5/3', { pi: true, etiquette: 'Volume du verre' }) }, consigne: function (champ) { return [p(verre), p('Calcule la valeur exacte de son volume.'), p(['V = ', S.serre([champ('v'), ' cm³'])])]; }, explication: ['Le rayon est 8 ÷ 2 = 4 cm.', S.f('V = (π×4²×7,5)/3 = 40π'), 'V = 40π cm³.'], figure: figure },
        { champs: { k: S.nb('0,5', { etiquette: 'Coefficient de réduction' }) }, consigne: function (champ) { return [p(verre + ' ' + moitie), p(['Le cône de liquide est une réduction du verre, de coefficient ', S.serre([champ('k'), ' (nombre décimal).'])]), p('À ton avis, le verre est-il à moitié plein ? Garde ta réponse en tête : tu la vérifieras à la fin.')]; }, explication: ['La hauteur du liquide est la moitié de la hauteur du verre : le coefficient de réduction est 0,5.'], figure: figure },
        { champs: { k: S.nb('0,5³', { etiquette: 'Coefficient des volumes' }) }, consigne: function (champ) { return [p('Le cône de liquide est une réduction du verre, de coefficient 0,5.'), p(['Le volume du liquide est donc celui du verre multiplié par ', S.serre([champ('k'), ' (nombre décimal).'])])]; }, explication: ['Dans une réduction de coefficient k, les volumes sont multipliés par k³.', S.f('0,5³ = 0,125')], figure: figure },
        { champs: { k: S.nb('0,5³', { etiquette: 'Coefficient des volumes' }), v: S.nb('40×0,5³', { pi: true, etiquette: 'Volume du liquide' }) }, consigne: function (champ) { return [p('Volume du verre : V = 40π cm³. Le cône de liquide est une réduction du verre, de coefficient 0,5.'), p(['Volume du liquide : ', S.serre([champ('k'), ' × V'])]), p(['Valeur exacte : ', S.serre([champ('v'), ' cm³'])])]; }, explication: [S.f('0,125×40π = 5π'), 'Le volume du liquide est 5π cm³.'], figure: figure },
        { essais: 1, champs: { avis: S.liste([['oui', 'oui'], ['non', 'non']], 'non', { boutons: true, etiquette: 'Le verre est-il à moitié plein ?' }) }, consigne: function (champ) { return [p('Volume du verre : 40π cm³. Volume du liquide : 5π cm³. Compare avec l’idée que tu avais au début.'), p(['Le verre est-il à moitié plein ? ', champ('avis')]), p('Tu n’as droit qu’à un seul essai.')]; }, explication: ['Non ! Le volume du liquide est 8 fois plus petit que celui du verre : 40 ÷ 5 = 8. Il faudrait 20π cm³ pour que le verre soit à moitié plein.'], figure: figure }
      ][n])];
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, [['Volume d’un cône : ', S.f('V = (π×r²×h)/3'), '. Attention : r est le rayon, pas le diamètre. La valeur exacte garde le nombre π.'], ['Exemple : r = 3 cm et h = 10 cm. ', S.f('V = (π×9×10)/3 = 30π'), ' cm³.'],
        'Le coefficient d’une réduction est le quotient d’une longueur du petit solide par la longueur correspondante du grand.', ['Si les longueurs sont multipliées par k, les volumes sont multipliés par k³. Exemple : pour k = 0,2, ', S.f('0,2³ = 0,008'), '.'], 'Un récipient est à moitié plein quand le volume du liquide est la moitié du sien.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
