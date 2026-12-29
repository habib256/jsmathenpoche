/*
 * tests/demos/demo113.js — faces, disques et surface latérale d’un cylindre ou d’une pyramide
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
    id: 'demo113',
    titre: 'Base ou hauteur',
    questions: 6,
    essais: 2,
    remarques: { vide: 'Il faut toucher un élément du solide !' },
    messages: { faux: function (q, r) { return 'Faux ! Tu as touché : ' + exo.zones(q).filter(function (z) { return z.id === r.zones; })[0].dit + '.'; } },
    tirer: function (numero, alea) { return { cylindre: numero % 2 === 1, base: alea.entier(0, 1) === 1, x: alea.entier(300, 420), h: alea.entier(200, 250) }; },
    zones: function (q) {
      const x = q.x, b = 360, y = b - q.h;
      if (q.cylindre) return [
        { id: 'laterale', forme: ['chemin', 'M' + (x - 130) + ' ' + y + 'A130 36 0 0 0 ' + (x + 130) + ' ' + y + 'V' + b + 'A130 36 0 0 1 ' + (x - 130) + ' ' + b + 'Z'], etiquette: 'surface qui fait le tour', dit: 'la surface latérale' },
        { id: 'haut', forme: ['disque', [x, y], 130, 36], etiquette: 'disque du haut', dit: 'une base' }, { id: 'bas', forme: ['disque', [x, b], 130, 36], etiquette: 'disque du bas', dit: 'une base' },
        { id: 'axe', forme: ['segment', [x, y], [x, b]], etiquette: 'segment qui joint les centres', dit: 'une hauteur' }, { id: 'rayon', forme: ['segment', [x, y], [x + 130, y]], etiquette: 'segment du centre au bord, en haut', dit: 'un rayon' }];
      const S = [x, y], A = [x - 190, b - 30], B = [x + 60, b + 30], C = [x + 200, b - 60], D = [x - 60, b - 105], H = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
      return [{ id: 'SAB', forme: ['polygone', [S, A, B]], etiquette: 'face avant gauche', dit: 'une face latérale' }, { id: 'SBC', forme: ['polygone', [S, B, C]], etiquette: 'face avant droite', dit: 'une face latérale' },
        { id: 'base', forme: ['polygone', [A, B, C, D]], etiquette: 'face du dessous', dit: 'la base', priorite: 1 }, { id: 'SH', forme: ['segment', S, H], etiquette: 'segment du sommet au centre du dessous', dit: 'la hauteur' }, { id: 'SB', forme: ['segment', S, B], etiquette: 'segment du sommet à l’avant', dit: 'une arête' }];
    },
    bonnes: function (q) { return q.cylindre ? q.base ? [['haut'], ['bas']] : [['axe']] : q.base ? [['base']] : [['SH']]; },
    consigne: function (q) { return 'Touche ' + (q.cylindre ? 'une ' : 'la ') + (q.base ? 'base' : 'hauteur') + (q.cylindre ? ' de ce cylindre.' : ' de cette pyramide.'); },
    saisie: { type: 'zones', nombre: 1, zones: function (q) { return exo.zones(q); } },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    verifier: function (q, r) { return MEP.comparerZones(r, exo.bonnes(q)); },
    solution: function (q) { return { zones: exo.bonnes(q)[0][0] }; },
    autresJustes: function (q) { return exo.bonnes(q).slice(1).map(function (l) { return { zones: l[0] }; }); },
    explication: function (q) { return q.base ? 'La base est la face qui donne son nom au solide.' : 'La hauteur est perpendiculaire à la base.'; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'La hauteur est un segment, une base est une surface.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
