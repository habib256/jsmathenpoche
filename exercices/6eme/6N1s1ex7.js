/*
 * 6N1s1ex7.js — « Écrire un entier en lettres »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Mots simples de la première question, avec deux fautes d'orthographe possibles.
  const FAUTES = { 4: ['catre', 'quattre'], 5: ['sinq', 'cinc'], 7: ['cet', 'sèpt'], 8: ['uit', 'huite'], 12: ['douse', 'doze'], 13: ['traize', 'treise'],
    15: ['kinze', 'quinse'], 30: ['trante', 'trentte'], 40: ['carante', 'quarente'], 50: ['sinquante', 'cinquente'], 60: ['soissante', 'soixente'] };
  const REGLES = {
    mille: '« Mille » ne prend jamais de s.',
    cent: '« Cent » prend un s quand il est multiplié et qu’il termine le nombre : deux cents, mais deux cent trois.',
    vingt: '« Quatre-vingts » perd son s quand un nombre le suit : quatre-vingts, mais quatre-vingt-deux.',
    unite: 'Quatre, cinq, sept, huit, neuf, trente… ne prennent jamais de s.',
    million: '« Million » et « milliard » sont des noms : ils s’accordent.',
    rang: 'Vérifie le nombre de zéros : 5 000 se lit cinq mille, 50 000 se lit cinquante mille.'
  };

  // Écritures fausses obtenues en appliquant de travers une règle : [texte, règle].
  function erreurs(n, juste) {
    const l = [], essayer = function (texte, regle) {
      if (texte !== juste && !l.some(function (e) { return e[0] === texte; })) l.push([texte, regle]);
    };
    essayer(juste.replace(/mille/, 'milles'), 'mille');
    essayer(juste.replace(/cents$/, 'cent'), 'cent');
    essayer(juste.replace(/((?:deux|trois|quatre|cinq|six|sept|huit|neuf) cent)(?= )/, '$1s'), 'cent');
    essayer(juste.replace(/quatre-vingts/, 'quatre-vingt'), 'vingt');
    essayer(juste.replace(/quatre-vingt-/, 'quatre-vingts-'), 'vingt');
    essayer(juste.replace(/quatre-vingt/, 'quatres-vingt'), 'unite');
    essayer(juste.replace(/(quatre|cinq|sept|huit|neuf|onze|douze|treize|quatorze|quinze)$/, '$1s'), 'unite');
    essayer(juste.replace(/(vingt|trente|quarante|cinquante|soixante)(?=-| et| mille|$)/, function (m, d, i) { return /quatre-$/.test(juste.slice(0, i)) ? m : m + 's'; }), 'unite');
    essayer(juste.replace(/million(s?)/, function (m, s) { return s ? 'million' : 'millions'; }).replace(/milliard(s?)/, function (m, s) { return s ? 'milliard' : 'milliards'; }), 'million');
    return l;
  }
  // Nombres lus à un rang voisin : 30 002 confondu avec 3 002 ou 300 002.
  function decales(n) {
    const u = n % 1000, k = (n - u) / 1000;
    return [k * 10, k * 100, k / 10].filter(function (x) { return Number.isInteger(x) && x > 0 && x < 1000; })
      .map(function (x) { return [MEP.enLettres(x * 1000 + u), 'rang']; });
  }

  const exo = {
    id: '6N1s1ex7',
    titre: 'Écrire un entier en lettres',
    essais: 1,
    modules: ['choix', 'nombres'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const e = alea.entier;
      const n = [
        function () { return Number(alea.un(Object.keys(FAUTES))); },
        function () { return alea.entier(2, 6) * 10 + alea.un([4, 5, 7, 8, 9]); },
        function () { return 100 + alea.entier(2, 6) * 10 + alea.un([4, 5, 7, 8, 9]); },
        function () { return e(0, 1) * 1000 + e(2, 9) * 100 + e(2, 6) * 10 + alea.un([4, 5, 7, 8, 9]); },
        function () { return e(2, 9) * alea.un([1, 10, 100]) * 1000 + e(1, 9); },
        function () { return e(0, 5) * 1000 + e(2, 9) * 100 + e(0, 1) * e(1, 16); },
        function () { return alea.un([80, 85, 980, 1680, e(2, 9) * 100 + 80, 80 + e(1, 9)]); },
        function () { return e(2, 60) * 1000 + e(1, 16); },
        function () { return alea.un([100080, e(2, 9) * 100100, e(21, 69) * 1000 + e(2, 9) * 100 + e(1, 9), 1180 + e(1, 9)]); },
        function () { return alea.un([e(2, 9) * 1000000 + 80, e(2, 9) * 100000 + e(11, 69) * 1000 + e(2, 9) * 100, e(2, 9) * 1001001000 + e(2, 9) * 100]); }
      ][numero - 1]();
      const juste = MEP.enLettres(n);
      const fausses = numero === 1 ? FAUTES[n].map(function (t) { return [t, 'mot']; }) : numero === 5 ? decales(n) : erreurs(n, juste);
      const prises = alea.parmi(2, fausses);
      if (prises.length < 2) prises.push([juste.replace(/^\S+/, function (m) { return m + 's'; }), 'unite']);
      const propositions = alea.melange([[juste, '']].concat(prises));
      return { nombre: n, choix: propositions.map(function (p, i) { return ['abc'[i], p[0]]; }), bonne: 'abc'[propositions.findIndex(function (p) { return !p[1]; })], regles: propositions.map(function (p) { return p[1]; }) };
    },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === q.bonne ? 'juste' : 'faux'; },
    solution: function (q) { return q.bonne; },
    explication: function (q) {
      const vues = q.regles.filter(function (r, i, l) { return REGLES[r] && l.indexOf(r) === i; });
      return MEP.nb(q.nombre).texte() + ' s’écrit « ' + MEP.enLettres(q.nombre) + ' ». ' + vues.map(function (r) { return REGLES[r]; }).join(' ');
    },
    consigne: function (q) { return 'Le nombre ' + MEP.nb(q.nombre).texte() + ' s’écrit en toutes lettres :'; },
    saisie: { type: 'choix', choix: function (q) { return q.choix; } },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Lis le nombre à voix basse, classe par classe, puis vérifie les accords :'),
        h('ul', {}, [REGLES.mille, REGLES.cent, REGLES.vingt, REGLES.unite, REGLES.million].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Dans cet exercice, on met un trait d’union entre les mots plus petits que cent, sauf autour de « et » : trente-deux, vingt et un. L’orthographe de 1990 accepte des traits d’union partout ; elle est correcte aussi.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
