/*
 * 5N3comparer.js — comparer et ranger des nombres relatifs (5N3s4, exercices 4 à 7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres ». Un nombre est le texte montré à l'élève : '+12', '−3,50', '7'.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const SIGNES = ['<', '=', '>'], PLACES = ['p1', 'p2', 'p3', 'p4', 'p5'];
  const valeur = function (t) { return MEP.nb(t.replace('+', '')); };
  const distance = function (t) { return t.replace(/[+−]/, ''); };

  const C = MEP.comparer5 = {
    /* ---------- Choisir <, > ou = ; question { n1, n2 } ---------- */

    choix: SIGNES.map(function (s) { return [s, s]; }),
    signe: function (q) { return SIGNES[valeur(q.n1).compare(valeur(q.n2)) + 1]; },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === C.signe(q) ? 'juste' : 'faux'; },
    consigne: function (q) {
      const h = MEP.html;
      return [h('p', {}, 'Choisis le symbole qui remplace les pointillés.'), h('p', { 'class': 'bilan' }, q.n1 + ' … ' + q.n2)];
    },
    expliquer: function (q) {
      const s = C.signe(q), a = valeur(q.n1), b = valeur(q.n2), fin = q.n1 + ' ' + s + ' ' + q.n2 + '.';
      if (s === '=') return 'C’est deux fois le même nombre : ' + fin;
      if (a.signe() !== b.signe()) return 'Un nombre positif est plus grand qu’un nombre négatif : ' + fin;
      const d = distance(q.n1) + ' ' + (a.signe() > 0 ? s : s === '<' ? '>' : '<') + ' ' + distance(q.n2) + ', donc ' + fin;
      return a.signe() > 0 ? 'Les deux nombres sont positifs : le plus grand est le plus loin de zéro. ' + d
        : 'Les deux nombres sont négatifs : le plus grand est le plus près de zéro. ' + d;
    },
    aide: function (zone, decimaux) {
      const h = MEP.html, k = decimaux ? '' : '\xa0000', n = decimaux ? ['−12', '−3', '+6', '+11'] : ['−12\xa0000', '−3\xa0000', '+6\xa0000', '+11\xa0000'];
      zone.append(h('p', {}, 'Sur une droite graduée, le plus petit nombre est le plus à gauche. La distance à zéro d’un nombre, c’est ce nombre sans son signe.'));
      MEP.dessinerDroite(zone, { graduations: 28, grandes: { 4: '−10' + k, 14: '0', 24: '+10' + k },
        fixes: [[2, 0], [11, 1], [20, 2], [25, 3]].map(function (f) { return { rang: f[0], nom: n[f[1]] }; }) }).svg.setAttribute('class', 'schema');
      zone.append(h('p', {}, 'Il y a trois cas :'), h('ul', {}, [
        'Deux nombres positifs : le plus grand est celui qui a la plus grande distance à zéro. ' + n[3] + ' > ' + n[2] + '.',
        'Deux nombres de signes contraires : le plus grand est le nombre positif. ' + n[0] + ' < ' + n[2] + '.',
        'Deux nombres négatifs : le plus grand est celui qui a la plus petite distance à zéro. ' + n[0] + ' < ' + n[1] + '.'
      ].map(function (t) { return h('li', {}, t); })));
      if (decimaux) zone.append(h('p', {}, 'Pour comparer deux distances à zéro qui ont la même partie entière, compare les dixièmes, puis les centièmes… Exemple : 12,5 > 12,38, donc −12,5 < −12,38.'));
      zone.append(h('p', {}, 'Le signe < se lit « est plus petit que », le signe > se lit « est plus grand que ».'));
    },

    /* ---------- Ranger cinq nombres ; question { signe, ranges (dans l'ordre demandé), ordre } ---------- */

    nomOrdre: function (q) { return q.signe === '<' ? 'croissant' : 'décroissant'; },
    vide: function (q) { return 'Range dans l’ordre ' + C.nomOrdre(q) + ' les cinq nombres !'; },
    question: function (numero, alea, ranges) { return { signe: numero % 2 ? '<' : '>', ranges: ranges, ordre: alea.melange(['0', '1', '2', '3', '4']) }; },
    malPlaces: function (q, r) { return PLACES.filter(function (p, i) { return r[p] !== String(i); }); },
    erreurs: function (q, r) { return ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !', 'Cinq erreurs !'][C.malPlaces(q, r).length]; },
    verifierRang: function (q, r) {
      const vides = PLACES.filter(function (p) { return !r[p]; }).length;
      if (vides) return vides === 5 ? 'vide' : 'incomplet';
      if (!C.malPlaces(q, r).length) return 'juste';
      return PLACES.every(function (p, i) { return r[p] === String(4 - i); }) ? 'ordre' : 'faux';
    },
    solutionRang: { p1: '0', p2: '1', p3: '2', p4: '3', p5: '4' },
    expliquerRang: function (q) {
      return 'L’ordre ' + (q.signe === '<' ? 'croissant va du plus petit au plus grand' : 'décroissant va du plus grand au plus petit') + '. Parmi les nombres négatifs, le plus petit est le plus loin de zéro. ' + q.ranges.join(' ' + q.signe + ' ') + '.';
    },
    consigneRang: function (q, champ) {
      const h = MEP.html, suite = [];
      PLACES.forEach(function (p, i) { if (i) suite.push(' ' + q.signe + ' '); suite.push(champ(p)); });
      return [h('p', {}, ['Range dans l’ordre ', h('u', {}, C.nomOrdre(q)), ' les cinq nombres ci-dessous.']), h('p', { 'class': 'phrase' }, suite)];
    },
    saisieRang: function (q) {
      const cibles = {};
      PLACES.forEach(function (p, i) { cibles[p] = { classe: 'petite', etiquette: 'Place ' + (i + 1) }; });
      return { type: 'etiquettes', cibles: cibles, etiquettes: q.ordre.map(function (n) { return [n, q.ranges[n]]; }) };
    },
    exemplesRang: [[{ p1: '4', p2: '3', p3: '2', p4: '1', p5: '0' }, 'ordre'], [{ p1: '1', p2: '0', p3: '2', p4: '3', p5: '4' }, 'faux'],
      [{ p1: '0', p2: '', p3: '', p4: '', p5: '' }, 'incomplet'], [{ p1: '1', p2: '2', p3: '3', p4: '4', p5: '0' }, 'faux']],
    aideRang: function (zone, decimaux) {
      const h = MEP.html, gras = function (t) { return h('strong', {}, t); };
      zone.append(h('p', {}, ['L’ordre ', gras('croissant'), ' va du plus petit au plus grand, avec le signe <.']), h('p', {}, ['L’ordre ', gras('décroissant'), ' va du plus grand au plus petit, avec le signe >.']),
        h('p', {}, 'Exemple dans l’ordre croissant : ' + (decimaux ? '−120,38 ; +119,5 ; −120,06 ; 0 ; −120,4.' : '−1\xa0700 ; +900 ; −2\xa0500 ; 0 ; −300.')),
        h('ol', {}, [
          'Sépare les nombres négatifs, zéro et les nombres positifs. Les négatifs sont les plus petits.',
          'Range les négatifs : le plus petit est celui qui a la plus grande distance à zéro. ' + (decimaux
            ? 'Écris les distances avec autant de chiffres après la virgule : 120,40 > 120,38 > 120,06, donc −120,4 < −120,38 < −120,06.' : '2\xa0500 > 1\xa0700 > 300, donc −2\xa0500 < −1\xa0700 < −300.'),
          'Range les positifs comme d’habitude.'
        ].map(function (t) { return h('li', {}, t); })), h('p', {}, gras(decimaux ? '−120,4 < −120,38 < −120,06 < 0 < +119,5' : '−2\xa0500 < −1\xa0700 < −300 < 0 < +900')));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
