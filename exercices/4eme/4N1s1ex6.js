/*
 * 4N1s1ex6.js — « Calculs (synthèse) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Parenthèses : signe placé devant, puis termes [signe, plus petite valeur, plus grande valeur]. La première parenthèse n'est écrite que si « ouverte » le dit.
  const PLANS = [
    { groupes: [['+', ['+', 2, 7], ['-', 8, 13]], ['+', ['-', 2, 7], ['+', 9, 14]], ['-', ['+', 3, 8], ['-', 10, 15]]] },
    { groupes: [['+', ['+', 2, 7], ['-', 8, 13]], ['-', ['-', 2, 7], ['+', 9, 14]], ['+', ['+', 4, 9], ['-', 10, 15]]] },
    { groupes: [['+', ['-', 5, 10], ['-', 6, 11]], ['-', ['-', 2, 7], ['+', 9, 14]], ['-', ['+', 4, 9], ['-', 10, 15]]] },
    { ouverte: true, groupes: [['-', ['+', 5, 10], ['-', 12, 17]], ['-', ['-', 2, 7], ['+', 9, 14]], ['-', ['+', 4, 9], ['-', 10, 15]]] },
    { ouverte: true, groupes: [['-', ['-', 15, 20], ['+', 8, 14], ['-', 3, 5]], ['-', ['-', 12, 17], ['+', 9, 11]], ['-', ['+', 14, 19], ['+', 20, 25]]] }
  ];
  const NOMS = ['p1', 'p2', 'p3'];

  const exo = {
    id: '4N1s1ex6',
    titre: 'Calculs (synthèse)',
    essais: 2,
    modules: ['champs', 'nombres', 'syntaxe', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: {
      vide: 'Il faut écrire une réponse !', ecriture: 'Un nombre ou une somme est mal écrit !', zeros: 'Supprime les zéros inutiles !',
      incomplet: function (q, r) { const n = Object.keys(r).filter(function (c) { return !r[c]; }).length; return 'Il manque ' + ['', 'une réponse', 'deux réponses', 'trois réponses', 'quatre réponses'][n] + ' ! Il faut tout compléter !'; }
    },
    messages: { faux: 'Faux !', e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', e3: 'Faux ! Trois erreurs !', e4: 'Faux ! Quatre erreurs !', e5: 'Faux ! Cinq erreurs !', ordre: 'Faux ! Ne change pas l’ordre des termes dans la somme !' },
    tirer: function (numero, alea) {
      const p = PLANS[(numero - 1) % 5];
      return { etapes: numero < 6, nom: 'ABCDEFGHJK'[numero - 1], ouverte: !!p.ouverte, signes: p.groupes.map(function (g) { return g[0]; }), groupes: p.groupes.map(function (g) {
        return g.slice(1).map(function (t) { const n = alea.entier(t[1], t[2]); return t[0] === '-' ? -n : n; });
      }) };
    },
    valeurs: function (q) { return q.groupes.map(function (g) { return g.reduce(function (s, n) { return s + n; }, 0); }); },
    termes: function (q) { return exo.valeurs(q).map(function (v, i) { return q.signes[i] === '-' ? -v : v; }); },
    total: function (q) { return exo.termes(q).reduce(function (s, n) { return s + n; }, 0); },
    lus: function (r) {
      const S = MEP.sommesRelatifs, lu = S.lireTout(r, NOMS.concat('resultat')), somme = S.lireSomme(r.somme), codes = [lu.code, somme.code];
      const code = codes[0] === 'vide' && codes[1] === 'vide' ? 'vide' : codes.some(function (c) { return c === 'vide' || c === 'incomplet'; }) ? 'incomplet' : codes.indexOf('ecriture') >= 0 ? 'ecriture' : codes.indexOf('zeros') >= 0 ? 'zeros' : '';
      return { code: code, valeurs: lu.valeurs, somme: somme.nombres };
    },
    memeListe: function (a, b) { return a.length === b.length && a.every(function (n, i) { return MEP.nb(n).egale(b[i]); }); },
    fautes: function (q, r) {
      if (!q.etapes) return ['reponse'];
      const lu = exo.lus(r), v = exo.valeurs(q), f = NOMS.filter(function (n, i) { return !lu.valeurs[n].egale(v[i]); });
      if (!exo.memeListe(lu.somme, exo.termes(q))) f.push('somme');
      return f.concat(lu.valeurs.resultat.egale(exo.total(q)) ? [] : ['resultat']);
    },
    verifier: function (q, r) {
      if (!q.etapes) { const un = MEP.sommesRelatifs.lire(r); return un.code || (un.valeur.egale(exo.total(q)) ? 'juste' : 'faux'); }
      const lu = exo.lus(r);
      if (lu.code) return lu.code;
      const f = exo.fautes(q, r), trier = function (l) { return l.map(function (n) { return Number(MEP.nb(n).texte(0, false).replace('−', '-')); }).sort(function (a, b) { return a - b; }); };
      return f.length === 1 && f[0] === 'somme' && exo.memeListe(trier(lu.somme), trier(exo.termes(q))) ? 'ordre' : MEP.sommesRelatifs.compter(f.length);
    },
    solution: function (q) {
      if (!q.etapes) return MEP.saisi(exo.total(q));
      const v = exo.valeurs(q).map(MEP.saisi);
      return { p1: v[0], p2: v[1], p3: v[2], somme: MEP.ecrireSomme(exo.termes(q)).replace(/\s/g, ''), resultat: MEP.saisi(exo.total(q)) };
    },
    explication: function (q) {
      const h = MEP.html, S = MEP.sommesRelatifs, v = exo.valeurs(q);
      return [h('p', {}, 'Dans les parenthèses : ' + q.groupes.map(function (g, i) { return MEP.ecrireSomme(g) + ' = ' + MEP.nb(v[i]).texte(); }).join(' ; ') + '.'),
        h('p', {}, 'On simplifie ' + v.map(function (n, i) { return (i || q.signes[0] === '-' ? (q.signes[i] === '-' ? ' − ' : ' + ') : '') + S.affiche(n); }).join('').trim() + ' : ' + MEP.ecrireSomme(exo.termes(q)) + ' = ' + MEP.nb(exo.total(q)).texte() + '.')];
    },
    consigne: function (q, champ) {
      const S = MEP.sommesRelatifs, h = MEP.html;
      const devant = function (i) { return i ? q.signes[i] === '-' ? ' − ' : ' + ' : q.signes[0] === '-' ? '−' : ''; };
      const calcul = q.groupes.map(function (g, i) { const t = MEP.ecrireSomme(g); return devant(i) + (i || q.ouverte ? '(' + t + ')' : t); }).join('');
      if (!q.etapes) return [h('p', {}, 'Calcule (utilise un brouillon).')].concat(S.lignes([[q.nom, calcul], [q.nom, [champ('reponse')]]]));
      return [h('p', {}, 'Complète les calculs. À la troisième ligne, écris une somme simplifiée, sans parenthèses et sans changer l’ordre des termes.')].concat(S.lignes([[q.nom, calcul],
        [q.nom, NOMS.map(function (n, i) { return S.bloc([devant(i) + '( ', S.etroit(champ(n)), ' )']); })], [q.nom, [S.etroit(champ('somme'), 200)]], [q.nom, [champ('resultat')]]]));
    },
    saisie: function (q) { return { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 5, champs: !q.etapes ? { reponse: { etiquette: 'Résultat' } } : {
      p1: { etiquette: 'Valeur de la première parenthèse' }, p2: { etiquette: 'Valeur de la deuxième parenthèse' }, p3: { etiquette: 'Valeur de la troisième parenthèse' }, somme: { max: 14, etiquette: 'Somme simplifiée' }, resultat: { etiquette: 'Résultat' } } }; },
    exemples: function (q) {
      if (!q.etapes) { const n = exo.total(q); return [['−−3', 'ecriture'], ['012', 'zeros'], [MEP.saisi(n + 2), 'faux']].concat(n > 0 ? [['+' + n, 'juste']] : []); }
      const s = exo.solution(q), t = exo.termes(q), change = function (o) { return Object.assign({}, s, o); }, noms = ['p1', 'p2', 'p3', 'resultat', 'somme'];
      const e = noms.map(function (n, i) { const o = {}; noms.slice(0, i + 1).forEach(function (m) { o[m] = m === 'somme' ? '98+1' : '99'; }); return [change(o), 'e' + (i + 1)]; });
      if (t[0] !== t[2]) e.push([change({ somme: MEP.ecrireSomme([t[2], t[1], t[0]]).replace(/\s/g, '') }), 'ordre']);
      if (t[0] > 0) e.push([change({ somme: '+' + s.somme }), 'juste']);
      return e.concat([[change({ somme: '' }), 'incomplet'], [change({ somme: '5−−3' }), 'ecriture'], [change({ somme: s.somme + '+' }), 'ecriture'], [change({ p1: '−012' }), 'zeros']]);
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Exemple : A = 3 − 20 + (−30 + 25) − (1 − 40)'), h('ol', {}, [
        l('Les parenthèses sont prioritaires : on calcule d’abord les sommes qu’elles contiennent. 3 − 20 = −17 ; −30 + 25 = −5 ; 1 − 40 = −39. A = (−17) + (−5) − (−39).'),
        l('On simplifie sans changer l’ordre des termes. « − » suivi de « − » donne « + » ; « − » suivi de « + », ou « + » suivi de « − », donne « − ». A = −17 − 5 + 39.'),
        l('On calcule cette somme : A = 39 − 22 = 17.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
