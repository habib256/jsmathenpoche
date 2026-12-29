/*
 * 5N4s3ex8.js — « Programmes de calcul »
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
    id: '5N4s3ex8',
    titre: 'Programmes de calcul',
    essais: 2,
    modules: ['choix', 'expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', non_reduite: 'Correct, mais il faut réduire l’expression !', zero: 'Correct, mais on n’écrit pas un terme égal à 0 !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.' },
    // Cinq programmes ; chacun sert à deux questions : traduire, puis développer et réduire.
    preparer: function (alea) {
      const L = MEP.litteral5N4;
      return [0, 1, 2, 3, 4].map(function (i) {
        const l = alea.un(L.LETTRES), E = alea.un('ABCDEFGHIJKLMNPQRSTUVWXYZ'.split('')), a = i < 3 ? alea.entier(2, 13) : i === 3 ? alea.entier(2, 10) : alea.entier(3, 10), b = i < 3 ? i + 2 : alea.entier(2, 10), c = i < 3 ? a * b : alea.entier(2, 10);
        const g = [
          { etapes: ['augmenter le nombre de ' + a, 'multiplier le résultat par 2', 'ôter ' + c + ' et annoncer le résultat'], choix: ['(' + l + '+' + a + ')×2−' + c, l + '+' + a + '×2−' + c, '(' + l + '−' + c + ')×2+' + a], k: 2, etape: '2' + l + '+' + c + '−' + c, bilan: 'Le programme revient à doubler le nombre de départ.' },
          { etapes: ['diminuer le nombre de ' + a, 'tripler le résultat', 'ajouter ' + c + ' et annoncer le résultat'], choix: ['(' + l + '−' + a + ')×3+' + c, l + '−' + a + '×3+' + c, '(' + l + '+' + c + ')×3−' + a], k: 3, etape: '3' + l + '−' + c + '+' + c, bilan: 'Le programme revient à tripler le nombre de départ.' },
          { etapes: ['calculer son double augmenté de ' + a, 'quadrupler le résultat', 'soustraire ' + c + ' et annoncer le résultat'], choix: ['(2' + l + '+' + a + ')×4−' + c, '2' + l + '+' + a + '×4−' + c, '(2' + l + '−' + c + ')×4+' + a], k: 8, etape: '8' + l + '+' + c + '−' + c, bilan: 'Le programme revient à multiplier par 8 le nombre de départ.' },
          { etapes: ['le multiplier par ' + a + ' et ajouter ' + b, 'multiplier le résultat par ' + c, 'ajouter le double du nombre de départ', 'retrancher ' + b * c + ' et annoncer le résultat'], choix: [c + '(' + a + l + '+' + b + ')+2' + l + '−' + b * c, a + l + '+' + b + '×' + c + '+2' + l + '−' + b * c, '2(' + l + '−' + b * c + '+2' + l + ')+' + a + '×' + b], k: a * c + 2, etape: a * c + l + '+' + b * c + '+2' + l + '−' + b * c },
          { etapes: ['le multiplier par ' + a + ' et enlever ' + b, 'multiplier le résultat par ' + c, 'soustraire le nombre de départ', 'ajouter ' + b * c + ' et annoncer le résultat'], choix: [c + '(' + a + l + '−' + b + ')−' + l + '+' + b * c, a + l + '−' + b + '×' + c + '−2' + l + '+' + b * c, c + '(' + l + '+' + b * c + '−' + l + ')−' + b + '×' + a], k: a * c - 1, etape: a * c + l + '−' + b * c + '−' + l + '+' + b * c }
        ][i];
        return { l: l, E: E, etapes: g.etapes, choix: g.choix, k: g.k, etape: g.etape, bilan: g.bilan || 'Le programme revient à multiplier par ' + g.k + ' le nombre de départ.' };
      });
    },
    tirer: function (numero, alea, partie) {
      const L = MEP.litteral5N4, p = partie.serie[Math.floor((numero - 1) / 2)], l = p.l;
      return { p: p, choix: numero % 2 === 1, ordre: alea.melange(['0', '1', '2']), champs: { reponse: { v: p.k + l } }, lettres: [l], sans: ['×', '(', ')', '²'], enonce: 'Donne l’écriture développée et réduite de ' + p.E + ', afin de la simplifier le plus possible :', lignes: [p.E + ' = ' + p.choix[0], p.E + ' = {reponse}'], note: L.designe([l]) };
    },
    // Un seul temps par question : le choix n'a droit qu'à un essai, la réduction à deux.
    temps: function (q) {
      const L = MEP.litteral5N4, h = MEP.html, p = q.p, l = p.l;
      if (!q.choix) {
        return [{
          essais: 2,
          consigne: function (q, champ) { return L.consigne(q, champ); }, saisie: function (q) { return L.saisie(q); },
          verifier: function (q, r) { return L.verifier(q, r); }, solution: function (q) { return L.solution(q); },
          explication: function () { return [L.p('On développe, puis on réduit :'), MEP.lignesFormules([[p.E, p.choix[0]], ['', p.etape], ['', p.k + l]]), L.p(p.bilan)]; },
          exemples: function () { return [[p.etape, 'non_reduite'], [p.k + 1 + l, 'faux'], [String(p.k), 'faux'], [l + p.k, 'envers'], [p.k + l + '+0', 'zero'], [p.k + l + '+', 'ecriture']]; }
        }];
      }
      return [{
        essais: 1,
        consigne: function () {
          return [L.p('On considère ce programme de calcul, valable pour un nombre quelconque :'), h('ul', {}, p.etapes.map(function (t, i) { return h('li', {}, t + (i === p.etapes.length - 1 ? '.' : ' ;')); })),
            L.p('On applique ce programme à un nombre désigné par la lettre _' + l + '_. On note ' + p.E + ' le résultat. Choisis l’écriture correcte :')];
        },
        saisie: function (q) { return { type: 'choix', choix: q.ordre.map(function (n) { return [n, MEP.formule(p.E + ' = ' + p.choix[n])]; }) }; },
        verifier: function (q, r) { return !r ? 'vide' : r === '0' ? 'juste' : 'faux'; },
        solution: function () { return '0'; },
        explication: function () { return [L.p('On traduit les étapes dans l’ordre. Les parenthèses montrent que la multiplication porte sur tout le résultat précédent :'), MEP.formule(p.E + ' = ' + p.choix[0], null, { bloc: true })]; },
        exemples: function () { return [['1', 'faux'], ['2', 'faux']]; }
      }];
    },
    aide: function (zone) {
      const L = MEP.litteral5N4, h = MEP.html;
      L.aide(zone, ['On traduit chaque étape du programme, dans l’ordre. Exemple avec un nombre désigné par _t_ :']);
      zone.append(h('ul', {}, [h('li', {}, ['diminuer le nombre de 7 : ', MEP.formule('t−7')]), h('li', {}, ['multiplier le résultat par 6 : ', MEP.formule('6(t−7)'), ' ; les parenthèses sont nécessaires, car on multiplie tout le résultat']), h('li', {}, ['ôter 9 : ', MEP.formule('6(t−7)−9')])]));
      L.aide(zone, ['On peut ensuite développer et réduire :']);
      zone.append(MEP.lignesFormules([['R', '6(t−7)−9'], ['', '6t−42−9'], ['', '6t−51']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
