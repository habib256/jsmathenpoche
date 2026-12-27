/*
 * 6N4s1ex4.js — « Des parts aux fractions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Fractions possibles, question par question.
  const PARTS = [
    [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]], [[1, 5], [2, 5], [3, 5], [4, 5], [1, 6]], [[5, 6], [1, 8], [3, 8], [5, 8], [7, 8]], [[1, 9], [2, 9], [4, 9], [5, 9], [7, 9]],
    [[1, 10], [3, 10], [7, 10], [9, 10], [1, 12]], [[5, 12], [7, 12], [11, 12], [1, 15], [2, 15]], [[4, 15], [7, 15], [8, 15], [11, 15], [13, 15]],
    [[1, 16], [3, 16], [5, 16], [7, 16], [9, 16]], [[1, 18], [5, 18], [7, 18], [11, 18], [13, 18]], [[1, 21], [2, 21], [4, 21], [5, 21], [8, 21]]
  ];

  const exo = {
    id: '6N4s1ex4',
    titre: 'Des parts aux fractions',
    essais: 2,
    modules: ['champs', 'figures', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Il faut écrire un numérateur !', sansDen: 'Il faut écrire un dénominateur !', zeros: 'Supprime les zéros inutiles !', zerosNum: 'Supprime les zéros inutiles !', zerosDen: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', blanches: 'Faux ! Le dénominateur est le nombre total de parts, coloriées ou non.', inverse: 'Faux ! Tu as échangé le numérateur et le dénominateur.', zero: 'Le dénominateur ne peut pas être 0 !' },
    tirer: function (numero, alea) {
      const f = alea.un(PARTS[numero - 1]), rangs = [];
      for (let i = 0; i < f[1]; i++) rangs.push(i);
      return { num: f[0], den: f[1], cases: alea.parmi(f[0], rangs).sort(function (a, b) { return a - b; }) };
    },
    verifier: function (q, r) {
      const code = MEP.fractions.verifierFraction(r, q.num, q.den);
      if (code !== 'faux') return code;
      if (Number(r.num) === q.den && Number(r.den) === q.num) return 'inverse';
      return Number(r.num) === q.num && Number(r.den) === q.den - q.num ? 'blanches' : 'faux';
    },
    solution: function (q) { return { num: String(q.num), den: String(q.den) }; },
    explication: function (q) {
      return ['Le rectangle est partagé en ' + q.den + ' parts égales : c’est le dénominateur. ' + (q.num > 1 ? q.num + ' parts sont coloriées' : '1 part est coloriée') + ' : c’est le numérateur. La fraction coloriée est ', MEP.fractions.fr(q.num, q.den), '.'];
    },
    consigne: function (q, champ) {
      return [MEP.fractions.p('Quelle fraction du rectangle est coloriée ?'), MEP.fractions.p(['Fraction coloriée : ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: function () { return { type: 'champs', touches: MEP.TOUCHES.entier, champs: { num: { max: 2, etiquette: 'Numérateur' }, den: { max: 2, etiquette: 'Dénominateur' } } }; },
    exemples: function (q) {
      const l = [[{ num: '', den: String(q.den) }, 'sansNum'], [{ num: String(q.num), den: '' }, 'sansDen'], [{ num: '1', den: '0' }, 'zero'], [{ num: String(q.den), den: String(q.num) }, 'inverse'], [{ num: '99', den: '1' }, 'faux'],
        [{ num: '01', den: '02' }, 'zeros'], [{ num: '01', den: '2' }, 'zerosNum'], [{ num: '1', den: '02' }, 'zerosDen']];
      if (q.den - q.num !== 1) l.push([{ num: String(q.num), den: String(q.den - q.num) }, 'blanches']);
      if (2 * q.den < 100) l.push([{ num: String(2 * q.num), den: String(2 * q.den) }, 'juste']);
      return l;
    },
    figure: function (q, zone) {
      const g = MEP.fractions.GRILLES[q.den];
      MEP.fractions.rectangle(zone, g[0], g[1], q.cases, 'Rectangle partagé en parts égales, certaines sont coloriées', '');
    },
    aide: function (zone) {
      const F = MEP.fractions;
      F.rectangle(zone, 7, 4, [0, 3, 8, 9, 13, 18, 20, 22, 27], 'Rectangle partagé en 28 parts égales, 9 sont coloriées', 'schema');
      zone.append(F.liste(['Compte toutes les parts : 4 rangées de 7 parts, donc 4 × 7 = 28 parts égales. C’est le dénominateur.', 'Compte les parts coloriées : 9. C’est le numérateur.', ['La fraction coloriée est ', F.fr(9, 28), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
