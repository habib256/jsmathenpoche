/*
 * 4N1s4ex1.js — « Sommes et produits »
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
    id: '4N1s4ex1',
    titre: 'Sommes et produits',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut donner toutes les réponses !', ecriture: 'La distance à zéro est mal écrite !', zeros: 'Supprime les zéros inutiles !', negatif: 'Une distance à zéro est un nombre positif !' },
    messages: { nature: 'Regarde bien le signe de l’opération : attention de ne pas confondre l’addition et la multiplication !', confusion: 'Attention de ne pas confondre l’addition et la multiplication !',
      soustrait: 'Tu soustrais les distances à zéro au lieu de les additionner !', ajoute: 'Tu additionnes les distances à zéro au lieu de les soustraire !',
      signe: function (q) { return q.op === '+' ? 'Faux ! Revois comment on trouve le signe d’une somme.' : 'Faux ! Revois comment on trouve le signe d’un produit.'; }, faux: 'Faux !' },
    preparer: function (alea) { return MEP.calculs4N1.series(alea, 1); },
    tirer: function (numero, alea, partie) { return MEP.calculs4N1.paire(numero, alea, partie, true, numero % 2 ? '+' : '×'); },
    verifier: function (q, r) {
      const C = MEP.calculs4N1, vides = [r.nature, r.signe, r.distance].filter(function (x) { return !x; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      const l = C.lire(r.distance), v = C.valeur(q);
      if (l.code) return l.code;
      if (l.valeur < 0) return 'negatif';
      if (r.nature !== q.op) return 'nature';
      if (l.valeur !== Math.abs(v)) return C.confusion(q, l.valeur) || 'faux';
      return r.signe === (v > 0 ? '+' : '−') ? 'juste' : 'signe';
    },
    fautes: function (q, r) {
      const v = MEP.calculs4N1.valeur(q);
      return [['nature', r.nature !== q.op], ['signe', r.signe !== (v > 0 ? '+' : '−')], ['distance', MEP.calculs4N1.lire(r.distance).valeur !== Math.abs(v)]].filter(function (x) { return x[1]; }).map(function (x) { return x[0]; });
    },
    solution: function (q) { const v = MEP.calculs4N1.valeur(q); return { nature: q.op, signe: v > 0 ? '+' : '−', distance: String(Math.abs(v)) }; },
    explication: function (q) { const C = MEP.calculs4N1; return C.phrases([C.expliquer(q), 'Donc ' + C.ecrire(q) + ' = ' + C.e(C.valeur(q)) + '.']); },
    consigne: function (q, champ) {
      const h = MEP.html, t = MEP.calculs4N1.ecrire(q);
      return [h('p', {}, 'Complète :'), h('p', {}, [h('strong', {}, t), ' est une ', champ('nature'), '.']), h('p', {}, [h('strong', {}, t), ' a pour signe ', champ('signe'), '.']), h('p', {}, ['La distance à zéro de ', h('strong', {}, t), ' est ', champ('distance'), '.'])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: {
      nature: { choix: [['+', 'addition'], ['×', 'multiplication']], etiquette: 'Opération' }, signe: { choix: [['+', '+'], ['−', '−']], etiquette: 'Signe du résultat' }, distance: { max: 4, etiquette: 'Distance à zéro du résultat' } } },
    exemples: function (q) {
      const C = MEP.calculs4N1, j = exo.solution(q), a = Math.abs(q.a), b = Math.abs(q.b), avec = function (o) { return Object.assign({}, j, o); }, l = [
        [avec({ nature: '' }), 'incomplet'], [avec({ distance: '012' }), 'zeros'], [avec({ nature: q.op === '+' ? '×' : '+' }), 'nature'], [avec({ signe: j.signe === '+' ? '−' : '+' }), 'signe'], [avec({ distance: '999' }), 'faux']];
      if (q.op === '×') return l.concat([[avec({ distance: String(a + b) }), 'confusion'], [avec({ distance: String(Math.abs(a - b)) }), 'confusion']]);
      l.push([avec({ distance: String(a * b) }), C.confusion(q, a * b)]);
      return l.concat(q.a * q.b > 0 ? [[avec({ distance: String(Math.abs(a - b)) }), C.confusion(q, Math.abs(a - b))]] : [[avec({ distance: String(a + b) }), C.confusion(q, a + b)]]);
    },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Regarde d’abord le signe de l’opération, entre les deux nombres : + pour une addition, × pour une multiplication. Les règles sont différentes.'));
      MEP.calculs4N1.regleSomme(zone);
      MEP.calculs4N1.regleProduit(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
