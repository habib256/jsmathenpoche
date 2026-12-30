/*
 * 4G2s1ex3.js — « Calcul à partir d’une égalité de rapports »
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
    id: '4G2s1ex3',
    titre: 'Calcul à partir d’une égalité de rapports',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G2'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut saisir les deux réponses !', ecriture: 'Un nombre est mal écrit !', exact: 'Tu y es presque : ici, le calcul tombe juste. Donne la valeur exacte.' },
    messages: { faux: 'Faux !', une: 'Faux ! Il y a une erreur !', deux: 'Faux ! Il y a 2 erreurs !' },
    // Q1-3 : une longueur, valeur exacte ; Q4-5 : une longueur, à 0,1 près ; Q6-8 : deux longueurs, exactes ; Q9-10 : deux longueurs, à 0,1 près
    preparer: function (alea) {
      const fin = alea.parmi(2, [6, 7, 8]);
      return [1].concat(alea.melange([2, 3, 4]), alea.un([2, 3, 4]), alea.melange([6, 7, 8]), fin);
    },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, place = partie.serie[numero - 1], l = alea.parmi(4, 'ABCDEF'.split('')), q = { exact: numero < 4 || numero > 5 && numero < 9, rang: 1 };
      q.noms = numero < 6 ? [l[0] + l[1]] : [l[0] + l[1], l[2] + l[3]];
      const premiers = function (a, b) { while (b) { const r = a % b; a = b; b = r; } return a === 1; };
      let v; // AB = v2 × v3 ÷ v1 ; CD = v4 × v1 ÷ v3
      if (numero < 4) {
        do {
          const a = alea.un([2, 3, 4, 5, 6, 10]);
          v = [a, a % 3 === 0 ? 3 * alea.entier(1, 5) : a === 4 ? 2 * alea.entier(1, 5) : alea.entier(2, 9), alea.entier(2, 8)];
        } while (!premiers(v[0], v[2]) || v[0] === v[1]);
      } else if (numero < 6) {
        do { v = [alea.entier(3, 17), alea.entier(3, 20), alea.entier(3, 20)]; } while (v[1] * v[2] * 10 % v[0] === 0 || v[0] === v[1] || v[0] === v[2]);
      } else {
        let ok;
        do {
          v = [alea.entier(2, 59), alea.entier(2, 59), alea.entier(2, 59), alea.entier(2, 59)];
          const j1 = 10 * v[2] * v[1] % v[0] === 0, j2 = 10 * v[0] * v[3] % v[2] === 0;
          ok = premiers(v[0], v[2]) && v[0] !== v[1] && v[2] !== v[3] && v[2] * v[1] < 100 * v[0] && v[0] * v[3] < 100 * v[2] && (q.exact ? j1 && j2 : !j1 && !j2);
        } while (!ok);
      }
      q.v = v;
      const AB = 'x', CD = 'y';
      if (numero < 6) q.rapports = ({ 1: [[AB, v[1]], [v[2], v[0]]], 2: [[v[1], AB], [v[0], v[2]]], 3: [[v[2], v[0]], [AB, v[1]]], 4: [[v[0], v[2]], [v[1], AB]] })[place];
      else {
        const autres = alea.entier(0, 1) ? [[AB, v[1]], [v[3], CD]] : [[v[3], CD], [AB, v[1]]];
        autres.splice(place - 6, 0, [v[2], v[0]]);
        q.rapports = autres;
      }
      return q;
    },
    valeurs: function (q) { const v = q.v; return [MEP.quotient(v[1] * v[2], v[0])].concat(v.length > 3 ? [MEP.quotient(v[3] * v[0], v[2])] : []); },
    champs: function (q) { return q.v.length > 3 ? ['x', 'y'] : ['x']; },
    lus: function (q, r) { return exo.champs(q).map(function (c) { return MEP.lireNombre(r[c] || ''); }); },
    fautes: function (q, r) {
      const v = exo.valeurs(q), l = exo.lus(q, r);
      return exo.champs(q).filter(function (c, i) { return !l[i].valeur || !MEP.t4.proche(l[i].valeur, v[i], 1); });
    },
    verifier: function (q, r) {
      const l = exo.lus(q, r || {}), v = exo.valeurs(q), vides = l.filter(function (x) { return x.code === 'vide'; }).length;
      if (vides) return vides === l.length ? 'vide' : 'incomplet';
      if (l.some(function (x) { return !x.valeur; })) return 'ecriture';
      const n = exo.fautes(q, r).length;
      if (n) return l.length === 1 ? 'faux' : n === 1 ? 'une' : 'deux';
      return q.exact && l.some(function (x, i) { return !MEP.quotient(x.valeur, 1).egale(v[i]); }) ? 'exact' : 'juste';
    },
    solution: function (q) { const s = {}, v = exo.valeurs(q); exo.champs(q).forEach(function (c, i) { s[c] = MEP.saisi(MEP.t4.arrondir(v[i], 1)); }); return s; },
    explication: function (q) {
      const T = MEP.t4, v = q.v, e = exo.valeurs(q), calcul = function (nom, a, b, d, x) { return [nom + ' = ', MEP.fraction(a + ' × ' + b, String(d)), ' ' + T.valeur(x, 1) + ' cm']; };
      return ['Avec le produit en croix : '].concat(calcul(q.noms[0], v[1], v[2], v[0], e[0]), v.length > 3 ? [' et '].concat(calcul(q.noms[1], v[3], v[0], v[2], e[1])) : [], '.');
    },
    consigne: function (q, champ) {
      const T = MEP.t4, h = MEP.html, ecrit = function (t) { return t === 'x' ? q.noms[0] : t === 'y' ? q.noms[1] : String(t); }, deux = q.noms.length > 1, signe = q.exact ? ' = ' : ' ≈ ';
      const egalite = [];
      q.rapports.forEach(function (f, i) { if (i) egalite.push(' = '); egalite.push(MEP.fraction(ecrit(f[0]), ecrit(f[1]))); });
      const ligne = [q.noms[0] + signe, T.unite(champ('x'))];
      return [T.p(deux ? 'On donne les égalités de rapports :' : 'On donne l’égalité de rapports :'), h('p', { style: 'text-align:center' }, egalite),
        T.p((deux ? 'Calcule les longueurs ' + q.noms.join(' et ') : 'Calcule la longueur ' + q.noms[0]) + '. Les longueurs sont exprimées en centimètres.'), h('p', {}, ligne)]
        .concat(deux ? [h('p', {}, [q.noms[1] + signe, T.unite(champ('y'))])] : [])
        .concat(q.exact ? [] : [h('p', { 'class': 'mode' }, deux ? 'Donne des valeurs approchées à 0,1 près.' : 'Donne une valeur approchée à 0,1 près.')]);
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 6,
      champs: function (q) { const c = { x: { etiquette: 'Longueur ' + q.noms[0] } }; if (q.noms.length > 1) c.y = { etiquette: 'Longueur ' + q.noms[1] }; return c; } },
    autresJustes: function (q) { // les valeurs approchées par défaut et par excès conviennent toutes
      if (q.exact) return [];
      const s = exo.solution(q), l = [];
      exo.champs(q).forEach(function (c) { ['-1', '1'].forEach(function (d) { const r = Object.assign({}, s), n = MEP.nb(s[c]), m = d === '1' ? n.plus('0,1') : n.moins('0,1'); r[c] = MEP.saisi(m); if (exo.verifier(q, r) === 'juste') l.push(r); }); });
      exo.champs(q).forEach(function (c) { const r = Object.assign({}, s); r[c] = s[c] + '7'; if (exo.verifier(q, r) === 'juste') l.push(r); });
      return l;
    },
    exemples: function (q) {
      const s = exo.solution(q), v = function (o) { return Object.assign({}, s, o); }, plus = function (c, d) { return MEP.saisi(MEP.nb(s[c]).plus(d)); };
      const l = [[v({ x: plus('x', '0,3') }), q.v.length > 3 ? 'une' : 'faux'], [v({ x: '3,' }), 'ecriture']];
      if (q.v.length > 3) l.push([v({ x: plus('x', 1), y: plus('y', 1) }), 'deux'], [v({ y: '' }), 'incomplet']);
      if (q.exact) l.push([v({ x: plus('x', '0,04') }), 'exact']);
      return l;
    },
    aide: function (zone) {
      const T = MEP.t4, h = MEP.html;
      zone.append(T.p('Choisis deux rapports égaux où une seule longueur est inconnue, puis écris l’égalité des produits en croix.'),
        h('p', {}, ['Exemple : si ', MEP.fraction('EF', '7'), ' = ', MEP.fraction('9', '4'), ', alors EF × 4 = 7 × 9.']),
        h('p', {}, ['Donc EF = ', MEP.fraction('7 × 9', '4'), ' = 15,75. À 0,1 près, EF ≈ 15,8.']),
        T.p('Quand il y a deux longueurs à calculer, utilise à chaque fois le rapport dont les deux nombres sont connus.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
