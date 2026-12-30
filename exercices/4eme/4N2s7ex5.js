/*
 * 4N2s7ex5.js — « Carrés magiques »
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
    id: '4N2s7ex5',
    titre: 'Carrés magiques',
    questions: 5,
    essais: 2,
    modules: ['tableaux', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', non_simplifie: 'Faux ! Il faut simplifier les fractions !', faux: 'Faux !' },

    VIDES: { 3: [5, 6, 7, 8, 9], 4: [2, 3, 7, 8, 9, 10, 13] },
    // Carrés magiques d'entiers de 1 à 16 de l'original.
    CARRES: [[1, 2, 15, 16, 13, 14, 3, 4, 12, 7, 10, 5, 8, 11, 6, 9], [1, 12, 8, 13, 6, 15, 3, 10, 11, 2, 14, 7, 16, 5, 9, 4], [1, 14, 8, 11, 7, 12, 2, 13, 10, 5, 15, 4, 16, 3, 9, 6], [1, 15, 8, 10, 4, 14, 5, 11, 13, 3, 12, 6, 16, 2, 9, 7],
      [1, 16, 11, 6, 13, 4, 7, 10, 8, 9, 14, 3, 12, 5, 2, 15], [7, 12, 1, 14, 2, 13, 8, 11, 16, 3, 10, 5, 9, 6, 15, 4], [16, 3, 2, 13, 5, 10, 11, 8, 9, 6, 7, 12, 4, 15, 14, 1], [13, 2, 7, 12, 3, 16, 9, 6, 10, 5, 4, 15, 8, 11, 14, 1],
      [1, 15, 14, 4, 12, 6, 7, 9, 8, 10, 11, 5, 13, 3, 2, 16], [1, 15, 6, 12, 14, 4, 9, 7, 11, 5, 16, 2, 8, 10, 3, 13], [12, 13, 1, 8, 6, 3, 15, 10, 7, 2, 14, 11, 9, 16, 4, 5]],
    // Les huit carrés 3 × 3 : un seul, tourné ou retourné.
    PETITS: [[2, 7, 6, 9, 5, 1, 4, 3, 8], [2, 9, 4, 7, 5, 3, 6, 1, 8], [6, 7, 2, 1, 5, 9, 8, 3, 4], [4, 9, 2, 3, 5, 7, 8, 1, 6], [4, 3, 8, 9, 5, 1, 2, 7, 6], [6, 1, 8, 7, 5, 3, 2, 9, 4], [8, 3, 4, 1, 5, 9, 6, 7, 2], [8, 1, 6, 3, 5, 7, 4, 9, 2]],
    tirer: function (numero, alea) {
      const D = MEP.divisions4N2, cote = numero < 4 ? 3 : 4, vides = exo.VIDES[cote];
      let a, b, v;
      do {
        a = alea.entier(2, 8); b = alea.un([8, 9, 10, 12, 14, 15, 16]);
        const retrait = 2 * alea.entier(0, 6) + 3;
        v = alea.un(cote === 3 ? exo.PETITS : exo.CARRES).map(function (x) { return numero === 3 || numero === 5 ? (2 * x - retrait) * a : x * a; });
      } while (D.pgcd(a, b) !== 1 || vides.some(function (i) { return v[i - 1] % b === 0; }));
      return { numero: numero, cote: cote, b: b, v: v };
    },
    nombre: function (q, i) { return MEP.divisions4N2.reduire([q.v[i - 1], q.b]); },
    noms: function (q) { const l = []; exo.VIDES[q.cote].forEach(function (i) { l.push('n' + i, 'd' + i); }); return l; },
    consigne: function (q, champ) {
      const D = MEP.divisions4N2, lignes = [];
      for (let i = 0; i < q.cote; i++) {
        const l = [];
        for (let j = 1; j <= q.cote; j++) { const n = i * q.cote + j; l.push(exo.VIDES[q.cote].indexOf(n) < 0 ? D.ensemble(D.simple(exo.nombre(q, n))) : MEP.fraction(champ('n' + n), champ('d' + n))); }
        lignes.push(l);
      }
      return [MEP.html('p', {}, ['Complète ce carré magique pour ', MEP.html('strong', {}, 'l’addition'), ', avec des fractions simplifiées :']), MEP.tableauDonnees(lignes, { entetes: 'aucun' })];
    },
    saisie: function (q) {
      const D = MEP.divisions4N2, c = {};
      exo.VIDES[q.cote].forEach(function (n) {
        const ou = ' (ligne ' + (Math.floor((n - 1) / q.cote) + 1) + ', colonne ' + ((n - 1) % q.cote + 1) + ')';
        c['n' + n] = { etiquette: 'Numérateur' + ou, touches: D.CHIFFRES.concat('−'), nombre: true, passe: { '/': 'd' + n } }; c['d' + n] = { etiquette: 'Dénominateur' + ou, touches: D.CHIFFRES };
      });
      return { type: 'champs', touches: D.CHIFFRES, max: 4, champs: c };
    },
    juger: function (q, r) {
      const D = MEP.divisions4N2;
      return D.cases(r || {}, exo.noms(q), function (v) {
        const nulles = [], faux = [], longues = [];
        exo.VIDES[q.cote].forEach(function (i) {
          const f = exo.nombre(q, i), n = v['n' + i], d = v['d' + i], cases = ['n' + i, 'd' + i];
          if (!d) nulles.push('d' + i);
          else if (!D.egales(n, d, f)) faux.push.apply(faux, cases);
          else if (d !== f[1]) longues.push.apply(longues, cases);
        });
        return nulles.length ? { code: 'denominateur_nul', fautes: nulles } : faux.length ? { code: 'faux', fautes: faux.concat(longues) } : longues.length ? { code: 'non_simplifie', fautes: longues } : { code: 'juste', fautes: [] };
      });
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) { const D = MEP.divisions4N2, r = {}; exo.VIDES[q.cote].forEach(function (i) { const f = exo.nombre(q, i); r['n' + i] = D.n(f[0]); r['d' + i] = D.n(f[1]); }); return r; },
    exemples: function (q) {
      const D = MEP.divisions4N2, i = exo.VIDES[q.cote][0], f = exo.nombre(q, i), b = exo.solution(q), avec = function (n, d) { const r = Object.assign({}, b); r['n' + i] = n; r['d' + i] = d; return r; };
      return [[avec(D.n(2 * f[0]), String(2 * f[1])), 'non_simplifie'], [avec(D.n(-f[0]), D.n(f[1])), 'faux'], [avec('5', '0'), 'denominateur_nul'], [avec('', D.n(f[1])), 'incomplet'], [avec('−', D.n(f[1])), 'ecriture'], [avec('05', D.n(f[1])), 'zeros']];
    },
    // Lignes, colonnes et grandes diagonales : [nom, numéros des cases].
    rangees: function (k) {
      const l = [], suite = function (d, p) { const x = []; for (let i = 0; i < k; i++) x.push(d + i * p); return x; };
      for (let i = 0; i < k; i++) l.push(['la ligne ' + (i + 1), suite(1 + i * k, 1)], ['la colonne ' + (i + 1), suite(1 + i, k)]);
      return l.concat([['la diagonale qui descend vers la droite', suite(1, k + 1)], ['la diagonale qui descend vers la gauche', suite(k, k - 1)]]);
    },
    explication: function (q) {
      const D = MEP.divisions4N2, t = function (i) { return D.fr(exo.nombre(q, i)); }, l = exo.rangees(q.cote), b = '/' + q.b;
      let vides = exo.VIDES[q.cote].slice();
      const pleine = l.filter(function (x) { return x[1].every(function (i) { return vides.indexOf(i) < 0; }); })[0], total = pleine[1].reduce(function (s, i) { return s + q.v[i - 1]; }, 0), S = D.simple([total, q.b]);
      const r = [D.p('On regarde d’abord ' + pleine[0] + ', où tous les nombres sont donnés :'), D.bloc(pleine[1].map(function (i, k) { return k ? D.facteur(exo.nombre(q, i)) : t(i); }).join('+') + '=' + D.par(total) + b + (S === D.n(total) + b ? '' : '=' + S)), D.p('Chaque rangée a donc cette somme. On calcule avec le dénominateur ' + q.b + ', dans les rangées où il ne manque qu’un seul nombre :')];
      while (vides.length) {
        const x = l.filter(function (x) { return x[1].filter(function (i) { return vides.indexOf(i) >= 0; }).length === 1; })[0], i = x[1].filter(function (i) { return vides.indexOf(i) >= 0; })[0];
        const autres = x[1].filter(function (j) { return j !== i; }), v = q.v[i - 1], s = D.simple([v, q.b]);
        r.push(D.p([x[0].charAt(0).toUpperCase() + x[0].slice(1) + ' : ', D.ensemble(D.par(total) + b + '−(' + autres.map(function (j) { return D.par(q.v[j - 1]) + b; }).join('+') + ')=' + (s === D.n(v) + b ? '' : D.par(v) + b + '=') + s)]));
        vides = vides.filter(function (j) { return j !== i; });
      }
      return r;
    },
    aide: function (zone) {
      const D = MEP.divisions4N2, h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(D.p('Un carré est magique pour l’addition si la somme des nombres est la même sur toutes les lignes, toutes les colonnes et les deux grandes diagonales.'),
        h('ol', {}, [l('Cherche une rangée où tous les nombres sont donnés, et calcule sa somme.'), l('Cherche ensuite une rangée où il ne manque qu’un seul nombre, et trouve ce nombre avec une soustraction.'), l('Continue ainsi, puis vérifie toutes les rangées.')]),
        D.p(['Réduis les fractions au même dénominateur pour calculer, puis simplifie. Par exemple, si la somme est ', D.ensemble('24/11'), ' et si les autres nombres de la rangée sont ', D.ensemble('3/11'), ' et ', D.ensemble('14/11'), ', le nombre manquant est ', D.ensemble('24/11−17/11=7/11'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
