/*
 * 3G2s7ex1.js — « Valeurs remarquables »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo'];
  const exo = {
    id: '3G2s7ex1',
    titre: 'Valeurs remarquables',
    questions: 10,
    essais: 2,
    modules: MODULES,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', accent: 'Un mot est juste, mais vérifie ses accents !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); } },
    tirer: function (numero, alea) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, q = { rang: numero, n: {} }, N = function () { const a = {}; [].slice.call(arguments).forEach(function (v, i) { a['abcdefghi'[i]] = K.nombre(v); }); return a; };
      const lettres = function (l) { l.split('').forEach(function (x) { q.n[x] = x; }); };
      if (numero === 1) { lettres('ABC'); q.att = { a: K.longueur(q, 'AC', 'Numérateur'), b: K.longueur(q, 'AB', 'Dénominateur'), x: K.nombre(1, 'Résultat') }; q.ech = [['a', 'b']]; }
      if (numero === 2) q.att = { x: K.nombre(2, 'Nombre sous la racine') };
      if (numero === 3) q.att = N(1, 2, 2, 2, 1, 2, 2, 2);
      if (numero === 4) { lettres('ABCD'); q.att = { m: R.mots(['médiatrice', 'médiane'], 'Rôle de la hauteur'), i: R.mots('milieu', 'Position de D'), s: K.longueur(q, 'AB', 'Nom du segment'), x: K.longueur(q, 'DB', 'Longueur égale à AD') }; }
      if (numero === 5) { lettres('ABCD'); q.att = Object.assign({ n: K.longueur(q, 'AD', 'Numérateur'), d: K.longueur(q, 'AC', 'Dénominateur') }, N(1, 2, 1), { e: K.nombre(2) }); }
      if (numero === 6) q.att = N(1, 3, 4, 3, 2);
      if (numero === 7) q.att = { n: R.choixFonction('sin'), d: R.choixFonction('cos') };
      if (numero === 8) q.att = N(3, 2, 1, 2, 3, 2, 2, 1, 3);
      if (numero === 8) q.ech = [['f', 'h']];
      if (numero === 9) q.att = N(60, 3, 2, 60, 1, 2);
      if (numero === 10) q.att = N(60, 3, 3, 3);
      return q;
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, c = champ, bloc = function () { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [].slice.call(arguments)); }, frac = function (n, d) { return MEP.fraction(n, d); }, V = function (x) { return MEP.formule('√({x})', function () { return x; }); };
      const isocele = R.p('ABC est un triangle rectangle isocèle en A, avec AB = AC = 1.'), equilateral = R.p('ABC est un triangle équilatéral de côté 1. (CD) est la hauteur issue de C.');
      if (q.rang === 1) return [isocele, R.p('Ses angles de sommets B et C mesurent 45°. Donc :'), R.p(bloc('tan(45°) = ', frac(c('a'), c('b'))), ' ', bloc('= ', c('x')))];
      if (q.rang === 2) return [isocele, R.p('Avec le théorème de Pythagore, trouve la valeur exacte de BC :'), R.p(bloc('BC = ', V(c('x'))))];
      if (q.rang === 3) return [isocele, R.p('On a trouvé ', R.f('BC = √2'), '. Donc :'), R.p(bloc('cos(45°) = ', frac(c('a'), V(c('b')))), ' ', bloc('= ', frac(V(c('c')), c('d')))), R.p(bloc('sin(45°) = ', frac(c('e'), V(c('f')))), ' ', bloc('= ', frac(V(c('g')), c('h')))), R.p('(La seconde fraction a un dénominateur entier.)')];
      if (q.rang === 4) return [equilateral, R.p('Cette hauteur est aussi la ', c('m'), ' du côté [AB].'), R.p('Donc D est le ', c('i')), R.p('du segment [ ', c('s'), ' ]'), R.p('et ', bloc('AD = ', c('x')), '.')];
      if (q.rang === 5) return [equilateral, R.p('Le triangle ADC est rectangle en D et l’angle ', MEP.chapeau('DAC'), ' mesure 60°. Donc :'), R.p(bloc('cos(60°) = ', frac(c('n'), c('d')))), R.p('Or ', bloc('AD = ', frac(c('a'), c('b'))), ' et AC = 1.'), R.p('Donc ', bloc('cos(60°) = ', frac(c('c'), c('e'))), '.')];
      if (q.rang === 6) return [R.p('On connaît ', R.f('cos(60) = 1/2'), '. On cherche sin(60°).'), R.p('Pour tout angle aigu α :'), R.p(bloc('(cos α)² + (sin α)² = ', c('a'))), R.p('Donc ', bloc('(sin(60°))² = ', frac(c('b'), c('c')))), R.p('et ', bloc('sin(60°) = ', frac(V(c('d')), c('e'))), '.')];
      if (q.rang === 7) return [R.p('On connaît cos(60°) et sin(60°). Pour trouver tan(60°), on utilise une formule. Complète-la :'), R.p(bloc('tan α = ', frac([c('n'), ' α'], [c('d'), ' α'])))];
      if (q.rang === 8) return [R.p('Calcule tan(60°), quotient de sin(60°) par cos(60°) :'), R.p('tan(60°)'), R.p(bloc('= ', frac(V(c('a')), c('b')), ' ÷ ', frac(c('c'), c('d')))), R.p(bloc('= ', frac(V(c('e')), c('f')), ' × ', frac(c('g'), c('h')))), R.p(bloc('= ', V(c('i'))))];
      if (q.rang === 9) return [R.p('30° et 60° sont des angles complémentaires. Donc :'), R.p(bloc('cos(30°) = sin( ', c('a'), ' ° )'), ' ', bloc('= ', frac(V(c('b')), c('c')))), R.p(bloc('sin(30°) = cos( ', c('d'), ' ° )'), ' ', bloc('= ', frac(c('e'), c('f'))))];
      return [R.p('30° et 60° sont des angles complémentaires. Donc :'), R.p(bloc('tan(30°) = 1 ÷ tan( ', c('a'), ' ° )')), R.p(bloc('= ', frac('1', V(c('b')))), ' ', bloc('= ', frac(V(c('c')), c('d')))), R.p('(La dernière fraction a un dénominateur entier.)')];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, f = R.f;
      return R.lignes({
        1: [[f('tan(45) = AC/AB = 1/1 = 1'), '. Le quotient ', f('AB/AC'), ' convient aussi, avec l’autre angle de 45°.']],
        2: [[f('BC² = AB²+AC² = 1²+1² = 2'), ', donc ', f('BC = √2'), '.']],
        3: [['Le côté adjacent et le côté opposé mesurent 1, l’hypoténuse mesure √2 : ', f('cos(45) = sin(45) = 1/√2'), '.'], ['On multiplie le numérateur et le dénominateur par √2 : ', f('1/√2 = √2/(√2×√2) = √2/2'), '.']],
        4: ['Dans un triangle équilatéral, chaque hauteur est aussi médiatrice et médiane. Donc D est le milieu de [AB] et AD = DB.'],
        5: [[f('cos(ang(DAC)) = AD/AC'), '. D est le milieu de [AB] et AB = 1, donc ', f('AD = 1/2'), '. Et ', f('1/2÷1 = 1/2'), '.']],
        6: [[f('(sin(60))² = 1−(1/2)² = 1−1/4 = 3/4'), ', donc ', f('sin(60) = √3/√4 = √3/2'), '.']],
        7: [['Pour tout angle aigu α : ', f('tan(α) = sin(α)/cos(α)'), '.']],
        8: [[f('√3/2÷1/2 = √3/2×2/1 = √3'), '. Diviser par une fraction, c’est multiplier par son inverse.']],
        9: [['Le cosinus d’un angle est le sinus de son complémentaire : ', f('cos(30) = sin(60) = √3/2'), ' et ', f('sin(30) = cos(60) = 1/2'), '.']],
        10: [['Les tangentes de deux angles complémentaires sont inverses : ', f('tan(30) = 1/tan(60) = 1/√3'), '.'], ['On multiplie le numérateur et le dénominateur par √3 : ', f('1/√3 = √3/(√3×√3) = √3/3'), '.']]
      }[q.rang]);
    },
    // Le triangle étudié (questions 1 à 5), et le tableau des valeurs déjà trouvées.
    figure: function (q, zone) {
      const K = MEP.cos4G4, R = MEP.trigo3G2s4, f = R.f, s = Math.sqrt(3) / 2;
      if (q.rang < 4) K.figure(zone, { n: {} }, { titre: 'Triangle ABC rectangle isocèle en A', points: { A: [0, 0], B: [1, 0], C: [0, 1] }, feuille: [0, 0, 600, 300], cadre: [75, 50, 450, 190], polygones: ['ABC'], droits: ['BAC'], angles: [['ABC', '45°', 36], ['ACB', '45°', 36]], mesures: [['AB', '1', 'C'], ['AC', '1', 'B']].concat(q.rang === 2 ? [['BC', '?', 'A']] : q.rang === 3 ? [['BC', '√2', 'A']] : []) });
      else if (q.rang < 6) K.figure(zone, { n: {} }, { titre: 'Triangle équilatéral ABC et sa hauteur (CD)', points: { A: [0, 0], B: [1, 0], C: [.5, s], D: [.5, 0] }, feuille: [0, 0, 600, 300], cadre: [75, 45, 450, 200], polygones: ['ABC'], segments: ['CD'], droits: ['CDB'], lettres: { D: [0, 22] }, angles: q.rang === 5 ? [['DAC', '60°', 36]] : [], mesures: [['AC', '1', 'B'], ['BC', '1', 'A']] });
      if (q.rang < 2) return;
      const connu = { tan45: '1' }, h = MEP.html, st = { style: 'border:1px solid #5b6b7b;padding:6px 14px;text-align:center' };
      if (q.rang > 3) { connu.cos45 = connu.sin45 = '√2/2'; }
      if (q.rang > 5) connu.cos60 = '1/2';
      if (q.rang > 6) connu.sin60 = '√3/2';
      if (q.rang > 8) connu.tan60 = '√3';
      if (q.rang > 9) { connu.cos30 = '√3/2'; connu.sin30 = '1/2'; }
      const ligne = function (l, t) { return h('tr', {}, l.map(function (x, i) { return h(t || !i ? 'th' : 'td', st, [x]); })); };
      zone.append(h('p', { style: 'text-align:center;margin:8px 0' }, 'Valeurs déjà trouvées :'), h('table', { style: 'margin:0 auto 12px;border-collapse:collapse;font-size:1.15em' }, [ligne(['Angle', '30°', '45°', '60°'], true)].concat(R.FONCTIONS.map(function (x) { return ligne([x].concat(['30', '45', '60'].map(function (a) { return connu[x + a] ? f(connu[x + a]) : '…'; }))); }))));
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      R.puces(zone, [
        ['Théorème de Pythagore dans ce triangle : ', R.f('FG² = DF²+DG²'), '.'],
        ['Pour tout angle aigu α : (cos α)² + (sin α)² = 1 et ', R.f('tan(α) = sin(α)/cos(α)'), '.'],
        'Deux angles sont complémentaires si leur somme est 90°. Le cosinus de l’un est le sinus de l’autre, et leurs tangentes sont inverses.',
        ['Pour enlever une racine du dénominateur : ', R.f('1/√7 = √7/(√7×√7) = √7/7'), '.'],
        'Dans un triangle équilatéral, chaque hauteur est un axe de symétrie du triangle.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
