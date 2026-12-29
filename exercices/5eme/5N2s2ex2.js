/*
 * 5N2s2ex2.js — « Égalité »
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
    id: '5N2s2ex2',
    titre: 'Égalité',
    essais: 1,
    modules: ['choix', 'champs', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: function (q) { return q.genre === 'signe' ? 'Il faut choisir une réponse !' : 'Il faut écrire une réponse !'; }, zeros: 'Supprime les zéros inutiles !' },
    // g/h : fraction simplifiée ; l'autre est (k × g)/(l × h). grandeAvant : la fraction aux grands nombres est écrite en premier.
    tirer: function (numero, alea) {
      const F = MEP.fractions, t = F.jusqua(function () { return [alea.entier(1, 10), alea.entier(2, 10)]; }, function (c) { return F.pgcd(c[0], c[1]) === 1; });
      const k = alea.entier(2, 10);
      let l = k;
      if (numero === 3 || numero === 4) do l = alea.entier(2, 10); while (l === k);
      return { genre: numero < 6 ? 'signe' : 'trou', g: t[0], h: t[1], k: k, l: l, grandeAvant: [2, 4, 6, 9, 10].indexOf(numero) >= 0,
        trou: numero > 8 ? 'bas' : 'haut', trouAvant: numero === 8 || numero === 9 };
    },
    solution: function (q) { return q.genre === 'signe' ? q.k === q.l ? '=' : '≠' : String(exo.manque(q)); },
    // Questions 6, 8, 9 et 10 : le nombre cherché est dans la petite fraction ; question 7 : dans la grande.
    dansGrande: function (q) { return q.genre === 'trou' && !q.grandeAvant && !q.trouAvant; },
    manque: function (q) { const m = exo.dansGrande(q) ? q.k : 1; return (q.trou === 'haut' ? q.g : q.h) * m; },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (q.genre === 'trou' && /^0\d/.test(r)) return 'zeros';
      return r === exo.solution(q) ? 'juste' : 'faux';
    },
    explication: function (q) {
      const F = MEP.fractions, G = q.g * q.k, H = q.h * q.l, grande = F.fr(G, H), petite = F.fr(q.g, q.h);
      if (q.genre === 'signe') {
        return G + ' = ' + q.g + ' × ' + q.k + ' et ' + H + ' = ' + q.h + ' × ' + q.l + '. ' + (q.k === q.l ? 'On multiplie le numérateur et le dénominateur par le même nombre : les fractions sont égales.' : 'On ne multiplie pas le numérateur et le dénominateur par le même nombre (' + q.k + ' et ' + q.l + ') : les fractions ne sont pas égales.');
      }
      if (exo.dansGrande(q)) return ['On multiplie le numérateur et le dénominateur par ' + q.k + ' : ', F.ensemble([petite, ' = ', F.produits(q.g, q.k, q.h, q.k), ' = ', grande])];
      return ['On divise le numérateur et le dénominateur par ' + q.k + ' : ', F.ensemble([grande, ' = ', MEP.fraction(G + ' ÷ ' + q.k, H + ' ÷ ' + q.k), ' = ', petite])];
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, G = q.g * q.k, H = q.h * q.l;
      if (q.genre === 'signe') {
        const l = [F.fr(q.g, q.h), F.fr(G, H)];
        if (q.grandeAvant) l.reverse();
        return [F.p('Observe par combien on multiplie les numérateurs, puis les dénominateurs. Les deux fractions sont-elles égales ?'), MEP.html('p', { 'class': 'bilan' }, [l[0], ' … ', l[1]])];
      }
      const m = exo.dansGrande(q), n = m ? [G, H] : [q.g, q.h], connue = m ? F.fr(q.g, q.h) : F.fr(G, H);
      const autre = q.trou === 'haut' ? MEP.fraction(champ('reponse'), String(n[1])) : MEP.fraction(String(n[0]), champ('reponse'));
      return [F.p('Complète la case vide. Tu peux chercher par combien on multiplie, ou on divise, pour passer d’une fraction à l’autre :'), F.p(F.ensemble(q.trouAvant ? [autre, ' = ', connue] : [connue, ' = ', autre]))];
    },
    saisie: function (q) {
      return q.genre === 'signe' ? { type: 'choix', colonnes: 2, choix: [['=', '='], ['≠', '≠']] } : { type: 'champs', touches: MEP.TOUCHES.entier, max: 3 };
    },
    exemples: function (q) { return q.genre === 'signe' ? [] : [['0' + exo.solution(q), 'zeros'], [String(exo.manque(q) + 1), 'faux']]; },
    aide: function (zone) {
      const F = MEP.fractions, h = MEP.html;
      zone.append(F.p(['Deux fractions sont égales si l’on passe de l’une à l’autre en multipliant, ou en divisant, le numérateur ', h('strong', {}, 'et'), ' le dénominateur par le même nombre.']),
        F.liste([[F.fr(4, 13), ' et ', F.fr(12, 39), ' : 4 × 3 = 12 et 13 × 3 = 39. Le nombre est le même : ', F.fr(4, 13), ' = ', F.fr(12, 39), '.'],
          [F.fr(4, 13), ' et ', F.fr(12, 26), ' : 4 × 3 = 12, mais 13 × 2 = 26. ', F.fr(4, 13), ' ≠ ', F.fr(12, 26), '.']]), F.p('Le signe ≠ se lit « n’est pas égal à ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
