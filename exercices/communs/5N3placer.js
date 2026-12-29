/*
 * 5N3placer.js — placer un point sur une droite graduée avec des négatifs (5N3s2, exercices 5 à 7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « 6N1droite », qui dessine la droite et calcule les graduations (même forme de question).
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : [décalage de la première grande graduation, fonction qui renvoie [debut, ecart] en unités du rang, décimales].
  const c = function (a) { return a.entier(1, 9); }, peut = function (a, n) { return a.entier(0, 1) * n; };
  // La grande graduation du milieu est tirée chiffre par chiffre (le premier porte le signe) ; debut est la grande graduation d'avant.
  const milieu = function (signe, rangs) {
    return function (a) { return [rangs.reduce(function (t, r, i) { return t + (i ? peut(a, c(a)) : signe * c(a)) * r; }, 0) - 1, 1]; };
  };
  const TABLES = {
    entiers: [
      [0, function () { return [-2, 1]; }, -1],
      [0, function (a) { return [-c(a), 1]; }, -1],
      [5, function (a) { return [-c(a), 1]; }, -1],
      [0, function () { return [-2, 1]; }, -2],
      [0, function (a) { return [-a.entier(1, 100), 1]; }, -2],
      [5, function (a) { return [-a.entier(1, 100), 1]; }, -1],
      [8, milieu(-1, [10, 1]), -2],
      [8, milieu(-1, [100, 10, 1]), -1],
      [0, milieu(-1, [100, 10, 1]), -1],
      [8, milieu(-1, [100, 10, 1]), -1]
    ],
    decimaux: [
      [0, function () { return [-2, 1]; }, 0],
      [0, function (a) { return [-c(a), 1]; }, 0],
      [5, function (a) { return [-c(a), 1]; }, 0],
      [0, function () { return [-2, 1]; }, 1],
      [0, function (a) { return [-a.entier(1, 100), 1]; }, 0],
      [5, function (a) { return [-a.entier(1, 100), 1]; }, 0],
      [8, milieu(-1, [10, 1]), 1],
      [8, milieu(-1, [10, 1]), 2],
      [0, milieu(-1, [1000, 100, 10]), 2],
      [8, milieu(-1, [10, 1]), 2]
    ],
    opposes: [ // le point est tantôt négatif, tantôt positif
      [0, function () { return [-2, 1]; }, 0],
      [0, function (a) { return [-c(a), 1]; }, 0],
      [5, function (a) { return [c(a), 1]; }, 0],
      [0, function () { return [-2, 1]; }, 1],
      [0, function (a) { return [a.entier(1, 100), 1]; }, 0],
      [5, function (a) { return [-a.entier(1, 100), 1]; }, 0],
      [8, milieu(1, [10, 1]), 1],
      [8, milieu(-1, [10, 1]), 2],
      [0, milieu(1, [1000, 100, 10]), 2],
      [8, milieu(-1, [10, 1]), 2]
    ]
  };
  // n unités d'un rang : decimales vaut −1 pour les dizaines, −2 pour les centaines.
  const nombre = function (n, decimales) { return (decimales < 0 ? MEP.nb(n * Math.pow(10, -decimales)) : MEP.decimal(n, decimales)).texte(0, false); };

  const P = MEP.placer5 = {
    tirer: function (numero, alea, sorte) {
      const t = TABLES[sorte][numero - 1], g = t[1](alea);
      let pos;
      do pos = alea.entier(-t[0], 28 - t[0]); while (pos % 10 === 0);
      return { nom: 'ABCDEFGHIJ'[numero - 1], decalage: t[0], pos: pos, debut: nombre(g[0], t[2]), ecart: nombre(g[1], t[2]) };
    },
    solution: function (q) { const r = {}; r[q.nom] = String(q.pos + q.decalage); return r; },
    abscisse: function (q) { return MEP.droites.abscisse(q); },
    oppose: function (q) { return P.abscisse(q).oppose(); },
    signer: function (n) { return (n.signe() > 0 ? '+' : '') + n.texte(); },
    vide: function (q) { return 'Il faut placer le point ' + q.nom + ' sur la droite graduée !'; },
    // 'donne' : l'élève a placé le nombre écrit dans l'énoncé, et non son opposé.
    verifier: function (q, reponse, oppose) {
      const r = reponse[q.nom];
      if (!r) return 'vide';
      if (r === P.solution(q)[q.nom]) return 'juste';
      return oppose && MEP.droites.valeur(q, Number(r) - q.decalage).egale(P.oppose(q)) ? 'donne' : 'faux';
    },
    // Compte les graduations une à une : « On part de −60 et on va vers la gauche : −61 ; −62. »
    expliquer: function (q) {
      const D = MEP.droites, pres = Math.max(0, Math.min(20, Math.floor((q.pos + 4) / 10) * 10)), sens = q.pos < pres ? -1 : 1, suite = [];
      for (let p = pres + sens; p !== q.pos + sens; p += sens) suite.push(D.valeur(q, p).texte());
      return 'De ' + D.valeur(q, 0).texte() + ' à ' + D.valeur(q, 10).texte() + ', il y a 10 petits intervalles : chacun vaut ' + MEP.nb(q.ecart).texte() + ' ÷ 10 = ' + D.pas(q).texte() +
        '. On part de ' + D.valeur(q, pres).texte() + ' et on va vers la ' + (sens < 0 ? 'gauche' : 'droite') + ' : ' + suite.join(' ; ') + '.';
    },
    aide: function (zone, sorte) {
      const h = MEP.html, oppose = sorte === 'opposes';
      const t = sorte !== 'entiers' ? ['−124', '−123', '−122', '1', '0,1', '−122,7', '−122,2', '−122,9 ; −122,8 ; −122,7', '−122,1 ; −122,2']
        : ['−1\xa0250', '−1\xa0240', '−1\xa0230', '10', '1', '−1\xa0237', '−1\xa0232', '−1\xa0239 ; −1\xa0238 ; −1\xa0237', '−1\xa0231 ; −1\xa0232'];
      const etapes = [
        'Entre deux grandes graduations, l’écart est de ' + t[3] + '. Il est partagé en 10 parts égales : une petite graduation vaut ' + t[3] + ' ÷ 10 = ' + t[4] + '.',
        'Vers la droite, les nombres augmentent ; vers la gauche, ils diminuent.',
        'Pour K : on part de ' + t[1] + ' et on va vers la droite : ' + t[7] + '.'
      ];
      if (oppose) {
        zone.append(h('p', {}, 'Deux nombres opposés ne diffèrent que par leur signe : l’opposé de +8 est −8 et l’opposé de −8 est +8.'),
          h('p', {}, 'Exemple : placer K, dont l’abscisse est l’opposé de +122,7.'));
        etapes.unshift('Attention ! L’abscisse de K n’est pas +122,7. C’est l’opposé de +122,7, donc −122,7.');
      } else {
        zone.append(h('p', {}, 'Exemple : placer K d’abscisse ' + t[5] + ' et L d’abscisse ' + t[6] + '.'));
        etapes.push('Pour L : on part de ' + t[2] + ' et on va vers la gauche : ' + t[8] + '.');
      }
      MEP.dessinerDroite(zone, { graduations: 28, grandes: { 4: t[0], 14: t[1], 24: t[2] }, fixes: [{ rang: 17, nom: 'K' }].concat(oppose ? [] : [{ rang: 22, nom: 'L' }]) }).svg.setAttribute('class', 'schema');
      zone.append(h('ol', {}, etapes.map(function (x) { return h('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
