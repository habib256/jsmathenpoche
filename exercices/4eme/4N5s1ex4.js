/*
 * 4N5s1ex4.js — « Égalité et opérations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const MOTS = [['soustrait', 'soustrait'], ['multiplie', 'multiplie'], ['divise', 'divise'], ['compare', 'compare'], ['inverse', 'inverse'], ['ajoute', 'ajoute'], ['arrondit', 'arrondit']];
  const PAIRES = { 9: ['ajoute', 'soustrait'], 10: ['multiplie', 'divise'] }; // dans un ordre ou dans l'autre
  const GAINS = { 1: function (n) { return 'Ils gagnent ' + n + ' euros chacun.'; }, 3: function (n) { return 'Ils perdent ' + n + ' euros chacun.'; },
    5: function (n) { return 'Les économies de chacun sont multipliées par ' + n + '.'; }, 7: function (n) { return 'Les économies de chacun sont divisées par ' + n + '.'; } };
  const REGLES = { 2: 'ajoute un même nombre aux', 4: 'soustrait un même nombre aux', 6: 'multiplie par un même nombre les', 8: 'divise par un même nombre (différent de 0) les' };

  const exo = {
    id: '4N5s1ex4',
    titre: 'Égalité et opérations',
    essais: 1,
    modules: ['choix', 'etiquettes', 'exercices/communs/4N5ecriture'],
    remarques: { vide: function (q) { return q.rang > 8 ? 'Tu dois placer deux étiquettes !' : 'Il faut choisir une réponse !'; }, incomplet: 'La phrase est incomplète !' },
    tirer: function (numero, alea) {
      return { rang: numero, n: alea.entier(2, 9), ordre: numero > 8 ? alea.melange(MOTS.map(function (m) { return m[0]; })) : alea.melange(['oui', 'non']) };
    },
    verifier: function (q, r) {
      if (q.rang < 9) return !r ? 'vide' : r === 'oui' ? 'juste' : 'faux';
      if (!r.a && !r.b) return 'vide';
      if (!r.a || !r.b) return 'incomplet';
      return PAIRES[q.rang].indexOf(r.a) >= 0 && PAIRES[q.rang].indexOf(r.b) >= 0 && r.a !== r.b ? 'juste' : 'faux';
    },
    solution: function (q) { return q.rang < 9 ? 'oui' : { a: PAIRES[q.rang][0], b: PAIRES[q.rang][1] }; },
    autresJustes: function (q) { return q.rang < 9 ? [] : [{ a: PAIRES[q.rang][1], b: PAIRES[q.rang][0] }]; },
    explication: function (q) {
      if (q.rang === 9) return 'Si on ajoute (ou soustrait) un même nombre aux deux membres d’une équation, on obtient une nouvelle équation qui a les mêmes solutions que l’équation précédente.';
      if (q.rang === 10) return 'Si on multiplie (ou divise) par un même nombre différent de 0 les deux membres d’une équation, on obtient une nouvelle équation qui a les mêmes solutions que l’équation précédente.';
      return q.rang % 2 ? 'Les deux montants étaient égaux et ils changent de la même façon : ils restent égaux.' : 'La même opération est faite sur deux nombres égaux : les deux résultats sont égaux.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = function (t) { return h('p', {}, t); };
      if (q.rang > 8) {
        return [p('Complète la phrase avec les étiquettes :'), h('p', { 'class': 'phrase' }, ['Si on ', champ('a'), ' (ou ', champ('b'), q.rang === 9 ? ') un même nombre aux deux membres' : ') par un même nombre différent de 0 les deux membres',
          ' d’une équation, alors on obtient une nouvelle équation qui a les mêmes solutions que l’équation précédente.'])];
      }
      if (q.rang % 2) return [p('Sébastien et Yann ont autant d’économies l’un que l’autre.'), p(GAINS[q.rang](q.n)), p('Le montant des économies de Yann reste-t-il égal à celui des économies de Sébastien ?')];
      return [p('Lorsqu’on ' + REGLES[q.rang] + ' deux membres d’une égalité :')];
    },
    saisie: function (q) {
      if (q.rang > 8) return { type: 'etiquettes', cibles: { a: { etiquette: 'Premier verbe' }, b: { etiquette: 'Deuxième verbe' } }, etiquettes: q.ordre.map(function (m) { return [m, m]; }) };
      const l = q.rang % 2 ? { oui: 'Oui.', non: 'Non.' } : { oui: 'l’égalité est conservée.', non: 'il n’y a plus égalité entre les deux membres.' };
      return { type: 'choix', choix: q.ordre.map(function (c) { return [c, l[c]]; }) };
    },
    exemples: function (q) { return q.rang < 9 ? [] : [[{ a: 'compare', b: 'inverse' }, 'faux'], [{ a: PAIRES[q.rang][0], b: 'arrondit' }, 'faux'], [{ a: 'ajoute', b: '' }, 'incomplet']]; },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(MEP.html('p', {}, 'Pense à une balance en équilibre : les deux plateaux portent la même masse. Que se passe-t-il si on change les deux plateaux exactement de la même façon ?'),
        E.para('Essaie avec une égalité vraie, par exemple $2 × 6 = 9 + 3$ : les deux membres valent $12$. Fais la même opération sur chacun, puis compare les deux résultats.'),
        MEP.html('p', {}, 'Pour compléter une phrase, essaie chaque étiquette et relis la phrase entière. Les petits mots comme « à », « aux » ou « par » aident à choisir le verbe. Vérifie ensuite sur l’exemple que l’égalité reste vraie.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
