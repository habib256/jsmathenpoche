/*
 * 5N3s1ex5.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = { oppose: 'opposé', positif: 'positif', plus: 'plus', negatif: 'négatif', moins: 'moins', relatif: 'relatif(s)' };
  // Étiquette une fois posée : accord au pluriel (question 5), article (question 4).
  const accorder = function (numero, id) {
    if (id === 'relatif') return numero === 5 ? 'relatifs' : 'relatif';
    if (numero === 5 && /if$|^oppose$/.test(id)) return NOMS[id] + 's';
    return numero === 4 && id === 'oppose' ? 'l’opposé' : NOMS[id];
  };
  const PHRASES = {
    1: { texte: 'Le nombre +{n} est un nombre {a} ; il peut aussi s’écrire {n} sans le signe {b}.', attendu: { a: 'positif', b: 'plus' }, explication: 'Un nombre supérieur à zéro est positif : on l’écrit avec le signe plus, ou sans signe.' },
    2: { texte: 'Le nombre −{n} est un nombre {a}. On ne peut pas supprimer le signe {b}.', attendu: { a: 'negatif', b: 'moins' }, explication: 'Un nombre inférieur à zéro est négatif : on l’écrit toujours avec le signe moins.' },
    3: { texte: 'Le nombre 0 est à la fois {a} et {b}.', attendu: { a: 'negatif', b: 'positif' }, explication: 'Par convention, zéro est à la fois positif et négatif : 0 = +0 = −0.' },
    4: { texte: '−2,7 est {a} de 2,7.', attendu: { a: 'oppose' }, explication: 'Les deux nombres ont la même distance à zéro et des signes contraires : ils sont opposés.' },
    5: { texte: '−3 ; +5 ; −9,3 ; 105,07… sont des nombres {a}.', attendu: { a: 'relatif' }, explication: 'Les nombres positifs et les nombres négatifs forment ensemble les nombres relatifs.' }
  };

  const exo = {
    id: '5N3s1ex5',
    titre: 'Vocabulaire',
    questions: 5,
    essais: 2,
    modules: ['etiquettes'],
    remarques: { vide: 'Ta réponse est incomplète !', precis: 'Ce n’est pas faux, mais j’attends un mot plus précis que « relatif ».' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !' },
    tirer: function (numero, alea) { return { numero: numero, n: alea.entier(2, 9), ordre: alea.melange(Object.keys(NOMS)) }; },
    // L'original dit le nombre d'erreurs, sans montrer lesquelles : pas de champ « fautes ».
    verifier: function (q, r) {
      const a = PHRASES[q.numero].attendu, places = Object.keys(a);
      if (places.some(function (p) { return !r[p]; })) return 'vide';
      const autres = places.filter(function (p) { return q.numero === 3 ? r[p] !== 'positif' && r[p] !== 'negatif' : r[p] !== a[p]; });
      if (!autres.length) return 'juste';
      // Un nombre positif est bien un nombre relatif : ce mot-là, vrai mais vague, n'est pas une erreur.
      const fausses = autres.filter(function (p) { return !(q.numero < 4 && r[p] === 'relatif' && /if$/.test(a[p])); });
      return ['precis', 'une', 'deux'][fausses.length];
    },
    solution: function (q) { return PHRASES[q.numero].attendu; },
    autresJustes: function (q) { return q.numero === 3 ? [{ a: 'positif', b: 'negatif' }] : []; },
    explication: function (q) { return PHRASES[q.numero].explication; },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, q.numero === 2 ? 'Complète les phrases :' : 'Complète la phrase :'), h('p', { 'class': 'phrase' }, PHRASES[q.numero].texte.split(/\{(\w+)\}/).map(function (t, i) {
        return !(i % 2) ? t : t === 'n' ? String(q.n) : champ(t);
      }))];
    },
    saisie: function (q) {
      return { type: 'etiquettes', cibles: Object.keys(PHRASES[q.numero].attendu), etiquettes: q.ordre.map(function (n) { return [n, NOMS[n]]; }),
        libelle: function (id) { return accorder(q.numero, id); } };
    },
    exemples: function (q) {
      return {
        1: [[{ a: 'negatif', b: 'moins' }, 'deux'], [{ a: 'positif', b: 'moins' }, 'une'], [{ a: 'relatif', b: 'plus' }, 'precis'], [{ a: 'relatif', b: 'moins' }, 'une'], [{ a: 'positif', b: '' }, 'vide']],
        2: [[{ a: 'positif', b: 'plus' }, 'deux'], [{ a: 'oppose', b: 'moins' }, 'une'], [{ a: 'relatif', b: 'moins' }, 'precis']],
        3: [[{ a: 'plus', b: 'moins' }, 'deux'], [{ a: 'positif', b: 'plus' }, 'une'], [{ a: 'positif', b: 'relatif' }, 'precis']],
        4: [[{ a: 'negatif' }, 'une']],
        5: [[{ a: 'negatif' }, 'une'], [{ a: 'positif' }, 'une']]
      }[q.numero];
    },
    aide: function (zone) {
      const h = MEP.html, gras = function (t) { return h('strong', {}, t); };
      zone.append(h('ul', {}, [
        ['Les nombres ', gras('positifs'), ' sont supérieurs à zéro. On les écrit avec le signe + ou sans signe : +7,3 ; +1\xa0023 ; 2,012.'],
        ['Les nombres ', gras('négatifs'), ' sont inférieurs à zéro. On les écrit avec le signe − : −7,3 ; −13 ; −0,001.'],
        ['Zéro est un cas particulier : 0 = +0 = −0.'],
        ['Les nombres ', gras('relatifs'), ' sont tous ces nombres réunis : ceux qui sont inférieurs à zéro, zéro, et ceux qui sont supérieurs à zéro.'],
        ['Deux nombres ', gras('opposés'), ' ne diffèrent que par leur signe : −7,1 et +7,1.']
      ].map(function (l) { return h('li', {}, l); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
