/*
 * 4N5s1ex3.js — « Solutions d’une équation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Membre de gauche (ax ± b)(cx ± d), membre de droite ex² ± fx ± g : signes de b, d, f, g à chaque question.
  const SIGNES = [[1, 1, 1, 1], [-1, 1, -1, -1], [1, -1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]];

  const exo = {
    id: '4N5s1ex3',
    titre: 'Solutions d’une équation',
    questions: 5,
    essais: 1,
    modules: ['champs', 'choix', 'exercices/communs/4N5ecriture'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Réponse incomplète !', ecriture: 'Un des nombres est mal écrit !' },
    messages: { faux: 'Faux !', conclusion: 'Tes calculs sont justes, mais pas ta conclusion !' },
    tirer: function (numero, alea) {
      const s = SIGNES[numero - 1], c = function () { return alea.entier(2, 9); };
      let q, v, ecart;
      do { // les deux membres sont égaux, ou n'ont qu'une unité d'écart ; toujours égaux à la question 3
        q = { a: c(), b: s[0] * c(), c: c(), d: s[1] * c(), e: c(), f: s[2] * c(), g: s[3] * c(), n: alea.entier(-5, 5) };
        v = exo.valeurs(q);
        ecart = Math.abs(v[0] - v[1]);
      } while (ecart > (numero === 3 ? 0 : 1));
      q.x = MEP.eq.lettre(alea);
      q.ordre = alea.melange(['oui', 'non']);
      return q;
    },
    valeurs: function (q) { return [(q.a * q.n + q.b) * (q.c * q.n + q.d) + 0, q.e * q.n * q.n + q.f * q.n + q.g]; },
    verifier: function (q, r) {
      const E = MEP.eq, v = exo.valeurs(q), donnees = [r.gauche, r.droite, r.conclusion].filter(function (t) { return t; }).length;
      if (donnees < 3) return donnees ? 'incomplet' : 'vide';
      const g = E.entier(r.gauche), d = E.entier(r.droite);
      if (g === null || d === null) return 'ecriture';
      if (g !== v[0] || d !== v[1]) return 'faux';
      return r.conclusion === (g === d ? 'oui' : 'non') ? 'juste' : 'conclusion';
    },
    solution: function (q) { const v = exo.valeurs(q); return { gauche: MEP.eq.s(v[0]), droite: MEP.eq.s(v[1]), conclusion: v[0] === v[1] ? 'oui' : 'non' }; },
    explication: function (q) {
      const E = MEP.eq, n = E.p(q.n), v = exo.valeurs(q);
      return E.blocs([
        'À gauche : $(' + q.a + ' × ' + n + ' ' + E.op(q.b) + ')(' + q.c + ' × ' + n + ' ' + E.op(q.d) + ')$ $= ' + E.p(q.a * q.n + q.b) + ' × ' + E.p(q.c * q.n + q.d) + '$ $= ' + E.s(v[0]) + '$.',
        'À droite : $' + q.e + ' × ' + n + '² ' + E.op(q.f) + ' × ' + n + ' ' + E.op(q.g) + '$ $= ' + q.e * q.n * q.n + ' ' + E.op(q.f * q.n) + ' ' + E.op(q.g) + '$ $= ' + E.s(v[1]) + '$.'
      ]);
    },
    consigne: function (q, champ) {
      const E = MEP.eq, x = '$' + q.x + ' = ' + E.s(q.n) + '$', t = function (k) { return E.op(k) + q.x; };
      const eq = '$(' + q.a + q.x + ' ' + E.op(q.b) + ')(' + q.c + q.x + ' ' + E.op(q.d) + ') = ' + q.e + q.x + '² ' + t(q.f) + ' ' + E.op(q.g) + '$';
      return [E.para('Le nombre $' + E.s(q.n) + '$ est-il solution de l’équation :'), E.para(eq, null, 'bilan'),
        E.para('Calcule la valeur des deux membres pour ' + x + ', puis choisis la bonne proposition.'),
        E.para('Pour ' + x + ', le membre de gauche vaut {gauche}', champ), E.para('et celui de droite vaut {droite} . Donc :', champ)];
    },
    saisie: [{ type: 'champs', touches: '1234567890−'.split(''), max: 5, champs: { gauche: { etiquette: 'Membre de gauche' }, droite: { etiquette: 'Membre de droite' } } },
      { type: 'choix', groupes: { conclusion: { etiquette: 'Conclusion', choix: function (q) {
        const n = MEP.eq.s(q.n), pour = ' la même valeur pour $' + q.x + ' = ' + n + '$, et $' + n + '$ ';
        const l = { oui: 'Les deux membres prennent' + pour + 'est solution de l’équation.', non: 'Les deux membres ne prennent pas' + pour + 'n’est pas solution de l’équation.' };
        return q.ordre.map(function (c) { return [c, MEP.eq.libelle(l[c])]; });
      } } } }],
    exemples: function (q) {
      const s = exo.solution(q);
      return [[Object.assign({}, s, { conclusion: s.conclusion === 'oui' ? 'non' : 'oui' }), 'conclusion'], [Object.assign({}, s, { conclusion: '' }), 'incomplet'],
        [Object.assign({}, s, { gauche: '3−' }), 'ecriture']];
    },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('Un nombre est solution d’une équation si les deux membres prennent la même valeur quand on remplace l’inconnue par ce nombre.'),
        E.para('Exemple : $−2$ est-il solution de $(t + 5)(2t + 1) = 3t² + t − 19$ ?'), E.liste([
          'À gauche, pour $t = −2$ : $(−2 + 5)(2 × (−2) + 1)$ $= 3 × (−3)$ $= −9$.',
          'À droite, pour $t = −2$ : $3 × (−2)² + (−2) − 19$ $= 12 − 2 − 19$ $= −9$.',
          'Les deux membres sont égaux : $−2$ est solution de l’équation.'
        ]), E.para('Attention : calcule d’abord le carré, puis les multiplications. Écris un nombre négatif entre parenthèses : $(−2)² = 4$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
