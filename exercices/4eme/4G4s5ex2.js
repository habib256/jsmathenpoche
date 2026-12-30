/*
 * 4G4s5ex2.js — « Une relation métrique »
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
  const exo = {
    id: '4G4s5ex2',
    titre: 'Une relation métrique',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: function (q) { return q.rang === 3 ? 'Faux ! Donne la valeur exacte, sans l’arrondir !' : 'Faux ! Regarde bien l’arrondi demandé !'; } },
    // La même figure sert à toute la partie : ABC rectangle en C, D pied de la hauteur issue de C.
    preparer: function (alea) {
      const K = MEP.cos4G4, q = K.pose({ n: K.noms(alea, 4), k: alea.entier(3, 9) }, alea);
      do { q.ab = 7 * alea.entier(3, 9); q.bd = alea.entier(9, 13); } while (q.bd / q.ab < .2 || MEP.reel('√' + q.ab * q.bd).exact() || !K.net('√' + q.ab * q.bd, 1));
      return q;
    },
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, s = partie && partie.serie && partie.serie.n ? partie.serie : exo.preparer(alea), v = Object.assign({ rang: numero }, s), g = function (r) { return K.longueur(v, r); };
      if (numero === 1) v.att = { a: K.longueur(v, 'AD', 'Numérateur'), b: K.longueur(v, 'CA', 'Numérateur') };
      if (numero === 2) v.att = { a: g('AD'), b: g('AB') };
      if (numero === 3) v.att = { x: K.resultat(String(96 * s.k) + '/10', 1) };
      if (numero === 4) v.att = { c: K.longueur(v, 'BD', 'Numérateur'), d: K.longueur(v, 'AB', 'Dénominateur'), a: g('BD'), b: g('AB') };
      if (numero === 5) v.att = { x: K.resultat('√' + s.ab * s.bd, 1) };
      return v;
    },
    // Les deux facteurs du produit s'échangent (questions 2 et 4).
    ranger: function (q, r) {
      if (q.rang % 2 || !r || !r.a || !r.b) return r;
      const o = Object.assign({}, r, { a: r.b, b: r.a });
      return MEP.cos4G4.fautes(q, o).length < MEP.cos4G4.fautes(q, r).length ? o : r;
    },
    verifier: function (q, r) { return MEP.cos4G4.verifier(q, exo.ranger(q, r)); },
    fautes: function (q, r) { const o = exo.ranger(q, r), f = MEP.cos4G4.fautes(q, o); return o === r ? f : f.map(function (n) { return n === 'a' ? 'b' : n === 'b' ? 'a' : n; }); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { return MEP.cos4G4.exemples(q); },
    autresJustes: function (q) { const l = MEP.cos4G4.autresJustes(q); return q.rang % 2 ? l : l.concat(l.map(function (r) { return Object.assign({}, r, { a: r.b, b: r.a }); }), [Object.assign({}, exo.solution(q), { a: exo.solution(q).b, b: exo.solution(q).a })]); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    consigne: function (q, champ) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, cos = function (a, l) { return MEP.html('p', {}, ['cos( ', MEP.chapeau(n(a)), ' ) = ', MEP.fraction(l[0], l[1]), ' = ', MEP.fraction(l[2], l[3])]); };
      const seul = function (a, l) { return MEP.html('p', {}, ['cos( ', MEP.chapeau(n(a)), ' ) = ', MEP.fraction(l[0], l[1])]); };
      const debut = K.p('Le triangle ' + n('ABC') + ' est rectangle en ' + n('C') + ' et [' + n('CD') + '] est la hauteur issue de ' + n('C') + '.');
      if (q.rang === 1) return [debut, K.p('Complète ces deux égalités :'), seul('CAB', [champ('a'), n('AC')]), seul('CAB', [champ('b'), n('AB')])];
      if (q.rang === 2) return [debut, K.p('Avec la relation obtenue à la question précédente, complète la nouvelle égalité.'), cos('CAB', [n('AD'), n('AC'), n('AC'), n('AB')]), K.p(K.f(n('AC') + '² = {a}×{b}', champ))];
      if (q.rang === 3) return [debut, K.p(K.f(n('AC') + '² = ' + n('AD') + '×' + n('AB'))), K.p('On donne ' + n('AC') + ' = ' + 12 * q.k + ' cm et ' + n('AB') + ' = ' + 15 * q.k + ' cm. Calcule ' + n('AD') + '.'), K.p(K.f(n('AD') + ' = {x} "cm"', champ))];
      if (q.rang === 4) return [debut, K.p('Complète :'), seul('CBA', [champ('c'), n('BC')]), seul('CBA', [n('BC'), champ('d')]), K.p('Donc : ', K.f(n('BC') + '² = {a}×{b}', champ))];
      return [debut, K.p(K.f(n('BC') + '² = ' + n('BD') + '×' + n('AB'))), K.p('On donne ' + n('BD') + ' = ' + q.bd + ' cm et ' + n('AB') + ' = ' + q.ab + ' cm. Calcule ' + n('BC') + '.'), K.p(K.f(n('BC') + ' ≈ {x} "cm"', champ), K.auMm)];
    },
    explication: function (q) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, x = K.solution(q).x, deux = function (a, d) { return ['L’angle est dans deux triangles rectangles. Dans ' + n(a + 'DC') + ' rectangle en ' + n('D') + ' : ', K.f(n(a + 'D') + '/' + n(a + 'C')), '. Dans ' + n('ABC') + ' rectangle en ' + n('C') + ' : ', K.f(n(a + 'C') + '/' + n('AB')), '.']; };
      const croix = function (a) { return ['Avec les produits en croix : ', K.f(n(a + 'C') + '×' + n(a + 'C') + ' = ' + n(a + 'D') + '×' + n('AB')), '. L’ordre des deux facteurs est libre.']; };
      if (q.rang === 1) return deux('A');
      if (q.rang === 2) return croix('A');
      if (q.rang === 3) return [K.f(n('AD') + ' = ' + n('AC') + '²/' + n('AB') + ' = ' + 12 * q.k + '²/' + 15 * q.k + ' = ' + 144 * q.k * q.k + '/' + 15 * q.k + ' = ' + x), '.'];
      if (q.rang === 4) return K.lignes([deux('B'), croix('B')]);
      return K.lignes([[K.f(n('BC') + '² = ' + q.bd + '×' + q.ab + ' = ' + q.bd * q.ab), ', donc ', K.f(n('BC') + ' = √' + q.bd * q.ab + ' ≈ ' + x), '.']]);
    },
    figure: function (q, zone) {
      const K = MEP.cos4G4, ab = q.rang === 5 ? q.ab : 15, bd = q.rang === 5 ? q.bd : 5.4, h = Math.sqrt(bd * (ab - bd)); // CD² = AD × BD
      const f = { titre: 'Triangle ' + MEP.t4.nom(q, 'ABC') + ' et sa hauteur issue de ' + q.n.C, points: { A: [0, 0], B: [ab, 0], C: [ab - bd, h], D: [ab - bd, 0] }, polygones: ['ABC'], segments: ['CD'], droits: ['ACB', 'ADC'], tour: q.tour, cote: q.cote, mesures: [] };
      if (q.rang === 3) f.mesures = [['AC', K.cm(12 * q.k), 'B'], ['AD', '?', 'C']];
      if (q.rang === 5) f.mesures = [['BD', K.cm(q.bd), 'C', .33], ['BC', '?', 'A']];
      if (q.rang === 3 || q.rang === 5) f.longue = ['AB', K.cm(q.rang === 3 ? 15 * q.k : q.ab), 'C', 60];
      f.cadre = [100, 85, 400, 210];
      K.figure(zone, q, f);
    },
    aide: function (zone) {
      const K = MEP.cos4G4, G = MEP.g3, P = { E: [40, 150], F: [290, 150], G: [200, 30], H: [200, 150] }, svg = G.feuille(zone, [0, 0, 330, 185], 'Triangle EFG rectangle en G et sa hauteur [GH]', 'schema');
      G.dessiner(svg, { points: P, polygones: ['EFG'], segments: ['GH'], droits: ['EGF', 'EHG'] });
      zone.append(K.p('EFG est rectangle en G et [GH] est sa hauteur issue de G. L’angle de sommet E est à la fois dans le triangle EGH, rectangle en H, et dans le triangle EFG, rectangle en G.'));
      K.liste(zone, [
        [K.f('cos(ang(GEF)) = EH/EG'), ' et ', K.f('cos(ang(GEF)) = EG/EF'), '.'],
        ['Ces deux quotients sont égaux. Avec les produits en croix : ', K.f('EG² = EH×EF'), '.'],
        ['Exemple : si EG = 10 cm et EH = 4 cm, alors ', K.f('EF = 100/4 = 25'), ' ; EF = 25 cm.'],
        ['Exemple : si EF = 15 cm et EH = 10 cm, alors ', K.f('EG² = 150'), ' et ', K.f('EG = √150 ≈ 12,2'), '.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
