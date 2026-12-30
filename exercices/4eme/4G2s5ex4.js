/*
 * 4G2s5ex4.js — « Avec plusieurs parallèles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; };
  const exo = {
    id: '4G2s5ex4',
    titre: 'Avec plusieurs parallèles',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', approche: 'Tu y es presque : écris la valeur exacte !', ailleurs: 'C’est vrai, mais ce ne sont pas les points ou les triangles demandés !' },
    messages: { renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', resultat: 'Faux ! Vérifie ton calcul !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    // Deux parallèles à (BC) : (IJ), la plus proche de A, et (DE).
    tirer: function (numero, alea) {
      const T = MEP.t4;
      for (;;) {
        const l = T.cotes(alea, 50, 120, 1), k = alea.un([[2, 5], [3, 6], [3, 7], [4, 7], [4, 8]]), L = { AB: l[0] * 10, AC: l[1] * 10, AI: l[0] * k[0], AJ: l[1] * k[0], AD: l[0] * k[1], AE: l[1] * k[1] };
        L.IB = L.AB - L.AI; L.JC = L.AC - L.AJ; L.DB = L.AB - L.AD; L.EC = L.AC - L.AE;
        const v = Object.keys(L).map(function (c) { return L[c]; });
        if (v.some(function (x, i) { return v.indexOf(x) !== i; })) continue;
        const P = T.triangle(alea, l[0], l[1], l[2], [0, 0, 340, 270]), n = T.lettres(alea, []), m = alea.parmi(4, 'LMNRSTUV'.split(''));
        [['I', 'B', 0], ['J', 'C', 0], ['D', 'B', 1], ['E', 'C', 1]].forEach(function (x, i) { P[x[0]] = T.arrondi(T.sur(P.A, P[x[1]], k[x[2]] / 10)); n[x[0]] = m[i]; });
        return { numero: numero, n: n, L: L, P: P, cas: alea.entier(0, 1), unite: alea.un(['cm', 'dm', 'mm', 'm']) };
      }
    },
    cherche: function (q) { return q.numero === 4 ? (q.cas ? ['AI', 'AE'] : ['AJ', 'AD']) : q.cas ? ['JC', 'AD'] : ['IB', 'AE']; },
    donnees: function (q) { return q.numero === 4 ? (q.cas ? ['AB', 'AC', 'AJ', 'AD'] : ['AB', 'AC', 'AI', 'AE']) : q.cas ? ['AB', 'AC', 'AI', 'EC'] : ['AB', 'AC', 'AJ', 'DB']; },
    places: function (q) {
      const TOUS = [['AB', 'AC'], ['AI', 'AJ'], ['IB', 'JC'], ['AD', 'AE'], ['DB', 'EC'], ['ID', 'JE']], n = q.numero, f = ['n1', 'd1'];
      if (n === 1) return [{ genre: 'rapports', pose: q.cas ? [TOUS[1], TOUS[0], TOUS[2]] : TOUS.slice(0, 3), fixes: f }];
      if (n === 2) return [{ genre: 'rapports', pose: q.cas ? [TOUS[3], TOUS[0], TOUS[4]] : [TOUS[0], TOUS[3], TOUS[4]], fixes: f, vrais: [TOUS[1], TOUS[2], TOUS[5]] }];
      if (n === 3) return [{ genre: 'rapports', pose: q.cas ? TOUS.map(function (x) { return [x[1], x[0]]; }) : TOUS, fixes: f }];
      return exo.cherche(q).map(function (r, i) { return { genre: 'resultat', nom: 'r' + (i + 1), vaut: q.L[r] }; });
    },
    pieges: function (q) { const s = exo.solution(q), t = Object.assign({}, s), l = q.numero === 3 ? 6 : 3; t['n' + l] = t['n' + (l - 1)]; t['d' + l] = t['d' + (l - 1)]; s['n' + l] = MEP.t4.nom(q, 'BC'); return [[t, 'double'], [s, 'rapports']]; },
    explication: function (q) {
      const n = function (r) { return MEP.t4.nom(q, r); }, s = function (x) { return '[' + n(x) + ']'; }, R = H().regle;
      if (q.numero < 3) return 'Chaque quotient compare une longueur prise sur le côté ' + s('AB') + ' et la longueur qui lui correspond sur le côté ' + s('AC') + '. Le troisième quotient vient de la propriété du rappel : ' + (q.numero === 1 ? n('AB') + ' − ' + n('AI') + ' = ' + n('IB') + ' et ' + n('AC') + ' − ' + n('AJ') + ' = ' + n('JC') : n('AB') + ' − ' + n('AD') + ' = ' + n('DB') + ' et ' + n('AC') + ' − ' + n('AE') + ' = ' + n('EC')) + '.';
      if (q.numero === 3) return 'On réunit les quotients des deux premières questions, puis on utilise encore le rappel : ' + n('AD') + ' − ' + n('AI') + ' = ' + n('ID') + ' et ' + n('AE') + ' − ' + n('AJ') + ' = ' + n('JE') + '.';
      if (q.numero === 4) return H().lignes(q.cas ? [R(q, 'AI', 'AJ', 'AB', 'AC'), R(q, 'AE', 'AD', 'AC', 'AB')] : [R(q, 'AJ', 'AI', 'AC', 'AB'), R(q, 'AD', 'AE', 'AB', 'AC')]);
      const moins = function (a, b, c) { return n(a) + ' = ' + n(b) + ' − ' + n(c) + ' = ' + H().nombre(q.L[b]) + ' − ' + H().nombre(q.L[c]) + ' = ' + H().mesure(q, a); };
      return H().lignes(q.cas ? [moins('IB', 'AB', 'AI'), R(q, 'JC', 'IB', 'AC', 'AB'), R(q, 'DB', 'EC', 'AB', 'AC'), moins('AD', 'AB', 'DB')] : [moins('JC', 'AC', 'AJ'), R(q, 'IB', 'JC', 'AB', 'AC'), R(q, 'EC', 'DB', 'AC', 'AB'), moins('AE', 'AC', 'EC')]);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, d = function (r) { return '(' + n(r) + ')'; }, l = exo.places(q), f = MEP.fraction, k = q.numero, m = [];
      if (k < 4) m.push(T.p(['Rappel : si a, b, c et d sont quatre nombres non nuls avec b ≠ d et si ', MEP.html('span', { style: 'white-space:nowrap' }, [f('a', 'b'), ' = ', f('c', 'd')]), ', alors on a aussi ', MEP.html('span', { style: 'white-space:nowrap' }, [f('a', 'b'), ' = ', f('c', 'd'), ' = ', f('a − c', 'b − d')]), '.']));
      m.push(T.p('Données : ' + n('I') + (k > 1 ? ' et ' + n('D') + ' sont sur [' : ' est sur [') + n('AB') + '], ' + n('J') + (k > 1 ? ' et ' + n('E') + ' sont sur [' : ' est sur [') + n('AC') + ']. ' + d('IJ') + ' et ' + d('BC') + ' sont parallèles' + (k > 1 ? ', ' + d('DE') + ' et ' + d('BC') + ' sont parallèles.' : '.')));
      if (k === 1) m.push(T.p('La propriété de Thalès et le rappel permettent de démontrer que :'));
      if (k === 2) m.push(T.p('En utilisant les triangles ' + n('ABC') + ' et ' + n('ADE') + ', la propriété de Thalès et le rappel permettent de démontrer que :'));
      if (k === 3) m.push(T.p('On obtient alors l’égalité des six quotients :'));
      if (k < 4) return m.concat(H().rapports(q, l[0], champ));
      const TOUS = [['AB', 'AC'], ['AI', 'AJ'], ['IB', 'JC'], ['AD', 'AE'], ['DB', 'EC'], ['ID', 'JE']], fixes = {};
      TOUS.forEach(function (x, i) { fixes['n' + (i + 1)] = n(x[0]); fixes['d' + (i + 1)] = n(x[1]); });
      return m.concat(T.p(['On obtient l’égalité des six quotients : ', MEP.rapports(6, champ, { fixes: fixes })]), T.p('On sait de plus que : ' + T.liste(exo.donnees(q).map(function (r) { return T.egal(n(r), H().mesure(q, r)); })) + '.'), H().resultats(q, champ, exo.cherche(q).map(function (r, i) { return ['r' + (i + 1), r]; })));
    },
    figure: function (q, zone) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, P = T.renommer(q, q.P);
      if (q.numero === 1) { delete P[n('D')]; delete P[n('E')]; }
      MEP.preuves4G2.figure(zone, { points: P, segments: [n('AB'), n('BC'), n('CA')], droites: q.numero === 1 ? [n('IJ')] : [n('IJ'), n('DE')], depasse: 26, titre: 'Triangle ' + n('ABC') + ' coupé par ' + (q.numero === 1 ? 'une parallèle' : 'deux parallèles') + ' à (' + n('BC') + ')' });
    },
    aide: function (zone) {
      const T = MEP.t4;
      MEP.preuves4G2.figure(zone, { points: { R: [150, 0], S: [0, 170], T: [330, 185], U: [90, 68], V: [222, 74] }, segments: ['RS', 'ST', 'TR'], droites: ['UV'], depasse: 26, classe: 'schema', titre: 'Triangle RST coupé par la droite (UV), parallèle à (ST)' });
      zone.append(T.p('Quand des droites sont parallèles, les longueurs prises sur un côté du triangle sont proportionnelles à celles qui leur correspondent sur l’autre côté.'), T.p(['Ici, (UV) et (ST) sont parallèles : ', MEP.html('span', { style: 'white-space:nowrap' }, [MEP.fraction('RS', 'RT'), ' = ', MEP.fraction('RU', 'RV'), ' = ', MEP.fraction('US', 'VT')]), '.']),
        T.p('Pour calculer une longueur, choisis deux quotients où une seule longueur est inconnue. S’il en manque deux, cherche d’abord une longueur par une soustraction.'));
    },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat(q.numero < 4 ? exo.pieges(q) : []); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
