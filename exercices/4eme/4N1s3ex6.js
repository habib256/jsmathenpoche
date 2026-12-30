/*
 * 4N1s3ex6.js — « Dénominateur positif »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const HAUTS = [2, 5, 11, 17, 22, 23, 31, 37, 43, 47, 53, 57, 61, 65, 71, 77, 83, 91];
  const BAS = [3, 7, 13, 19, 9, 21, 27, 29, 36, 41, 49, 51, 59, 63, 73, 79, 87, 97];

  const exo = {
    id: '4N1s3ex6',
    titre: 'Dénominateur positif',
    essais: 1,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut tout compléter !', incomplet: 'Il faut tout compléter !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', zero: 'Un dénominateur ne peut pas être égal à 0 !' },
    messages: { faux: 'Faux !', denominateur: 'Cette fraction est égale à la première, mais son dénominateur est négatif !', signe: 'Le signe de ta fraction est faux !' },
    preparer: function (alea) { return { a: alea.parmi(10, HAUTS), b: alea.parmi(10, BAS) }; },
    // Le dénominateur est toujours négatif. Questions 6, 8, 9 et 10 : un signe − devant la fraction.
    tirer: function (numero, alea, partie) { return { a: alea.signe() * partie.serie.a[numero - 1], b: -partie.serie.b[numero - 1], moins: numero === 6 || numero > 7 }; },
    haut: function (q) { return (q.moins ? 1 : -1) * q.a; },
    verifier: function (q, r) {
      const lu = MEP.sommesRelatifs.lireTout(r, ['num', 'den']);
      if (lu.code) return lu.code;
      const num = lu.valeurs.num, den = lu.valeurs.den, a = num.fois(-q.b), b = den.fois(exo.haut(q));
      return !den.signe() ? 'zero' : a.egale(b) ? den.signe() > 0 ? 'juste' : 'denominateur' : a.egale(b.oppose()) ? 'signe' : 'faux';
    },
    solution: function (q) { return { num: MEP.saisi(exo.haut(q)), den: String(-q.b) }; },
    explication: function (q) {
      const n = 1 + (q.a < 0 ? 1 : 0) + (q.moins ? 1 : 0);
      return 'Il y a ' + n + ' signe' + (n > 1 ? 's' : '') + ' − dans l’écriture de départ, un nombre ' + (n % 2 ? 'impair : la fraction est négative, on garde un seul signe −, au numérateur.' : 'pair : la fraction est positive, on n’écrit aucun signe −.');
    },
    consigne: function (q, champ) {
      const h = MEP.html, t = function (n) { return MEP.nb(n).texte(); };
      return [h('p', {}, 'Écris la fraction avec un dénominateur positif.'), h('p', { 'class': 'bilan' }, [q.moins ? '− ' : '', MEP.fraction(t(q.a), t(q.b)), ' = ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 4, champs: { num: { etiquette: 'Numérateur' }, den: { etiquette: 'Dénominateur' } } },
    autresJustes: function (q) { return [{ num: MEP.saisi(2 * exo.haut(q)), den: String(-2 * q.b) }]; },
    exemples: function (q) {
      const s = exo.solution(q), oppose = MEP.saisi(-exo.haut(q));
      return [[{ num: oppose, den: s.den }, 'signe'], [{ num: oppose, den: '−' + s.den }, 'denominateur'], [{ num: s.den, den: '100' }, 'faux'], [{ num: s.num, den: '' }, 'incomplet'], [{ num: s.num, den: '0' }, 'zero'], [{ num: s.num, den: '0' + s.den }, 'zeros'], [{ num: '−−2', den: s.den }, 'ecriture']];
    },
    aide: function (zone) {
      const f = MEP.fraction, li = function (l) { return MEP.html('span', {}, l); };
      MEP.relatifs4N1.aide(zone, ['On compte les signes − du numérateur, du dénominateur et de devant la fraction.', ['Si leur nombre est pair, la fraction est positive : on n’écrit aucun signe −.', 'Si leur nombre est impair, la fraction est négative : on écrit un seul signe −, au numérateur.'], 'Exemples :',
        [li([f('−35', '−8'), ' = ', f('35', '8'), ' (deux signes −)']), li([f('35', '−8'), ' = ', f('−35', '8'), ' (un signe −)']), li(['− ', f('−35', '−8'), ' = ', f('−35', '8'), ' (trois signes −)'])]]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
