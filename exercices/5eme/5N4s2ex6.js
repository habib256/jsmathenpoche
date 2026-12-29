/*
 * 5N4s2ex6.js — « Localiser des produits dans des écritures littérales »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Écriture complète de chaque question : A, B, C sont des nombres ; l, m, n, o des lettres.
  const MODELES = ['A×l+B', 'A×l+B', 'A×l+B×m−C', 'l×m+A−B×n', 'A×l×m+n×o', 'A×(l+B)', 'A×(B−C×l)', 'A×(B×l+m×n−C)', '(A×l+B)×(l−C)', '(A×l−1)×(B+C×l)'];
  const espacer = function (t) { return t.replace(/[×+−=]/g, ' $& '); };

  const exo = {
    id: '5N4s2ex6',
    titre: 'Localiser des produits dans des écritures littérales',
    essais: 2,
    modules: ['champs'],
    remarques: { vide: 'Il faut placer le signe × dans l’expression !', change: 'L’expression a changé ! Garde-la comme au départ, et ajoute seulement des signes ×.' },
    // Pas de lettre x : dans le champ, elle se confondrait avec le signe ×.
    tirer: function (numero, alea) {
      const nombres = alea.parmi(3, Array.from({ length: 91 }, function (x, i) { return i + 2; })), lettres = alea.parmi(4, ['a', 'b', 'c', 'y', 'z']);
      const complet = 'E=' + MODELES[numero - 1].replace(/[A-C]/g, function (c) { return nombres['ABC'.indexOf(c)]; }).replace(/[l-o]/g, function (c) { return lettres['lmno'.indexOf(c)]; });
      return { complet: complet, donne: complet.replace(/×/g, '') };
    },
    verifier: function (q, reponse) {
      if (!reponse || reponse === q.donne) return 'vide';
      if (reponse === q.complet) return 'juste';
      return reponse.replace(/×/g, '') === q.donne ? 'faux' : 'change';
    },
    solution: function (q) { return q.complet; },
    explication: function (q) {
      const l = [[/\d×[a-z]/, 'entre un nombre et une lettre'], [/[a-z]×[a-z]/, 'entre deux lettres'], [/\d×\(/, 'entre un nombre et une parenthèse'], [/\)×\(/, 'entre deux parenthèses']]
        .filter(function (r) { return r[0].test(q.complet); }).map(function (r) { return r[1]; });
      return 'Ici, le signe × est sous-entendu ' + (l.length > 1 ? l.slice(0, -1).join(', ') + ' et ' : '') + l[l.length - 1] + ' : ' + espacer(q.complet).trim() + '.';
    },
    exemples: function (q) {
      const un = q.complet.replace('×', ''), i = q.donne.search(/[+−]/);
      return (un === q.donne ? [] : [[un, 'faux']]).concat([[q.donne, 'vide'], [q.complet.slice(0, -1), 'change'], [q.donne.slice(0, i) + '×' + q.donne.slice(i), 'faux']]);
    },
    consigne: function (q, champ) {
      const h = MEP.html, l = (q.donne.match(/[a-z]/g) || []).filter(function (c, i, t) { return t.indexOf(c) === i; }), mots = [];
      l.forEach(function (c, i) { mots.push(i ? i === l.length - 1 ? ' et ' : ', ' : '', h('em', {}, c)); });
      return [h('p', {}, 'Place dans cette expression le signe × entre les facteurs de chaque produit.'),
        h('p', {}, (l.length > 1 ? ['Les lettres '] : ['La lettre ']).concat(mots, l.length > 1 ? ' désignent des nombres quelconques.' : ' désigne un nombre quelconque.')),
        champ('reponse'), h('p', { 'class': 'mode' }, 'Touche l’endroit voulu, ou déplace le curseur avec ◄ et ►, puis appuie sur ×.')];
    },
    // Les signes de l'expression sont là pour la récrire si on l'a effacée.
    saisie: function (q) {
      const signes = q.donne.split('').filter(function (c, i, t) { return t.indexOf(c) === i; });
      return { type: 'champs', curseur: true, touches: ['×'].concat(signes), max: 30, etiquette: 'Expression à compléter', champs: { reponse: { classe: 'long', initial: q.donne } } };
    },
    aide: function (zone) {
      const h = MEP.html, em = function (t) { return t.split(/([tuv])/).map(function (s, i) { return i % 2 ? h('em', {}, s) : s; }); }, li = function (debut, t) { return h('li', {}, [debut].concat(em(t))); };
      zone.append(h('p', {}, 'Dans une écriture littérale, on peut ne pas écrire le signe × :'), h('ul', {}, [
        li('entre un nombre et une lettre : ', '15t = 15 × t'),
        li('entre deux lettres : ', 'tu = t × u et 4tu = 4 × t × u'),
        li('devant une parenthèse : ', '7(t + 2) = 7 × (t + 2)'),
        li('entre deux parenthèses : ', '(t + 1)(u − 4) = (t + 1) × (u − 4)')
      ]), h('p', {}, 'Un nombre comme 15 n’est pas un produit : on ne met rien entre 1 et 5.'),
      h('p', {}, ['Exemple : '].concat(em('9t + uv − 6 = 9 × t + u × v − 6.'))));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
