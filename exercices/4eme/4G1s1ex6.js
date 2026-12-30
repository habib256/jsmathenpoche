/*
 * 4G1s1ex6.js — « Retrouver un nombre d’après son carré (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const RANGS = ['à l’unité', 'au dixième', 'au centième'];

  const exo = {
    id: '4G1s1ex6',
    titre: 'Retrouver un nombre d’après son carré (bis)',
    essais: 2,
    modules: ['nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    remarques: { vide: 'Il faut compléter les égalités !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !', moitie: 'Attention, calculer la racine carrée, ce n’est pas diviser par 2 !', rang: function (q) { return 'Regarde bien : il faut arrondir ' + RANGS[q.rang] + ' !'; } },
    // n² en dixièmes, de 0,1 à 100 ; n s'écrit avec plus de deux décimales. Dix carrés différents.
    preparer: function (alea) {
      const l = [];
      while (l.length < 10) {
        const k = alea.entier(1, 1000), r = MEP.g41.racineArrondie(1000 * k, 1);
        if (l.indexOf(k) < 0 && r * r !== 1000 * k) l.push(k);
      }
      return l;
    },
    tirer: function (numero, alea, partie) {
      const k = partie.serie[numero - 1];
      return { k: k, rang: alea.entier(MEP.g41.racineArrondie(k, 10) ? 0 : 1, 2) }; // jamais n ≈ 0
    },
    carre: function (q) { return MEP.decimal(q.k, 1); },
    arrondi: function (q, rang) { return MEP.decimal(MEP.g41.racineArrondie(rang ? q.k * (rang === 1 ? 10 : 1000) : q.k, rang ? 1 : 10), rang); },
    fautes: function (q, r) {
      const v = function (n) { return MEP.lireNombre(r[n]).valeur; };
      return [['carre', exo.carre(q)], ['n', exo.arrondi(q, q.rang)]].filter(function (c) { return !(v(c[0]) && v(c[0]).egale(c[1])); }).map(function (c) { return c[0]; });
    },
    verifier: function (q, r) {
      if (!r.carre && !r.n) return 'vide';
      if (!r.carre || !r.n) return 'incomplet';
      const n = MEP.lireNombre(r.n).valeur;
      if (!n || !MEP.lireNombre(r.carre).valeur) return 'ecriture';
      const f = exo.fautes(q, r);
      if (!f.length) return 'juste';
      if (f.indexOf('n') >= 0 && n.plus(n).egale(exo.carre(q))) return 'moitie';
      if (f.length > 1) return 'deux';
      return f[0] === 'n' && [0, 1, 2].some(function (i) { return n.egale(exo.arrondi(q, i)); }) ? 'rang' : 'une';
    },
    solution: function (q) { return { carre: MEP.saisi(exo.carre(q)), n: MEP.saisi(exo.arrondi(q, q.rang)) }; },
    exemples: function (q) {
      const s = exo.solution(q), l = [[{ carre: s.carre, n: '' }, 'incomplet'], [{ carre: s.carre, n: ',' }, 'ecriture'], [{ carre: '777', n: '99' }, 'deux']];
      const autre = [0, 1, 2].filter(function (i) { return !exo.arrondi(q, i).egale(exo.arrondi(q, q.rang)) && !exo.arrondi(q, i).fois(2).egale(exo.carre(q)); })[0];
      if (autre !== undefined) l.push([{ carre: s.carre, n: MEP.saisi(exo.arrondi(q, autre)) }, 'rang']);
      return l;
    },
    explication: function (q) {
      const N = q.k * 10000000; // n × 10 000 = √N ; on coupe après quatre décimales, comme sur l'écran de la calculatrice
      let c = MEP.g41.racineArrondie(N, 1);
      if (c * c > N) c--;
      return 'La calculatrice affiche √' + exo.carre(q).texte() + ' = ' + MEP.decimal(c, 4).texte(4) + '… Arrondi ' + RANGS[q.rang] + ' : n ≈ ' + exo.arrondi(q, q.rang).texte(q.rang) + '.';
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, ['En utilisant la touche √ de la calculatrice, détermine la valeur arrondie ', MEP.html('strong', {}, RANGS[q.rang]), ' du nombre positif n qui vérifie : n² = ' + exo.carre(q).texte() + '.']),
        MEP.g41.ligne('On note : n = √ {carre}', champ), MEP.g41.ligne('n ≈ {n}', champ)];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, champs: { carre: { etiquette: 'Nombre sous la racine carrée' }, n: { etiquette: 'Valeur arrondie de n' } } },
    aide: function (zone) {
      MEP.g41.paragraphes(zone, ['Le nombre positif dont le carré est 150 s’appelle la racine carrée de 150. Il se note √150. La calculatrice affiche 12,247 448…',
        'Pour arrondir, regarde le premier chiffre que tu ne gardes pas. S’il est inférieur à 5, coupe. Sinon, ajoute 1 au dernier chiffre gardé.', 'Au dixième, √150 ≈ 12,2. Au centième, √150 ≈ 12,25. À l’unité, √150 ≈ 12.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
