/*
 * 6N4s1ex8.js — « De l’écriture fractionnaire à la fraction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : plus grand nombre tiré, puis nombre de chiffres après la virgule en haut et en bas.
  const TIRAGES = [[99, 1, 1], [999, 2, 2], [9999, 3, 3], [999, 2, 1], [99, 1, 2], [99, 1, 3], [999, 2, 3], [9999, 3, 1], [9999, 3, 2], [99, 0, 0]];

  const exo = {
    id: '6N4s1ex8',
    titre: 'De l’écriture fractionnaire à la fraction',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: {
      vide: 'Il faut écrire une réponse !', sansNum: 'Il faut écrire un numérateur !', sansDen: 'Il faut écrire un dénominateur !',
      ecriture: 'Ton numérateur et ton dénominateur sont mal écrits ! Relis les consignes.', ecritureNum: 'Ton numérateur est mal écrit ! Relis les consignes.', ecritureDen: 'Ton dénominateur est mal écrit ! Relis les consignes.',
      zeros: 'Supprime les zéros inutiles dans le numérateur et le dénominateur !', zerosNum: 'Supprime les zéros inutiles dans le numérateur !', zerosDen: 'Supprime les zéros inutiles dans le dénominateur !'
    },
    messages: { faux: 'Faux !', virgules: 'Faux ! Tu as seulement supprimé les virgules : il faut multiplier les deux nombres par le même nombre.', zero: 'Le dénominateur ne peut pas être 0 !' },
    // haut et bas : deux nombres décimaux ; leur quotient n'est jamais entier
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], F = MEP.fractions;
      const v = F.jusqua(function () { return [MEP.decimal(alea.entier(2, t[0]), t[1]), MEP.decimal(alea.entier(2, t[0]), t[2])]; }, function (c) {
        return MEP.quotient(c[0], c[1]).den !== MEP.nb(1).entier && (numero === 10 || c[0].decimales + c[1].decimales > 0);
      });
      return { haut: MEP.saisi(v[0]), bas: MEP.saisi(v[1]) };
    },
    entiers: function (q) { // [numérateur, dénominateur, multiplicateur] : la plus petite puissance de 10 qui convient
      const a = MEP.nb(q.haut), b = MEP.nb(q.bas), k = MEP.nb('1' + '0'.repeat(Math.max(a.decimales, b.decimales)));
      return [a.fois(k), b.fois(k), k];
    },
    verifier: function (q, r) {
      const code = MEP.fractions.verifierFraction(r, q.haut, q.bas), colle = function (t) { return MEP.nb(t.replace(',', '')); };
      return code === 'faux' && MEP.nb(r.num).egale(colle(q.haut)) && MEP.nb(r.den).egale(colle(q.bas)) ? 'virgules' : code;
    },
    solution: function (q) { const e = exo.entiers(q); return { num: MEP.saisi(e[0]), den: MEP.saisi(e[1]) }; },
    explication: function (q) {
      const F = MEP.fractions, e = exo.entiers(q), s = MEP.quotient(q.haut, q.bas), n = MEP.nb(s.num);
      const fin = e[0].egale(n) ? ['Cette fraction est déjà simplifiée.'] : ['Fraction simplifiée : ', F.fr(n, MEP.nb(s.den)), '.'];
      if (e[2].egale(1)) return ['Le numérateur et le dénominateur sont déjà entiers. '].concat(fin);
      return ['On multiplie le numérateur et le dénominateur par ' + e[2].texte() + ' : ', F.fr(MEP.nb(q.haut), MEP.nb(q.bas)), ' = ', F.fr(e[0], e[1]), '. '].concat(fin);
    },
    consigne: function (q, champ) {
      const F = MEP.fractions;
      return [F.p('Donne une fraction égale à cette écriture fractionnaire. Il n’est pas obligatoire de la simplifier.'), F.p([F.fr(MEP.nb(q.haut), MEP.nb(q.bas)), ' = ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: function () { return { type: 'champs', touches: MEP.TOUCHES.espaces, champs: { num: { max: 10, etiquette: 'Numérateur' }, den: { max: 10, etiquette: 'Dénominateur' } } }; },
    exemples: function (q) {
      const s = exo.solution(q), e = exo.entiers(q), a = MEP.nb(q.haut), b = MEP.nb(q.bas), simple = MEP.quotient(a, b), l = [
        [{ num: '', den: '4' }, 'sansNum'], [{ num: '4', den: '' }, 'sansDen'], [{ num: '1234', den: '1234' }, 'ecriture'], [{ num: '1 2', den: '4' }, 'ecritureNum'], [{ num: '4', den: '12 34' }, 'ecritureDen'],
        [{ num: '04', den: '05' }, 'zeros'], [{ num: '04', den: '5' }, 'zerosNum'], [{ num: '4', den: '05' }, 'zerosDen'], [{ num: '4', den: '0' }, 'zero'], [{ num: s.num, den: MEP.saisi(e[1].fois(7)) }, 'faux'],
        [{ num: MEP.saisi(MEP.nb(simple.num)), den: MEP.saisi(MEP.nb(simple.den)) }, 'juste'], [{ num: MEP.saisi(e[0].fois(3)), den: MEP.saisi(e[1].fois(3)) }, 'juste']];
      if (a.decimales !== b.decimales) l.push([{ num: MEP.saisi(MEP.nb(a.entier)), den: MEP.saisi(MEP.nb(b.entier)) }, 'virgules']);
      return l;
    },
    regles: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Une fraction a un numérateur et un dénominateur entiers : la virgule n’est pas permise.'),
        F.liste([['Dans les grands nombres, laisse un espace entre les groupes de trois chiffres : on écrit ', F.fr(3, 25000), ' et non ', MEP.fraction('3', '25000'), '.'], 'N’écris pas de zéro inutile au début d’un nombre.', 'Toute fraction égale est acceptée, simplifiée ou non.']));
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Une écriture fractionnaire ne change pas de valeur quand on multiplie son numérateur et son dénominateur par un même nombre.'),
        F.p(['Exemple : ', MEP.fraction('0,07', '1,3')]),
        F.liste(['0,07 a deux chiffres après la virgule, 1,3 en a un seul : on multiplie les deux nombres par 100.', '0,07 × 100 = 7 et 1,3 × 100 = 130.', [MEP.fraction('0,07', '1,3'), ' = ', F.fr(7, 130)]]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
