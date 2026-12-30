/*
 * 3G2s6ex4.js — « Complémentaires (Tracenpoche) »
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
    id: '3G2s6ex4',
    titre: 'Complémentaires (Tracenpoche)',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); } },
    // 1 et 6 : figure mobile ; 2 et 7 : démonstration ; 3 à 5 et 8 à 10 : applications.
    preparer: function (alea) { return { figure: MEP.trigo3G2s4.poser({ degres: MEP.trigo3G2s4.angleFigure(alea) }, alea) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, q = Object.assign({}, partie && partie.serie && partie.serie.figure || R.poser({ degres: R.angleFigure(alea) }, alea), { rang: numero }), L = function (s, e) { return K.longueur(q, s, e); };
      if (numero === 1) q.att = { o: R.liste('sin', alea.melange(['sin', 'cos', 'tan']).map(function (f) { return [f, f]; }), 'Cosinus, sinus ou tangente') };
      if (numero === 6) q.att = { o: R.liste('inverse', alea.melange([['tan', 'tan'], ['inverse', '1 ÷ tan'], ['oppose', '1 − tan']]), 'Calcul') };
      if (numero === 2) q.att = { a: L('AC', 'Premier numérateur'), b: L('AB', 'Premier dénominateur'), c: L('AC', 'Second numérateur'), d: L('AB', 'Second dénominateur'), t: R.choixFonction('sin') };
      if (numero === 7) q.att = { a: L('BC', 'Premier numérateur'), b: L('AC', 'Premier dénominateur'), c: L('AC', 'Second numérateur'), d: L('BC', 'Second dénominateur'), t: R.liste('inverse', alea.melange([['tan', 'tan'], ['inverse', '1 ÷ tan'], ['oppose', '1 − tan']]), 'Calcul') };
      if (q.att) return q;
      const a = R.nouveau(partie, function () { let x; do x = alea.entier(10, 79); while (x === 45); return { cle: x }; }).cle;
      return { cle: a, rang: numero, a: a, att: { x: K.nombre(90 - a, 'Mesure de l’angle') } };
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, bloc = function () { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [].slice.call(arguments)); }, frac = function (n, d) { return MEP.fraction(n, d); }, h = function (s) { return R.chapeau(q, s); }, debut = q.t && R.p('Le triangle ' + q.t + ' est rectangle en ' + q.n.C + '. Complète :');
      if (q.rang === 1) return [R.p('Le triangle ABC est rectangle en C. Déplace le point C, compare les nombres affichés, puis complète.'), R.p(bloc('cos ( ', MEP.chapeau('CAB'), ' )'), ' ', bloc('= ', champ('o'), ' ( ', MEP.chapeau('ABC'), ' )'))];
      if (q.rang === 6) return [R.p('Le triangle ABC est rectangle en C. Déplace le point C et cherche, avec la calculatrice, comment passer d’une tangente à l’autre. (Les nombres affichés sont arrondis au millième.)'), R.p(bloc('tan ( ', MEP.chapeau('CAB'), ' )'), ' ', bloc('= ', champ('o'), ' ( ', MEP.chapeau('ABC'), ' )'))];
      if (q.rang === 2 || q.rang === 7) {
        const f = q.rang === 2 ? ['cos', 'sin'] : ['tan', 'tan'];
        return [debut, R.p(R.egalite(f[0], h('CAB'), champ('a'), champ('b'))), R.p(R.egalite(f[1], h('ABC'), champ('c'), champ('d'))), R.p('Ainsi ', bloc(f[0] + ' ( ', h('CAB'), ' )'), ' ', bloc('= ', champ('t'), ' ( ', h('ABC'), ' )')), R.p('et ', R.f(R.ang(q, 'ABC') + ' = 90"°"−' + R.ang(q, 'CAB')), '.')];
      }
      const impaire = q.rang % 2 === 1, gauche = q.rang < 6 ? impaire ? 'cos' : 'sin' : impaire ? 'tan' : '1 ÷ tan', droite = q.rang < 6 ? impaire ? 'sin' : 'cos' : impaire ? '1 ÷ tan' : 'tan';
      return [R.p('Complète avec la mesure d’un angle aigu, en degrés :'), R.p(bloc(gauche + ' (' + q.a + '°) ='), ' ', bloc(droite + ' ( ', champ('x'), ' ° )'))];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, n = function (s) { return R.nom(q, s); }, A = q.t && R.ang(q, 'CAB'), B = q.t && R.ang(q, 'ABC');
      if (q.rang === 1) return 'Le cosinus d’un angle aigu est égal au sinus de son complémentaire. On va le démontrer.';
      if (q.rang === 6) return 'Les tangentes de deux angles complémentaires sont inverses l’une de l’autre. On va le démontrer.';
      if (q.rang === 2) return R.lignes([['[' + n('AC') + '] est le côté adjacent à ', R.f(A), ' et le côté opposé à ', R.f(B), ' : les deux quotients valent ', R.f(n('AC') + '/' + n('AB')), '.'], ['Donc ', R.f('cos(' + A + ') = sin(' + B + ')'), '.']]);
      if (q.rang === 7) return R.lignes([[R.f('tan(' + A + ') = ' + n('BC') + '/' + n('AC')), ' et ', R.f('tan(' + B + ') = ' + n('AC') + '/' + n('BC')), '.'], ['Ces quotients sont inverses, donc ', R.f('tan(' + A + ') = 1/tan(' + B + ')'), '.']]);
      return R.lignes([q.rang < 6 ? 'Le cosinus d’un angle aigu est égal au sinus de son complémentaire.' : 'La tangente d’un angle aigu est l’inverse de la tangente de son complémentaire.', [R.f('90−' + q.a + ' = ' + (90 - q.a)), '.']]);
    },
    figure: function (q, zone) {
      const R = MEP.trigo3G2s4;
      if (q.rang === 1) return R.demiCercle(zone, [['cos(CAB)', 'cos', 'A'], ['sin(ABC)', 'sin', 'B'], ['cos(ABC)', 'cos', 'B'], ['tan(ABC)', 'tan', 'B']]);
      if (q.rang === 6) return R.demiCercle(zone, [['tan(CAB)', 'tan', 'A'], ['tan(ABC)', 'tan', 'B']]);
      zone.hidden = !!q.att.x; // questions d'application : pas de figure
      if (q.att.x) return undefined;
      MEP.cos4G4.figure(zone, q, { titre: 'Triangle ' + q.t + ' rectangle en ' + q.n.C, points: MEP.cos4G4.rectangle(q.degres, 10), polygones: ['ABC'], droits: ['ACB'], tour: q.tour, cote: q.cote, angles: [['ABC', '', 40], ['BAC', '', 34]] });
      return undefined;
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      R.puces(zone, [
        ['Les angles aigus d’un triangle rectangle sont complémentaires : leur somme est 90°. Exemple : ', R.f('90−25 = 65'), ', donc 25° et 65° sont complémentaires.'],
        'Attention : le côté opposé à un angle aigu est le côté adjacent à l’autre.',
        ['Deux nombres sont inverses si leur produit est 1. L’inverse de ', R.f('3/7'), ' est ', R.f('7/3'), '.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
