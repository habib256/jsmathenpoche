/*
 * 6N5s3ex2.js — « Compléter un tableau (coefficients fractionnaires) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const PREMIERS = [3, 7, 11, 13, 17, 19, 23, 29, 31];
  // Cases cherchées et colonnes divisées (rang de la colonne : nombre de dixièmes), question par question.
  const PLAN = [{ trous: ['b2', 'a3'] }, { trous: ['b1', 'a2'] }, { trous: ['b1', 'a3'] }, { trous: ['a1', 'b3'], dixiemes: { 1: 1 } }, { trous: ['a2', 'b3'], dixiemes: { 1: 1, 2: 2, 3: 5 } }];

  const exo = {
    id: '6N5s3ex2',
    titre: 'Compléter un tableau (coefficients fractionnaires)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    remarques: {
      vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', zero: 'Tu ne peux pas diviser par 0 !',
      coefficients: 'Bien ! Les deux coefficients sont justes. Calcule maintenant les deux valeurs manquantes !'
    },
    messages: { coefficient: 'Un coefficient est faux !', deuxCoefficients: 'Les deux coefficients sont faux !', e1: 'Une erreur !', e2: 'Les deux valeurs calculées sont fausses !' },
    // Chaque colonne contient haut × v et bas × v : haut et bas sont premiers et différents.
    tirer: function (numero, alea) {
      const p = alea.parmi(5, PREMIERS.slice(0, 4 + numero)), plan = PLAN[numero - 1], dixiemes = plan.dixiemes || {};
      return { v: [1, 2, 3].map(function (c) { return p[c - 1] * (dixiemes[c] || 10); }), haut: p[3], bas: p[4], trous: plan.trous };
    },
    valeur: function (q, c) { return MEP.decimal(q.v[c[1] - 1] * (c[0] === 'a' ? q.haut : q.bas), 1); },
    coefficients: function (q) { return { k: [q.bas, 'Coefficient de la première ligne à la seconde', 'fraction', q.haut], m: [q.haut, 'Coefficient de la seconde ligne à la première', 'fraction', q.bas] }; },
    cases: function (q) { const r = {}; q.trous.forEach(function (c) { r[c] = [exo.valeur(q, c), (c[0] === 'a' ? 'Première' : 'Seconde') + ' ligne, colonne ' + c[1]]; }); return r; },
    verifier: function (q, r) {
      const P = MEP.problemes6N5, k = P.comparer(exo.coefficients(q), r), c = P.comparer(exo.cases(q), r);
      if (k.code === 'vide' && c.code === 'vide') return 'vide';
      if (k.code === 'vide') return 'incomplet';
      if (k.code === 'e1') return 'coefficient';
      if (k.code === 'e2') return 'deuxCoefficients';
      if (k.code !== 'juste') return k.code;
      return c.code === 'vide' ? 'coefficients' : c.code;
    },
    solution: function (q) {
      const s = { kn: String(q.bas), kd: String(q.haut), mn: String(q.haut), md: String(q.bas) };
      q.trous.forEach(function (c) { s[c] = MEP.saisi(exo.valeur(q, c)); });
      return s;
    },
    complete: function (q) { return ['1', '2', '3'].filter(function (c) { return q.trous.every(function (t) { return t[1] !== c; }); })[0]; },
    explication: function (q) {
      const F = MEP.fractions, c = exo.complete(q), x = T(exo.valeur(q, 'a' + c)), y = T(exo.valeur(q, 'b' + c)), reduit = MEP.nb(q.haut).egale(exo.valeur(q, 'a' + c));
      const l = [['On utilise la colonne complète. Pour passer de ' + x + ' à ' + y + ', on multiplie par ', F.fr(y, x)].concat(reduit ? [] : [', égal à ', F.fr(q.bas, q.haut)], '. Dans l’autre sens, on multiplie par ', F.fr(x, y), reduit ? [] : [', égal à ', F.fr(q.haut, q.bas)], '.')];
      q.trous.forEach(function (t) {
        const descend = t[0] === 'b', su = T(exo.valeur(q, (descend ? 'a' : 'b') + t[1])), n = descend ? q.bas : q.haut, den = descend ? q.haut : q.bas;
        l.push(['Colonne ' + t[1] + ' : ' + su + ' × ', F.fr(n, den), ' = ' + su + ' × ' + n + ' ÷ ' + den + ' = ' + T(exo.valeur(q, t)) + '.']);
      });
      return MEP.problemes6N5.blocs(l);
    },
    figure: function (q, zone, champ) {
      const ligne = function (l, nom) { return [nom].concat(['1', '2', '3'].map(function (c) { return q.trous.indexOf(l + c) >= 0 ? champ(l + c) : T(exo.valeur(q, l + c)); })); };
      zone.append(MEP.tableauProportionnel([ligne('a', 'Première grandeur'), ligne('b', 'Seconde grandeur')], { gauche: MEP.fraction(champ('kn'), champ('kd')), droite: MEP.fraction(champ('mn'), champ('md')) }));
    },
    consigne: function () { return MEP.problemes6N5.p('Ce tableau est un tableau de proportionnalité. Trouve d’abord les deux coefficients, écrits sous forme de fractions. Calcule ensuite les deux valeurs manquantes.'); },
    saisie: function (q) {
      const champs = { kn: { max: 5, etiquette: 'Coefficient vers le bas, numérateur' }, kd: { max: 5, etiquette: 'Coefficient vers le bas, dénominateur' }, mn: { max: 5, etiquette: 'Coefficient vers le haut, numérateur' }, md: { max: 5, etiquette: 'Coefficient vers le haut, dénominateur' } }, c = exo.cases(q);
      Object.keys(c).forEach(function (n) { champs[n] = { max: 7, etiquette: c[n][1] }; });
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs };
    },
    exemples: function (q) {
      const s = exo.solution(q), a = q.trous[0], b = q.trous[1], c = exo.complete(q), x = MEP.saisi(exo.valeur(q, 'a' + c)), y = MEP.saisi(exo.valeur(q, 'b' + c)), un = {}, deux = {}, rien = {}, avec = function (o) { return Object.assign({}, s, o); };
      un[a] = deux[a] = MEP.saisi(exo.valeur(q, a).plus(1));
      deux[b] = MEP.saisi(exo.valeur(q, b).plus(1));
      rien[a] = rien[b] = '';
      return [[avec({ kn: y, kd: x, mn: x, md: y }), 'juste'], [avec({ kn: s.kd, kd: s.kn }), 'coefficient'], [avec({ kn: s.mn, kd: s.md, mn: s.kn, md: s.kd }), 'deuxCoefficients'], [avec({ kd: '0' }), 'zero'], [avec({ kd: '' }), 'incomplet'],
        [avec(un), 'e1'], [avec(deux), 'e2'], [avec(rien), 'coefficients'], [avec({ kn: '012' }), 'zeros'], [avec({ kn: '1234' }), 'ecriture']];
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const F = MEP.fractions, p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Exemple :'), MEP.tableauProportionnel([['Première grandeur', '5', '20', '?'], ['Seconde grandeur', '2', '?', '14']], { gauche: F.fr(2, 5), droite: F.fr(5, 2) }),
        p('Étape 1 : on cherche les coefficients avec la colonne complète.'), liste([['Pour passer de 5 à 2, on multiplie par ', F.fr(2, 5), ' : on multiplie par 2 et on divise par 5.'], ['Pour passer de 2 à 5, on multiplie par ', F.fr(5, 2), ' : on multiplie par 5 et on divise par 2.']]),
        p('Étape 2 : on calcule les valeurs manquantes, avec la calculatrice si besoin.'), liste(['Seconde grandeur : 20 × 2 ÷ 5 = 8.', 'Première grandeur : 14 × 5 ÷ 2 = 35.']), p('Si tu valides avec les deux coefficients seulement, on te dit s’ils sont justes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
