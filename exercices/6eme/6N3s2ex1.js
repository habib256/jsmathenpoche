/*
 * 6N3s2ex1.js — « Poser des additions correctement »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Pour chaque nombre : rang le plus petit et le plus grand du chiffre des unités (1 : entier), nombre de chiffres.
  const TIRAGES = [[[2, 3, 3], [2, 3, 3]], [[2, 5, 5], [2, 3, 3]], [[2, 4, 4], [2, 5, 5]], [[1, 4, 4], [2, 4, 4], [2, 5, 5]], [[1, 5, 5], [2, 5, 5], [2, 5, 5]]];
  const LIGNES = { 2: ['haut', 'bas'], 3: ['haut', 'milieu', 'bas'] };
  const t = function (n) { return MEP.nb(n).texte(); };
  const ids = function (q) { return Object.keys(q.nombres); };
  // Une addition se pose dans n'importe quel ordre : seule compte la colonne des unités.
  const poser = function (ordre, colonnes) {
    const r = {};
    LIGNES[ordre.length].forEach(function (l, i) { r[l] = ordre[i] + ':' + (Array.isArray(colonnes) ? colonnes[i] : colonnes); });
    return r;
  };

  const exo = {
    id: '6N3s2ex1',
    titre: 'Poser des additions correctement',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'operations-posees'],
    tirer: function (numero, alea) {
      const nombre = function (min, max, chiffres) { // le premier et le dernier chiffre ne sont pas 0
        let n = alea.entier(1, 9);
        for (let i = 1; i < chiffres; i++) n = 10 * n + alea.entier(i === chiffres - 1 ? 1 : 0, 9);
        return MEP.decimal(n, alea.entier(min, max) - 1).texte(0, false);
      };
      const l = [];
      TIRAGES[numero - 1].forEach(function (b) { let n; do { n = nombre(b[0], b[1], b[2]); } while (l.indexOf(n) >= 0); l.push(n); });
      const nombres = {};
      l.forEach(function (n, i) { nombres['abc'[i]] = n; });
      return { nombres: nombres };
    },
    remarques: { vide: 'Il faut poser l’addition !', incomplet: 'Il faut poser tous les nombres !' },
    messages: { aligne: 'Les chiffres des unités doivent être l’un sous l’autre !' },
    verifier: function (q, r) {
      const lignes = LIGNES[ids(q).length], poses = lignes.filter(function (l) { return r[l]; });
      if (poses.length < lignes.length) return poses.length ? 'incomplet' : 'vide';
      const colonnes = lignes.map(function (l) { return r[l].split(':')[1]; });
      return colonnes.every(function (c) { return c === colonnes[0]; }) ? 'juste' : 'aligne';
    },
    fautes: function (q) { return LIGNES[ids(q).length]; },
    solution: function (q) { return poser(ids(q), 4); },
    autresJustes: function (q) { return [poser(ids(q).reverse(), 4), poser(ids(q), 5)].filter(function (r) { return exo.verifier(q, r) === 'juste'; }); },
    explication: function (q) {
      const entiers = ids(q).map(function (i) { return q.nombres[i]; }).filter(function (n) { return n.indexOf(',') < 0; });
      return 'Les unités sont sous les unités, les dixièmes sous les dixièmes : les virgules sont l’une sous l’autre.' +
        entiers.map(function (n) { return ' ' + t(n) + ' est un entier : son chiffre des unités est ' + n.slice(-1) + '.'; }).join('');
    },
    consigne: function (q, champ) {
      const l = ids(q).map(function (i) { return t(q.nombres[i]); }), dernier = l.pop();
      return [MEP.html('p', {}, 'Pose l’addition qui permet de calculer la somme de ' + l.join(', ') + ' et ' + dernier + '. Ne la calcule pas.'), champ('alignement')];
    },
    saisie: function (q) { return { type: 'alignement', nombres: q.nombres, colonnes: 9, signe: '+' }; },
    aide: function (zone) {
      const p = function (x) { return MEP.html('p', {}, x); };
      zone.append(p('Exemple : la somme de 27,4, de 8,35 et de 160.'), p('1. Dans chaque nombre, repère le chiffre des unités : il est juste avant la virgule. Dans un nombre entier, c’est le dernier chiffre à droite.'),
        p('2. Place les chiffres des unités l’un sous l’autre. Les dixièmes sont alors sous les dixièmes.'),
        MEP.grille([{ cellules: ['', '', '2', '7,', '4', ''] }, { cellules: ['', '', '', '8,', '3', '5'] }, { cellules: ['+', '1', '6', '0', '', ''] }]),
        p('L’ordre des nombres ne change pas la somme.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
