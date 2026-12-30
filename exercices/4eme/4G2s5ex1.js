/*
 * 4G2s5ex1.js — « Triangles consécutifs »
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
    id: '4G2s5ex1',
    titre: 'Triangles consécutifs',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', approche: 'Tu y es presque : écris la valeur exacte !', ailleurs: 'C’est vrai, mais ce ne sont pas les points ou les triangles demandés !' },
    messages: { renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', resultat: 'Faux ! Vérifie ton calcul !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    // Points 1 à 9, X et Y. Demi-droites d'origine 1 : (2, 4), (3, 5), (6, 7), (8, 9), (X, Y) ; la même figure sert aux cinq questions.
    preparer: function (alea) {
      const T = MEP.t4, l = alea.parmi(11, 'ABCDEFGHIJK'.split('')), n = {}, k = alea.un([6, 7]);
      '123456789XY'.split('').forEach(function (r, i) { n[r] = l[i]; });
      const coin = function () { // deux côtés et le troisième, en dixièmes, avec un angle de 26° à 36° au sommet 1
        for (;;) {
          const a = alea.entier(55, 95), b = alea.entier(55, 95), c = alea.entier(30, 60), x = (a * a + b * b - c * c) / (2 * a * b);
          if (Math.abs(a - b) > 3 && x < Math.cos(26 * Math.PI / 180) && x > Math.cos(36 * Math.PI / 180)) return { a: a, b: b, c: c, angle: Math.acos(x) * 180 / Math.PI };
        }
      };
      for (;;) {
        const u = coin(), v = coin(), s = alea.entier(60, 95), L = { 14: u.a * 10, 15: u.b * 10, 45: u.c * 10, 17: s * 10, 19: v.a * 10, '1Y': v.b * 10, '9Y': v.c * 10 };
        [['12', '14'], ['13', '15'], ['23', '45'], ['16', '17'], ['18', '19'], ['1X', '1Y'], ['8X', '9Y']].forEach(function (x) { L[x[0]] = L[x[1]] * k / 10; });
        const w = Object.keys(L).map(function (c) { return L[c]; });
        if (w.some(function (x, i) { return w.indexOf(x) !== i; })) continue;
        const a1 = alea.entier(27, 34), a2 = alea.entier(27, 34), depart = -165 + alea.entier(0, 20), P = { 1: [0, 0] };
        [['4', '2', u.a, 0], ['5', '3', u.b, u.angle], ['7', '6', s, u.angle + a1], ['9', '8', v.a, u.angle + a1 + a2], ['Y', 'X', v.b, u.angle + a1 + a2 + v.angle]].forEach(function (x) {
          P[x[0]] = T.arrondi(MEP.polaire(0, 0, x[2] * 3, depart + x[3])); P[x[1]] = T.arrondi(MEP.polaire(0, 0, x[2] * 3 * k / 10, depart + x[3]));
        });
        return { n: n, L: L, P: P, unite: alea.un(['cm', 'dm', 'mm', 'm']) };
      }
    },
    tirer: function (numero, alea, partie) {
      const q = Object.assign({ numero: numero, cas: alea.entier(0, 1) }, partie.serie);
      if (numero === 4) { const base = alea.un([['12', '14'], ['13', '15']]), c = alea.un([['19', '18'], ['18', '19'], ['1Y', '1X'], ['1X', '1Y']]); q.base = base; q.donnee = c[1]; q.voulu = c[0]; }
      if (numero === 5) { q.base = ['23', '45']; q.donnee = q.cas ? '9Y' : '8X'; q.voulu = q.cas ? '8X' : '9Y'; }
      return q;
    },
    places: function (q) {
      const TOUS = [['12', '14'], ['13', '15'], ['23', '45'], ['16', '17'], ['36', '57'], ['18', '19'], ['68', '79'], ['1X', '1Y'], ['8X', '9Y']], prendre = function (l) { return l.map(function (i) { return TOUS[i]; }); }, f = ['n1', 'd1'];
      if (q.numero === 1) return [{ genre: 'rapports', pose: prendre([0, 1, 2]) }];
      if (q.numero === 2) return [{ genre: 'rapports', pose: prendre([1, 3, 4]), vrais: prendre([0, 2]) }];
      const inverse = function (l) { return q.cas ? l.map(function (x) { return [x[1], x[0]]; }) : l; };
      if (q.numero === 3) return [{ genre: 'rapports', pose: inverse(prendre([0, 5, 7, 8])), fixes: f, vrais: inverse(prendre([1, 2, 3, 4, 6])) }];
      const r = { genre: 'resultat', nom: 'r', vaut: q.L[q.voulu] };
      return q.numero === 4 ? [r] : [{ genre: 'rapports', pose: prendre([2, 8]), fixes: f, vrais: prendre([0, 1, 3, 4, 5, 6, 7]) }, r];
    },
    pieges: function (q) { const s = exo.solution(q), t = Object.assign({}, s), l = q.numero === 3 ? 4 : 3; t['n' + l] = t['n' + (l - 1)]; t['d' + l] = t['d' + (l - 1)]; s['n' + l] = s['n' + (l - 1)]; return [[t, 'double'], [s, 'rapports']]; },
    explication: function (q) {
      const n = function (r) { return MEP.t4.nom(q, r); };
      if (q.numero === 1) return 'Chaque côté du triangle ' + n('123') + ' correspond à un côté du triangle ' + n('145') + '.';
      if (q.numero === 2) return 'Chaque côté du triangle ' + n('136') + ' correspond à un côté du triangle ' + n('157') + '.';
      if (q.numero === 3) return 'De proche en proche, dans les triangles ' + n('145') + ', ' + n('157') + ', ' + n('179') + ' et ' + n('19Y') + ', tous les quotients sont égaux. Dans le triangle ' + n('19Y') + ', on obtient ceux que l’on cherche.';
      const petit = q.voulu === '18' || q.voulu === '1X' || q.voulu === '8X';
      return H().regle(q, q.voulu, q.donnee, q.base[petit ? 0 : 1], q.base[petit ? 1 : 0]) + '.';
    },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, l = exo.places(q), k = q.numero, h = MEP.html, para = function (x) { return '(' + n(x[0]) + ') et (' + n(x[1]) + ')'; };
      const m = [T.p('Données : ' + T.liste([['23', '45'], ['36', '57'], ['68', '79'], ['8X', '9Y']].slice(0, k < 3 ? k : 4).map(function (x) { return para(x) + ' sont parallèles'; })) + '.')];
      const situation = function (a, b, c, d, e) { return T.p('Dans le triangle ' + n(a + c + e) + ', ' + n(b) + ' appartient à [' + n(a + c) + '] et ' + n(d) + ' appartient à [' + n(a + e) + '], et les droites ' + para([b + d, c + e]) + ' sont parallèles. Donc, d’après la propriété de Thalès, on a :'); };
      if (k === 1) m.push(situation('1', '2', '4', '3', '5'));
      if (k === 2) m.push(situation('1', '3', '5', '6', '7'));
      if (k === 3) m.push(T.p('Complète l’égalité de quotients en utilisant seulement les points ' + T.liste(['1', '8', '9', 'X', 'Y'].map(n)) + '.'));
      if (k === 5) m.push(T.p('Complète l’égalité de quotients en utilisant les points ' + T.liste(['8', '9', 'X', 'Y'].map(n)) + '.'));
      if (k !== 4) m.push(H().rapports(q, l[0], champ));
      else {
        const TOUS = [['12', '14'], ['13', '15'], ['16', '17'], ['18', '19'], ['1X', '1Y']], fixes = {};
        TOUS.forEach(function (x, i) { fixes['n' + (i + 1)] = n(x[0]); fixes['d' + (i + 1)] = n(x[1]); });
        m.push(T.p(['On a l’égalité de quotients suivante : ', MEP.rapports(5, champ, { fixes: fixes })]));
      }
      if (k > 3) m.push(T.p((k === 4 ? 'On donne : ' : 'On sait de plus que : ') + T.liste(q.base.concat(q.donnee).map(function (r) { return T.egal(n(r), H().mesure(q, r)); })) + '.'), h('p', {}, ['On obtient alors ' + n(q.voulu) + ' = ', T.unite(champ('r'), q.unite), '.']));
      return m;
    },
    figure: function (q, zone) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, k = q.numero, vus = k === 1 ? '12345' : k === 2 ? '1234567' : '123456789XY', P = {};
      vus.split('').forEach(function (r) { P[n(r)] = q.P[r]; });
      MEP.preuves4G2.figure(zone, { points: P, segments: ['14', '15', '17', '19', '1Y', '23', '45', '36', '57', '68', '79', '8X', '9Y'].filter(function (s) { return vus.indexOf(s[0]) >= 0 && vus.indexOf(s[1]) >= 0; }).map(n), large: 420, titre: 'Triangles de sommet ' + n('1') });
    },
    aide: function (zone) { H().aide(zone, ['Quand plusieurs triangles se suivent, un même quotient se retrouve d’un triangle au suivant : c’est celui de leur côté commun. Tous les quotients sont donc égaux.', 'Dans chaque quotient, garde la même place pour le petit triangle et pour le grand.', 'Exemple de calcul : RU = 2 cm, RS = 5 cm et RT = 6 cm. RV = RT × RU ÷ RS = 6 × 2 ÷ 5 = 2,4 cm.']); },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat(q.numero < 4 ? exo.pieges(q) : []); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
