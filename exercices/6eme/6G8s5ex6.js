/*
 * 6G8s5ex6.js — « Aires et fractions »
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
    id: '6G8s5ex6',
    titre: 'Aires et fractions',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ta réponse est mal écrite… pense aux espaces !', zeros: 'Supprime les zéros inutiles !', zero: 'Le dénominateur ne peut pas être 0 !' },
    messages: { faux: 'Faux !', inverse: 'As-tu échangé le numérateur et le dénominateur ?' },
    // Nombre impair de petits carreaux, de 2n + 1 à 4n − 1 ; il en faut 2 ou 4 pour une unité.
    tirer: function (numero, alea) {
      const mode = numero < 3 ? 'x' : numero < 6 ? 'y' : 'xy';
      return { mode: mode, cases: MEP.aires.polyomino(alea, 2 * (numero + alea.entier(0, numero - 1)) + 1, mode === 'y' ? 11 : 20, mode === 'x' ? 8 : 12) };
    },
    parts: function (q) { return MEP.aires.fraction(q.mode).par; },
    verifier: function (q, r) { // toute fraction égale est acceptée
      if (!r.num || !r.den) return r.num || r.den ? 'incomplet' : 'vide';
      const a = MEP.decimaux.lire(r.num), b = MEP.decimaux.lire(r.den), n = q.cases.length, d = exo.parts(q);
      if (a.code || b.code) return a.code === 'ecriture' || b.code === 'ecriture' ? 'ecriture' : 'zeros';
      if (b.valeur.egale(0)) return 'zero';
      return a.valeur.fois(d).egale(b.valeur.fois(n)) ? 'juste' : a.valeur.fois(n).egale(b.valeur.fois(d)) ? 'inverse' : 'faux';
    },
    solution: function (q) { return { num: String(q.cases.length), den: String(exo.parts(q)) }; },
    autresJustes: function (q) { return [2, 5].map(function (k) { return { num: String(k * q.cases.length), den: String(k * exo.parts(q)) }; }); },
    exemples: function (q) {
      const n = String(q.cases.length), d = String(exo.parts(q)), f = function (a, b) { return { num: a, den: b }; };
      return [[f('', ''), 'vide'], [f(n, ''), 'incomplet'], [f('1234', d), 'ecriture'], [f('012', d), 'zeros'], [f(n, '0'), 'zero'], [f(d, n), 'inverse'], [f(n, '1'), 'faux'], [f(n, '10'), 'faux']];
    },
    explication: function (q) {
      const n = q.cases.length, d = exo.parts(q), h = MEP.html;
      return h('span', {}, ['L’unité d’aire est partagée en ' + d + ' petits carreaux égaux. Un petit carreau est donc ' + (d === 2 ? 'un demi' : 'un quart') + ' de l’unité. La figure en compte ' + n + '. L’aire est ', MEP.fraction(String(n), String(d)), ' u.a.']);
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Exprime l’aire de cette figure sous la forme d’une fraction.'), p(['Aire : ', MEP.fraction(champ('num'), champ('den')), ' u.a.'])];
    },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), champs: { num: { max: 5, etiquette: 'Numérateur' }, den: { max: 5, etiquette: 'Dénominateur' } } },
    figure: function (q, zone) {
      const A = MEP.aires, d = A.quadriller(zone, Object.assign({ cases: q.cases, titre: 'Figure sur quadrillage et unité d’aire' }, A.fraction(q.mode)));
      return { corriger: function () { A.numeroter(d, q.cases); } };
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:420px' }), cases = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]];
      zone.append(A.p('Le dénominateur indique en combien de parts égales l’unité est partagée. Le numérateur indique combien de parts forment la figure.'), d);
      A.numeroter(A.quadriller(d, { colonnes: 7, lignes: 4, gauche: 0, cases: cases, titre: 'Figure de 5 petits carreaux' }), cases);
      zone.append(A.p(['Exemple : la figure compte 5 petits carreaux. S’il fallait 3 petits carreaux pour une unité d’aire, chaque carreau serait un tiers et l’aire serait ', MEP.fraction('5', '3'), ' u.a.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
