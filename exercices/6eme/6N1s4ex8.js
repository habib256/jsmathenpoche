/*
 * 6N1s4ex8.js — « Intercaler un décimal »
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
    id: '6N1s4ex8',
    titre: 'Intercaler un décimal',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) {
      const c = function () { return alea.entier(1, 9); }, x = c();
      let A = Number(MEP.decimaux.tirer('mc', alea));
      const deux = function (ecart) { let a, b; do { a = c(); b = c(); } while (b - a < ecart); return [a, b]; };
      const l = [ // [borne, borne, réponse proposée]
        function () { return [A, A + 1, A + ',' + x]; },
        function () { const d = deux(1); A = A || c(); return [A + ',' + d[1], A + 1 + ',' + d[0], A + 1]; },
        function () { const d = deux(2); return [A + ',' + d[0], A + ',' + d[1], A + ',' + (d[0] + 1 + Math.floor((d[1] - d[0] - 1) / 2))]; },
        function () { const a = alea.entier(1, 8); return [A + ',' + a, A + ',' + (a + 1), A + ',' + a + x]; },
        function () { return [A, A + ',1', A + ',0' + x]; },
        function () { return [A + ',9', A + 1, A + ',9' + x]; },
        function () { const d = deux(1); return [A + ',' + x, A + ',' + x + d[1], A + ',' + x + d[0]]; },
        function () { const a = alea.entier(0, 8); return [A + ',' + a + '9', A + ',' + (a + 1), A + ',' + a + '9' + x]; },
        function () { const a = c(); return [A + ',' + a, A + ',' + a + '1', A + ',' + a + '0' + x]; },
        function () { const a = c(), b = alea.entier(2, 9); return [A + ',' + a, A + ',' + a + '0' + b, A + ',' + a + '0' + (b - 1)]; }
      ][numero - 1]();
      return { n1: String(l[0]), n2: String(l[1]), proposee: String(l[2]) };
    },
    convient: function (q, n) { return n.compare(q.n1) > 0 && n.compare(q.n2) < 0; },
    verifier: function (q, reponse) {
      const lu = MEP.decimaux.lire(reponse);
      return lu.code || (exo.convient(q, lu.valeur) ? 'juste' : 'faux');
    },
    solution: function (q) { return MEP.saisi(q.proposee); },
    explication: function (q) {
      const D = MEP.decimaux, a = MEP.nb(q.n1), b = MEP.nb(q.n2), s = MEP.nb(q.proposee), d = Math.max(a.decimales, b.decimales, s.decimales);
      return (d ? 'Avec autant de chiffres après la virgule : ' : '') + [a, s, b].map(function (n) { return n.texte(d); }).join(' < ') + '. Il y a d’autres réponses justes.';
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Complète avec un nombre décimal qui convient.'), h('p', {}, [q.n1 + ' < ', champ('reponse'), ' < ' + q.n2])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12 },
    // Les réponses que le test fabrique en changeant un chiffre et qui sont dans l'intervalle.
    autresJustes: function (q) {
      const p = exo.solution(q), a = MEP.nb(q.n1), b = MEP.nb(q.n2), l = [];
      for (let k = 0; k < 10; k++) l.push(p.replace(/\d$/, String(k)));
      return l.concat(p + '7').filter(function (t) { const n = MEP.nb(t); return n.moins(a).signe() > 0 && b.moins(n).signe() > 0; });
    },
    exemples: function (q) {
      return MEP.decimaux.malEcrits(q.proposee).concat([[q.n1, 'faux'], [q.n2, 'faux'], [MEP.saisi(MEP.nb(q.n2).plus('0,001')), 'faux'], [MEP.saisi(MEP.nb(q.n1).plus(MEP.nb(q.n2).moins(q.n1).fois('0,5'))), 'juste']]);
    },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple : trouver un nombre entre ', h('strong', {}, '120,6'), ' et ', h('strong', {}, '120,7'), '.']), h('ol', {}, [
        'On ajoute des zéros à droite de la partie décimale : cela ne change pas les nombres. 120,6 = 120,60 et 120,7 = 120,70.',
        'Entre 120,60 et 120,70, il y a 120,61 ; 120,62 ; 120,63… jusqu’à 120,69.',
        'N’importe lequel convient. On peut même en trouver d’autres, avec plus de chiffres : 120,605.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['Par exemple : ', h('strong', {}, '120,6 < 120,64 < 120,7'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
