/*
 * 4N5ecriture.js — équations et inéquations : écriture des formules et lecture des entiers relatifs (4N5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// MEP.eq.m('Si $x + 3 < 5$, alors…') -> liste de textes et de nœuds. Entre deux $ : une formule.
//   Dans une formule, une lettre minuscule seule est en italique et {3x/3} est une fraction.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const BLANC = String.fromCharCode(160);

  const lettres = function (t) { // « 3x + 2 » -> ['3', <i>x</i>, ' + 2'] ; cos et cm restent droits
    return t.replace(/ ([+−×÷=<>≤≥]) /g, ' $1' + BLANC).split(/(cos|cm|[a-z])/).map(function (x, i) { return i % 2 && x.length === 1 ? MEP.html('i', {}, x) : x; })
      .filter(function (x) { return x !== ''; });
  };
  const E = MEP.eq = {
    BLANC: BLANC,
    s: function (n) { return n < 0 ? '−' + -n : String(n || 0); }, // entier relatif : −3
    p: function (n) { return n < 0 ? '(−' + -n + ')' : String(n || 0); }, // entre parenthèses s'il est négatif
    op: function (n) { return n < 0 ? '− ' + -n : '+ ' + n; }, // « + 3 » ou « − 3 »
    lettre: function (alea) { return alea.un(['a', 'b', 'c', 'x', 'y', 'z']); },
    formule: function (t) { // une formule courte ne se coupe pas en fin de ligne
      const contenu = [];
      t.split(/\{([^{}]*)\/([^{}]*)\}/).forEach(function (x, i, l) {
        if (i % 3 === 0) contenu.push.apply(contenu, lettres(x));
        else if (i % 3 === 1) contenu.push(MEP.fraction(lettres(x), lettres(l[i + 1])));
      });
      return MEP.html('span', t.length < 26 ? { style: 'white-space:nowrap' } : {}, contenu);
    },
    m: function (t) { return t.split('$').map(function (x, i) { return i % 2 ? E.formule(x) : MEP.typographie(x.replace(/ (?=€|cm)/g, BLANC)); }).filter(function (x) { return x !== ''; }); },
    // Paragraphe ; {nom} hors formule devient le champ.
    para: function (t, champ, classe) {
      const l = [];
      t.split(/(\$[^$]*\$)/).forEach(function (x, i) {
        if (i % 2) l.push(E.formule(x.slice(1, -1)));
        else x.split(/\{(\w+)\}/).forEach(function (y, j) { if (j % 2) l.push(champ(y)); else if (y) l.push(y.replace(/ (?=€|cm)/g, BLANC)); });
      });
      return MEP.html('p', classe ? { 'class': classe } : {}, l);
    },
    blocs: function (l) { return l.map(function (t) { return MEP.html('span', { style: 'display:block;margin-top:4px' }, E.m(t)); }); },
    liste: function (l, ordre) { return MEP.html(ordre ? 'ol' : 'ul', {}, l.map(function (t) { return MEP.html('li', {}, E.m(t)); })); },
    libelle: function (t) { return MEP.html('span', {}, E.m(t)); }, // pour une proposition
    entier: function (r) { return /^−?\d+$/.test(r) ? Number(r.replace('−', '-')) + 0 : null; }, // null si ce n'est pas un entier bien écrit
    TOUCHES: '1234567890'.split('').concat('−'),
    // Signe de comparaison à choisir : =, < ou >.
    signes: { type: 'choix', colonnes: 3, choix: [['<', '<'], ['=', '='], ['>', '>']] },
    symetrique: function (signe) { return signe === '<' ? '>' : signe === '>' ? '<' : signe; }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
