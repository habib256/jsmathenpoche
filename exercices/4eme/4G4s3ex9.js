/*
 * 4G4s3ex9.js — « Calculs en deux temps »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  // Triangles rectangles à côtés entiers : AB (hypoténuse), AC, BC.
  const TRIPLETS = [[5, 4, 3], [10, 8, 6], [17, 15, 8], [26, 24, 10], [37, 35, 12], [13, 12, 5], [20, 16, 12], [29, 21, 20], [25, 24, 7], [34, 30, 16], [41, 40, 9], [50, 48, 14], [40, 32, 24]];
  const exo = {
    id: '4G4s3ex9',
    titre: 'Calculs en deux temps',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    preparer: function (alea) { return { triplets: alea.melange(TRIPLETS).slice(0, 3) }; },
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, v = { rang: numero, n: K.noms(alea, 3) }, longueur = numero === 1 || numero === 3;
      if (longueur) {
        do { v.m = K.angle(alea); v.hyp = alea.entier(4, 22); } while (v.m === 30 || !K.net(v.hyp + '×cos(' + (90 - v.m) + ')', 1)); // 30° : le complémentaire serait 60°
      } else v.c = partie && partie.serie && partie.serie.triplets ? partie.serie.triplets[{ 2: 0, 4: 1, 5: 2 }[numero]] : alea.un(TRIPLETS);
      const x = longueur ? K.resultat(v.hyp + '×cos(' + (90 - v.m) + ')', 1) : K.resultat('acos(' + v.c[numero === 5 ? 2 : 1] + '/' + v.c[0] + ')', 0);
      if (numero > 2) v.att = { x: x };
      else v.att = { u: K.nombre(numero === 1 ? 90 - v.m : v.c[0], numero === 1 ? 'Mesure de l’autre angle aigu' : 'Longueur de l’hypoténuse'), a: K.nomAngle(v, 'BAC'), n: K.longueur(v, 'CA', 'Numérateur'), d: K.longueur(v, 'AB', 'Dénominateur'), x: x };
      return K.pose(v, alea);
    },
    verifier: function (q, r) { return MEP.cos4G4.verifier(q, r); },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { return MEP.cos4G4.exemples(q); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    // Question 3 : l'angle donné est en A et l'on cherche BC ; ailleurs, l'angle donné est en B et l'on cherche AC.
    consigne: function (q, champ) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, l = [], cm = ' cm';
      const donnee = 'Le triangle ' + n('ABC') + ' est rectangle en ' + n('C') + ', avec ';
      if (q.m) {
        const but = n(q.rang === 1 ? 'AC' : 'BC');
        l.push(K.p('Trouve la longueur du segment [' + but + '].'), K.p(donnee, K.f(K.ang(q, q.rang === 1 ? 'ABC' : 'BAC') + ' = ' + q.m + '"°"'), ' et ' + n('AB') + ' = ' + q.hyp + cm + '.'));
        if (q.rang === 1) l.push(K.p('Les angles aigus d’un triangle rectangle sont complémentaires, donc :'), K.p(K.f(K.ang(q, 'BAC') + ' = {u}"°"', champ)), K.p(K.cos(champ('a'), champ('n'), champ('d'))));
        return l.concat(K.p(K.f(but + ' ≈ {x} "cm"', champ), K.auMm));
      }
      const angle = q.rang === 5 ? 'ABC' : 'BAC';
      l.push(K.p('Trouve la mesure de l’angle ', MEP.chapeau(n(angle)), '.'), K.p(donnee + n('AC') + ' = ' + q.c[1] + cm + ' et ' + n('BC') + ' = ' + q.c[2] + cm + '.'));
      if (q.rang === 2) l.push(K.p('D’après le théorème de Pythagore, ', K.f(n('AB') + '² = ' + n('AC') + '²+' + n('BC') + '²'), '. Donc :'), K.p(K.f(n('AB') + ' = {u} "cm"', champ)), K.p(K.cos(champ('a'), champ('n'), champ('d'))));
      return l.concat(K.p(K.f(K.ang(q, angle) + ' ≈ {x}"°"', champ), K.auDegre));
    },
    explication: function (q) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, x = K.solution(q).x;
      if (q.m) {
        const r = q.rang === 1 ? 'BAC' : 'ABC';
        return K.lignes([['Les angles aigus sont complémentaires : ', K.f(K.ang(q, r) + ' = 90−' + q.m + ' = ' + (90 - q.m)), ' (en degrés).']].concat(K.expliquer(q, r, { m: 90 - q.m, hyp: q.hyp }, x)));
      }
      return K.lignes([['Théorème de Pythagore : ', K.f(n('AB') + '² = ' + n('AC') + '²+' + n('BC') + '² = ' + q.c[1] + '²+' + q.c[2] + '² = ' + q.c[0] * q.c[0]), ', donc ', K.f(n('AB') + ' = ' + q.c[0]), '.']]
        .concat(K.expliquer(q, q.rang === 5 ? 'ABC' : 'BAC', { adj: q.c[q.rang === 5 ? 2 : 1], hyp: q.c[0] }, x)));
    },
    figure: function (q, zone) {
      const K = MEP.cos4G4, r = Math.PI / 180, B = q.m ? q.rang === 1 ? q.m : 90 - q.m : Math.acos(q.c[2] / q.c[0]) / r, f = { titre: 'Triangle ' + MEP.t4.nom(q, 'ABC') + ' rectangle en ' + q.n.C, points: K.rectangle(B, q.hyp || q.c[0]), polygones: ['ABC'], droits: ['ACB'], tour: q.tour, cote: q.cote };
      if (q.m) { f.mesures = [['AB', K.cm(q.hyp), 'C'], q.rang === 1 ? ['AC', '?', 'B'] : ['BC', '?', 'A']]; f.angles = [[q.rang === 1 ? 'ABC' : 'BAC', q.m + '°']]; }
      else { f.mesures = [['AC', K.cm(q.c[1]), 'B'], ['BC', K.cm(q.c[2]), 'A']]; f.angles = [[q.rang === 5 ? 'ABC' : 'BAC', '?']]; }
      K.figure(zone, q, f);
    },
    aide: function (zone) {
      const K = MEP.cos4G4;
      K.exemple(zone);
      zone.append(K.p('Le triangle DFG est rectangle en D.'));
      K.liste(zone, [
        ['Premier exemple : ', K.f('ang(GFD) = 35"°"'), ' et FG = 17 cm. On cherche GD. Les angles aigus sont complémentaires, donc ', K.f('ang(FGD) = 90−35 = 55'), ' (en degrés). [GD] est le côté adjacent à cet angle : ', K.f('GD = 17×cos(55) ≈ 9,8'), '.'],
        ['Deuxième exemple : DF = 24 cm et DG = 10 cm. On cherche ', MEP.chapeau('FGD'), '. Avec le théorème de Pythagore, ', K.f('FG² = 24²+10² = 676'), ', donc FG = 26 cm. Puis ', K.f('ang(FGD) = acos(10/26) ≈ 67"°"'), '.'],
        ['N’arrondis qu’à la fin du calcul.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
