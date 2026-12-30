/*
 * 4G2s4ex3.js — « Lien avec Thalès »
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
  // Rapports de réduction [numérateur, dénominateur] des questions 3, 4 (agrandissement décimal) et 5.
  const FRACTIONS = { 3: [[2, 3], [4, 5], [3, 4], [2, 5], [5, 8], [5, 6], [5, 7], [5, 9], [4, 9], [7, 10], [4, 7]], 4: [[2, 3], [4, 5], [2, 5], [5, 8], [5, 6], [5, 7], [5, 9], [4, 9], [4, 7], [2, 7]], 5: [[2, 3], [5, 6], [5, 7], [5, 9], [4, 9], [7, 9], [4, 7], [2, 7]] };
  const DONNEES = [['AI', 'AB', 'AC', 'BC'], ['AB', 'AJ', 'AC', 'BC'], ['AB', 'AC', 'IJ', 'BC'], ['AI', 'AB', 'AJ', 'IJ'], ['AI', 'AJ', 'AC', 'IJ'], ['AI', 'AJ', 'IJ', 'BC']];
  const CALCULS = [[['AI', 'AC', 'BC'], ['AB', 'AJ']], [['AB', 'AJ', 'BC'], ['AC', 'IJ']], [['AB', 'AC', 'IJ'], ['BC', 'AI']], [['AB', 'AJ', 'IJ'], ['AC', 'AI']], [['AI', 'AC', 'IJ'], ['BC', 'AJ']], [['AI', 'AJ', 'BC'], ['AB', 'IJ']]];
  const exo = {
    id: '4G2s4ex3',
    titre: 'Lien avec Thalès',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'expressions', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', approche: 'Tu y es presque : écris la valeur exacte !' },
    messages: { inverse: 'Faux ! Une réduction a un rapport plus petit que 1, un agrandissement un rapport plus grand que 1 !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', resultat: 'Faux ! Vérifie ton calcul !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    tirer: function (numero, alea) {
      const f = numero < 3 ? null : alea.un(FRACTIONS[numero]), q = H().tirer(alea, f ? { rapport: f } : {}), c = alea.un(numero === 3 ? DONNEES : numero > 3 ? CALCULS : [[]]);
      return Object.assign(q, { numero: numero, unite: 'cm', donnees: numero === 3 ? c : c[0] || [], cherche: c[1] || [] });
    },
    places: function (q) {
      const P = H().PAIRES, f = q.k[0] + '/' + q.k[1], g = q.k[1] + '/' + q.k[0];
      if (q.numero < 3) return [{ genre: 'rapports', pose: q.numero === 1 ? P : P.map(function (x) { return [x[1], x[0]]; }), sens: 'direct' }];
      if (q.numero === 3) return [{ genre: 'valeur', nom: 'f1', vaut: f, inverse: g }, { genre: 'valeur', nom: 'f2', vaut: g, inverse: f }];
      return exo.ordre(q).map(function (r, i) { return { genre: 'resultat', nom: 'r' + (i + 1), vaut: q.L[r] }; });
    },
    ordre: function (q) { return q.numero === 5 ? [q.cherche[1], q.cherche[0]] : q.cherche; }, // cherche : [grande, petite]
    pieges: function (q) { const s = exo.solution(q), t = Object.assign({}, s), x = s.d3; t.n3 = t.n2; t.d3 = t.d2; s.d3 = s.d2; s.d2 = x; return [[t, 'double'], [s, 'rapports']]; },
    explication: function (q) {
      const n = function (r) { return MEP.t4.nom(q, r); }, v = function (r) { return H().nombre(q.L[r]); }, h = MEP.html, f = MEP.fraction, k = q.numero, AUTRE = { AI: 'AB', AJ: 'AC', IJ: 'BC', AB: 'AI', AC: 'AJ', BC: 'IJ' };
      if (k < 3) return k === 1 ? 'Dans une réduction, on divise chaque longueur du petit triangle par celle du grand qui lui correspond : le rapport est plus petit que 1.' : 'Dans un agrandissement, on divise chaque longueur du grand triangle par celle du petit qui lui correspond : le rapport est plus grand que 1.';
      if (k === 3) {
        const p = H().PAIRES.filter(function (x) { return q.donnees.indexOf(x[0]) >= 0 && q.donnees.indexOf(x[1]) >= 0; })[0];
        return h('div', {}, [h('p', {}, ['Réduction : ', f(n(p[0]), n(p[1])), ' = ', f(v(p[0]), v(p[1])), ' = ', f(q.k[0], q.k[1]), '.']), h('p', {}, ['Agrandissement : ', f(n(p[1]), n(p[0])), ' = ', f(v(p[1]), v(p[0])), ' = ', f(q.k[1], q.k[0]), '.'])]);
      }
      const G = q.cherche[0], P = q.cherche[1], a = AUTRE[G], b = AUTRE[P], c = k === 4 ? exo.decimal(q) : '';
      if (k === 4) return h('div', {}, [h('p', {}, n(G) + ' = ' + n(a) + ' × ' + c + ' = ' + v(a) + ' × ' + c + ' = ' + H().mesure(q, G)), h('p', {}, n(P) + ' = ' + n(b) + ' ÷ ' + c + ' = ' + v(b) + ' ÷ ' + c + ' = ' + H().mesure(q, P))]);
      return h('div', {}, [h('p', {}, [n(P) + ' = ' + v(b) + ' × ', f(q.k[0], q.k[1]), ' = ' + H().mesure(q, P)]), h('p', {}, [n(G) + ' = ' + v(a) + ' ÷ ', f(q.k[0], q.k[1]), ' = ' + v(a) + ' × ', f(q.k[1], q.k[0]), ' = ' + H().mesure(q, G)])]);
    },
    decimal: function (q) { return MEP.quotient(q.k[1], q.k[0]).decimal().texte(); },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, k = q.numero, l = exo.places(q), petit = 'Le triangle ' + n('AIJ') + ' est une réduction du triangle ' + n('ABC') + ' de rapport ', grand = 'Le triangle ' + n('ABC') + ' est un agrandissement du triangle ' + n('AIJ') + ' de rapport ';
      const m = [T.p('Les points ' + n('I') + ' et ' + n('J') + ' sont respectivement sur les segments [' + n('AB') + '] et [' + n('AC') + '].'), T.p(k < 3 ? 'Données : (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.' : H().donnees(q, q.donnees))];
      if (k < 3) return m.concat(T.p((k === 1 ? petit : grand) + ':'), H().rapports(q, l[0], champ));
      if (k === 3) return m.concat(T.p([petit + ': ', champ('f1'), '.']), T.p([grand + ': ', champ('f2'), '.']), T.p('Écris chaque rapport sous la forme d’un nombre décimal ou d’une fraction.'));
      return m.concat(k === 4 ? T.p(grand + exo.decimal(q) + '.') : T.p([petit, MEP.fraction(q.k[0], q.k[1]), '.']), H().resultats(q, champ, exo.ordre(q).map(function (r, i) { return ['r' + (i + 1), r]; })));
    },
    figure: function (q, zone) { H().figure(q, zone); },
    aide: function (zone) { const f = MEP.fraction; H().aide(zone); zone.append(MEP.t4.p(['Le triangle RUV est alors une réduction du triangle RST, de rapport ', f('RU', 'RS'), ' : on multiplie les longueurs de RST par ce rapport pour obtenir celles de RUV.']), MEP.t4.p(['Le triangle RST est un agrandissement du triangle RUV, de rapport ', f('RS', 'RU'), ' : on multiplie les longueurs de RUV par ce rapport pour obtenir celles de RST.']), MEP.t4.p('Exemple : RU = 2 cm et RS = 5 cm. Le rapport de réduction est 2/5, le rapport d’agrandissement est 5/2 ou 2,5.')); },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat(q.numero < 3 ? exo.pieges(q) : []); },
    saisie: function (q) {
      if (q.numero !== 3) return H().saisie(q, exo.places(q));
      return { type: 'expressions', lettres: [], touches: '1234567890'.split('').concat(',', '/'), max: 9, champs: { f1: { etiquette: 'Rapport de réduction' }, f2: { etiquette: 'Rapport d’agrandissement' } } };
    },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
