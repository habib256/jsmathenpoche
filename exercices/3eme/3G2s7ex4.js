/*
 * 3G2s7ex4.js — « D’autres relations trigonométriques »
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
    id: '3G2s7ex4',
    titre: 'D’autres relations trigonométriques',
    questions: 5,
    essais: 2,
    modules: MODULES,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); } },
    // 1 et 2 : relations tirées de cos² + sin² = 1 ; 3 à 5 : sin(2a), dans un triangle isocèle dont l'angle au sommet mesure 2a.
    tirer: function (numero, alea) {
      const R = MEP.trigo3G2s4, q = { rang: numero, n: {} }, F = R.choixFonction, angles = function (v, e) { return R.liste(v, alea.melange(['a', '2a', '90° − a', '180° − 2a']).map(function (x) { return [x, x]; }), e, true); };
      if (numero < 3) {
        const u = numero === 1 ? 'sin' : 'cos', v = numero === 1 ? 'cos' : 'sin';
        q.att = { a: F(u), b: F(v), c: F(v), d: F(u), e: F(v), f: F(v) };
        q.ech = [['c', 'd']];
      }
      if (numero > 2) q.a = alea.entier(26, 29);
      if (numero === 3) q.att = { u: angles('2a', 'Angle BAC'), v: angles('a', 'Angle B’BC') };
      if (numero === 4) q.att = { a: F('sin'), b: F('cos'), c: F('sin') };
      if (numero === 5) { q.att = { a: F('sin'), b: F('sin'), c: F('cos') }; q.ech = [['b', 'c']]; }
      return q;
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, c = champ, bloc = function () { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [].slice.call(arguments)); }, frac = function (n, d) { return MEP.fraction(n, d); }, carre = function (n) { return ['(', c(n), ' a)²']; };
      if (q.rang < 3) {
        const gauche = q.rang === 1 ? ['1 + (tan a)²'] : ['1 + ', frac('1', '(tan a)²')];
        return [R.p('a est la mesure d’un angle aigu. Complète avec cos, sin ou tan :'), R.p.apply(null, gauche), R.p(bloc('= 1 + ', frac(carre('a'), carre('b')))), R.p(bloc('= ', frac([].concat(carre('c'), ' + ', carre('d')), carre('e')))), R.p(bloc('= ', frac('1', carre('f'))))];
      }
      const debut = R.p('ABC est un triangle isocèle en A, avec AB = AC = 1 dm. [AA’] et [BB’] sont deux hauteurs. On note a l’angle ', MEP.chapeau('A’AC'), '.');
      if (q.rang === 3) return [debut, R.p('Exprime ces angles en fonction de a :'), R.p(MEP.chapeau('BAC'), ' = ', c('u')), R.p(MEP.chapeau('B’BC'), ' = ', c('v'))];
      if (q.rang === 4) return [debut, R.p('On a trouvé ', MEP.chapeau('BAC'), ' = 2a et ', MEP.chapeau('B’BC'), ' = a. Complète avec cos, sin ou tan :'), R.p('Dans le triangle ABB’ : ', bloc('BB’ = ', c('a'), ' (2a)')), R.p('Dans le triangle BB’C : ', bloc('BB’ = BC × ', c('b'), ' (a)')), R.p('Dans le triangle AA’C : ', bloc('BC = 2 × ', c('c'), ' (a)'))];
      return [debut, R.p('On a trouvé : BB’ = sin(2a), BB’ = BC × cos(a) et BC = 2 × sin(a).'), R.p('Complète avec cos, sin ou tan :'), R.p(bloc(c('a'), ' (2a)')), R.p(bloc('= 2 × ', c('b'), ' (a)')), R.p(bloc('× ', c('c'), ' (a)'))];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, f = R.f;
      if (q.rang < 3) {
        const un = q.rang === 1;
        return R.lignes([['On sait que ', f('tan(a) = sin(a)/cos(a)'), un ? '' : ', d’inverse ', un ? '' : f('cos(a)/sin(a)'), '. On met tout au même dénominateur, puis on utilise (cos a)² + (sin a)² = 1.'],
          ['Donc : ', f(un ? '1+(tan(a))² = 1/(cos(a))²' : '1+1/(tan(a))² = 1/(sin(a))²'), '.']]);
      }
      if (q.rang === 3) return R.lignes([['Dans un triangle isocèle en A, la hauteur [AA’] est aussi la bissectrice de l’angle ', MEP.chapeau('BAC'), ', qui mesure donc 2a.'], ['Les angles ', MEP.chapeau('A’AC'), ' et ', MEP.chapeau('B’BC'), ' ont le même complémentaire, l’angle ', MEP.chapeau('ACB'), ' : ils sont égaux.']]);
      if (q.rang === 4) return R.lignes([['ABB’ est rectangle en B’ et AB = 1 : ', f('sin(2a)'), ' = BB’.'], ['BB’C est rectangle en B’ : ', f('cos(a)'), ' = BB’ ÷ BC, donc BB’ = BC × ', f('cos(a)'), '.'], ['AA’C est rectangle en A’ et AC = 1 : ', f('sin(a)'), ' = A’C. A’ est le milieu de [BC], donc BC = 2 × ', f('sin(a)'), '.']]);
      return R.lignes([['On remplace BC par 2 × ', f('sin(a)'), ' : ', f('sin(2a) = 2×sin(a)×cos(a)'), '. C’est vrai pour tout angle a inférieur à 45°.']]);
    },
    figure: function (q, zone) {
      zone.hidden = q.rang < 3;
      if (q.rang < 3) return;
      const r = q.a * Math.PI / 180, s = Math.sin(r), c = Math.cos(r), bc = 2 * s, d = bc * s, o = { n: {} }; // CB’ = BC × cos(C) = BC × sin(a)
      const P = { A: [0, c], B: [-s, 0], C: [s, 0], P: [0, 0], Q: [s - d * s, d * c] };
      MEP.cos4G4.figure(zone, o, { titre: 'Triangle ABC isocèle en A et ses hauteurs [AA’] et [BB’]', points: P, polygones: ['ABC'], segments: ['AP', 'BQ'], droits: ['APC', 'BQA'], angles: [['PAC', 'a', 70]].concat(q.rang > 3 ? [['QBC', 'a', 60]] : []), mesures: [['AB', '1 dm', 'C'], ['AC', '1 dm', 'B']], lettres: { A: [0, -20], B: [-18, 8], C: [18, 8] }, muets: ['P', 'Q'], plus: function (svg, p) { MEP.lettre(p.P[0], p.P[1] + 22, 'A’', svg); MEP.lettre(p.Q[0] + 22, p.Q[1] - 6, 'B’', svg); }, cadre: [60, 45, 480, 290] });
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4, f = R.f;
      R.aideRapports(zone);
      R.puces(zone, [
        ['Pour tout angle aigu α : ', f('tan(α) = sin(α)/cos(α)'), ' et (cos α)² + (sin α)² = 1.'],
        ['Pour ajouter 1 à une fraction : ', f('1+3/7 = 7/7+3/7 = (7+3)/7'), '.'],
        'Dans un triangle isocèle, la hauteur issue du sommet principal est aussi bissectrice et médiane.',
        'Dans un triangle rectangle, les angles aigus sont complémentaires.',
        'Quand l’hypoténuse mesure 1, le cosinus et le sinus sont égaux aux longueurs des côtés de l’angle droit.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
