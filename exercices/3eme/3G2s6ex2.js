/*
 * 3G2s6ex2.js — « Lien sinus, cosinus et tangente (Tracenpoche) »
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
    id: '3G2s6ex2',
    titre: 'Lien sinus, cosinus et tangente (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function () { return { lettres: ['A', 'B', 'C'], avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); } },
    // Question 1 : on observe une figure mobile. Questions 2 à 5 : on démontre la relation, toujours dans le même triangle.
    preparer: function (alea) { return { figure: MEP.trigo3G2s4.poser({ degres: MEP.trigo3G2s4.angleFigure(alea) }, alea) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, q = Object.assign({}, partie && partie.serie && partie.serie.figure || R.poser({ degres: R.angleFigure(alea) }, alea), { rang: numero }), L = function (s, e) { return K.longueur(q, s, e); };
      if (numero === 1) q.att = { o: R.liste('quotient', alea.melange([['produit', 'sin α × cos α'], ['quotient', 'sin α ÷ cos α'], ['inverse', 'cos α ÷ sin α'], ['somme', 'sin α + cos α']]), 'Calcul égal à tan α') };
      if (numero === 2 || numero === 3) { const f = numero === 2 ? 'sin' : 'cos'; q.att = { n: L(R.HAUT[f], 'Numérateur'), d: L(R.BAS[f], 'Dénominateur') }; }
      if (numero === 4) {
        q.att = { a: L('AC', 'Numérateur du sinus'), b: L('AB', 'Dénominateur du sinus'), c: L('BC', 'Numérateur du cosinus'), d: L('AB', 'Dénominateur du cosinus'), e: L('AC', 'Premier numérateur'), f: L('AB', 'Premier dénominateur'), g: L('AB', 'Second numérateur'), h: L('BC', 'Second dénominateur'), i: L('AC', 'Numérateur final'), j: L('BC', 'Dénominateur final') };
        q.ech = [['e', 'g'], ['f', 'h']];
      }
      if (numero === 5) q.att = { t: R.choixFonction('tan', false) };
      return q;
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, ang = function () { return R.chapeau(q, 'ABC'); }, bloc = function () { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [].slice.call(arguments)); }, frac = function (n, d) { return MEP.fraction(n, d); };
      if (q.rang === 1) return [R.p('Le triangle ABC est rectangle en C. On note α l’angle ', MEP.chapeau('ABC'), '. Déplace le point C et observe les nombres sin α, cos α et tan α.'), R.p('Essaie plusieurs calculs avec la calculatrice : lequel semble toujours égal à tan α ? (Les nombres affichés sont arrondis au millième.)'), R.p('tan α = ', champ('o'))];
      const debut = R.p('Le triangle ' + q.t + ' est rectangle en ' + q.n.C + '. On s’intéresse à l’angle ', ang(), '.');
      if (q.rang < 4) return [debut, R.p('Complète avec des longueurs :'), R.p(R.egalite(q.rang === 2 ? 'sin' : 'cos', ang(), champ('n'), champ('d')))];
      const quotient = function () { return frac(['sin ', ang()], ['cos ', ang()]); };
      if (q.rang === 4) return [debut, R.p('Complète avec des longueurs, puis simplifie :'), R.p(quotient()), R.p(bloc('= ', frac(champ('a'), champ('b')), ' ÷ ', frac(champ('c'), champ('d')))), R.p(bloc('= ', frac(champ('e'), champ('f')), ' × ', frac(champ('g'), champ('h')))), R.p(bloc('= ', frac(champ('i'), champ('j'))))];
      return [debut, R.p('On a trouvé : ', quotient(), R.f(' = ' + R.nom(q, 'AC') + '/' + R.nom(q, 'BC'))), R.p('Or ce quotient est aussi égal à ', bloc(champ('t'), ' ', ang()), '.')];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, n = function (s) { return R.nom(q, s); }, a = R.ang(q, 'ABC');
      if (q.rang === 1) return R.lignes([['Pour tout angle aigu α : ', R.f('tan(α) = sin(α)/cos(α)'), '. On va le démontrer.']]);
      if (q.rang < 4) { const f = q.rang === 2 ? 'sin' : 'cos'; return R.lignes([['L’hypoténuse est [' + n('AB') + ']. ', R.f(f + '(' + a + ') = ' + R.quotientDe(f, q)), '.']]); }
      if (q.rang === 4) return R.lignes(['Diviser par une fraction, c’est multiplier par son inverse.', [R.f(n('AC') + '/' + n('AB') + '÷' + n('BC') + '/' + n('AB') + ' = ' + n('AC') + '/' + n('AB') + '×' + n('AB') + '/' + n('BC') + ' = ' + n('AC') + '/' + n('BC')), '.']]);
      return R.lignes([['[' + n('AC') + '] est le côté opposé et [' + n('BC') + '] est le côté adjacent : ', R.f('tan(' + a + ') = ' + R.quotientDe('tan', q)), '.'], ['Donc, pour tout angle aigu α : ', R.f('tan(α) = sin(α)/cos(α)'), '.']]);
    },
    figure: function (q, zone) {
      const R = MEP.trigo3G2s4;
      if (q.rang === 1) return R.demiCercle(zone, [['sin α', 'sin', 'B'], ['cos α', 'cos', 'B'], ['tan α', 'tan', 'B']]);
      R.triangle(zone, q, { arc: true });
      return undefined;
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      R.puces(zone, [
        ['Diviser par une fraction, c’est multiplier par son inverse. Exemple : ', R.f('2/7÷5/7 = 2/7×7/5 = 2/5'), '.'],
        'Sur la figure mobile, choisis un angle, fais les calculs, puis recommence avec un autre angle. Un calcul qui ne marche pas pour un angle est à rejeter.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
