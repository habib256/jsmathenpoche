/*
 * 3G3s5ex7.js — « Tronc de pyramide »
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
    id: '3G3s5ex7',
    titre: 'Tronc de pyramide',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '^', '√'] },
    // Pyramide SABCD (longueurs en dixièmes de centimètre) et couvercle SEFGH, réduction de rapport n/d.
    preparer: function (alea) {
      const s = {};
      do {
        s.d = alea.un([7, 3]); s.n = s.d === 7 ? alea.entier(2, 5) : alea.entier(1, 2);
        const c = s.d === 7 ? 7 : 6, l = alea.entier(11, 20), L = alea.entier(l + 2, 37), h = alea.entier(15, 25);
        s.l = c * l; s.L = c * L; s.h = c * h;
      } while (!MEP.loinDuMilieu(exo.tronc(s), 0));
      s.donnee = alea.un(['SO’', 'EF', 'FG']);
      return s;
    },
    volume: function (s) { const x = MEP.sections3G3.dix; return x(s.L) + '×' + x(s.l) + '×' + x(s.h) + '/3'; },
    entier3: function (s) { return s.L * s.l * s.h % 3 === 0; },   // le volume est-il un nombre décimal ?
    tronc: function (s) { const a = s.d * s.d * s.d; return exo.volume(s) + '×' + (a - s.n * s.n * s.n) + '/' + a; },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    // Codes de la première question : juste vide ecriture zeros quotient decimal trois pasdecimal faux.
    comparerVolume: function (q, r) {
      const S = MEP.sections3G3, l = String(r || '').split('/');
      if (!r) return 'vide';
      if (l.length > 2 || l.some(function (x) { return !MEP.lireNombre(x).valeur; })) return 'ecriture';
      if (l.some(S.zeros)) return 'zeros';
      const v = MEP.reel(l.length > 1 ? '(' + l[0] + ')/(' + l[1] + ')' : l[0]), egal = !v.erreur && v.egale(MEP.reel(exo.volume(q)));
      if (exo.entier3(q)) return !egal ? 'faux' : l.length > 1 ? 'decimal' : 'juste';
      return l.length < 2 ? 'pasdecimal' : !egal ? 'faux' : MEP.reel(l[1]).egale(MEP.reel('3')) ? 'juste' : 'trois';
    },
    ecrire: function (q) { const S = MEP.sections3G3; return exo.entier3(q) ? S.exact(exo.volume(q)) : S.exact(exo.volume(q) + '×3') + '/3'; },
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, n = q.numero, cm = function (v) { return S.lire(S.dix(v)) + ' cm'; }, a = q.n * q.n * q.n, b = q.d * q.d * q.d, k = q.n + '/' + q.d;
      const boite = 'Une boîte a la forme d’une pyramide SABCD de base rectangulaire et de hauteur [SO]. AB = ' + cm(q.L) + ', BC = ' + cm(q.l) + ' et SO = ' + cm(q.h) + '.', figure = function (zone) { exo.dessiner(q, zone); };
      const fraction = function (x, y, textes, avant, explication) { return S.temps({ champs: { a: S.nb(x, { max: 5, etiquette: 'Numérateur' }), b: S.nb(y, { max: 5, etiquette: 'Dénominateur' }) }, fractions: [{ champs: ['a', 'b'], valeur: [x, y] }], consigne: function (champ) { return textes.map(p).concat([p([avant, S.f('{a}/{b}', champ), ' .']), p('Écris une fraction irréductible.')]); }, explication: explication, figure: figure }); };
      if (n === 1) {
        const v = exo.ecrire(q), base = S.exact(S.dix(q.L) + '×' + S.dix(q.l)), faux = S.exact(exo.volume(q) + '×3'); // on a oublié de diviser par 3
        return [{
          remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Le nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', decimal: 'Le volume peut s’écrire sous la forme d’un nombre décimal !', trois: 'Écris le volume sous la forme d’un quotient de dénominateur 3 !' },
          messages: { faux: 'Faux !', pasdecimal: 'Faux ! Le volume n’est pas un nombre décimal !' },
          consigne: function (q, champ) { return [p(boite), p('Calcule la valeur exacte de son volume V, en cm³. Écris un nombre décimal si c’est possible, sinon un quotient de dénominateur 3 (avec la touche /).'), p(['V = ', S.serre([champ('reponse'), ' cm³'])])]; },
          saisie: function () { return { type: 'champs', touches: S.CHIFFRES.concat(',', '/'), max: 11, etiquette: 'Volume exact', classe: 'long' }; },
          verifier: exo.comparerVolume, solution: function () { return v; },
          exemples: function () {
            const l = [[faux + '/2', 'faux'], ['2,,5', 'ecriture'], ['0' + v, 'zeros']];
            return l.concat(exo.entier3(q) ? [[faux, 'faux'], [faux + '/3', 'decimal']] : [[faux, 'pasdecimal'], [S.exact(faux + '×2') + '/6', 'trois'], [S.arrondi(exo.volume(q), 2), 'pasdecimal']]);
          },
          explication: function () { return S.lignes(['Volume d’une pyramide : aire de la base × hauteur ÷ 3.', S.f('V = (' + S.dix(q.L) + '×' + S.dix(q.l) + '×' + S.dix(q.h) + ')/3 = (' + base + '×' + S.dix(q.h) + ')/3'), ['V = ', S.f(v), ' cm³']]); },
          figure: function (q, zone) { figure(zone); }
        }];
      }
      if (n === 2) {
        const g = { 'SO’': ['SO', q.h], EF: ['AB', q.L], FG: ['BC', q.l] }[q.donnee], petit = S.dix(g[1] * q.n / q.d);
        return [fraction(q.n, q.d, [boite, 'Un plan parallèle à la base la coupe suivant EFGH. Le couvercle est la pyramide SEFGH, et ' + q.donnee + ' = ' + S.lire(petit) + ' cm.'], 'Le couvercle est une réduction de la boîte, de coefficient ', ['Le coefficient est le quotient de deux longueurs qui se correspondent :', S.f(q.donnee + '/' + g[0] + ' = ' + petit + '/' + S.dix(g[1]) + ' = ' + k)])];
      }
      if (n === 3) return [fraction(a, b, [['Le couvercle SEFGH est une réduction de la boîte SABCD, de coefficient ', S.f(k), '.']], 'Pour obtenir le volume du couvercle, on multiplie celui de la boîte par ', ['Dans une réduction de coefficient k, les volumes sont multipliés par k³.', S.f('(' + k + ')³ = ' + a + '/' + b)])];
      if (n === 4) return [fraction(b - a, b, [['Le volume du couvercle SEFGH est égal à ', S.f(a + '/' + b), ' du volume V de la boîte SABCD.'], 'Quand on enlève le couvercle, il reste un tronc de pyramide.'], 'Pour obtenir le volume du tronc, on multiplie V par ', ['Volume du tronc = volume de la boîte − volume du couvercle.', S.f('1−' + a + '/' + b + ' = ' + (b - a) + '/' + b)])];
      return [S.temps({
        champs: { v: S.nb(exo.tronc(q), { rang: 0, etiquette: 'Volume du tronc' }) },
        consigne: function (champ) { return [p(['Volume de la boîte SABCD : ', S.f('V = ' + exo.ecrire(q)), ' cm³. Le volume du tronc est égal à ', S.f((b - a) + '/' + b), ' de V.']), p('Calcule le volume du tronc, arrondi au cm³.'), p(['Volume du tronc ≈ ', S.serre([champ('v'), ' cm³'])])]; },
        explication: [S.f((b - a) + '/' + b + '×' + exo.ecrire(q)), 'Le volume du tronc est d’environ ' + S.montrer(exo.tronc(q), 0) + ' cm³.'], figure: figure
      })];
    },
    // Quatre points de vue possibles : le premier où aucun nom de point n'en touche un autre.
    dessiner: function (q, zone) {
      const place = MEP.html('div', {}), libre = function () {
        const b = [].slice.call(place.querySelectorAll('text')).map(function (t) { const r = t.getBBox(); return [r.x, r.x + r.width, r.y + .2 * r.height, r.y + .8 * r.height]; });
        return b.every(function (u, i) { return b.slice(i + 1).every(function (v) { return u[1] <= v[0] || v[1] <= u[0] || u[3] <= v[2] || v[3] <= u[2]; }); });
      };
      zone.append(place);
      [[24, 18], [30, 22], [24, 24], [20, 26]].some(function (vue) { MEP.vider(place); exo.pyramide(q, place, vue); return libre(); });
    },
    pyramide: function (q, zone, vue) {
      const L = q.L / 10, l = q.l / 10, h = q.h / 10, k = q.n / q.d, pts = { O: [L / 2, l / 2, 0], 'O’': ['sur', 'S', 'O', k] };
      ['A', 'B', 'C', 'D'].forEach(function (n, i) { pts['EFGH'[i]] = ['sur', 'S', n, k]; });
      MEP.dessinerSolide(MEP.sections3G3.svg(zone, 'Pyramide SABCD coupée par un plan parallèle à sa base, suivant EFGH', 460, 420), MEP.solide('pyramide', { base: [[0, 0], [L, 0], [L, l], [0, l]], sommet: [L / 2, l / 2, h], noms: 'ABCDS' }), { vue: vue, points: q.numero === 1 ? { O: pts.O } : pts, section: q.numero === 1 ? undefined : { plan: { hauteur: h * (1 - k) } }, segments: [['S', 'O']] });
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, [['Volume d’une pyramide : aire de la base × hauteur ÷ 3. Exemples : ', S.f('(6×4×5)/3 = 40'), ' est un nombre décimal ; ', S.f('(4×2×5)/3 = 40/3'), ' n’en est pas un : on garde le quotient.'], ['Coefficient d’une réduction : longueur du petit solide ÷ longueur correspondante du grand. Exemple : 4,5 cm et 6 cm. ', S.f('4,5/6 = 45/60 = 3/4'), '.'],
        ['Les volumes sont multipliés par k³. Exemple : ', S.f('(3/4)³ = 27/64'), '.'], ['Tronc = grande pyramide − petite pyramide. Si le grand volume est 1 unité, il reste ', S.f('1−27/64 = 64/64−27/64 = 37/64'), '.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
