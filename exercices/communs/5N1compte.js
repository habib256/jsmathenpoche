/*
 * 5N1compte.js — le compte est bon (5N1, série 4, exercices 4 et 5) : tirage, vérification, messages
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
// À charger après « expressions » et « exercices/communs/5N1calculs ».
// Une question : { type, nombres (dans l'ordre affiché), resultat, solution }.
  const GRANDS = [25, 50, 75, 100];
  const C = function (e) { return MEP.calculs.resultat(e); };
  // Le programme d'origine : de petits nombres différents, de 1 à 10, et un grand nombre.
  const TYPES = {
    1: function (p, g) { return p[0] > 1 && p[1] > 1 && [[p[0], p[1], g], p[0] + '×' + p[1] + '+' + g]; },
    2: function (p, g) { return p[0] !== 5 && [[p[0], g, 5], g + '÷5+' + p[0]]; },
    3: function (p, g) { return p[0] > 1 && [[p[0], p[1], g], p[0] + '×' + g + '−' + p[1]]; },
    4: function (p, g) { return p[0] > 1 && [[p[0], p[1], g], p[0] + '×(' + p[1] + '+' + g + ')']; },
    5: function (p, g) { return p[0] > 1 && [[p[0], p[1], g], p[0] + '×(' + g + '−' + p[1] + ')']; },
    6: function (p, g) { return [[p[0], p[1], g], g + '−' + p[1] + '−' + p[0]]; },
    7: function (p, g) { return p[0] > 1 && p[2] > p[1] && [[p[0], p[1], p[2], g], p[0] + '×(' + p[2] + '−' + p[1] + ')+' + g]; },
    8: function (p, g) { return p[0] > 1 && p[1] > 1 && g > p[0] * p[1] + p[2] && [[p[0], p[1], p[2], g], g + '−(' + p[0] + '×' + p[1] + '+' + p[2] + ')']; }
  };

  const K = MEP.compteEstBon = {
    // Trois types parmi 1 à 6, puis 7 et 8 dans le désordre.
    serie: function (alea) { return alea.parmi(3, [1, 2, 3, 4, 5, 6]).concat(alea.melange([7, 8])); },
    tirer: function (type, alea) {
      let t, r;
      do {
        t = TYPES[type](alea.parmi(3, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), alea.un(GRANDS));
        r = t && Number(C(t[1]));
      } while (!t || t[0].indexOf(r) >= 0);
      return { type: type, nombres: alea.melange(t[0]), resultat: r, solution: t[1] };
    },
    analyser: function (q, r) { return MEP.verifierCompte(r, { nombres: q.nombres, resultat: q.resultat, paires: 1 }); },
    verifier: function (q, r) { return !r ? 'vide' : K.analyser(q, r).code; },
    faux: function (q, r) {
      const v = K.analyser(q, r).valeur;
      return v && String(v.den) === '1' ? 'Faux ! Ton expression est égale à ' + MEP.calculs.montrer(String(v.num).replace('-', '')).replace(/^/, String(v.num)[0] === '-' ? '−' : '') + '.' : 'Faux ! Ton expression n’est pas égale à ' + q.resultat + '.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, carte = function (n) { return h('strong', { style: 'display:inline-block;min-width:52px;margin:0 6px 6px 0;padding:6px 8px;border:2px solid #1f4e79;border-radius:6px;text-align:center' }, MEP.nb(n).texte()); };
      return [h('p', {}, ['Nombres proposés : '].concat(q.nombres.map(carte))), h('p', {}, ['Résultat à obtenir : ', h('strong', { 'class': 'bilan' }, MEP.nb(q.resultat).texte())]), h('p', {}, ['Mon calcul : ', champ('reponse')])];
    },
    explication: function (q) { return ['Un calcul possible :', MEP.calculs.redaction('A', MEP.calculs.lignes(q.solution))]; },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('ul', {}, ['Écris un seul calcul, égal au résultat demandé.', 'Tu ne peux pas utiliser deux fois le même nombre. Tu n’es pas obligé de les utiliser tous.', 'Tu disposes des quatre signes opératoires : +, −, × et ÷.', 'Une seule paire de parenthèses est autorisée, et seulement si elle est vraiment utile.'].map(function (t) { return h('li', {}, t); })));
    },
    exemples: function (q) {
      const n = q.nombres, l = [['987', 'etranger'], [n[0] + '+' + n[0], 'repete'], [n[0] + '+', 'ecriture'], ['(' + n[0] + '+' + n[1], 'parenthese'], [n[0] + '+×' + n[1], 'signes'],
        [n[0] + '÷(' + n[1] + '−' + n[1] + ')', 'zero'], ['(' + n[0] + '+' + n[1] + ')', 'parentheses_inutiles'], ['((' + n[0] + '+' + n[1] + ')×' + n[2] + ')', 'paires'], [String(n[0]), 'faux']];
      if (/^\d+[×+]\d+[+]/.test(q.solution) || /÷5\+/.test(q.solution)) { const p = /^(\d+[×÷]\d+)\+(\d+)$/.exec(q.solution); l.push([p[2] + '+' + p[1], 'juste']); }
      return l;
    },
    aide: function (zone) {
      MEP.calculs.aide([
        'Cherche d’abord un ordre de grandeur : avec quels nombres peut-on s’approcher du résultat ? Regarde ensuite ce qui manque, ou ce qu’il y a en trop.',
        'Exemple : obtenir 186 avec 3, 8 et 70.',
        '3 × 70 = 210, c’est un peu trop. Si on enlève 8, on trouve 202 : c’est encore trop. On essaie alors d’enlever 8 à 70 avant de multiplier.',
        ['A', '3×(70−8)', 'Les parenthèses sont utiles : sans elles, 3 × 70 − 8 = 202.'],
        'Rappel : les multiplications et les divisions passent avant les additions et les soustractions.'
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
