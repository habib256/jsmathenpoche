/*
 * 6N1s4ex6.js — « Quel est l’intrus ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Le plus petit d'abord ; sans l'intrus, les nombres sont rangés dans l'ordre croissant.
  const ranger = function (nombres) { return nombres.map(MEP.decimaux.espacer).join(' < '); };

  const exo = {
    id: '6N1s4ex6',
    titre: 'Quel est l’intrus ?',
    questions: 5,
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut choisir l’intrus !' },
    tirer: function (numero, alea) {
      const c = function () { return alea.entier(1, 9); }, x = c(), y = c(), z = c();
      let ranges, intrus; // les nombres bien rangés ; l'intrus possible à chaque place
      if (numero === 1) {
        const a = alea.entier(1, 8), d = alea.entier(2, 8);
        ranges = [String(a), a + ',' + d, a + 1 + ',' + x];
        intrus = [a + ',' + (d + 1), a + 1 + ',' + x + y, String(a - 1), a + ',' + (d - 1)];
      } else if (numero < 4) {
        const v = numero === 2 ? ',' : ',0';
        ranges = [String(x), x + v + '0' + y, x + v + y];
        intrus = [x + v + (z === y ? z % 9 + 1 : z), x + v + y + z, x - 1 + ',' + (numero === 2 ? z : y), x + v + '00' + y];
      } else {
        const p = alea.parmi(2, Array.from({ length: 100 }, function (v, i) { return i; })).sort(function (m, n) { return m - n; }), a = p[0], b = p[1];
        ranges = [a + ',0' + x, a + ',' + x + '0' + y, b + ',' + x, b + ',' + x + y];
        intrus = [a + ',' + x + y, b + ',' + x + '0' + y, b + ',' + x + y + z, a + ',' + x, b + ',0' + x];
      }
      const place = alea.entier(0, ranges.length), liste = ranges.slice();
      liste.splice(place, 0, intrus[place]);
      return { nombres: liste, intrus: place };
    },
    verifier: function (q, reponse) { return !reponse ? 'vide' : Number(reponse) === q.intrus ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.intrus); },
    sans: function (q, i) { return ranger(q.nombres.filter(function (n, j) { return j !== i; })); },
    explication: function (q) { return 'L’intrus est ' + MEP.decimaux.espacer(q.nombres[q.intrus]) + '. Sans lui, les nombres sont bien rangés : ' + exo.sans(q, q.intrus) + '.'; },
    consigne: function (q, champ) {
      const h = MEP.html, apercu = h('p', { role: 'status', style: 'min-height:56px' }, ''), choix = champ('reponse');
      choix.addEventListener('change', function (e) { apercu.textContent = 'Rangement obtenu sans ce nombre : ' + exo.sans(q, Number(e.target.value)); });
      return [h('p', {}, 'Un seul nombre n’est pas à sa place dans ce rangement. Choisis l’intrus.'), h('p', { 'class': 'bilan' }, ranger(q.nombres)), choix, apercu];
    },
    saisie: function (q) {
      return { type: 'choix', colonnes: q.nombres.length, choix: q.nombres.map(function (n, i) { return [String(i), MEP.decimaux.espacer(n)]; }) };
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Le signe < se lit « est plus petit que ». Les nombres doivent aller du plus petit au plus grand.'),
        h('p', {}, 'Exemple : 120,04 < 120,6 < 120,15 < 120,3'), h('ol', {}, [
          'Lis les signes un par un et cherche celui qui est faux : 120,6 < 120,15 est faux, car 6 dixièmes, c’est plus que 1 dixième.',
          'L’intrus est l’un de ces deux nombres. Essaie d’enlever 120,15 : 120,04 < 120,6 < 120,3. C’est encore faux.',
          'Essaie d’enlever 120,6 : 120,04 < 120,15 < 120,3. C’est bien rangé : l’intrus est 120,6.'
        ].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
