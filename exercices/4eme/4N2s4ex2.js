/*
 * 4N2s4ex2.js — « Signe »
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
    id: '4N2s4ex2',
    titre: 'Signe',
    questions: 5,
    modules: ['champs', 'formules', 'exercices/communs/4N2s3sommes'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // Deux fractions aux questions 1 et 2 (deux ou trois nombres négatifs, jamais le même nombre), puis trois, quatre et cinq.
    tirer: function (numero, alea, partie) {
      const S = MEP.sommes4N2, n = [2, 2, 3, 4, 5][numero - 1];
      const fractions = function () { const l = []; for (let i = 0; i < n; i++) l.push([alea.entier(1, 99) * alea.signe(), alea.entier(2, 99) * alea.signe()]); return l; };
      const avant = numero === 2 ? exo.negatifs(partie.precedentes[0]) : 0;
      const l = S.jusqua(fractions, function (l) { const k = exo.negatifs({ l: l }); return numero > 2 || (k === 2 || k === 3) && k !== avant; });
      return { nom: S.nom(alea), l: l };
    },
    negatifs: function (q) { return q.l.reduce(function (n, f) { return n + (f[0] < 0 ? 1 : 0) + (f[1] < 0 ? 1 : 0); }, 0); },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return exo.negatifs(q) % 2 ? 'n' : 'p'; },
    saisie: { type: 'champs', champs: { reponse: { choix: [['p', 'positif'], ['n', 'négatif']], etiquette: 'Signe' } } },
    consigne: function (q, champ) {
      const S = MEP.sommes4N2;
      return [S.p('Donne le signe de ' + q.nom + ' :'), S.p(MEP.formule(q.nom + ' = ' + q.l.map(function (f) { return S.par(f[0]) + '/' + S.par(f[1]); }).join(' × '))), S.p([q.nom + ' est ', champ('reponse')])];
    },
    explication: function (q) {
      const k = exo.negatifs(q);
      return (k === 0 ? 'Il n’y a aucun nombre négatif' : k === 1 ? 'Il y a un seul nombre négatif' : 'Il y a ' + k + ' nombres négatifs') + (k > 1 ? ' : ils sont en nombre ' + (k % 2 ? 'impair' : 'pair') : '') + ', donc le nombre ' + q.nom + ' est ' + (k % 2 ? 'négatif.' : 'positif.');
    },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      zone.append(S.p('Compte les nombres négatifs, aux numérateurs et aux dénominateurs :'), MEP.html('ul', {}, [MEP.html('li', {}, 's’ils sont en nombre pair, le résultat est positif ;'), MEP.html('li', {}, 's’ils sont en nombre impair, le résultat est négatif.')]),
        S.p([MEP.formule('(−9)/31 × (−5)/82'), ' : 2 nombres négatifs, le résultat est positif.']), S.p([MEP.formule('15/(−11) × (−8)/(−7)'), ' : 3 nombres négatifs, le résultat est négatif.']),
        S.p(['Attention, cette règle ne vaut que pour les produits et les quotients : ', MEP.formule('(−7)/11 + (−5)/11 = (−12)/11'), ' est négatif.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
