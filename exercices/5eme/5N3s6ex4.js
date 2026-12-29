/*
 * 5N3s6ex4.js — « Somme algébrique (dans l’ordre) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LETTRES = 'ABCDEFGHIJ';
  const petits = [[1, 6], [1, 9], [1, 6]], quinze = function (n) { const l = []; while (l.length < n) l.push([1, 15]); return l; };
  const plan = function (n) { return n === 1 ? petits : n === 2 ? [[1, 10], [1, 19], [1, 18]] : n === 3 ? [[10, 49], [10, 49], [10, 49]] : quinze(n < 8 ? 4 : 5); }; // question 3 : dixièmes

  const exo = {
    id: '5N3s6ex4',
    titre: 'Somme algébrique (dans l’ordre)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire toutes les réponses !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', e3: 'Faux ! Trois erreurs !', e4: 'Faux ! Quatre erreurs !' },
    tirer: function (numero, alea) {
      return { nom: LETTRES[numero - 1], termes: plan(numero).map(function (b) { return (alea.entier(0, 1) ? '-' : '') + MEP.decimal(alea.entier(b[0], b[1]), numero === 3 ? 1 : 0).texte(0, false); }) };
    },
    noms: function (q) { return q.termes.slice(1).map(function (n, i) { return 'r' + (i + 1); }); },
    resultats: function (q) { const n = q.termes.map(MEP.nb); return n.slice(1).map(function (x, i) { return MEP.sommesRelatifs.total(n.slice(0, i + 2)); }); },
    fautes: function (q, r) { const v = MEP.sommesRelatifs.lireTout(r, exo.noms(q)).valeurs, t = exo.resultats(q); return exo.noms(q).filter(function (n, i) { return !v[n].egale(t[i]); }); },
    verifier: function (q, r) { return MEP.sommesRelatifs.lireTout(r, exo.noms(q)).code || MEP.sommesRelatifs.compter(exo.fautes(q, r).length); },
    solution: function (q) { const s = {}, t = exo.resultats(q); exo.noms(q).forEach(function (n, i) { s[n] = MEP.saisi(t[i]); }); return s; },
    explication: function (q) {
      const t = exo.resultats(q), n = q.termes.map(MEP.nb);
      return t.map(function (x, i) { return MEP.html('p', {}, MEP.ecrireSomme([i ? t[i - 1] : n[0], n[i + 1]]) + ' = ' + x.texte()); });
    },
    suite: function (q, rang) { // termes qui restent à partir de ce rang : « − 3 + 2 »
      return q.termes.slice(rang).map(function (n) { return n[0] === '-' ? ' − ' + n.slice(1) : ' + ' + n; }).join('');
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Complète pour effectuer le calcul, dans l’ordre, de gauche à droite.')].concat(MEP.sommesRelatifs.lignes([[q.nom, MEP.ecrireSomme(q.termes.map(MEP.nb))]].concat(exo.noms(q).map(function (n, i) {
        return [q.nom, [champ(n), exo.suite(q, i + 2)]];
      }))));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−']), max: 6, champs: function (q) {
      const c = {};
      exo.noms(q).forEach(function (n, i, l) { c[n] = { etiquette: i === l.length - 1 ? 'Résultat' : 'Résultat de l’étape ' + (i + 1) }; });
      return c;
    } },
    exemples: function (q) {
      const s = exo.solution(q), noms = exo.noms(q), change = function (o) { return Object.assign({}, s, o); };
      return noms.map(function (n, i) { const o = {}; noms.slice(0, i + 1).forEach(function (m) { o[m] = '−99'; }); return [change(o), 'e' + (i + 1)]; })
        .concat([[change({ r1: '' }), 'incomplet'], [change({ r1: '−−3' }), 'ecriture'], [change({ r1: '012' }), 'zeros']]);
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Dans l’ordre : on calcule de gauche à droite, une opération à chaque étape.'), h('p', {}, 'Exemple : A = −4 − 7 + 6 − 9'), h('ol', {}, [
        l('−4 − 7 = −11, donc A = −11 + 6 − 9.'), l('−11 + 6 = −5, donc A = −5 − 9.'), l('−5 − 9 = −14, donc A = −14.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
