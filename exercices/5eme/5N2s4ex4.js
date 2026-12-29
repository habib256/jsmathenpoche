/*
 * 5N2s4ex4.js — « Faire apparaître une simplification »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const lire = function (t) { const m = /^([1-9]\d*)×([1-9]\d*)$/.exec(t); return m ? [Number(m[1]), Number(m[2])] : null; };

  const exo = {
    id: '5N2s4ex4',
    titre: 'Faire apparaître une simplification',
    questions: 5,
    essais: 1,
    modules: ['deroulement', 'zones', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Écris un produit de deux nombres, par exemple 3 × 5 !' },
    messages: { decomposition: 'Le produit est exact, mais ce n’est pas la bonne décomposition !' },
    // q.r : nombres à remplacer { n (rang : 0 et 1 en haut, 2 et 3 en bas), v (nombre), par (facteur qui se simplifiera) }.
    tirer: function (numero, alea) {
      const N = function () { return alea.entier(2, 32); }, un = function (a, b) { return MEP.fractions.pgcd(a, b) === 1; };
      // Paires : a en haut, b en bas ; l'un est multiple de l'autre.
      const paire = function (a, b, i, j) { return a === b ? null : a % b === 0 ? { n: i, v: a, par: b } : b % a === 0 ? { n: j, v: b, par: a } : null; };
      const t = MEP.fractions.jusqua(function () { return [N(), N(), N(), N()]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3], p = paire(e, h, 0, 3), k = paire(g, f, 1, 2);
        if (!un(e, f) || !un(g, h)) return false;
        return numero < 4 ? !!p && un(f, g) || !!k && un(e, h) : !!p && !!k && !(e % h === 0 && g % f === 0);
      });
      const r = [paire(t[0], t[3], 0, 3), paire(t[2], t[1], 1, 2)].filter(function (x) { return x; }).sort(function (a, b) { return a.n - b.n; });
      return { lettre: MEP.fractions5.lettre(alea), l: [[t[0], t[1]], [t[2], t[3]]], r: r };
    },
    // Les quatre places, dans l'ordre haut, haut, bas, bas ; remplacer(x, i) donne ce qu'on met pour le i-ième nombre à remplacer.
    places: function (q, remplacer) {
      const v = [q.l[0][0], q.l[1][0], q.l[0][1], q.l[1][1]].map(function (x) { return [x]; });
      q.r.forEach(function (x, i) { v[x.n] = remplacer(x, i); });
      return v;
    },
    consigne: function (q) { return MEP.fractions5.ligne(q.lettre, [MEP.fractions.fr(q.l[0][0], q.l[0][1]), ' × ', MEP.fractions.fr(q.l[1][0], q.l[1][1])]); },
    temps: function (q) {
      const noms = q.r.map(function (x, i) { return 'p' + (i + 1); });
      const dit = function (x) { return x.v + ' par un produit dont un facteur est déjà écrit au ' + (x.n < 2 ? 'dénominateur' : 'numérateur'); };
      return [
        { titre: 'Remplacer',
          consigne: function (q, champ) {
            const v = exo.places(q, function (x, i) { return [champ(noms[i])]; });
            return [MEP.fractions.p('Remplace ' + q.r.map(dit).join(', et ') + ', pour pouvoir simplifier ensuite. Attention, tu n’as droit qu’à un seul essai !'), MEP.fractions5.ligne(q.lettre, [MEP.fraction(v[0], v[2]), ' × ', MEP.fraction(v[1], v[3])])];
          },
          saisie: function (q) { const c = {}; noms.forEach(function (n, i) { c[n] = { max: 6, etiquette: 'Produit égal à ' + q.r[i].v }; }); return { type: 'champs', touches: '1234567890×'.split(''), champs: c }; },
          verifier: function (q, r) {
            const vides = noms.filter(function (n) { return !r[n]; }).length;
            if (vides) return vides === noms.length ? 'vide' : 'incomplet';
            const l = noms.map(function (n) { return lire(r[n]); });
            if (l.some(function (x) { return !x; })) return 'ecriture';
            if (l.some(function (x, i) { return x[0] * x[1] !== q.r[i].v; })) return 'faux';
            return l.every(function (x, i) { return x.indexOf(q.r[i].par) >= 0; }) ? 'juste' : 'decomposition';
          },
          fautes: function (q, r) { return noms.filter(function (n, i) { const x = lire(r[n]); return !x || x[0] * x[1] !== q.r[i].v || x.indexOf(q.r[i].par) < 0; }); },
          solution: function (q) { const o = {}; q.r.forEach(function (x, i) { o[noms[i]] = x.v / x.par + '×' + x.par; }); return o; },
          autresJustes: function (q) { const o = {}; q.r.forEach(function (x, i) { o[noms[i]] = x.par + '×' + x.v / x.par; }); return [o]; },
          explication: function (q) { return q.r.map(function (x) { return x.par + ' est déjà écrit au ' + (x.n < 2 ? 'dénominateur' : 'numérateur') + ', et ' + x.v + ' = ' + x.v / x.par + ' × ' + x.par + '.'; }).join(' '); },
          exemples: function (q) {
            const o = {}, avec = function (t) { const x = Object.assign({}, o); x.p1 = t; return x; }, l = [];
            q.r.forEach(function (x, i) { o[noms[i]] = x.par + '×' + x.v / x.par; });
            l.push([avec(q.r[0].v + '×2'), 'faux'], [avec(q.r[0].v + '×1'), 'decomposition'], [avec(String(q.r[0].v)), 'ecriture']);
            return noms.length > 1 ? l.concat([[avec(''), 'incomplet']]) : l;
          } },
        { titre: 'Simplification', observer: true,
          consigne: function (q, champ, reponses) {
            const r = reponses[0], v = exo.places(q, function (x, i) { return r && lire(r[noms[i]]) || [x.v / x.par, x.par]; });
            return [MEP.fractions.p('Observe la simplification :'), MEP.fractions5.ligne(q.lettre, [MEP.simplif5.egaux([v[0], v[1]], [v[2], v[3]]), ' = ', MEP.simplif5.fr(MEP.simplif5.reduire(MEP.simplif5.total(q.l)))])];
          } }
      ];
    },
    aide: function (zone) {
      zone.append(MEP.fractions.p(['Exemple : ', MEP.fractions.ensemble([MEP.fractions.fr(5, 7), ' × ', MEP.fractions.fr(3, 20)]), '. On ne peut pas simplifier tout de suite, mais 20 est dans la table de 5.']),
        MEP.fractions.p('On remplace 20 par 4 × 5. Le facteur 5 est alors au numérateur et au dénominateur, on peut simplifier :'),
        MEP.fractions5.ligne('Z', [MEP.simplif5.egaux([[5], [3]], [[7], [4, 5]]), ' = ', MEP.fractions.fr(3, 28)]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
