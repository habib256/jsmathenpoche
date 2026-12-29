/*
 * 5N3s6ex5.js — « Somme algébrique (par regroupement) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LETTRES = 'ABCDE';

  const exo = {
    id: '5N3s6ex5',
    titre: 'Somme algébrique (par regroupement)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/5N3s6sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire toutes les réponses !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', e3: 'Faux ! Trois erreurs !' },
    preparer: function (alea) { return MEP.sommesAlgebriques.preparer(alea); },
    tirer: function (numero, alea, partie) { return { nom: LETTRES[numero - 1], somme: MEP.sommesAlgebriques.tirer(numero, partie) }; },
    fautes: function (q, r) {
      const v = MEP.sommesRelatifs.lireTout(r, ['plus', 'moins', 'total']).valeurs, g = MEP.sommesAlgebriques.groupes(q.somme);
      return ['plus', 'moins', 'total'].filter(function (n) { return !v[n].egale(g[n]); });
    },
    verifier: function (q, r) { const S = MEP.sommesRelatifs; return S.lireTout(r, ['plus', 'moins', 'total']).code || S.compter(exo.fautes(q, r).length); },
    solution: function (q) { const g = MEP.sommesAlgebriques.groupes(q.somme); return { plus: MEP.saisi(g.plus), moins: MEP.saisi(g.moins), total: MEP.saisi(g.total) }; },
    explication: function (q) { return MEP.sommesAlgebriques.expliquer(q.somme); },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Regroupe les termes de même signe, puis effectue le calcul.')].concat(MEP.sommesRelatifs.lignes([[q.nom, MEP.ecrireSomme(MEP.sommesAlgebriques.termes(q.somme))], [q.nom, [champ('plus'), ' − ', champ('moins')]], [q.nom, [champ('total')]]]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−']), max: 6, champs: { plus: { etiquette: 'Total des nombres précédés de plus' }, moins: { etiquette: 'Total des nombres précédés de moins' }, total: { etiquette: 'Résultat' } } },
    exemples: function (q) {
      const s = exo.solution(q), change = function (o) { return Object.assign({}, s, o); };
      return [[change({ moins: '−' + s.moins }), 'e1'], [change({ plus: '99', total: '98' }), 'e2'], [{ plus: '99', moins: '98', total: '97' }, 'e3'], [change({ total: '' }), 'incomplet'], [change({ plus: '−−3' }), 'ecriture'], [change({ plus: '0' + s.plus }), 'zeros']];
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Exemple : A = 4 − 7 + 11 − 12'), h('ol', {}, [
        l('On ajoute les nombres précédés d’un signe +, ou d’aucun signe au début : 4 + 11 = 15.'),
        l('On ajoute les nombres précédés d’un signe − : 7 + 12 = 19. On écrit : A = 15 − 19.'),
        l('On termine : 15 − 19 = −4, donc A = −4.')]),
        h('p', {}, 'Cette méthode est souvent plus rapide que le calcul dans l’ordre, surtout quand il y a plus de trois termes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
