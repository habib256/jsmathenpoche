/*
 * 4G2s2ex5.js — « Application (à trous) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PROPRIETE = { 1: 'milieux-parallele', 2: 'milieux-longueur', 3: 'milieux-reciproque' };
  const exo = {
    id: '4G2s2ex5',
    titre: 'Application (à trous)',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    remarques: {
      vide: 'Il faut compléter la démonstration !', incomplet: 'Il faut compléter toutes les réponses !', propriete_vide: 'Il faut choisir une propriété dans le livre !',
      ecriture: 'Le nombre est mal écrit !', accent: 'Il manque un accent !', singulier: 'Il manque un « s » à « parallèles » !'
    },
    messages: {
      propriete: 'Faux ! Ce n’est pas la bonne propriété !',
      longueur: 'Faux ! Vérifie ton calcul !',
      faux: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); }
    },
    preparer: function (alea) { const l = alea.melange([1, 2, 3]); let m; do m = alea.melange([1, 2, 3]); while (m[0] === l[2]); return { types: l.concat(m.slice(0, 2)), sens: alea.entier(0, 1) }; },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, types = partie.serie.types, t = types[numero - 1], L = T.cotes(alea, 40, 90, 10), deja = types.slice(0, numero - 1).indexOf(t) >= 0;
      return { type: t, n: T.lettres(alea, ['I', 'J']), L: L, P: T.triangle(alea, L[0], L[1], L[2], [0, 0, 340, 220]), cote: (partie.serie.sens + (deja ? 1 : 0)) % 2 };
    },
    enonce: function (q) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, v = function (x) { return T.mesure(x, 2); }, deux = n('I') + ' est le milieu de [' + n('AB') + '] et ' + n('J') + ' est le milieu de [' + n('AC') + '].';
      if (q.type === 1) return deux + ' Montre que (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.';
      if (q.type === 2) return deux + ' De plus, ' + n('AB') + ' = ' + v(q.L[0] * 10) + ', ' + n('AC') + ' = ' + v(q.L[1] * 10) + ' et ' + (q.cote ? n('IJ') + ' = ' + v(q.L[2] * 5) + '. Calcule ' + n('BC') : n('BC') + ' = ' + v(q.L[2] * 10) + '. Calcule ' + n('IJ')) + '.';
      return (q.cote ? n('J') + ' est le milieu de [' + n('AC') + '] et ' + n('I') + ' est un point de [' + n('AB') + ']' : n('I') + ' est le milieu de [' + n('AB') + '] et ' + n('J') + ' est un point de [' + n('AC') + ']') + ' tel que (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles. Que peut-on dire du point ' + n(q.cote ? 'I' : 'J') + ' ?';
    },
    solution: function (q) {
      const s = { t: MEP.t4.nom(q, 'ABC'), m1: 'milieu', m2: q.type === 3 ? 'parallèles' : 'milieu', p: PROPRIETE[q.type] };
      if (q.type === 2) s.c = MEP.saisi(MEP.decimal(q.L[2] * (q.cote ? 10 : 5), 2)); else s.c = q.type === 1 ? 'parallèles' : 'milieu';
      return s;
    },
    // Code de chaque place : juste, faux, ou une remarque.
    juger: function (q, r) {
      const s = exo.solution(q), codes = {}, mot = function (nom) {
        if (s[nom] === 'milieu') return MEP.comparerMot(r[nom], ['milieu']);
        return MEP.comparerMot(r[nom], ['parallèle']) === 'faux' ? MEP.comparerMot(r[nom], ['parallèles']) : 'singulier';
      };
      codes.t = MEP.comparerNoms(r.t, s.t, 'triangle').code === 'juste' ? 'juste' : 'faux';
      codes.m1 = mot('m1'); codes.m2 = mot('m2'); codes.p = r.p === s.p ? 'juste' : 'faux';
      if (q.type === 2) { const l = MEP.lireNombre(r.c); codes.c = !l.valeur ? 'ecriture' : l.valeur.egale(MEP.lireNombre(s.c).valeur) ? 'juste' : 'faux'; } else codes.c = mot('c');
      return codes;
    },
    fautes: function (q, r) { const c = exo.juger(q, r); return Object.keys(c).filter(function (n) { return c[n] === 'faux'; }); },
    verifier: function (q, r) {
      const noms = Object.keys(exo.solution(q)), vides = noms.filter(function (n) { return !r[n]; });
      if (vides.length) return vides.length === noms.length ? 'vide' : vides.length === 1 && vides[0] === 'p' ? 'propriete_vide' : 'incomplet';
      const c = exo.juger(q, r), f = exo.fautes(q, r), reste = noms.map(function (n) { return c[n]; }).filter(function (x) { return x !== 'juste' && x !== 'faux'; });
      if (c.c === 'ecriture') return 'ecriture';
      if (f.length) return f.length > 1 ? 'faux' : f[0] === 'p' ? 'propriete' : f[0] === 'c' && q.type === 2 ? 'longueur' : 'faux';
      return reste[0] || 'juste';
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); }, l = [[avec({ p: PROPRIETE[q.type % 3 + 1] }), 'propriete'], [avec({ p: '' }), 'propriete_vide'], [avec({ m1: 'centre' }), 'faux'], [avec({ t: '' }), 'incomplet'], [avec({ t: s.t.split('').reverse().join('') }), 'juste']];
      if (q.type === 1) l.push([avec({ c: 'paralleles' }), 'accent'], [avec({ c: 'parallèle' }), 'singulier'], [avec({ c: 'perpendiculaires' }), 'faux']);
      if (q.type === 2) l.push([avec({ c: MEP.saisi(MEP.decimal(q.L[2] * (q.cote ? 5 : 10), 2)) }), 'longueur'], [avec({ c: ',' }), 'ecriture']);
      if (q.type === 3) l.push([avec({ m2: 'parallele' }), 'singulier'], [avec({ m2: 'milieu' }), 'faux']);
      return l;
    },
    explication: function (q) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, demi = T.mesure(q.L[2] * 5, 2), entier = T.mesure(q.L[2] * 10, 2);
      if (q.type === 1) return 'Deux milieux sont donnés et l’on veut prouver que des droites sont parallèles.';
      if (q.type === 2) return q.cote ? n('IJ') + ' est la moitié de ' + n('BC') + ', donc ' + n('BC') + ' est le double de ' + n('IJ') + ' : 2 × ' + demi + ' = ' + entier + '.' : n('IJ') + ' est la moitié de ' + n('BC') + ' : ' + entier + ' ÷ 2 = ' + demi + '.';
      return 'Un milieu et des droites parallèles sont donnés : on obtient le milieu du troisième côté.';
    },
    consigne: function (q, champ) {
      const D = MEP.preuves4G2, n = function (r) { return MEP.t4.nom(q, r); }, h = MEP.html, ligne = function (l) { return h('div', { style: 'margin:.35em 0' }, l); };
      const milieu = function (p, s, c) { return ligne([n(p) + ' est le ', champ(c), ' de [' + n(s) + ']']); };
      const donnees = [ligne(['Dans le triangle ', champ('t'), ' :'])].concat(q.type < 3 ? [milieu('I', 'AB', 'm1'), milieu('J', 'AC', 'm2')] : [q.cote ? milieu('J', 'AC', 'm1') : milieu('I', 'AB', 'm1'), ligne(['(' + n('IJ') + ') et (' + n('BC') + ') sont ', champ('m2')])]);
      const donc = q.type === 1 ? ['(' + n('IJ') + ') et (' + n('BC') + ') sont ', champ('c'), '.'] : q.type === 2 ? [n(q.cote ? 'BC' : 'IJ') + ' = ', MEP.t4.unite(champ('c')), '.'] : [n(q.cote ? 'I' : 'J') + ' est le ', champ('c'), ' de [' + n(q.cote ? 'AB' : 'AC') + '].'];
      return [D.p(n('ABC') + ' est un triangle tel que : ' + exo.enonce(q)), D.p('Complète les données, la propriété et la conclusion.'), MEP.redaction([['Données', donnees], ['Propriété', '{p}'], ['Conclusion', ['Donc '].concat(donc)]], champ, { etroit: true })];
    },
    saisie: function (q) {
      const mots = { touches: function () { return MEP.TOUCHES.lettres; }, max: 16, classe: 'mot-libre' };
      return [{ type: 'champs', touches: MEP.t4.DECIMAL, champs: {
        t: { touches: ['A', 'B', 'C', 'I', 'J'].map(function (r) { return q.n[r]; }).sort(), max: 3, majuscules: true, etiquette: 'Nom du triangle' },
        m1: Object.assign({ etiquette: 'Mot à écrire' }, mots), m2: Object.assign({ etiquette: 'Mot à écrire' }, mots),
        c: q.type === 2 ? { max: 5, etiquette: 'Longueur en centimètres' } : Object.assign({ etiquette: 'Mot à écrire' }, mots)
      } }, { type: 'demonstration:propriete', nom: 'p', proprietes: [1, 2, 3].map(function (i) { return PROPRIETE[i]; }) }];
    },
    figure: function (q, zone) {
      const T = MEP.t4, P = T.renommer(q, Object.assign({ I: MEP.g3.milieu(q.P.A, q.P.B), J: MEP.g3.milieu(q.P.A, q.P.C) }, q.P)), n = function (r) { return T.nom(q, r); }, m = {};
      if (q.type <= 2 || !q.cote) { m[n('AI')] = 1; m[n('IB')] = 1; }
      if (q.type <= 2 || q.cote) { m[n('AJ')] = 2; m[n('JC')] = 2; }
      MEP.preuves4G2.figure(zone, { points: P, segments: [n('AB'), n('BC'), n('CA')], droites: [n('IJ')], depasse: 30, marques: m, titre: 'Triangle ' + n('ABC') + ' coupé par la droite (' + n('IJ') + ')' });
    },
    aide: function (zone) {
      const h = MEP.html, D = MEP.preuves4G2;
      zone.append(h('p', {}, 'Une démonstration a trois parties : les données (ce que dit l’énoncé), une propriété du cours, et la conclusion (ce que l’on veut prouver ou calculer).'),
        h('p', {}, 'Pour choisir la propriété, compare les données avec ce qui suit « si », et la conclusion avec ce qui suit « alors ».'));
      D.figure(zone, { points: { R: [150, 0], S: [0, 170], T: [330, 190], U: [75, 85], V: [240, 95] }, segments: ['RS', 'ST', 'TR'], droites: ['UV'], depasse: 26, marques: { RU: 1, US: 1, RV: 2, VT: 2 }, classe: 'schema', titre: 'Triangle RST, U milieu de [RS] et V milieu de [RT]' });
      zone.append(h('p', {}, 'Dans le triangle RST :'), h('ul', {}, ['si U et V sont les milieux de [RS] et de [RT], alors la droite (UV) est parallèle à (ST), et la longueur UV est la moitié de la longueur ST ;', 'si la droite passe par le milieu U de [RS] et si elle est parallèle à (ST), alors elle coupe [RT] en son milieu.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
