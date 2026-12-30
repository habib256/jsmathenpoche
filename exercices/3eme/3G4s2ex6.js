/*
 * 3G4s2ex6.js — « Démonstrations avec des angles inscrits »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const RELATIONS = [['correspondants', 'correspondants'], ['internes', 'alternes internes'], ['complementaires', 'complémentaires'], ['supplementaires', 'supplémentaires'], ['opposes', 'opposés par le sommet']];
    const iso = C.motPresque(['isocèle'], ['isocéle', 'isocel', 'isocèles']);
    return C.exercice({
      id: '3G4s2ex6',
      titre: 'Démonstrations avec des angles inscrits',
      tirer: function (numero, alea) { return { numero: numero, t: alea.entier(-8, 8), c: alea.entier(205, 240), d: alea.entier(15, 50), e: alea.entier(0, 12) }; },
      page: function (q) {
        const n = q.numero, L = ['A', 'B', 'C', 'D', 'E'], meme = C.motPresque(['mesure'], ['mesures']), inscrits = C.motPresque(['inscrits'], ['inscrit', 'inscris', 'inscri']);
        const cordes = function (o) { return C.cercle({ A: 330 + q.t, B: 118 + q.t, C: q.c + q.t, D: q.d + q.t }, Object.assign(C.segments(['AB', 'CD']), { E: ['intersection', 'sAB', 'sCD'] }, o), { titre: 'Cordes [AB] et [CD] sécantes en E' }); };
        const trapeze = function (o) { return C.cercle({ A: 125 + q.e, B: 55 - q.e, C: 325, D: 215 }, Object.assign(C.segments(['AB', 'CD', 'AC', 'BD']), { E: ['intersection', 'sAC', 'sBD'] }, o), { titre: 'Trapèze ABCD inscrit dans un cercle, diagonales sécantes en E' }); };
        const ang = function (nom, style) { return ['angle', nom[0], nom[1], nom[2], { style: style, rayon: 34, droit: false }]; }, donnee = 'A, B, C et D sont quatre points d’un cercle de centre O. Les cordes [AB] et [CD] se coupent en E.', donnee2 = 'ABCD est un trapèze inscrit dans un cercle de centre O, avec (AB) parallèle à (CD). Ses diagonales se coupent en E.';
        if (n === 1) return { fig: cordes({ a1: ang('AEC', '1'), a2: ang('DEB', '2') }), texte: [donnee, 'Les angles ^AEC^ et ^DEB^ sont {a}.', 'Donc ils ont la même mesure.'], att: { a: C.liste('opposes', RELATIONS) }, exp: 'Les angles ^AEC^ et ^DEB^ ont le même sommet E et leurs côtés sont dans le prolongement l’un de l’autre : ils sont opposés par le sommet, donc ils ont la même mesure.' };
        if (n === 2) return { fig: cordes(Object.assign(C.segments(['CA', 'DB', 'CB', 'AD']), { a1: ang('CAB', '1'), a2: ang('CDB', '1'), a3: ang('ACD', '2'), a4: ang('ABD', '2') })), texte: [donnee, 'Les angles inscrits ^CAB^ et ^CDB^ interceptent le même {a} de cercle, donc ils ont la même {b}.', 'De même, les angles {c} ^ACD^ et ^ABD^ interceptent le même {d} de cercle, donc ils ont la même {e}.', 'Donc les angles des triangles AEC et DEB sont deux à deux de même mesure.'], att: { a: C.mot('arc'), b: meme, c: inscrits, d: C.mot('arc'), e: meme },
          exp: '^CAB^ et ^CDB^ interceptent l’arc d’extrémités B et C ; ^ACD^ et ^ABD^ interceptent l’arc d’extrémités A et D. Deux angles inscrits qui interceptent le même arc ont la même mesure. Les triangles AEC et DEB ont donc leurs angles de même mesure.' };
        if (n === 3) return { fig: trapeze({ a1: ang('BAC', '1'), a2: ang('BDC', '2') , sBC: ['segment', 'B', 'C'], sAD: ['segment', 'A', 'D'] }), texte: [donnee2, 'Les angles {a} ^BAC^ et ^BDC^ interceptent le même {b} de cercle.', 'Donc ils ont la même {c}.'], att: { a: inscrits, b: C.mot('arc'), c: meme }, exp: 'Les angles inscrits ^BAC^ et ^BDC^ interceptent le même arc de cercle, d’extrémités B et C. Donc ils ont la même mesure.' };
        if (n === 4) return { fig: trapeze({ a1: ang('BAC', '1'), a2: ang('ACD', '2'), sBC: ['segment', 'B', 'C'], sAD: ['segment', 'A', 'D'] }), texte: [donnee2, 'Les angles ^BAC^ et ^ACD^ sont {a}.', 'Ils sont déterminés par les droites {b} (AB) et (CD) et par la sécante (AC). Donc ils ont la même mesure.'], att: { a: C.liste('internes', RELATIONS), b: C.motPresque(['parallèles'], ['parallèle', 'paralèlles', 'parrallèles']) }, exp: '^BAC^ et ^ACD^ sont alternes internes, déterminés par les droites parallèles (AB) et (CD) et par la sécante (AC). Donc ils ont la même mesure.' };
        return { fig: trapeze({ a1: ang('EDC', '1'), a2: ang('ECD', '1'), sBC: ['segment', 'B', 'C'], sAD: ['segment', 'A', 'D'] }), lettres: L, texte: [donnee2 + ' On a montré que ^BDC^ = ^BAC^ et que ^BAC^ = ^ACD^.', 'Si un triangle a deux {a} de même mesure, alors c’est un triangle {b}.', 'Les angles {c} et {d} du triangle CDE ont la même mesure.', 'Donc CDE est un triangle {e} en {f}.'],
          att: { a: C.motPresque(['angles'], ['angle']), b: iso, c: C.angle('EDC', 'BDC'), d: C.angle('ECD', 'ACD'), e: iso, f: C.point('E') }, echange: [['c', 'd']],
          juger: function (r) { return MEP.comparerMot(r.a, ['côtés', 'côté']) !== 'faux' ? 'cotes' : ''; }, plus: [[{ a: 'côtés', b: 'isocèle', c: 'EDC', d: 'ECD', e: 'isocèle', f: 'E' }, 'cotes']], exp: '^EDC^ = ^BDC^ et ^ECD^ = ^ACD^, donc le triangle CDE a deux angles de même mesure, ^EDC^ et ^ECD^. Il est donc isocèle en E.' };
      },
      remarques: { cotes: 'Cette phrase est vraie aussi, mais ici on sait que deux angles ont la même mesure !' },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1, dessin = function (objets, titre) { const d = MEP.html('div', {}); zone.append(d); MEP.creerFigure(d, { objets: objets, mobiles: [], titre: titre }); };
        if (n === 1 || n === 4) {
          dessin({ F: ['point', 140, 130], G: ['point', 580, 130], H: ['point', 140, 300], K: ['point', 580, 300], P: ['point', 250, 40], Q: ['point', 470, 390], d1: ['droite', 'F', 'G'], d2: ['droite', 'H', 'K'], d3: ['droite', 'P', 'Q'], I: ['intersection', 'd1', 'd3'], J: ['intersection', 'd2', 'd3'],
            a: ['angle', 'G', 'I', 'J', { style: '1' }], b: ['angle', 'H', 'J', 'I', { style: '1' }], e: ['angle', 'P', 'I', 'F', { style: '2' }], f: ['angle', 'P', 'I', 'G', { style: '3', rayon: 22 }] , g: ['angle', 'I', 'J', 'K', { style: '3', rayon: 22 }] }, 'Deux droites parallèles coupées par une sécante');
          C.puces(zone, ['^GIJ^ et ^HJI^ sont entre les deux droites, de part et d’autre de la sécante : ils sont alternes internes.', '^PIG^ et ^IJK^ sont du même côté de la sécante, l’un entre les droites et l’autre à l’extérieur : ils sont correspondants.', '^PIF^ et ^GIJ^ ont le même sommet et leurs côtés se prolongent : ils sont opposés par le sommet.', 'Deux angles sont complémentaires si leur somme est 90°, supplémentaires si leur somme est 180°.']);
          return;
        }
        if (n === 5) { C.puces(zone, ['Un triangle qui a deux côtés de même longueur a aussi deux angles de même mesure, et réciproquement. Ce triangle a un nom.', 'Exemple : si ^RST^ = ^RTS^, alors RS = RT, et R est le sommet principal du triangle RST.', 'Pour nommer un angle, on écrit son sommet au milieu.']); return; }
        C.vocabulaire(zone); zone.append(C.p('Compare : les deux angles ont-ils leur sommet sur le cercle ? Par quels points passent leurs côtés ?'));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
