/*
 * 5N3s5ex6.js — « Transformer la soustraction en addition »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Signes des deux nombres, question par question.
  const FORMES = ['+-', '-+', '--', '+-', '-+', '+-', '-+', '--', '-+', '++'];

  const exo = {
    id: '5N3s5ex6',
    titre: 'Transformer la soustraction en addition',
    essais: 1,
    modules: ['champs', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire les trois signes !' },
    messages: {
      faux: 'Faux !', operation: 'Il faut écrire une addition !', premier: 'Le premier terme ne change pas !',
      oppose: 'Il faut ajouter l’opposé du second nombre !'
    },
    preparer: function (alea) {
      const suite = function (debut) { const l = []; for (let i = 1; i <= 25; i++) l.push(debut + i); return alea.parmi(10, l); };
      // Jamais deux nombres de même distance à zéro : (+47) − (+47) serait aussi égal à (−47) + (+47).
      const a = suite(30);
      let b;
      do b = suite(40); while (a.some(function (n, i) { return n === b[i]; }));
      return { a: a, b: b };
    },
    tirer: function (numero, alea, partie) {
      const f = FORMES[numero - 1], a = partie.serie.a[numero - 1], b = partie.serie.b[numero - 1];
      return { a: f[0] === '-' ? -a : a, b: f[1] === '-' ? -b : b, trois: numero > 5 };
    },
    solution: function (q) {
      const s = { second: q.b < 0 ? '+' : '−' };
      return q.trois ? { premier: q.a < 0 ? '−' : '+', operation: '+', second: s.second } : s;
    },
    verifier: function (q, r) {
      const s = exo.solution(q), noms = Object.keys(s), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const faux = noms.filter(function (n) { return r[n] !== s[n]; });
      // La soustraction recopiée telle quelle est une égalité vraie, mais pas une addition : le message doit le dire.
      return !faux.length ? 'juste' : q.trois && r.operation === '−' && r.premier === s.premier ? 'operation' : faux.length > 1 ? 'faux' : faux[0] === 'second' ? 'oppose' : faux[0];
    },
    fautes: function (q, r) { const s = exo.solution(q); return Object.keys(s).filter(function (n) { return r[n] !== s[n]; }); },
    explication: function (q) {
      const R = MEP.sommesRelatifs.relatif;
      return [MEP.html('p', {}, 'Soustraire un nombre, c’est ajouter son opposé. L’opposé de ' + R(q.b) + ' est ' + R(-q.b) + '.'),
        MEP.html('p', {}, R(q.a) + ' − ' + R(q.b) + ' = ' + R(q.a) + ' + ' + R(-q.b))];
    },
    consigne: function (q, champ) {
      const h = MEP.html, R = MEP.sommesRelatifs.relatif, a = Math.abs(q.a), b = Math.abs(q.b), depart = R(q.a) + ' − ' + R(q.b) + ' = ';
      const bloc = function (contenu) { const s = h('span', {}, contenu); s.style.whiteSpace = 'nowrap'; return s; };
      return [h('p', {}, 'Complète avec les bons signes pour transformer la soustraction en addition.'),
        h('p', { 'class': 'bilan' }, q.trois
          ? [depart, bloc(['( ', champ('premier'), ' ' + a + ' )']), ' ', champ('operation'), ' ', bloc(['( ', champ('second'), ' ' + b + ' )'])]
          : [depart + R(q.a) + ' + ', bloc(['( ', champ('second'), ' ' + b + ' )'])])];
    },
    saisie: { type: 'champs', touches: ['+', '−'], max: 1, classe: 'chiffre', avance: true, champs: function (q) {
      const c = {};
      if (q.trois) { c.premier = { etiquette: 'Signe du premier nombre' }; c.operation = { etiquette: 'Signe de l’opération' }; }
      c.second = { etiquette: 'Signe du second nombre' };
      return c;
    } },
    exemples: function (q) {
      const s = exo.solution(q), envers = { '+': '−', '−': '+' }, change = function (noms) { const r = Object.assign({}, s); noms.forEach(function (n) { r[n] = envers[r[n]]; }); return r; };
      const e = [[change(['second']), 'oppose']];
      if (q.trois) e.push([change(['premier']), 'premier'], [change(['operation']), 'operation'], [change(['operation', 'second']), 'operation'], [change(['premier', 'second']), 'faux'], [Object.assign({}, s, { operation: '' }), 'incomplet']);
      return e;
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, h('strong', {}, 'Soustraire un nombre revient à ajouter son opposé.')),
        h('ul', {}, [l('(+8) − (−3) = (+8) + (+3), car −3 a pour opposé +3.'), l('(−8) − (+5) = (−8) + (−5), car +5 a pour opposé −5.')]),
        h('p', {}, 'Dans tous les cas, le premier nombre n’est pas modifié.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
