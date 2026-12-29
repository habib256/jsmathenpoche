/*
 * 5G3s3ex3.js — « Propriétés des quadrilatères particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const G = MEP.g3, O5 = MEP.g5o;
    const DEPARTS = { rectangle: { A: [230, 165], B: [440, 130], h: 110 }, losange: { A: [250, 300], B: [400, 335], t: 70 }, carre: { A: [270, 110], B: [425, 85] } };
    const LISTES = {
      longueur: [['p', 'sont perpendiculaires'], ['l', 'ont la même longueur'], ['x', 'sont parallèles']],
      milieuRectangle: [['p', 'sont perpendiculaires'], ['x', 'sont parallèles'], ['m', 'ont le même milieu']],
      milieuLosange: [['m', 'ont le même milieu'], ['l', 'ont la même longueur'], ['x', 'sont parallèles']],
      toutes: [['m', 'ont le même milieu'], ['l', 'ont la même longueur'], ['p', 'sont perpendiculaires'], ['x', 'sont parallèles']],
      duRectangle: [['c', 'carré'], ['l', 'losange'], ['p', 'parallélogramme']],
      duLosange: [['c', 'carré'], ['p', 'parallélogramme'], ['r', 'rectangle']]
    };
    const SI = { rectangle: 'Si un quadrilatère est un rectangle,', losange: 'Si un quadrilatère est un losange,', carre: 'Si un quadrilatère est un carré,' };
    const OBSERVE = ' Tu peux encore déplacer la figure.', DEMI = ['OA', 'OC', 'OB', 'OD'];
    const distinctes = function (c) { return ['a', 'b', 'd'].map(function (n) { return c[n]; }).filter(function (v, i, l) { return l.indexOf(v) === i; }); };
    return O5.exercice({
      id: '5G3s3ex3',
      titre: 'Propriétés des quadrilatères particuliers',
      LISTES: LISTES,
      tirer: function (numero, alea) {
        const genre = numero < 5 ? 'rectangle' : numero < 9 ? 'losange' : 'carre', q = { genre: genre, etat: DEPARTS[genre], diagonales: true }, c = alea.entier(4, 7);
        const l = alea.entier(3, 5), t = alea.signe() * alea.entier(5, 18);
        if (numero === 1) return Object.assign(q, { but: O5.placer(genre, 2 * l, l, 90, t), double: true, voir: ['AB', 'BC', 'AC', 'BD'], intro: ['Déplace les sommets du rectangle ABCD pour que sa longueur soit le double de sa largeur. Observe bien les longueurs des diagonales.'] });
        if (numero === 2) return Object.assign(q, { voir: ['AB', 'BC', 'AC', 'BD'], intro: ['Complète maintenant la propriété.' + OBSERVE], listes: { a: 'longueur' }, attendu: { a: 'l' }, lignes: [SI[genre], 'alors ses diagonales {a}.'] });
        if (numero === 3) return Object.assign(q, { but: O5.placer(genre, 2 * l, l, 90, t), double: true, voir: ['AB', 'BC'].concat(DEMI), intro: ['Déplace les sommets du rectangle ABCD pour que sa largeur soit la moitié de sa longueur. Observe bien les longueurs des demi-diagonales.'] });
        if (numero === 4) return Object.assign(q, { voir: DEMI, intro: ['Complète maintenant les propriétés.' + OBSERVE], listes: { a: 'milieuRectangle', b: 'duRectangle' }, attendu: { a: 'm', b: 'p' }, lignes: [SI[genre], 'alors ses diagonales {a}.', 'Donc un rectangle est un {b}.'] });
        if (numero === 5 || numero === 7) return Object.assign(q, { but: O5.placer(genre, c, c, alea.entier(50, 75), t), cote: c, voir: numero === 5 ? ['AB', 'AOB'] : ['AB'].concat(DEMI), intro: ['Déplace les sommets du losange ABCD pour que ses côtés mesurent ' + G.cm(c, 0) + '. ' + (numero === 5 ? 'Observe bien l’angle des diagonales.' : 'Observe bien les demi-diagonales.')] });
        if (numero === 6) return Object.assign(q, { voir: ['AB', 'AOB'], intro: ['Complète maintenant la propriété.' + OBSERVE], listes: { a: 'longueur' }, attendu: { a: 'p' }, lignes: [SI[genre], 'alors ses diagonales {a}.'] });
        if (numero === 8) return Object.assign(q, { voir: DEMI, intro: ['Complète maintenant les propriétés.' + OBSERVE], listes: { a: 'milieuLosange', b: 'duLosange' }, attendu: { a: 'm', b: 'p' }, lignes: [SI[genre], 'alors ses diagonales {a}.', 'Donc un losange est un {b}.'] });
        if (numero === 9) return Object.assign(q, { but: O5.placer(genre, c, c, 90, t), cote: c, voir: ['AB'].concat(DEMI, 'AOB'), intro: ['Déplace les sommets du carré ABCD pour que ses côtés mesurent ' + G.cm(c, 0) + '. Observe bien ses diagonales.'] });
        return Object.assign(q, { voir: DEMI.concat('AOB'), intro: ['Complète maintenant avec trois propriétés différentes.' + OBSERVE], listes: { a: 'toutes', b: 'toutes', d: 'toutes' }, attendu: { a: 'm', b: 'l', d: 'p' }, lignes: [SI[genre], 'alors ses diagonales {a},', 'ses diagonales {b}', 'et ses diagonales {d}.'] });
      },
      juger: function (q, P) {
        const ab = O5.mm(P, 'AB'), bc = O5.mm(P, 'BC');
        return (q.double ? ab === 2 * bc || bc === 2 * ab : ab === 10 * q.cote) ? 'juste' : 'figure';
      },
      jugerPhrase: function (q, c) {
        if (!q.attendu.d) {
          const n = Object.keys(q.attendu).filter(function (x) { return c[x] === q.attendu[x]; }).length, total = Object.keys(q.attendu).length;
          return n === total ? 'juste' : n ? 'une' : 'faux';
        }
        const l = distinctes(c), bonnes = l.filter(function (v) { return v !== 'x'; }).length;
        return l.length === 1 ? 'triple' : l.length === 2 ? 'double' : bonnes === 3 ? 'juste' : 'deux';
      },
      remarques: {
        vide: function (q) { return O5.champs(q).length > 1 ? 'Tu dois compléter les propriétés !' : O5.champs(q).length ? 'Tu dois compléter la propriété !' : 'Il faut déplacer les sommets !'; },
        incomplet: 'Tu dois compléter toutes les propriétés !',
        double: 'Deux propriétés sont identiques !',
        triple: 'Les trois propriétés sont identiques !'
      },
      messages: {
        figure: function (q, r) {
          const P = O5.points(q.genre, r.etat);
          return 'La figure est incorrecte ! ' + (q.double ? 'Les côtés mesurent ' + G.mesure(P.A, P.B) + ' et ' + G.mesure(P.B, P.C) + ' : l’un doit être exactement le double de l’autre.' : 'Les côtés mesurent ' + G.mesure(P.A, P.B) + ' au lieu de ' + G.cm(q.cote, 0) + '.');
        },
        une: 'Une seule propriété est juste !',
        deux: 'Deux propriétés sont justes !',
        faux: 'Faux !'
      },
      explication: function (q) {
        if (q.genre === 'carre') return q.cote ? 'On voit que OA = OB = OC = OD et que les diagonales forment un angle droit.' : 'Un carré est à la fois un rectangle et un losange : ses diagonales ont les trois propriétés, dans l’ordre que tu veux.';
        if (q.double) return q.voir.length === 4 ? 'On voit que AC = BD.' : 'On voit que OA = OC et OB = OD.';
        if (q.cote) return q.voir.length === 2 ? 'On voit que l’angle des diagonales mesure toujours 90°.' : 'On voit que OA = OC et OB = OD.';
        if (!q.attendu.b) return q.attendu.a === 'l' ? 'Dans toutes les positions, AC = BD.' : 'Dans toutes les positions, les diagonales forment un angle droit.';
        return 'O est toujours le milieu des deux diagonales. Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme.';
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:380px;margin:0 auto' });
        zone.append(d);
        G.dessiner(G.feuille(d, [0, 0, 360, 185], 'Quadrilatère EFGH dont les diagonales se coupent en I', 'schema'), { points: { E: [60, 120], F: [130, 35], G: [300, 60], H: [230, 155], I: G.croisement([60, 120], [300, 60], [130, 35], [230, 155]) }, polygones: ['EFGH'], segments: ['EG', 'FH'], lettres: { I: [22, 14] }, centre: [180, 92] });
        G.liseAide(zone, 'Déplace la figure et cherche ce qui reste vrai dans toutes les positions. Les diagonales de EFGH sont [EG] et [FH].', ['Ont-elles la même longueur ? Compare EG et FH.', 'Ont-elles le même milieu ? Compare IE et IG, puis IF et IH.', 'Sont-elles perpendiculaires ? Regarde si l’angle en I mesure toujours 90°.', 'Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme.'], 'Pour obtenir une longueur exacte, touche un sommet, puis utilise les flèches.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles', '6G3deplacer', '5G3s2observer'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/6G3deplacer.js, exercices/communs/5G3s2observer.js
