/*
 * 6N4s4ex1.js — « Changement d’écriture »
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
    id: '6N4s4ex1',
    titre: 'Changement d’écriture',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: {
      vide: 'Il faut écrire une réponse !', sansNum: 'Il faut écrire un numérateur !', sansDen: 'Il faut écrire un dénominateur !',
      ecriture: function (q) { return q.genre === 'fraction' ? 'Ton numérateur et ton dénominateur sont mal écrits ! Relis les consignes.' : 'Ton nombre est mal écrit ! Relis les consignes.'; },
      ecritureNum: 'Ton numérateur est mal écrit ! Relis les consignes.', ecritureDen: 'Ton dénominateur est mal écrit ! Relis les consignes.',
      zeros: 'Supprime les zéros inutiles !', zerosNum: 'Supprime les zéros inutiles dans le numérateur !', zerosDen: 'Supprime les zéros inutiles dans le dénominateur !'
    },
    messages: { faux: 'Faux !', zero: 'Le dénominateur ne peut pas être 0 !' },
    // p % ; genre : ce qu'il faut trouver ('fraction', 'decimal') ou ce qui est donné ('centieme', 'virgule', 'simple')
    tirer: function (numero, alea) {
      const F = MEP.fractions, min = numero === 9 ? 2 : numero === 10 ? 3 : 1;
      return { genre: ['fraction', 'decimal', 'centieme', 'virgule', 'simple'][Math.floor((numero - 1) / 2)], p: F.jusqua(function () { return alea.entier(2, 99); }, function (p) { return F.pgcd(p, 100) >= min; }) };
    },
    verifier: function (q, r) {
      if (q.genre === 'fraction') return MEP.fractions.verifierFraction(r, q.p, 100);
      return MEP.fractions.verifierNombre(r, q.genre === 'decimal' ? MEP.decimal(q.p, 2) : q.p);
    },
    solution: function (q) { return q.genre === 'fraction' ? { num: String(q.p), den: '100' } : q.genre === 'decimal' ? MEP.saisi(MEP.decimal(q.p, 2)) : String(q.p); },
    explication: function (q) {
      const F = MEP.fractions, d = MEP.decimal(q.p, 2).texte(), g = F.pgcd(q.p, 100), cent = F.fr(q.p, 100), pour = q.p + ' %';
      if (q.genre === 'fraction') return [pour + ' signifie ' + q.p + ' pour 100 : ' + pour + ' = ', cent].concat(g > 1 ? [' = ', F.fr(q.p / g, 100 / g)] : []);
      if (q.genre === 'decimal') return [pour + ' = ', cent, ' = ' + d + '.'];
      if (q.genre === 'centieme') return [cent, ' se lit aussi « ' + q.p + ' pour cent » : ' + pour + '.'];
      if (q.genre === 'virgule') return [d + ' = ', cent, ' = ' + pour + '.'];
      return ['On cherche une fraction égale de dénominateur 100 : ', F.fr(q.p / g, 100 / g), ' = ', F.produits(q.p / g, g, 100 / g, g), ' = ', cent, ' = ' + pour + '.'];
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, g = F.pgcd(q.p, 100), pour = q.p + ' % = ';
      if (q.genre === 'fraction') return [F.p('Donne une fraction égale au pourcentage proposé. Il n’est pas obligatoire de la simplifier.'), F.p([pour, MEP.fraction(champ('num'), champ('den'))])];
      if (q.genre === 'decimal') return [F.p('Donne l’écriture décimale du pourcentage proposé :'), F.p([pour, champ('reponse')])];
      if (q.genre === 'virgule') return [F.p('Donne le pourcentage correspondant à l’écriture décimale proposée :'), F.p([MEP.decimal(q.p, 2).texte() + ' = ', champ('reponse'), ' %'])];
      return [F.p('Donne le pourcentage correspondant à la fraction proposée :'), F.p([q.genre === 'simple' ? F.fr(q.p / g, 100 / g) : F.fr(q.p, 100), ' = ', champ('reponse'), ' %'])];
    },
    saisie: function (q) {
      if (q.genre === 'fraction') return { type: 'champs', touches: MEP.TOUCHES.espaces, champs: { num: { max: 7, etiquette: 'Numérateur' }, den: { max: 7, etiquette: 'Dénominateur' } } };
      return { type: 'champs', touches: MEP.TOUCHES.decimal, max: 6 };
    },
    exemples: function (q) {
      if (q.genre === 'decimal') return [['0,999', 'faux'], [String(q.p), 'faux'], ['1234', 'ecriture'], [MEP.saisi(MEP.decimal(q.p, 2)) + '0', 'zeros']];
      if (q.genre !== 'fraction') return [[String(q.p + 1), 'faux'], ['0' + q.p, 'zeros'], ['1234', 'ecriture']];
      return [[{ num: '', den: '4' }, 'sansNum'], [{ num: '4', den: '' }, 'sansDen'], [{ num: '1234', den: '1234' }, 'ecriture'], [{ num: '1 2', den: '4' }, 'ecritureNum'], [{ num: '4', den: '1000' }, 'ecritureDen'],
        [{ num: '04', den: '05' }, 'zeros'], [{ num: '04', den: '5' }, 'zerosNum'], [{ num: '4', den: '05' }, 'zerosDen'], [{ num: '4', den: '0' }, 'zero'], [{ num: '100', den: String(q.p) }, 'faux'],
        [{ num: MEP.saisi(q.p * 10), den: '1 000' }, 'juste']];
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Un pourcentage est une fraction de dénominateur 100. « Pour cent » veut dire « sur 100 ».'),
        F.p(['Exemple : 25 % = ', F.fr(25, 100), ' = ', F.fr(1, 4), ' = 0,25']),
        F.p(['Pour passer d’une fraction à un pourcentage, on cherche une fraction égale de dénominateur 100 : ', F.fr(1, 4), ' = ', F.produits(1, 25, 4, 25), ' = ', F.fr(25, 100), ' = 25 %']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
