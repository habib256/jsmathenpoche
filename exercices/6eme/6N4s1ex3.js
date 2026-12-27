/*
 * 6N4s1ex3.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = { quotient: 'quotient', ecriture: 'écriture fractionnaire', fraction: 'fraction', denominateur: 'dénominateur', numerateur: 'numérateur' };
  // Petit mot ajouté devant l'étiquette une fois posée.
  const ARTICLES = {
    le: { quotient: 'le ', ecriture: 'l’', fraction: 'la ', denominateur: 'le ', numerateur: 'le ' },
    de: { quotient: 'de ', ecriture: 'd’', fraction: 'de ', denominateur: 'de ', numerateur: 'de ' },
    Le: { quotient: 'Le ', ecriture: 'L’', fraction: 'La ', denominateur: 'Le ', numerateur: 'Le ' },
    en: { quotient: 'en ', ecriture: 'en ', fraction: 'en ', denominateur: 'en ', numerateur: 'en ' }
  };
  // {x} et {y} : places des étiquettes ; {a}, {b} et {f} : les nombres tirés.
  const PHRASES = {
    1: { texte: '{a} est {x} de {y} {f}.', attendu: { x: 'numerateur', y: 'fraction' }, articles: { x: 'le', y: 'le' }, explication: 'Le numérateur est le nombre du haut. Les deux nombres sont entiers : c’est une fraction.' },
    2: { texte: '{b} est {x} de {y} {f}.', attendu: { x: 'denominateur', y: 'fraction' }, articles: { x: 'le', y: 'le' }, explication: 'Le dénominateur est le nombre du bas. Les deux nombres sont entiers : c’est une fraction.' },
    3: { texte: '{x} {f} désigne {y} de {a} par {b}.', attendu: { x: 'fraction', y: 'quotient' }, articles: { x: 'Le', y: 'le' }, explication: 'Le quotient est le résultat d’une division : une fraction est le quotient de son numérateur par son dénominateur.' },
    4: { texte: '{f} est un nombre {x}.', attendu: { x: 'ecriture' }, articles: { x: 'en' }, explication: 'Le numérateur et le dénominateur ne sont pas entiers : ce n’est pas une fraction, mais c’est une écriture fractionnaire.' },
    5: { texte: 'Tout nombre {x} peut être écrit sous forme {y}.', attendu: { x: 'ecriture', y: 'fraction' }, articles: { x: 'en', y: 'de' }, explication: 'En multipliant le numérateur et le dénominateur par 10, par 100…, on obtient des nombres entiers : on a alors une fraction.' }
  };

  const exo = {
    id: '6N4s1ex3',
    titre: 'Vocabulaire',
    questions: 5,
    essais: 2,
    modules: ['etiquettes', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: {
      vide: function (q) { return q.numero === 4 ? 'Complète la zone vide !' : 'Complète les deux zones vides !'; }, incomplet: 'Réponse incomplète !',
      precis: 'Ce n’est pas faux, mais j’attends une réponse plus précise que « écriture fractionnaire ».', echange: 'Ce n’est pas faux, mais cette phrase n’apprend rien : échange les deux étiquettes.'
    },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !' },
    tirer: function (numero, alea) {
      const q = { numero: numero, a: alea.entier(1, 9), b: 0, ordre: alea.melange(Object.keys(NOMS)) };
      do q.b = alea.entier(2, 9); while (q.b === q.a);
      if (numero === 4) { // deux nombres décimaux non entiers, de parties entières différentes
        const e = alea.parmi(2, [0, 1, 2, 3, 4, 5, 6, 7, 8]);
        q.haut = e[0] + ',' + alea.entier(1, 8);
        q.bas = e[1] + ',' + alea.entier(1, 8);
      }
      return q;
    },
    verifier: function (q, r) {
      const a = PHRASES[q.numero].attendu, places = Object.keys(a), vides = places.filter(function (p) { return !r[p]; }).length;
      if (vides) return vides === places.length ? 'vide' : 'incomplet';
      if (q.numero === 5 && r.x === 'fraction' && r.y === 'ecriture') return 'echange';
      const fausses = exo.fautes(q, r);
      if (!fausses.length) return 'juste';
      if (q.numero < 4 && fausses.length === 1 && a[fausses[0]] === 'fraction' && r[fausses[0]] === 'ecriture') return 'precis';
      return fausses.length === 1 ? 'une' : 'deux';
    },
    fautes: function (q, r) {
      const a = PHRASES[q.numero].attendu;
      return Object.keys(a).filter(function (p) { return r[p] !== a[p] && !(q.numero === 5 && p === 'y' && r[p] === 'quotient'); });
    },
    solution: function (q) { return PHRASES[q.numero].attendu; },
    autresJustes: function (q) { return q.numero === 5 ? [{ x: 'ecriture', y: 'quotient' }] : []; },
    explication: function (q) { return PHRASES[q.numero].explication; },
    consigne: function (q, champ) {
      const F = MEP.fractions, nombre = q.numero === 4 ? MEP.fraction(q.haut, q.bas) : F.fr(q.a, q.b);
      const phrase = PHRASES[q.numero].texte.split(/\{(\w+)\}/).map(function (t, i) { return !(i % 2) ? t : t === 'f' ? nombre : t === 'a' || t === 'b' ? String(q[t]) : champ(t); });
      return [F.p('Complète la phrase avec les étiquettes :'), MEP.html('p', { 'class': 'phrase' }, phrase)];
    },
    saisie: function (q) {
      const p = PHRASES[q.numero];
      return { type: 'etiquettes', cibles: Object.keys(p.attendu), etiquettes: q.ordre.map(function (n) { return [n, NOMS[n]]; }),
        libelle: function (id, place) { return ARTICLES[p.articles[place]][id] + NOMS[id]; } };
    },
    exemples: function (q) {
      if (q.numero === 4) return [[{ x: 'quotient' }, 'une']];
      const a = PHRASES[q.numero].attendu, avec = function (o) { return Object.assign({}, a, o); };
      const propres = {
        1: [[{ x: 'fraction', y: 'quotient' }, 'deux'], [{ y: 'quotient' }, 'une'], [{ y: 'ecriture' }, 'precis']],
        2: [[{ x: 'fraction', y: 'quotient' }, 'deux'], [{ x: 'numerateur' }, 'une'], [{ y: 'ecriture' }, 'precis']],
        3: [[{ x: 'quotient', y: 'fraction' }, 'deux'], [{ y: 'numerateur' }, 'une'], [{ x: 'ecriture' }, 'precis']],
        5: [[{ x: 'quotient', y: 'numerateur' }, 'deux'], [{ y: 'numerateur' }, 'une'], [{ x: 'fraction', y: 'ecriture' }, 'echange']]
      }[q.numero];
      return propres.map(function (c) { return [avec(c[0]), c[1]]; }).concat([[avec({ x: '' }), 'incomplet']]);
    },
    aide: function (zone) {
      const F = MEP.fractions, h = MEP.html, gras = function (t) { return h('strong', {}, t); };
      zone.append(F.p(['Dans ', F.fr(12, 35), ', le nombre du haut, 12, est le ', gras('numérateur'), ' ; le nombre du bas, 35, est le ', gras('dénominateur'), '.']),
        F.liste([['Le ', gras('quotient'), ' est le résultat d’une division : ici, celle de 12 par 35.'],
          ['Une ', gras('fraction'), ' a un numérateur et un dénominateur entiers.'],
          ['Une ', gras('écriture fractionnaire'), ' peut aussi contenir des nombres décimaux : ', MEP.fraction('1,2', '3,5'), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
