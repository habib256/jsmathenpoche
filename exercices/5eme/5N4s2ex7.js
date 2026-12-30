/*
 * 5N4s2ex7.js — « Substituer dans une écriture littérale »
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
    id: '5N4s2ex7',
    titre: 'Substituer dans une écriture littérale',
    essais: 2,
    modules: ['champs', 'formules', 'expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète ! Il faut compléter toutes les cases.', ecriture: 'Un nombre est mal écrit ! Relis ta réponse.' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, l = alea.parmi(4, L.LETTRES), n = function () { return alea.entier(2, 11); }, distincts = function (t) { return t.every(function (v, i) { return t.indexOf(v) === i; }); };
      // t : a, b, c, x, y, z, tirés ensemble jusqu'à ce que la condition soit vraie.
      const tirage = function (condition) { return L.jusqua(function () { return { a: n(), b: n(), c: n(), x: n(), y: n(), z: n() }; }, condition); };
      const q = { numero: numero, champs: {} };
      let t, noms, lignes, e, etapes;
      const champs = function (o) { Object.keys(o).forEach(function (k) { q.champs[k] = { v: String(o[k]), genre: 'nombre' }; }); };
      if (numero < 3) {
        t = tirage(function (t) { return distincts([t.a, t.b, t.c]); });
        noms = [[l[0], t.c]]; e = t.a + l[0] + '+' + t.b;
        lignes = [t.a + '×{s1}+' + t.b, '{s2}+' + t.b, '{s3}']; champs({ s1: t.c, s2: t.a * t.c, s3: t.a * t.c + t.b });
      } else if (numero === 3) {
        t = tirage(function (t) { return distincts([t.a, t.b, t.c]) && t.x !== t.y && t.b >= t.x * t.c && t.c >= t.x; });
        noms = [[l[0], t.x], [l[1], t.y]]; e = t.a + l[0] + '+' + t.b + l[1] + '−' + t.c;
        lignes = [t.a + '×{s1}+' + t.b + '×{s2}−' + t.c, '{s3}+{s4}−' + t.c, '{s5}']; champs({ s1: t.x, s2: t.y, s3: t.a * t.x, s4: t.b * t.y, s5: t.a * t.x + t.b * t.y - t.c }); q.echange = [['s3', 's4']];
      } else if (numero === 4) {
        t = tirage(function (t) { return t.a !== t.b && distincts([t.x, t.y, t.z]) && t.x * t.y + t.a >= t.b * t.z; });
        noms = [[l[0], t.x], [l[1], t.y], [l[2], t.z]]; e = l[0] + l[1] + '+' + t.a + '−' + t.b + l[2];
        lignes = ['{s1}+' + t.a + '−{s2}', '{s3}']; champs({ s1: t.x * t.y, s2: t.b * t.z, s3: t.x * t.y + t.a - t.b * t.z });
        etapes = [t.x + '×' + t.y + '+' + t.a + '−' + t.b + '×' + t.z];
      } else if (numero === 5) {
        t = tirage(function (t) { return t.a !== t.c && distincts([t.x, t.y, t.z]) && t.c >= t.x && t.a * t.x * t.y <= 100; });
        noms = [[l[0], t.x], [l[1], t.y], [l[2], t.z], [l[3], t.c]]; e = t.a + l[0] + l[1] + '+' + l[2] + l[3];
        lignes = [t.a + '×{s1}+{s2}', '{s3}+{s4}', '{s5}']; champs({ s1: t.x * t.y, s2: t.z * t.c, s3: t.a * t.x * t.y, s4: t.z * t.c, s5: t.a * t.x * t.y + t.z * t.c });
        etapes = [t.a + '×' + t.x + '×' + t.y + '+' + t.z + '×' + t.c];
      } else if (numero === 6) {
        t = tirage(function (t) { return distincts([t.a, t.b, t.c]) && t.c + t.b <= 11; });
        noms = [[l[0], t.c]]; e = t.a + '(' + l[0] + '+' + t.b + ')'; etapes = [t.a + '×(' + t.c + '+' + t.b + ')', t.a + '×' + (t.c + t.b)]; q.v = t.a * (t.c + t.b);
      } else if (numero === 7) {
        t = L.jusqua(function () { return { a: n(), b: alea.entier(2, 101), c: n(), x: n() }; }, function (t) { return distincts([t.a, t.b, t.c]) && t.c >= t.x && t.b >= t.x * t.c && t.b - t.x * t.c <= 11; });
        noms = [[l[0], t.c]]; e = t.a + '(' + t.b + '−' + t.x + l[0] + ')'; etapes = [t.a + '×(' + t.b + '−' + t.x + '×' + t.c + ')', t.a + '×(' + t.b + '−' + t.x * t.c + ')', t.a + '×' + (t.b - t.x * t.c)]; q.v = t.a * (t.b - t.x * t.c);
      } else if (numero === 8) {
        t = tirage(function (t) { const s = t.b * t.x + t.y * t.z - t.c; return distincts([t.a, t.b, t.c]) && distincts([t.x, t.y, t.z]) && s <= 11 && s >= 0; });
        const s = t.b * t.x + t.y * t.z - t.c;
        noms = [[l[0], t.x], [l[1], t.y], [l[2], t.z]]; e = t.a + '(' + t.b + l[0] + '+' + l[1] + l[2] + '−' + t.c + ')'; etapes = [t.a + '×(' + t.b + '×' + t.x + '+' + t.y + '×' + t.z + '−' + t.c + ')', t.a + '×(' + t.b * t.x + '+' + t.y * t.z + '−' + t.c + ')', t.a + '×' + s]; q.v = t.a * s;
      } else if (numero === 9) {
        t = tirage(function (t) { return distincts([t.a, t.b, t.c]) && t.a * t.c + t.b <= 20 && t.c >= t.x; });
        noms = [[l[0], t.c]]; e = '(' + t.a + l[0] + '+' + t.b + ')(' + l[0] + '−' + t.x + ')'; etapes = ['(' + t.a + '×' + t.c + '+' + t.b + ')×(' + t.c + '−' + t.x + ')', '(' + t.a * t.c + '+' + t.b + ')×' + (t.c - t.x), (t.a * t.c + t.b) + '×' + (t.c - t.x)]; q.v = (t.a * t.c + t.b) * (t.c - t.x);
      } else {
        t = tirage(function (t) { return distincts([t.a, t.b, t.c]) && t.a * t.c <= 12 && t.b + t.x * t.c <= 12; });
        noms = [[l[0], t.c]]; e = '(' + t.a + l[0] + '−1)(' + t.b + '+' + t.x + l[0] + ')'; etapes = ['(' + t.a + '×' + t.c + '−1)×(' + t.b + '+' + t.x + '×' + t.c + ')', '(' + t.a * t.c + '−1)×(' + t.b + '+' + t.x * t.c + ')', (t.a * t.c - 1) + '×' + (t.b + t.x * t.c)]; q.v = (t.a * t.c - 1) * (t.b + t.x * t.c);
      }
      if (numero > 5) { champs({ reponse: q.v }); lignes = ['{reponse}']; }
      q.lettres = noms.map(function (p) { return p[0]; });
      const v = noms.map(function (p) { return '_' + p[0] + '_ = ' + p[1]; });
      q.enonce = 'Calcule la valeur de E pour ' + (v.length > 1 ? v.slice(0, -1).join(', ') + ' et ' : '') + v[v.length - 1] + '.' + (numero > 5 ? ' Seul le résultat est évalué.' : '');
      q.expression = e;
      q.lignes = ['E = ' + e].concat(lignes.map(function (t) { return 'E = ' + t; }));
      q.calcul = [e].concat(etapes || [], (numero === 4 || numero === 5 ? lignes : etapes ? [String(q.v)] : lignes).map(function (t) { return t.replace(/\{(\w+)\}/g, function (m, k) { return q.champs[k].v; }); }));
      return q;
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return [MEP.litteral5N4.p('On remplace chaque lettre par sa valeur, avec les signes × nécessaires, puis on calcule en respectant les priorités :'), MEP.lignesFormules(q.calcul.map(function (t, i) { return [i ? '' : 'E', t]; }))]; },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) {
      const champs = {}, noms = Object.keys(q.champs);
      noms.forEach(function (n, i) { champs[n] = { max: 4, etiquette: noms.length > 1 ? 'Case ' + (i + 1) : 'Résultat' }; });
      return { type: 'champs', touches: '1234567890'.split(''), champs: champs };
    },
    autresJustes: function (q) { return q.echange ? [MEP.litteral5N4.avec(q, { s3: q.champs.s4.v, s4: q.champs.s3.v })] : []; },
    exemples: function (q) {
      const L = MEP.litteral5N4, n = Object.keys(q.champs), c = {}, vide = {}, zero = {};
      c[n[n.length - 1]] = String(Number(q.champs[n[n.length - 1]].v) + 1); vide[n[0]] = ''; zero[n[0]] = '0' + q.champs[n[0]].v;
      return [[L.avec(q, c), 'faux'], [L.avec(q, vide), n.length > 1 ? 'incomplet' : 'vide'], [L.avec(q, zero), 'ecriture']];
    },
    outils: ['brouillon'],
    outilsPour: function (q) { return q.numero > 5 ? ['brouillon'] : []; }, // comme dans l’original, qui n’a pas de calculatrice
    brouillon: function (q) { return { lettres: q.lettres, sans: ['√'] }; },
    aide: function (zone) {
      const L = MEP.litteral5N4, bloc = function (l) { zone.append(MEP.lignesFormules(l)); };
      L.aide(zone, ['On remplace chaque lettre par la valeur donnée, en replaçant les signes × qui ne sont pas écrits. Puis on calcule en respectant les priorités.', 'Exemple : F = 5_t_ − 13 pour _t_ = 9. Entre 5 et _t_, le signe × n’est pas écrit.']);
      bloc([['F', '5t−13'], ['', '5×9−13'], ['', '45−13'], ['', '32']]);
      L.aide(zone, ['Exemple : G = _t_(4_t_ + 1) pour _t_ = 7. On calcule d’abord entre les parenthèses.']);
      bloc([['G', 't(4t+1)'], ['', '7×(4×7+1)'], ['', '7×(28+1)'], ['', '7×29'], ['', '203']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
