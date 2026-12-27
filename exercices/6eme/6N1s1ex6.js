/*
 * 6N1s1ex6.js — « Décomposition d’un entier »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Lit la décomposition de l'élève -> { code } ou { termes: [[chiffre, rang], ...] }
  function analyser(texte) {
    const t = texte.trim(), P = MEP.numeration.PUISSANCES;
    if (!t) return { code: 'vide' };
    const morceaux = t.split('+').map(function (m) { return m.trim(); }), termes = [];
    let parentheses = false, espaces = false;
    for (let i = 0; i < morceaux.length; i++) {
      let m = morceaux[i];
      const entoure = /^\(.*\)$/.test(m);
      if (entoure) m = m.slice(1, -1).trim();
      if (/[()]/.test(m)) return { code: 'ecriture' };
      const f = m.split('×').map(function (x) { return x.trim(); });
      if (f.length > 2 || !/^\d$/.test(f[0])) {
        if (f.length === 2 && /^\d$/.test(f[1])) f.reverse(); // (1 000×3) : l'original accepte seulement chiffre×puissance
        else return { code: 'ecriture' };
        return { code: 'sens' };
      }
      const colle = (f[1] || '1').replace(/ /g, ''), rang = P.map(function (p) { return p.replace(/ /g, ''); }).indexOf(colle);
      if (rang < 0) return { code: 'ecriture' };
      if (f.length === 2 && f[1] !== P[rang]) espaces = true;
      if (f.length === 2 && !entoure && morceaux.length > 1) parentheses = true;
      termes.push([Number(f[0]), rang]);
    }
    if (parentheses) return { code: 'parentheses' };
    if (espaces) return { code: 'espaces' };
    for (let i = 1; i < termes.length; i++) if (termes[i][1] > termes[i - 1][1]) return { code: 'ordre' };
    return { termes: termes };
  }

  const exo = {
    id: '6N1s1ex6',
    titre: 'Décomposition d’un entier',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration'],
    outils: ['tableau'],
    remarques: {
      vide: 'Il faut écrire une réponse !',
      parentheses: 'Il faut placer les produits entre parenthèses ! Relis les consignes.',
      ecriture: 'Je ne comprends pas ta décomposition ! Relis les consignes.',
      sens: 'Écris le chiffre d’abord : 3×100, et non 100×3.',
      espaces: 'Attention aux espaces dans 1 000, 10 000…',
      ordre: 'Commence par le plus grand rang ! Relis les consignes.'
    },
    messages: { faux: 'Faux ! Ta décomposition ne donne pas ce nombre.' },
    tirer: function (numero, alea) { return { chiffres: MEP.numeration.tirerDecomposable(numero, alea) }; },
    verifier: function (q, reponse) {
      const a = analyser(reponse);
      if (a.code) return a.code;
      const utiles = a.termes.filter(function (t) { return t[0]; }); // (0×10) est accepté, comme dans l'original
      const attendus = q.chiffres.map(function (c, i) { return [c, i]; }).filter(function (t) { return t[0]; }).reverse();
      return JSON.stringify(utiles) === JSON.stringify(attendus) ? 'juste' : 'faux';
    },
    solution: function (q) { return MEP.numeration.decomposer(q.chiffres); },
    explication: function (q) { return 'On écrit un produit par chiffre différent de zéro, du plus grand rang au plus petit.'; },
    consigne: function (q) { return 'Le nombre ' + MEP.nb(MEP.numeration.coller(q.chiffres)).texte() + ' se décompose de la façon suivante : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat('×', '+', '(', ')', ' '), max: 90, curseur: true, champs: { reponse: { classe: 'long' } } },
    exemples: function (q) {
      const s = exo.solution(q), e = [[s.replace(/\d/, function (c) { return c % 9 + 1; }), 'faux'], ['12×100', 'ecriture'], ['(1×10', 'ecriture'], ['100×3', 'sens'], [s + ' + ', 'ecriture']];
      if (s.indexOf('(') >= 0) e.push([s.replace('(', '').replace(')', ''), 'parentheses']);
      if (/1 000/.test(s)) e.push([s.replace(/(\d) (?=000)/g, '$1'), 'espaces']);
      if (/ \+ /.test(s)) e.push([s.split(' + ').reverse().join(' + '), 'ordre'], [s.replace(/ \+ .*/, ''), s.replace(/ \+ .*/, '') === s ? 'juste' : 'faux']);
      return e;
    },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['La décomposition de ', h('strong', {}, MEP.nb(7305).texte()), ' s’écrit : ', h('strong', {}, '(7×1 000) + (3×100) + 5')]),
        h('ul', {}, ['un produit entre parenthèses pour chaque chiffre différent de zéro ;', 'le chiffre d’abord, puis 10, 100, 1 000… ;', 'du plus grand rang au plus petit ;',
          'le chiffre des unités seul, sans parenthèses ;', 's’il n’y a qu’un seul produit, les parenthèses sont inutiles : 4 000 = 4×1 000.'].map(function (t) { return h('li', {}, t); })));
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Cherche le rang de chaque chiffre : unités, dizaines, centaines, unités de mille…'),
        h('p', {}, ['Exemple avec ', h('strong', {}, MEP.nb(20460).texte()), ' :']),
        h('ul', {}, ['2 est le chiffre des dizaines de mille : (2×10 000)', '0 est le chiffre des unités de mille : on n’écrit rien', '4 est le chiffre des centaines : (4×100)', '6 est le chiffre des dizaines : (6×10)']
          .map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'On obtient (2×10 000) + (4×100) + (6×10).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
