/*
 * tests/demos/demo20.js — question en trois temps, remarque gratuite un nombre limité de fois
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
    id: 'demo20',
    titre: 'Comparer deux fractions',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !' },
    tirer: function (numero, alea) {
      const b = alea.entier(3, 9), k = alea.entier(2, 5), c = alea.entier(2, 3 * b);
      return { a: alea.entier(1, 2 * b), b: b, k: k, c: c, d: b * k };
    },
    consigne: function (q) { return ['On veut comparer A = ', MEP.fraction(String(q.a), String(q.b)), ' et B = ', MEP.fraction(String(q.c), String(q.d)), '.']; }, // énoncé commun aux trois temps
    temps: function (q) {
      const signe = q.a * q.k < q.c ? '<' : q.a * q.k > q.c ? '>' : '=';
      return [
        { titre: 'Même dénominateur',
          consigne: function (q, champ) { return ['A = ', MEP.fraction(champ('num'), champ('den'))]; },
          saisie: { type: 'champs', champs: { num: { max: 4, etiquette: 'Numérateur', passe: { '/': 'den' } }, den: { max: 4, etiquette: 'Dénominateur' } } },
          gratuites: { autre: 1 },
          remarques: { autre: function (q, r, reponses, reste) { return 'Ta fraction est bien égale à A, mais son dénominateur n’est pas ' + q.d + ' !' + (reste ? '' : ' Dernière chance !'); } },
          messages: { autre: 'Il fallait le dénominateur ' + q.d + ' !', faux: 'Faux !' },
          verifier: function (q, r) {
            if (!r.num && !r.den) return 'vide';
            if (!r.num || !r.den) return 'incomplet';
            if (Number(r.num) * q.b !== Number(r.den) * q.a || !Number(r.den)) return 'faux';
            return Number(r.den) === q.d ? 'juste' : 'autre';
          },
          solution: function (q) { return { num: String(q.a * q.k), den: String(q.d) }; },
          explication: function (q) { return 'On multiplie le numérateur et le dénominateur par ' + q.k + '.'; },
          exemples: function (q) { return [[{ num: String(q.a), den: String(q.b) }, 'autre'], [{ num: String(q.a), den: '' }, 'incomplet']]; } },
        { titre: 'Comparaison',
          consigne: function (q, champ, reponses) { return [MEP.fraction(reponses[0].num, reponses[0].den), champ('signe'), MEP.fraction(String(q.c), String(q.d))]; },
          saisie: { type: 'champs', champs: { signe: { choix: [['<', '<'], ['>', '>'], ['=', '=']], invite: '…', etiquette: 'Signe' } } },
          essais: 1,
          verifier: function (q, r) { return !r.signe ? 'vide' : r.signe === signe ? 'juste' : 'faux'; },
          solution: { signe: signe },
          explication: 'Quand les dénominateurs sont égaux, on compare les numérateurs.' },
        { titre: 'Conclusion',
          consigne: 'Donc A {fin} B.',
          saisie: { type: 'champs', champs: { fin: { choix: [['<', '<'], ['>', '>'], ['=', '=']], boutons: true, etiquette: 'Signe' } } },
          essais: 1,
          verifier: function (q, r) { return !r.fin ? 'vide' : r.fin === signe ? 'juste' : 'faux'; },
          solution: { fin: signe },
          explication: 'A et B sont rangées comme les deux fractions de même dénominateur.' }
      ];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Pour comparer ', MEP.fraction('2', '3'), ' et ', MEP.fraction('7', '12'), ', on écrit ', MEP.fraction('2', '3'), ' = ', MEP.fraction('8', '12'), ', puis on compare 8 et 7.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
