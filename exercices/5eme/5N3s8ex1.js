/*
 * 5N3s8ex1.js — « Substituer un relatif à une variable »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Deux expressions possibles par question, et bornes des nombres.
  const PLANS = [[['a+b+c', 'a+b-c'], [[1, 6], [1, 9], [1, 6]]], [['a-b+c', '-a+b+c'], [[10, 12], [4, 12], [10, 15]]], [['a-b-c', '-a+b-c'], [[10, 18], [10, 18], [10, 18]]],
    [['-a-b+c', '-a-b-c'], [[20, 28], [20, 28], [20, 28]]], [['b-c+a', 'b-a-c'], [[20, 28], [20, 28], [20, 28]]]];

  const exo = {
    id: '5N3s8ex1',
    titre: 'Substituer un relatif à une variable',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'syntaxe', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire toutes les réponses !', ecriture: 'Un nombre ou la somme est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', ordre: 'Faux ! Garde les termes dans l’ordre de l’expression !' },
    tirer: function (numero, alea) {
      const p = PLANS[numero - 1], v = {};
      p[1].forEach(function (b, i) { v['abc'[i]] = alea.entier(b[0], b[1]) * alea.un([1, -1]); });
      return { nom: 'ABCDE'[numero - 1], expression: alea.un(p[0]), a: v.a, b: v.b, c: v.c };
    },
    morceaux: function (q) { return q.expression.match(/[-+]?[abc]/g).map(function (m) { return { moins: m[0] === '-', lettre: m.slice(-1), valeur: q[m.slice(-1)] }; }); },
    termes: function (q) { return exo.morceaux(q).map(function (m) { return m.moins ? -m.valeur : m.valeur; }); },
    total: function (q) { return exo.termes(q).reduce(function (s, n) { return s + n; }, 0); },
    lus: function (r) {
      const S = MEP.sommesRelatifs, somme = S.lireSomme(r.somme), res = S.lire(r.resultat), codes = [somme.code, res.code];
      return { code: codes[0] === 'vide' && codes[1] === 'vide' ? 'vide' : codes.indexOf('vide') >= 0 ? 'incomplet' : codes.indexOf('ecriture') >= 0 ? 'ecriture' : codes[0] || codes[1], somme: somme.nombres, resultat: res.valeur };
    },
    memeListe: function (a, b) { return a.length === b.length && a.every(function (n, i) { return MEP.nb(n).egale(b[i]); }); },
    fautes: function (q, r) { const lu = exo.lus(r); return (exo.memeListe(lu.somme, exo.termes(q)) ? [] : ['somme']).concat(lu.resultat.egale(exo.total(q)) ? [] : ['resultat']); },
    verifier: function (q, r) {
      const lu = exo.lus(r);
      if (lu.code) return lu.code;
      const f = exo.fautes(q, r), reste = exo.termes(q);
      lu.somme.forEach(function (n) { const i = reste.findIndex(function (x) { return n.egale(x); }); if (i >= 0) reste.splice(i, 1); });
      return f.length === 1 && f[0] === 'somme' && !reste.length && lu.somme.length === 3 ? 'ordre' : MEP.sommesRelatifs.compter(f.length);
    },
    solution: function (q) { return { somme: MEP.ecrireSomme(exo.termes(q)).replace(/\s/g, ''), resultat: MEP.saisi(exo.total(q)) }; },
    explication: function (q) {
      const S = MEP.sommesRelatifs;
      const avec = exo.morceaux(q).map(function (m, i) { return (i ? m.moins ? ' − ' : ' + ' : m.moins ? '−' : '') + S.affiche(m.valeur); }).join('');
      return q.nom + ' = ' + avec + ' = ' + MEP.ecrireSomme(exo.termes(q)) + ' = ' + MEP.nb(exo.total(q)).texte();
    },
    consigne: function (q, champ) {
      const h = MEP.html, S = MEP.sommesRelatifs, v = function (l) { return S.bloc(l + ' = ' + MEP.ecrireRelatif(q[l], { plus: true })); };
      return [h('p', {}, 'Remplace a, b et c par leurs valeurs, écris la somme simplifiée sans changer l’ordre des termes, puis calcule.'), h('p', {}, [v('a'), ' ; ', v('b'), ' ; ', v('c')])]
        .concat(S.lignes([[q.nom, q.expression.replace(/([abc])([-+])/g, '$1 $2 ').replace(/-/g, '−')], [q.nom, [S.etroit(champ('somme'), 200)]], [q.nom, [champ('resultat')]]]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 5, champs: { somme: { max: 14, etiquette: 'Somme simplifiée' }, resultat: { etiquette: 'Résultat' } } },
    exemples: function (q) {
      const s = exo.solution(q), t = exo.termes(q), e = [[{ somme: '98+1', resultat: s.resultat }, 'e1'], [{ somme: s.somme, resultat: '99' }, 'e1'], [{ somme: '98+1', resultat: '99' }, 'e2'], [{ somme: s.somme, resultat: '' }, 'incomplet'], [{ somme: '5−−3', resultat: s.resultat }, 'ecriture'], [{ somme: s.somme, resultat: '012' }, 'zeros']];
      if (t[0] !== t[2]) e.push([{ somme: MEP.ecrireSomme([t[2], t[1], t[0]]).replace(/\s/g, ''), resultat: s.resultat }, 'ordre']);
      if (t[0] > 0) e.push([{ somme: '+' + s.somme, resultat: s.resultat }, 'juste']);
      return e;
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Exemple : calculer A = −c − b + a pour a = −6, b = +11 et c = −3.'), h('ol', {}, [
        l('On remplace chaque lettre par son nombre, écrit entre parenthèses : A = −(−3) − (+11) + (−6).'),
        l('On simplifie. « − » suivi de « − » donne « + » ; « − » suivi de « + », ou « + » suivi de « − », donne « − ». A = 3 − 11 − 6.'),
        l('On calcule : 3 − 17 = −14, donc A = −14.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
