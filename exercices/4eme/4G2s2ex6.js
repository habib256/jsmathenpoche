/*
 * 4G2s2ex6.js — « Application (organigrammes) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: '4G2s2ex6',
    titre: 'Application (organigrammes)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['demonstration', 'etiquettes', 'figures', 'nombres', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    remarques: { vide: 'Il faut placer des étiquettes !', incomplet: 'Il reste des places à compléter !' },
    messages: {
      donnee: 'Faux ! Relis l’énoncé : ces données ne sont pas les bonnes !',
      propriete: 'Faux ! Les données conviennent, mais pas la propriété !',
      ordre: 'Faux ! Les deux propriétés sont utiles, mais pas dans cet ordre !',
      faux: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); }
    },
    preparer: function (alea) { let l; do l = alea.melange([1, 2, 3]); while (l[2] === 1); return l.concat(1, 5); },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, t = partie.serie[numero - 1];
      let L;
      do L = T.cotes(alea, 40, 90, 2); while (L[2] % 4 && t === 5); // BC : sa moitié s'écrit avec un seul chiffre après la virgule
      return { type: t, n: T.lettres(alea, ['I', 'J']), L: L, P: T.triangle(alea, L[0], L[1], L[2], [0, 0, 340, 230]), cote: alea.entier(0, 1), od: alea.melange(['d0', 'd1', 'd2']), op: alea.melange(['parallele', 'longueur', 'reciproque']) };
    },
    enonce: function (q) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, v = function (i) { return T.mesure(q.L[i], 1); }, dans = 'Dans le triangle ' + n('ABC') + ', ', longueurs = ' De plus, ' + n('AB') + ' = ' + v(0) + ', ' + n('AC') + ' = ' + v(1) + ' et ' + n('BC') + ' = ' + v(2) + '.';
      const deux = n('I') + ' est le milieu de [' + n('AB') + '] et ' + n('J') + ' est le milieu de [' + n('AC') + '].';
      const un = (q.cote ? n('J') + ' est le milieu de [' + n('AC') + '] et ' + n('I') + ' est le point de [' + n('AB') + ']' : n('I') + ' est le milieu de [' + n('AB') + '] et ' + n('J') + ' est le point de [' + n('AC') + ']') + ' tel que (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.';
      if (q.type === 1) return dans + deux + ' Démontre que les droites (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.';
      if (q.type === 2) return dans + deux + longueurs + ' Calcule ' + n('IJ') + '.';
      if (q.type === 3) return dans + un + ' Que peut-on dire du point ' + n(q.cote ? 'I' : 'J') + ' ?';
      return dans + un + longueurs + ' Calcule ' + n('IJ') + '.';
    },
    donnees: function (q) {
      const n = function (r) { return MEP.t4.nom(q, r); }, i = n('I') + ' est le milieu de [' + n('AB') + ']', j = n('J') + ' est le milieu de [' + n('AC') + ']', p = 'Les droites (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles';
      return { d0: i + '\n' + j, d1: i + '\n' + p, d2: j + '\n' + p };
    },
    solution: function (q) {
      const d = q.type <= 2 ? 'd0' : q.cote ? 'd2' : 'd1';
      return q.type === 5 ? { d: d, p: 'reciproque', s: 'longueur' } : { d: d, p: ['parallele', 'longueur', 'reciproque'][q.type - 1] };
    },
    fautes: function (q, r) { return MEP.preuves4G2.compter(q, r, exo.solution(q)); },
    verifier: function (q, r) {
      const s = exo.solution(q), noms = Object.keys(s), vides = noms.filter(function (n) { return !r[n]; }).length, f = exo.fautes(q, r);
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (!f.length) return 'juste';
      if (r.p === s.s && r.s === s.p) return 'ordre';
      return f.length > 1 ? 'faux' : f[0] === 'd' ? 'donnee' : 'propriete';
    },
    exemples: function (q) {
      const s = exo.solution(q), autre = s.d === 'd0' ? 'd1' : 'd0', p = s.p === 'parallele' ? 'longueur' : 'parallele';
      return [[Object.assign({}, s, { d: autre }), 'donnee'], [Object.assign({}, s, { p: p }), 'propriete'], [Object.assign({}, s, { d: autre, p: p }), 'faux'], [Object.assign({}, s, { d: '' }), 'incomplet']].concat(q.type === 5 ? [[Object.assign({}, s, { p: s.s, s: s.p }), 'ordre'], [Object.assign({}, s, { s: 'parallele' }), 'propriete']] : []);
    },
    conclusion: function (q) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); };
      return [n('IJ') + ' = ', MEP.fraction('1', '2'), ' × ' + n('BC') + ' = ', MEP.html('span', { style: 'white-space:nowrap' }, MEP.decimal(q.L[2] * 5, 2).texte() + ' cm')];
    },
    explication: function (q) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); };
      return [, 'On connaît deux milieux et l’on veut prouver que des droites sont parallèles.', 'On connaît deux milieux et l’on veut une longueur : la moitié de ' + n('BC') + '.', 'On connaît un milieu et des droites parallèles : on obtient un autre milieu.', '', 'D’abord, un milieu et des droites parallèles donnent un deuxième milieu. Ensuite, avec deux milieux, on calcule la longueur ' + n('IJ') + ' : la moitié de ' + n('BC') + '.'][q.type];
    },
    consigne: function (q, champ) {
      const D = MEP.preuves4G2, n = function (r) { return MEP.t4.nom(q, r); }, milieu = q.cote ? n('I') + ' est le milieu de [' + n('AB') + '].' : n('J') + ' est le milieu de [' + n('AC') + '].';
      const boites = { a: { rang: 1, colonne: 1, genre: 'donnee', titre: 'Dans le triangle ' + n('ABC') + ', on sait que', contenu: '{d}' }, b: { rang: 1, colonne: 2, genre: 'propriete', titre: 'Propriété', contenu: '{p}' } };
      const c = { rang: 2, colonne: 1, largeur: 2, genre: 'conclusion', titre: 'Donc', contenu: q.type === 1 ? 'Les droites (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.' : q.type === 2 ? exo.conclusion(q) : milieu }, liens = [['a', 'c'], ['b', 'c']];
      boites.c = c;
      if (q.type === 5) {
        boites.c = { rang: 2, colonne: 1, genre: 'conclusion', titre: 'Alors', contenu: milieu };
        boites.s = { rang: 2, colonne: 2, genre: 'propriete', titre: 'Deuxième propriété', contenu: '{s}' };
        boites.f = { rang: 3, colonne: 1, largeur: 2, genre: 'conclusion', titre: 'Donc', contenu: exo.conclusion(q) };
        liens.push(['c', 'f'], ['s', 'f']);
      }
      return [D.p(exo.enonce(q)), D.p('Complète la démonstration présentée sous forme d’organigramme.'), MEP.organigramme({ boites: boites, liens: liens }, champ)];
    },
    saisie: function (q) {
      const D = MEP.preuves4G2, c = { p: { etiquette: 'La propriété' } };
      if (q.type === 5) { c.p.etiquette = 'Première propriété'; c.s = { etiquette: 'Deuxième propriété' }; }
      return [D.reserve(exo.donnees(q), q.od, { d: { etiquette: 'Ce que l’on sait' } }), D.reserve(D.MILIEUX, q.op, c)];
    },
    figure: function (q, zone) {
      const T = MEP.t4, P = T.renommer(q, Object.assign({ I: MEP.g3.milieu(q.P.A, q.P.B), J: MEP.g3.milieu(q.P.A, q.P.C) }, q.P)), n = function (r) { return T.nom(q, r); }, m = {};
      if (q.type <= 2 || !q.cote) { m[n('AI')] = 1; m[n('IB')] = 1; }
      if (q.type <= 2 || q.cote) { m[n('AJ')] = 2; m[n('JC')] = 2; }
      MEP.preuves4G2.figure(zone, { points: P, segments: [n('AB'), n('BC'), n('CA')], droites: [n('IJ')], depasse: 30, marques: m, titre: 'Triangle ' + n('ABC') + ' coupé par la droite (' + n('IJ') + ')' });
    },
    aide: function (zone) {
      const h = MEP.html, D = MEP.preuves4G2;
      zone.append(h('p', {}, 'Trois propriétés parlent des milieux dans un triangle. Regarde ce que l’on sait et ce que l’on veut :'),
        h('ul', {}, ['on sait : deux milieux ; on veut : des droites parallèles ;', 'on sait : deux milieux ; on veut : une longueur ;', 'on sait : un milieu et des droites parallèles ; on veut : un autre milieu.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Lis le début de chaque propriété (« si ») pour savoir dans quel cas elle sert, puis la fin (« alors ») pour savoir ce qu’elle donne.'),
        h('p', {}, 'S’il y a deux propriétés à placer, la première doit donner ce qui manque pour utiliser la seconde.'));
      D.figure(zone, { points: { R: [150, 0], S: [0, 170], T: [330, 190], U: [75, 85], V: [240, 95] }, segments: ['RS', 'ST', 'TR', 'UV'], marques: { RU: 1, US: 1, RV: 2, VT: 2 }, classe: 'schema', titre: 'Triangle RST, U milieu de [RS] et V milieu de [RT]' });
      zone.append(h('p', {}, 'Dans ce triangle RST, U et V sont les milieux de [RS] et [RT]. Si ST = 8 cm, alors UV = 4 cm.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
