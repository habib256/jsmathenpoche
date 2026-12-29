/*
 * tests/demos/demo22.js — champs qui apparaissent d’après un choix
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const SELON = { champ: 'nb', valeurs: { zero: [], une: 'x = {x1}', deux: 'x = {x1} ou x = {x2}' } };
  const exo = {
    id: 'demo22',
    titre: 'Nombre de solutions',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !' },
    messages: { nombre: 'Tu n’as pas choisi le bon nombre de solutions !', double: 'Tu as écrit deux fois la même solution !', faux: 'Faux !' },
    tirer: function (numero, alea) { return { a: numero === 2 ? 0 : numero === 4 ? -alea.entier(2, 9) : alea.entier(2, 12), k: alea.entier(1, 9) }; },
    verifier: function (q, r) {
      const attendu = q.a < 0 ? 'zero' : q.a ? 'deux' : 'une', etat = MEP.etatSelon(SELON, r);
      if (!r.nb || etat === 'incomplet' || etat === 'vide') return etat;
      if (r.nb !== attendu) return 'nombre';
      if (r.nb === 'zero') return 'juste';
      const lus = [r.x1, r.x2].filter(Boolean).map(function (t) { return Number(t.replace('−', '-')); });
      if (r.nb === 'une') return lus[0] === 0 ? 'juste' : 'faux';
      if (lus[0] === lus[1]) return 'double';
      return lus.every(function (x) { return x * x === q.a * q.a; }) ? 'juste' : 'faux';
    },
    solution: function (q) { return q.a < 0 ? { nb: 'zero', x1: '', x2: '' } : q.a ? { nb: 'deux', x1: String(q.a), x2: '−' + q.a } : { nb: 'une', x1: '0', x2: '' }; }, // le choix en premier, tous les champs
    autresJustes: function (q) { return q.a > 0 ? [{ nb: 'deux', x1: '−' + q.a, x2: String(q.a) }] : []; },
    exemples: function (q) { // d'abord une réponse que l'on peut donner à l'écran : les champs cachés valent ''
      const n = String(Math.abs(q.a) + 1);
      return [[{ nb: q.a === 0 ? 'zero' : 'une', x1: q.a === 0 ? '' : n, x2: '' }, 'nombre'], [{ nb: 'deux', x1: n, x2: '' }, 'incomplet'], [{ nb: '', x1: '', x2: '' }, 'vide']]
        .concat(q.a > 0 ? [[{ nb: 'deux', x1: String(q.a), x2: String(q.a) }, 'double']] : []);
    },
    explication: function (q) { return q.a < 0 ? 'Un carré n’est jamais négatif.' : q.a ? 'Deux nombres opposés ont le même carré.' : 'Seul 0 a pour carré 0.'; },
    consigne: function (q) { return 'Combien de nombres x vérifient x² = ' + (q.a < 0 ? '−' + -q.a : q.a * q.a) + ' ? {nb} {zone:selon}'; },
    saisie: { type: 'champs', touches: '1234567890−'.split(''), max: 4, selon: SELON,
      champs: { nb: { choix: [['zero', 'Aucun'], ['une', 'Un seul'], ['deux', 'Deux']], boutons: true, etiquette: 'Nombre de solutions' }, x1: { etiquette: 'Première solution' }, x2: { etiquette: 'Seconde solution' } } },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Exemple : 5² = 25 et (−5)² = 25, donc deux nombres ont pour carré 25.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
