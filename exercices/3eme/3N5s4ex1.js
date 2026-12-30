/*
 * 3N5s4ex1.js — « Encadrements »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; };
  const exo = {
    id: '3N5s4ex1',
    titre: 'Encadrements',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return I().remarques(['incomplet', 'ecriture', 'zeros', 'calculer']); },
    get messages() { return I().messages(['faux', 'sens']); },
    // 1 : x + c ; 2 et 3 : ax ; 4 à 6 : ax + c ; 7 et 8 : (c − x)/d ; 9 et 10 : à partir de π ou d'un cosinus. Le signe du facteur alterne.
    preparer: function (alea) { return { signe: alea.melange([1, -1]), suite: alea.signe(), fin: alea.signe(), pi: alea.entier(0, 1) }; },
    // Un encadrement à compléter : g s e s d, ou lu dans l'autre sens.
    ligne: function (rang, alea, e, g, s, d, centimes) {
      const i = I(), noms = ['m', 's', 't', 'n'].map(function (k) { return k + rang; }), o = alea.melange(i.famille(s)), retour = {};
      retour[noms[0]] = d; retour[noms[1]] = retour[noms[2]] = i.contraire(s); retour[noms[3]] = g;
      return { texte: '{' + noms[0] + '} {' + noms[1] + '} $' + e + '$ {' + noms[2] + '} {' + noms[3] + '}', retour: retour,
        champs: [{ n: noms[0], g: 'n', v: g, e: 'Borne de gauche', max: 6, centimes: centimes }, i.champSigne(noms[1], s, o, 'Premier signe'), i.champSigne(noms[2], s, o, 'Deuxième signe'), { n: noms[3], g: 'n', v: d, e: 'Borne de droite', max: 6, centimes: centimes }] };
    },
    tirer: function (numero, alea, partie) {
      const i = I(), S = partie.serie, s = alea.un(['<', '≤']), x = alea.un(['a', 'b', 'c', 'x', 'y', 'z']), d = function (n) { return i.d(n, 1); };
      if (numero === 7 || numero === 8) {
        const t = i.jusqua(function () { const c = alea.entier(1, 10), k = alea.entier(2, 8), r = alea.signe() * alea.entier(5, 35), u = r + alea.entier(1, 7); return { c: c, k: k, r: r, u: u, a: r * k + 10 * c, b: u * k + 10 * c }; }, function (w) { return w.a * w.b > 0 && w.r * w.u > 0; });
        const neg = numero === 8, k = neg ? -t.k : t.k, f = neg ? s : i.contraire(s), g = d(neg ? t.r : -t.r), h = d(neg ? t.u : -t.u), num = t.c + '−' + x, e = '(' + num + ')/(' + i.n(k) + ')', L = exo.ligne(1, alea, e, g, f, h), o = i.contraire(s), donnee = d(t.a) + ' ' + s + ' ' + x + ' ' + s + ' ' + d(t.b);
        return { bas: ['Sachant que $' + donnee + '$, donne un encadrement de $' + e + '$ :', L.texte], champs: L.champs, variantes: [L.retour],
          corr: ['On multiplie par −1, l’ordre change : $' + i.oppose(d(t.a)) + ' ' + o + ' −' + x + ' ' + o + ' ' + i.oppose(d(t.b)) + '$.', 'On ajoute ' + t.c + ' : $' + d(10 * t.c - t.a) + ' ' + o + ' ' + num + ' ' + o + ' ' + d(10 * t.c - t.b) + '$.',
            'On divise par $' + i.n(k) + '$, qui est ' + (neg ? 'négatif, l’ordre change' : 'positif, l’ordre ne change pas') + ' : $' + g + ' ' + f + ' ' + e + ' ' + f + ' ' + h + '$.'] };
      }
      const pos = numero < 4 ? S.signe[numero % 2] : numero < 7 ? (numero % 2 ? 1 : -1) * S.suite : (numero % 2 ? 1 : -1) * S.fin;
      const k = numero === 1 ? 1 : pos * alea.entier(2, 10), c = numero === 2 || numero === 3 ? 0 : alea.signe() * alea.entier(1, 9), f = k < 0 ? i.contraire(s) : s;
      const suite = function (nom, a, b, rang) { // a, b : bornes comptées en dixièmes ou centièmes
        const u = Math.pow(10, rang), w = function (n) { return i.d(n, rang); }, e = numero > 8 ? i.l([[k, '§'], [c, '']]).replace('§', nom) : i.l([[k, nom], [c, '']]), g = w(k * a + c * u), h = w(k * b + c * u), corr = [];
        if (k !== 1) corr.push('On multiplie par $' + i.n(k) + '$, qui est ' + (k > 0 ? 'positif, l’ordre ne change pas' : 'négatif, l’ordre change') + ' : $' + w(k * a) + ' ' + f + ' ' + i.mono(k, nom) + ' ' + f + ' ' + w(k * b) + '$.');
        if (c) corr.push('On ' + (c > 0 ? 'ajoute ' : 'soustrait ') + Math.abs(c) + ', l’ordre ne change pas : $' + g + ' ' + f + ' ' + e + ' ' + f + ' ' + h + '$.');
        return { e: e, g: g, h: h, corr: corr };
      };
      if (numero < 7) {
        const a = alea.signe() * alea.entier(11, 71), b = i.jusqua(function () { return a + alea.entier(1, 15); }, function (z) { return a * z > 0; }), r = suite(x, a, b, 1), L = exo.ligne(1, alea, r.e, r.g, f, r.h);
        return { bas: ['Sachant que $' + d(a) + ' ' + s + ' ' + x + ' ' + s + ' ' + d(b) + '$, donne un encadrement de $' + r.e + '$ :', L.texte], champs: L.champs, variantes: [L.retour], corr: r.corr };
      }
      const pi = (numero + S.pi) % 2 === 0, angle = alea.entier(35, 55), nom = pi ? 'π' : 'cos(' + angle + '°)', rang = pi ? 1 : 2;
      const a = pi ? 31 : [81, 80, 79, 78, 77, 76, 75, 74, 73, 71, 70, 69, 68, 66, 65, 64, 62, 61, 60, 58, 57][angle - 35], r = suite(nom, a, a + 1, rang), L = exo.ligne(1, alea, nom, i.d(a, rang), s, i.d(a + 1, rang), !pi), M = exo.ligne(2, alea, r.e, r.g, f, r.h, !pi); // au centième : 0,70 est accepté
      return { bas: ['En utilisant la calculatrice, donne un encadrement ' + (pi ? 'au dixième' : 'au centième') + ' de $' + nom + '$ :', L.texte, 'Déduis-en un encadrement de $' + r.e + '$ :', M.texte], champs: L.champs.concat(M.champs), variantes: [L.retour, M.retour, Object.assign({}, L.retour, M.retour)],
        corr: ['La calculatrice donne ' + (pi ? 'π ≈ 3,14' : 'une valeur comprise entre ' + i.d(a, 2) + ' et ' + i.d(a + 1, 2)) + ', donc $' + i.d(a, rang) + ' ' + s + ' ' + nom + ' ' + s + ' ' + i.d(a + 1, rang) + '$.'].concat(r.corr) };
    },
    aide: function (zone) {
      I().aide(zone, ['Fais la même opération sur les trois membres de l’encadrement.', 'L’ordre ne change pas quand on ajoute ou soustrait un même nombre, ou quand on multiplie ou divise par un nombre strictement positif. Il change quand on multiplie ou divise par un nombre strictement négatif.',
        'Exemple : on sait que $12 < t < 15$. Pour encadrer $−20t+7$ :', { l: [[null, '−240 > −20t > −300'], [null, '−233 > −20t+7 > −293']] }, 'On peut aussi l’écrire dans l’autre sens : $−293 < −20t+7 < −233$.', 'Un encadrement au dixième a deux bornes qui se suivent, comme 8,4 et 8,5 ; un encadrement au centième, comme 8,46 et 8,47.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
