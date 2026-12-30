/*
 * 4G4s5ex1.js — « Variations autour du cosinus »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'figure-dynamique', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  const CONCLUSIONS = { inverses: 'sont inverses l’un de l’autre', prop: 'sont proportionnels', non: 'ne sont pas proportionnels' };
  const exo = {
    id: '4G4s5ex1',
    titre: 'Variations autour du cosinus',
    questions: 5,
    essais: function (q) { return q.rang === 5 ? 1 : 2; }, // comme dans l'original
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', '≈'] }; },
    remarques: { bouge: 'Tu n’as pas déplacé le point !', releves: 'Il faut quatre relevés différents !', choix: 'Il faut faire un choix !', vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return q.att ? MEP.cos4G4.erreurs(q, r) : 'Faux !'; }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    // Quart de cercle de centre O et de rayon 1 ; B sur le cercle, C sur l'axe des abscisses, à la verticale de B.
    tirer: function (numero, alea) {
      const K = MEP.cos4G4, v = { rang: numero, n: { O: 'O', B: alea.un('AEHKM'.split('')), C: alea.un('DGPRT'.split('')) }, m: alea.entier(28, 62) };
      if (numero === 1) v.att = { n: K.longueur(v, 'OC', 'Numérateur'), d: K.longueur(v, 'OB', 'Dénominateur') };
      if (numero === 2) v.att = { a: K.longueur(v, 'OC'), b: { valeur: 'abscisse', choix: alea.melange(['origine', 'ordonnee', 'abscisse']).map(function (c) { return [c, 'l’' + (c === 'ordonnee' ? 'ordonnée' : c) + ' de ' + v.n.B]; }), etiquette: 'Coordonnée' } };
      if (numero === 3) {
        do v.x = alea.entier(7, 93); while (v.x === 50 || !K.net('acos(' + MEP.saisi(MEP.decimal(v.x, 2)) + ')', 0));
        v.m = Math.acos(v.x / 100) * 180 / Math.PI; v.att = { x: K.resultat('acos(' + MEP.saisi(MEP.decimal(v.x, 2)) + ')', 0) };
      }
      if (numero === 4) do v.x = alea.entier(7, 93); while (Math.abs(v.x - 100 * Math.cos(v.m * Math.PI / 180)) < 20);
      if (numero === 5) v.ordre = alea.melange(['inverses', 'prop', 'non']);
      return v;
    },
    description: function (q) {
      const mobile = q.rang > 3, x0 = 130, y0 = 375, R = 330, axe = { style: 'fin' }, muet = { cache: true }, angle = function (g) { const b = g.point(q.n.B); return Math.atan2(y0 - b[1], b[0] - x0) * 180 / Math.PI; };
      const d = {
        objets: {
          O: ['point', x0, y0, { lettre: [-16, 18] }], X: ['point', x0 + R + 60, y0, muet], Y: ['point', x0, 22, muet], I: ['point', x0 + R, y0, muet], J: ['point', x0, y0 - R, muet],
          ax: ['vecteur', 'O', 'X', axe], ay: ['vecteur', 'O', 'Y', axe], u: ['texte', x0 + R, y0 + 24, '1'], v: ['texte', x0 - 18, y0 - R, '1'],
          k: ['cercle', 'O', 'I', muet], q: ['arc', 'O', 'I', 'J'], C: ['projete', q.n.B, 'ax', { nom: q.n.C, lettre: [0, 22] }],
          s: ['segment', 'O', q.n.B], t: ['segment', q.n.B, 'C'], a: ['angle', 'C', 'O', q.n.B, { rayon: 46 }], b: ['angle', 'O', 'C', q.n.B, { droit: true }]
        },
        mobiles: mobile ? [q.n.B] : [], titre: 'Quart de cercle de centre O et de rayon 1, avec les points ' + q.n.B + ' et ' + q.n.C
      };
      d.objets[q.n.B] = ['sur', 'k', 360 - q.m, { lettre: [18, -14] }];
      if (!mobile) return d;
      d.pas = q.rang === 4 ? .25 : 1; // en degrés
      d.accepte = function (g) { const a = angle(g); return a >= 3 && a <= 87; };
      if (q.rang === 4) d.mesures = [{ nom: 'Abscisse de ' + q.n.B, valeur: function (g) { return Math.cos(angle(g) * Math.PI / 180); } }];
      else {
        d.mesures = [{ nom: 'Angle', valeur: angle, unite: '°' }, { nom: 'Cosinus', valeur: function (g) { return Math.cos(Math.round(angle(g)) * Math.PI / 180); } }]; // le cosinus est celui de l'angle affiché
        d.releves = { min: 4, max: 4, colonnes: ['Angle', 'Cosinus'], entetes: ['Angle (en degrés)', 'Cosinus'] };
      }
      return d;
    },
    verifier: function (q, r) {
      if (q.att) return MEP.cos4G4.verifier(q, r);
      if (q.rang === 4) return !r || !r.figure ? 'bouge' : MEP.figureDe(exo.description(q), r.figure).mesure('Abscisse de ' + q.n.B).egale(MEP.decimal(q.x, 2)) ? 'juste' : 'faux';
      if (!r || MEP.verifierReleves(r.releves, 4) !== 'juste') return 'releves';
      return !r.prop ? 'choix' : r.prop === 'non' ? 'juste' : 'faux';
    },
    fautes: function (q, r) { return q.att ? MEP.cos4G4.fautes(q, r) : q.rang === 5 && r && r.prop && r.prop !== 'non' ? ['prop'] : []; },
    solution: function (q) {
      if (q.att) return MEP.cos4G4.solution(q);
      const d = exo.description(q), place = function (m) { const p = {}; p[q.n.B] = 360 - m; return p; };
      if (q.rang === 4) return { figure: MEP.ecrireFigure(d, place(Math.round(Math.acos(q.x / 100) * 720 / Math.PI) / 4)) };
      return { figure: '', releves: MEP.releverFigure(d, [20, 30, 60, 80].map(place)), prop: 'non' };
    },
    exemples: function (q) { return q.att ? MEP.cos4G4.exemples(q) : []; },
    autresJustes: function (q) { return q.att ? MEP.cos4G4.autresJustes(q) : []; },
    saisie: function (q) {
      if (q.att) return { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: MEP.cos4G4.saisie.champs(q) };
      const f = Object.assign({ type: 'figure-dynamique' }, exo.description(q));
      return q.rang === 4 ? f : [f, { type: 'choix', groupes: { prop: { choix: q.ordre.map(function (c) { return [c, CONCLUSIONS[c]]; }), etiquette: 'Conclusion' } } }];
    },
    consigne: function (q, champ) {
      const K = MEP.cos4G4, B = q.n.B, C = q.n.C, cos = 'cos(' + K.ang(q, 'BOC') + ')', repere = 'Le repère est orthonormé. Le cercle a pour centre l’origine O et pour rayon 1. Le point ' + B + ' est sur le cercle et le point ' + C + ' est sur l’axe des abscisses.';
      if (q.rang === 1) return [K.p(repere), K.p(K.cos(MEP.chapeau(MEP.t4.nom(q, 'BOC')), champ('n'), champ('d')))];
      if (q.rang === 2) return [K.p('Le repère est orthonormé et le cercle a pour rayon 1. Complète :'), K.p(K.f(cos + ' = {a}', champ), '.'), K.p('Le cosinus de cet angle est donc ', champ('b'), '.')];
      if (q.rang === 3) return [K.p('Le cercle a pour centre O et pour rayon 1. L’abscisse du point ' + B + ' est ' + MEP.decimal(q.x, 2).texte() + '. Déduis-en la mesure de l’angle ', MEP.chapeau(MEP.t4.nom(q, 'BOC')), '.'), K.p(K.f(K.ang(q, 'BOC') + ' ≈ {x}"°"', champ), K.auDegre)];
      if (q.rang === 4) return [K.p('Déplace le point ' + B + ' pour obtenir : ', K.f(cos + ' = ' + MEP.saisi(MEP.decimal(q.x, 2))), '. Tu peux aussi toucher le point, puis utiliser les flèches.')];
      return [K.p('Place le point ' + B + ' à quatre endroits différents et fais un relevé chaque fois. Le cosinus est arrondi au centième.'), K.p('D’après ce tableau, la mesure d’un angle et le cosinus de cet angle :'), champ('prop')];
    },
    explication: function (q) {
      const K = MEP.cos4G4, B = q.n.B, C = q.n.C, x = MEP.decimal(q.x || 0, 2), cos = 'cos(' + K.ang(q, 'BOC') + ')';
      if (q.rang === 1) return 'Le triangle O' + B + C + ' est rectangle en ' + C + '. Le côté adjacent est [O' + C + '] et l’hypoténuse est [O' + B + '].';
      if (q.rang === 2) return [K.f('O' + B + ' = 1'), ', donc ', K.f(cos + ' = O' + C + '/1 = O' + C), '. Cette longueur est l’abscisse du point ' + B + '.'];
      if (q.rang === 3) return ['L’abscisse de ' + B + ' est le cosinus de l’angle : ', K.f(K.ang(q, 'BOC') + ' = acos(' + MEP.saisi(x) + ') ≈ ' + K.solution(q).x + '"°"'), '.'];
      if (q.rang === 4) return 'Le cosinus de l’angle est l’abscisse de ' + B + ' : elle doit être égale à ' + x.texte() + '.';
      return 'Un angle de 30° a pour cosinus 0,87 environ ; un angle de 60°, deux fois plus grand, a pour cosinus 0,5. Le cosinus n’a pas doublé : il a diminué. Ce n’est pas non plus l’inverse de la mesure de l’angle, car 1 ÷ 60 ≈ 0,02.';
    },
    figure: function (q, zone, champ) {
      if (q.rang === 4) zone.append(champ('figure'));
      else if (q.rang === 5) zone.append(champ('figure'), champ('releves'));
      else MEP.creerFigure(zone, exo.description(q));
    },
    aide: function (zone) {
      const K = MEP.cos4G4;
      K.exemple(zone);
      K.liste(zone, [
        ['Le triangle DFG est rectangle en D : ', K.f('cos(ang(GFD)) = FD/FG'), ' (côté adjacent sur hypoténuse).'],
        'L’abscisse d’un point se lit sur l’axe horizontal, son ordonnée sur l’axe vertical. L’origine est le point où ces axes se coupent.',
        'Diviser un nombre par 1 ne le change pas. Que devient le quotient si l’hypoténuse mesure 1 ?',
        ['Si l’on connaît le cosinus d’un angle, la touche cos⁻¹ donne sa mesure : ', K.f('acos(0,34) ≈ 70"°"'), '.'],
        'Dans un tableau de proportionnalité, si l’on multiplie un nombre de la première ligne par 2, celui de la seconde ligne est aussi multiplié par 2. Deux nombres sont inverses l’un de l’autre si leur produit est égal à 1.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
