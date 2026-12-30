/*
 * 3G2s7ex3.js — « Formule d’Al-Kashi (Pythagore) »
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
    id: '3G2s7ex3',
    titre: 'Formule d’Al-Kashi (Pythagore)',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function () { return { lettres: ['A', 'B', 'C', 'H'], avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !' },
    // 1 à 6 : démonstration ; 7 et 8 : calcul d'un côté ; 9 et 10 : calcul d'un angle.
    preparer: function (alea) { return { t: exo.triangle(alea, true) }; },
    // a = BC, b = AC, x = angle de sommet C ; c = AB au dixième.
    // aigu : pour la démonstration, l'angle de sommet B doit être aigu lui aussi (A et C le sont toujours).
    triangle: function (alea, aigu) {
      for (;;) {
        const a = alea.entier(5, 7), b = alea.entier(8, 10), x = alea.entier(40, 69), n = a * a + b * b, calcul = '√(' + n + '−2×' + a + '×' + b + '×cos(' + x + '))';
        if (aigu && b * Math.cos(x * Math.PI / 180) >= a - 0.3) continue; // projection de A sur (BC) : elle doit tomber dans [BC]
        if (x !== 60 && MEP.trigo3G2s4.net(calcul, 1)) return { a: a, b: b, x: x, calcul: calcul };
      }
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, q = { rang: numero, n: { A: 'A', B: 'B', C: 'C', H: 'H' } }, L = function (s, e) { return K.longueur(q, s, e); }, melange = function (l) { return alea.melange(l); };
      if (numero < 7) Object.assign(q, partie && partie.serie && partie.serie.t || exo.triangle(alea, true));
      if (numero === 1 || numero === 2) q.att = { f: R.choixFonction(numero === 1 ? 'sin' : 'cos'), d: L('BC', 'Dénominateur'), e: R.liste(numero === 1 ? 'fs' : 'fc', melange([['fs', 'a × sin(x)'], ['fc', 'a × cos(x)'], ['ds', 'a ÷ sin(x)'], ['dc', 'a ÷ cos(x)']]), 'Expression') };
      if (numero === 3) q.att = { e: R.liste('juste', melange([['juste', 'b − a × cos(x)'], ['somme', 'b + a × cos(x)'], ['sinus', 'b − a × sin(x)'], ['envers', 'a × cos(x) − b']]), 'Expression de AH') };
      if (numero === 4) { q.att = { m: L('AH', 'Première longueur'), n: L('HB', 'Deuxième longueur') }; q.ech = [['m', 'n']]; }
      if (numero === 5) q.att = { e: R.liste('juste', melange([['juste', 'a²(cos²(x) + sin²(x)) + b² − 2ab cos(x)'], ['plus', 'a²(cos²(x) + sin²(x)) + b² + 2ab cos(x)'], ['oubli', 'a²(cos²(x) + sin²(x)) + b²']]), 'Expression de c²', true) };
      if (numero === 6) q.att = { u: K.nombre(1, 'Valeur') };
      if (q.att) return q;
      return R.nouveau(partie, function () {
        if (numero < 9) { const t = exo.triangle(alea); return Object.assign({}, q, t, { cle: [t.a, t.b, t.x].join(' '), att: { c: K.resultat(t.calcul, 1, 'Longueur AB') } }); }
        for (;;) {
          const a = alea.entier(6, 9), b = alea.entier(6, 9), c = alea.entier(7, 10), n = a * a + b * b - c * c;
          if (c <= a || c <= b || n <= 0) continue;
          const calcul = 'acos(' + n + '/' + 2 * a * b + ')';
          if (R.net(calcul, 0)) return Object.assign({}, q, { cle: [Math.min(a, b), Math.max(a, b), c].join(' '), a: a, b: b, c: c, x: Math.round(Math.acos(n / (2 * a * b)) * 1800 / Math.PI) / 10, att: { u: K.nombre(c * c, 'Carré de AB'), v: K.nombre(a * a + b * b, 'Somme des carrés'), x: K.resultat(calcul, 0, 'Mesure de l’angle') } });
        }
      });
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, c = champ, bloc = function () { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [].slice.call(arguments)); }, frac = function (n, d) { return MEP.fraction(n, d); }, f = R.f;
      if (q.rang < 7) {
        const debut = R.p('ABC est un triangle aux angles aigus. BC = a, AC = b, AB = c et ', MEP.chapeau('ACB'), ' = x. H est le pied de la hauteur issue de B.');
        if (q.rang < 3) { const s = q.rang === 1 ? 'BH' : 'CH'; return [debut, R.p('Dans le triangle BCH rectangle en H :'), R.p(bloc(c('f'), ' (x) = ', frac(s, c('d')))), R.p('donc ', bloc(s + ' = ', c('e')))]; }
        if (q.rang === 3) return [debut, R.p('On a trouvé ', f('CH = a×cos(x)'), '. Exprime AH :'), R.p('AH = AC − CH'), R.p(bloc('AH = ', c('e')))];
        if (q.rang === 4) return [debut, R.p('Écris l’égalité de Pythagore dans le triangle ABH rectangle en H :'), R.p(bloc('AB² = ', c('m'), '² + ', c('n'), '²'))];
        if (q.rang === 5) return [debut, R.p('On a donc c² = AH² + HB², avec ', f('AH = b−a×cos(x)'), ' et ', f('HB = a×sin(x)'), '.'), R.p('Développe et réduis. Quelle est la bonne expression de c² ?'), R.p(c('e'))];
        return [debut, R.p('On a trouvé : c² = a²(cos²(x) + sin²(x)) + b² − 2ab cos(x)'), R.p('Or, pour tout angle aigu x :'), R.p(bloc('cos²(x) + sin²(x) = ', c('u')))];
      }
      const formule = R.p('Formule d’Al-Kashi : ', bloc('c² = a² + b² − 2ab cos(x)'));
      if (q.rang < 9) return [formule, R.p('ABC est un triangle avec BC = a = ' + q.a + ' cm, AC = b = ' + q.b + ' cm et ', f('ang(ACB) = x = ' + q.x + '"°"'), '. Calcule AB, au millimètre près.'), R.p(f('AB ≈ {c} "cm"', c))];
      return [formule, R.p('ABC est un triangle avec BC = a = ' + q.a + ' cm, AC = b = ' + q.b + ' cm et AB = c = ' + q.c + ' cm. Est-il rectangle en C ?'), R.p(bloc('AB² = ', c('u'))), R.p(bloc('AC² + BC² = ', c('v'))), R.p('Ces nombres sont différents : ABC n’est pas rectangle. Avec la formule d’Al-Kashi, calcule la mesure de l’angle, au degré près.'), R.p(f('ang(ACB) ≈ {x}"°"', c))];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, f = R.f, s = R.solution(q), n = q.a * q.a + q.b * q.b;
      if (q.rang === 1) return R.lignes([['[BC] est l’hypoténuse et [BH] le côté opposé à l’angle x : ', f('sin(x) = BH/BC = BH/a'), ', donc ', f('BH = a×sin(x)'), '.']]);
      if (q.rang === 2) return R.lignes([['[BC] est l’hypoténuse et [CH] le côté adjacent à l’angle x : ', f('cos(x) = CH/BC = CH/a'), ', donc ', f('CH = a×cos(x)'), '.']]);
      if (q.rang === 3) return R.lignes([['H est sur le segment [AC], AC = b et ', f('CH = a×cos(x)'), ' : ', f('AH = b−a×cos(x)'), '.']]);
      if (q.rang === 4) return 'L’hypoténuse du triangle ABH est [AB] : AB² = AH² + HB².';
      if (q.rang === 5) return R.lignes(['c² = b² − 2ab cos(x) + a² cos²(x) + a² sin²(x)', 'On met a² en facteur : c² = a²(cos²(x) + sin²(x)) + b² − 2ab cos(x).']);
      if (q.rang === 6) return R.lignes(['Pour tout angle aigu x : cos²(x) + sin²(x) = 1.', 'Donc c² = a² + b² − 2ab cos(x). C’est la formule d’Al-Kashi. Si x = 90°, on retrouve le théorème de Pythagore (cos 90° = 0).']);
      if (q.rang < 9) return R.lignes([[f('AB² = ' + q.a + '²+' + q.b + '²−2×' + q.a + '×' + q.b + '×cos(' + q.x + ') = ' + n + '−' + 2 * q.a * q.b + '×cos(' + q.x + ')'), '.'], ['Donc ', f('AB = √(' + n + '−' + 2 * q.a * q.b + '×cos(' + q.x + ')) ≈ ' + s.c), ' cm.']]);
      return R.lignes([['AB² = ' + q.c * q.c + ' et ', f('AC²+BC² = ' + q.b * q.b + '+' + q.a * q.a + ' = ' + n), '.'], ['La formule donne ', f(q.c * q.c + ' = ' + n + '−' + 2 * q.a * q.b + '×cos(x)'), ', donc ', f('cos(x) = (' + n + '−' + q.c * q.c + ')/' + 2 * q.a * q.b + ' = ' + (n - q.c * q.c) + '/' + 2 * q.a * q.b), '.'], ['Donc ', f('x = acos(' + (n - q.c * q.c) + '/' + 2 * q.a * q.b + ') ≈ ' + s.x + '"°"'), '.']]);
    },
    figure: function (q, zone) {
      const r = q.x * Math.PI / 180, preuve = q.rang < 7, h = q.a * Math.cos(r), cm = MEP.cos4G4.cm, P = { A: [0, 0], C: [q.b, 0], B: [q.b - h, q.a * Math.sin(r)] };
      if (preuve) P.H = [q.b - h, 0];
      MEP.cos4G4.figure(zone, { n: {} }, { titre: preuve ? 'Triangle ABC et sa hauteur (BH)' : 'Triangle ABC', points: P, polygones: ['ABC'], segments: preuve ? ['BH'] : [], droits: preuve ? ['BHC'] : [], lettres: { A: [-18, 8], B: [0, -20], C: [18, 8], H: [0, 22] },
        angles: [['ACB', preuve ? 'x' : q.rang < 9 ? q.x + '°' : '?', 40]], mesures: [['BC', preuve ? 'a' : cm(q.a), 'A'], ['AB', preuve ? 'c' : q.rang < 9 ? '?' : cm(q.c), 'C']].concat(preuve ? [] : [['AC', cm(q.b), 'B']]), longue: preuve ? ['AC', 'b', 'B', 44] : undefined, cadre: preuve ? [75, 45, 450, 240] : undefined });
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      R.puces(zone, [
        'La hauteur partage le triangle en deux triangles rectangles : on peut y utiliser le cosinus, le sinus et le théorème de Pythagore.',
        ['Identité remarquable : ', R.f('(m−n)² = m²−2×m×n+n²'), '.'],
        ['Exemple de calcul d’un côté : a = 3, b = 4 et x = 50°. ', R.f('c² = 3²+4²−2×3×4×cos(50) ≈ 9,57'), ', donc c ≈ 3,1.'],
        'Pour un angle : remplace a, b et c dans la formule, trouve cos(x), puis utilise la touche cos⁻¹.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
