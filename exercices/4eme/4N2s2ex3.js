/*
 * 4N2s2ex3.js — « Règles de comparaison »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { num: 'numérateur(s)', den: 'dénominateur(s)', fraction: 'fraction(s)', signe: 'signe(s)', nombre: 'nombre(s)', facteur: 'facteur(s)' };
  const ORDRES = { repere: 'le repère de', reunion: 'la réunion de', desordre: 'le désordre de', ordre: 'l’ordre de', inverse: 'l’ordre inverse de', ensemble: 'l’ensemble de' };
  const EGAL = 'Deux écritures fractionnaires de même ', POSITIVES = 'Deux écritures fractionnaires positives de même ', NEGATIVES = 'Pour comparer deux fractions négatives, on les réduit au même ';
  // Par question : [phrase avec « … » à la place de l'étiquette, étiquette, la phrase veut-elle un pluriel ?, exemple].
  const PHRASES = [
    [[EGAL + 'dénominateur positif sont rangées dans le même ordre que leurs …', 'num', true, 'positif'], [EGAL + 'dénominateur négatif sont rangées dans l’ordre inverse de leurs …', 'num', true, 'negatif'],
      [POSITIVES + '… positif sont rangées dans l’ordre inverse de leurs dénominateurs.', 'num', false, 'numerateur']],
    [[EGAL + '… positif sont rangées dans l’ordre de leurs numérateurs.', 'den', false, 'positif'], [EGAL + '… négatif sont rangées dans l’ordre inverse de leurs numérateurs.', 'den', false, 'negatif'],
      [NEGATIVES + '… positif, puis on les range dans l’ordre de leurs numérateurs.', 'den', false, 'negatives']],
    [[EGAL + 'dénominateur positif sont rangées dans … leurs numérateurs.', 'ordre', false, 'positif'], [EGAL + 'dénominateur positif sont rangées dans … leurs numérateurs.', 'ordre', false, 'positif'],
      [NEGATIVES + 'dénominateur positif, puis on les range dans … leurs numérateurs.', 'ordre', false, 'negatives']],
    [[EGAL + 'dénominateur négatif sont rangées dans … leurs numérateurs.', 'inverse', false, 'negatif'], [EGAL + 'dénominateur négatif sont rangées dans … leurs numérateurs.', 'inverse', false, 'negatif'],
      [POSITIVES + 'numérateur positif sont rangées dans … leurs dénominateurs.', 'inverse', false, 'numerateur']],
    [[POSITIVES + 'numérateur positif sont rangées dans l’ordre inverse de leurs …', 'den', true, 'numerateur']]
  ];
  const EXEMPLES = { positif: [[5, 7], [3, 7], '5 > 3'], negatif: [[5, -7], [3, -7], '5 > 3, mais les dénominateurs sont négatifs'], numerateur: [[5, 7], [5, 9], '7 < 9'], negatives: [[-3, 7], [-5, 7], '−3 > −5'] };

  const exo = {
    id: '4N2s2ex3',
    titre: 'Règles de comparaison',
    questions: 5,
    essais: 2,
    modules: ['etiquettes', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    remarques: { vide: 'Tu dois placer une étiquette !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const choix = numero === 5 ? 0 : alea.entier(0, 2);
      return { numero: numero, choix: choix, ordre: alea.melange(Object.keys(numero === 3 || numero === 4 ? ORDRES : NOMS)) };
    },
    phrase: function (q) { return PHRASES[q.numero - 1][q.choix]; },
    libelle: function (q, id) { return ORDRES[id] || NOMS[id].replace('(s)', exo.phrase(q)[2] ? 's' : ''); },
    verifier: function (q, r) { return !r.x ? 'vide' : r.x === exo.phrase(q)[1] ? 'juste' : 'faux'; },
    solution: function (q) { return { x: exo.phrase(q)[1] }; },
    explication: function (q) {
      const R = MEP.fractions4N2, p = exo.phrase(q), e = EXEMPLES[p[3]];
      return ['La bonne étiquette est « ' + exo.libelle(q, p[1]) + ' ». Exemple : ', MEP.fractions.ensemble([R.fr(e[0]), ' ' + R.signe(e[0], e[1]) + ' ', R.fr(e[1])]), ', car ' + e[2] + '.'];
    },
    consigne: function (q, champ) { const t = exo.phrase(q)[0].split('…'); return [MEP.fractions.p('Complète la phrase avec une étiquette :'), MEP.html('p', { 'class': 'phrase' }, [t[0], champ('x'), t[1] || '.'])]; },
    saisie: function (q) { return { type: 'etiquettes', cibles: ['x'], etiquettes: q.ordre.map(function (n) { return [n, ORDRES[n] || NOMS[n]]; }), libelle: function (id) { return exo.libelle(q, id); } }; },
    exemples: function (q) { return q.ordre.filter(function (n) { return n !== exo.phrase(q)[1]; }).map(function (n) { return [{ x: n }, 'faux']; }); },
    aide: function (zone) {
      const F = MEP.fractions, R = MEP.fractions4N2, l = function (a, s, b) { return F.ensemble([R.fr(a), ' ' + s + ' ', R.fr(b)]); };
      zone.append(F.p('Regarde ces exemples et compare l’ordre des fractions avec celui des nombres qui changent.'),
        F.liste([['39 trente-septièmes, c’est moins que 51 trente-septièmes : ', l([39, 37], '<', [51, 37]), '.'],
          ['Avec des fractions négatives : −39 > −51 et ', l([-39, 37], '>', [-51, 37]), '.'],
          [F.ensemble([R.fr([39, -37]), ' = ', R.fr([-39, 37])]), ' et ', F.ensemble([R.fr([51, -37]), ' = ', R.fr([-51, 37])]), ' : ', l([39, -37], '>', [51, -37]), '.'],
          ['Une part d’un gâteau partagé en 4 est plus grande qu’une part du même gâteau partagé en 6 : ', l([1, 4], '>', [1, 6]), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
