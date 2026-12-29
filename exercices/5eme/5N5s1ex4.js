/*
 * 5N5s1ex4.js — « Proportionnalité ou pas ? (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const jusqua = function (f, si) { for (;;) { const q = f(); if (si(q)) return q; } };
  const T = function (n) { return MEP.decimal(n, 2).texte(); }; // n centièmes

  const exo = {
    id: '5N5s1ex4',
    titre: 'Proportionnalité ou pas ? (bis)',
    questions: 5,
    essais: 2,
    note: 'dernier', // comme dans l'original : seule la conclusion est notée
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N5tableau'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !' },
    preparer: function (alea) { return { un: alea.entier(0, 1) === 0, trois: alea.entier(0, 1) === 0 }; },
    // h, b : première et seconde lignes, en centièmes ; k : coefficients écrits dans la correction, en centièmes ; prop : tableau de proportionnalité
    tirer: function (numero, alea, partie) {
      const s = partie.serie, prop = numero === 1 ? s.un : numero === 2 ? !s.un : numero === 3 ? s.trois : numero === 4 ? !s.trois : false; // questions 2 et 4 : le contraire de la précédente
      const c = alea.entier(0, 1), q = { type: numero, prop: prop }, cent = function (l) { return l.map(function (n) { return 100 * n; }); };
      if (numero === 1 || numero === 3) {
        const a = jusqua(function () { return [alea.un(numero === 1 ? [3, 7, 11, 13] : [6, 14, 22]), alea.un([3, 7, 11, 13]), alea.entier(2, 10)]; }, function (l) { return l[0] !== l[1] && l[1] !== l[2] && l[0] !== l[2]; });
        const k = numero === 1 ? 100 * (prop ? alea.entier(3, 5) : alea.entier(3, 7)) : 100 * alea.entier(0, 2) + 50;
        q.k = [k, k, k];
        if (!prop) q.k[numero === 1 ? 1 : 2] += alea.signe() * (numero === 1 ? 50 : 25);
        return Object.assign(q, { h: cent(a), b: a.map(function (n, i) { return n * q.k[i]; }) });
      }
      if (numero === 2) {
        return jusqua(function () {
          const a = alea.entier(4, 10), b = alea.entier(3, 12), k = [100 * alea.entier(2, 5), 50 + 100 * alea.entier(0, 3)], m = prop ? k : [k[0] + 50 * c, k[1] + 50 * (1 - c)];
          return Object.assign({ x: a, y: b, k: k, m: m, h: [100 * a, a * k[0], a * k[1]], b: [100 * b, b * m[0], b * m[1]] }, q);
        }, function (z) { return 100 * z.y % z.x !== 0 && z.m[1] !== 100; });
      }
      if (numero === 4) {
        return jusqua(function () {
          const a = 3 * alea.entier(1, 4), b = alea.entier(3, 12), k = [alea.entier(2, 5), alea.entier(2, 5)], d = k[0] + 1, m = prop ? cent(k) : [100 * k[0] + 50 * c, 100 * k[1] + 50 * (1 - c)];
          return Object.assign({ x: a, y: b, k: cent(k), m: m, d: d, h: cent([a, a * k[0], a * k[1], a * k[0] / d]), b: [100 * b, b * m[0], b * m[1], 100 * b * k[0] / d] }, q);
        }, function (z) { return z.k[0] !== z.k[1] && 10 * z.y % z.x !== 0 && z.x * z.k[0] / 100 % z.d === 0 && 10 * z.y * z.k[0] / 100 % z.d === 0; });
      }
      return jusqua(function () {
        const a = alea.entier(2, 9), a2 = alea.entier(2, 9), b = alea.entier(3, 12), b2 = 100 * b * a2 / a;
        return Object.assign({ x: a, x2: a2, y: b, h: cent([a, a2, a + a2]), b: [100 * b, b2, 100 * b + b2 + 100 * alea.signe()] }, q);
      }, function (z) { return z.x !== z.x2 && 10 * z.y * z.x2 % z.x === 0 && 10 * z.y % z.x !== 0; });
    },
    // Phrases de la correction : pourquoi le tableau est, ou n'est pas, de proportionnalité
    raisons: function (q) {
      const t = q.type, haut = q.h.map(T), bas = q.b.map(T), fin = q.prop ? 'C’est un tableau de proportionnalité.' : 'Ce n’est pas un tableau de proportionnalité.';
      if (t === 1 || t === 3) return [haut.map(function (x, i) { return x + ' × ' + T(q.k[i]) + ' = ' + bas[i]; }).join(' ; ') + '.', (q.prop ? 'On multiplie toujours par le même nombre, ' + T(q.k[0]) + '. ' : 'On ne multiplie pas toujours par le même nombre. ') + fin];
      if (t === 5) return ['Première ligne : ' + haut[0] + ' + ' + haut[1] + ' = ' + haut[2] + '.', 'Seconde ligne : ' + bas[0] + ' + ' + bas[1] + ' = ' + T(q.b[0] + q.b[1]) + ', et non ' + bas[2] + '. ' + fin];
      const l = [1, 2].map(function (i) { return 'De la colonne 1 à la colonne ' + (i + 1) + ' : ' + q.x + ' × ' + T(q.k[i - 1]) + ' = ' + haut[i] + ' et ' + q.y + ' × ' + T(q.m[i - 1]) + ' = ' + bas[i] + '.'; });
      if (t === 4 && q.prop) l.push('De la colonne 2 à la colonne 4 : ' + haut[1] + ' ÷ ' + q.d + ' = ' + haut[3] + ' et ' + bas[1] + ' ÷ ' + q.d + ' = ' + bas[3] + '.');
      return l.concat((q.prop ? 'D’une colonne à l’autre, on fait toujours la même opération sur les deux lignes. ' : 'On ne multiplie pas toujours les deux lignes par le même nombre. ') + fin);
    },
    consigne: function (q) { return [MEP.html('p', {}, 'Observe ce tableau.'), MEP.tableauDonnees([q.h.map(T), q.b.map(T)], { entetes: 'aucun' })]; },
    temps: function (q) {
      const p = function (c) { return MEP.html('p', {}, c); }, N = MEP.tableauEnonce, l = [], rouge = { e1: 'Une erreur ! Elle est marquée en rouge.', e2: 'Deux erreurs ! Elles sont marquées en rouge.', e3: 'Trois erreurs ! Elles sont marquées en rouge.' };
      const haut = q.h.map(T), bas = q.b.map(T), rep = {}, noms = q.type === 1 ? [0, 1, 2] : [0, 1];
      if (q.type < 3) {
        noms.forEach(function (i) { rep['c' + (i + 1)] = [MEP.decimal(q.type === 1 ? q.k[i] : q.m[i], 2), 'Nombre ' + (i + 1)]; });
        l.push(N.nombres(rep, { temps: {
          titre: 'Calculs', messages: rouge,
          consigne: function (q, champ) {
            return q.type === 1 ? noms.map(function (i) { return p(['Pour passer de ' + haut[i] + ' à ' + bas[i] + ', on multiplie par ', champ('c' + (i + 1)), '.']); })
              : noms.map(function (i) { return p([q.x + ' × ' + T(q.k[i]) + ' = ' + haut[i + 1] + ' et ' + q.y + ' × ', champ('c' + (i + 1)), ' = ' + bas[i + 1]]); });
          },
          explication: function () { return MEP.problemes6N5.blocs(noms.map(function (i) { const x = q.type === 1 ? haut[i] : q.y, y = q.type === 1 ? bas[i] : bas[i + 1], k = T((q.type === 1 ? q.k : q.m)[i]); return y + ' ÷ ' + x + ' = ' + k + ', donc ' + x + ' × ' + k + ' = ' + y + (i === noms.length - 1 ? '.' : ' ;'); })); }
        } }));
      }
      l.push({
        titre: 'Conclusion', essais: 1, consigne: function () { return p('Ce tableau est-il un tableau de proportionnalité ?'); },
        saisie: { type: 'choix', choix: [['oui', 'C’est un tableau de proportionnalité.'], ['non', 'Ce n’est pas un tableau de proportionnalité.']] },
        verifier: function (q, r) { return !r ? 'vide' : (r === 'oui') === q.prop ? 'juste' : 'faux'; },
        solution: function (q) { return q.prop ? 'oui' : 'non'; },
        explication: function (q) { return MEP.problemes6N5.blocs(exo.raisons(q)); },
        exemples: function (q) { return [[q.prop ? 'non' : 'oui', 'faux']]; }
      });
      return l;
    },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); };
      zone.append(p('Ce tableau est-il un tableau de proportionnalité ?'), MEP.tableauDonnees([['4', '8'], ['3', '7']], { entetes: 'aucun' }),
        p('On compare les colonnes : 4 × 2 = 8, mais 3 × 2 = 6, et 6 est différent de 7. Ce n’est donc pas un tableau de proportionnalité.'),
        p('On peut aussi comparer les lignes. Pour passer de 4 à 3, on multiplie par 0,75, car 4 × 0,75 = 3. Mais 8 × 0,75 = 6, et 6 est différent de 7.'),
        p('Dans un tableau de proportionnalité, une colonne qui est la somme de deux autres l’est sur les deux lignes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
