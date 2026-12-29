/*
 * 5G6s3ex5.js — « Aire latérale d’un prisme (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Dix sortes de bases. cotes : longueurs a, b, c, d en suivant le contour (une lettre par côté) ; ok : condition sur les longueurs ;
  // contour : la base, dessinée avec ses vraies longueurs.
  const quatre = function (d) { return d[0] < d[2] && d[1] > d[3] && d[3] < d[2] && d[2] > d[1]; };
  const BASES = [
    { nom: 'parallélogramme', cotes: 'abab', contour: function (d, P) { return P.parallelogramme(d[0], d[1], 65); } },
    { nom: 'triangle', cotes: 'abc', ok: function (d) { return d[0] < d[1] + d[2] && d[1] < d[0] + d[2] && d[2] < d[0] + d[1]; }, contour: function (d, P) { return P.triangle(d[0], d[1], d[2]); } },
    { nom: 'losange', cotes: 'aaaa', contour: function (d, P) { return P.parallelogramme(d[0], d[0], 62); } },
    // La condition est celle de l'original : côtés du toit d'une « maison » dont les deux murs (c) sont égaux.
    { nom: 'pentagone', cotes: 'dcbac', ok: function (d) { return d[0] < d[1] && d[0] < d[2] && d[0] < d[3] && d[1] < d[2] && d[1] > d[3] && d[2] > d[3] && d[1] < d[0] + d[3]; }, contour: function (d, P) { return P.inscrit([d[3], d[2], d[1], d[0], d[2]]); } },
    { nom: 'trapèze', cotes: 'cbad', ok: function (d, P) { return quatre(d) && !!P.trapeze(d[2], d[1], d[0], d[3]); }, contour: function (d, P) { return P.trapeze(d[2], d[1], d[0], d[3]); } },
    { nom: 'hexagone', cotes: 'baabcc', ok: function (d) { return d[0] > d[1] && d[0] > d[2]; }, contour: function (d, P) { return P.inscrit([d[1], d[0], d[0], d[1], d[2], d[2]]); } },
    { nom: 'triangle rectangle', cotes: 'bca', triplet: true, droits: [0], contour: function (d) { return [[0, 0], [d[1], 0], [0, d[0]]]; } },
    { nom: 'trapèze', cotes: 'caab', ok: function (d, P) { return d[0] < d[1] && d[1] < d[2] && d[2] < 2 * d[0] + d[1] && !!P.trapeze(d[2], d[0], d[0], d[1]); }, contour: function (d, P) { return P.trapeze(d[2], d[0], d[0], d[1]); } },
    { nom: 'hexagone', cotes: 'abcabc', ok: function (d) { return d[0] < d[1] && d[1] < d[2]; }, contour: function (d, P) { return P.inscrit([d[0], d[1], d[2], d[0], d[1], d[2]]); } },
    // Hexagone en L : a et b sont les plus grands côtés. Les autres côtés, ajoutés deux à deux, redonnent a et b.
    { nom: 'hexagone', cotes: 'aeeeeb', equerre: true, droits: [0, 1, 2, 4, 5], contour: function (d, P) { return P.equerre(d[0], d[1], Math.min(d[0], d[1]) * .4); } }
  ];

  const exo = {
    id: '5G6s3ex5',
    titre: 'Aire latérale d’un prisme (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/6G7solides', 'exercices/communs/5G6prismes'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: 'Faux !', perimetre: 'C’est le périmètre de la base, pas l’aire latérale !',
      cotes: function (q) { return BASES[q.base].equerre ? 'As-tu compté tous les côtés de la base ? Elle en a six !' : 'As-tu compté tous les côtés de la base ? Regarde les côtés codés !'; }
    },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) {
      const P = MEP.prismes5, k = partie.serie[numero - 1], b = BASES[k], e = function () { return alea.entier(2, 10); };
      let d;
      if (b.triplet) { const c = alea.entier(1, 5); d = [3 * c, 4 * c, 5 * c, 0]; } else do d = [e(), e(), e(), e()]; while (b.ok && !b.ok(d, P));
      return { base: k, d: d, h: e(), unite: alea.entier(1, 4), debout: alea.entier(0, 1) === 1 };
    },
    longueur: function (q, l) { return q.d['abcd'.indexOf(l)]; },
    longueurs: function (q) { return BASES[q.base].equerre ? [q.d[0], q.d[1], q.d[0], q.d[1]] : BASES[q.base].cotes.split('').map(function (l) { return exo.longueur(q, l); }); },
    somme: function (l) { return l.reduce(function (s, n) { return s + n; }, 0); },
    perimetre: function (q) { return exo.somme(exo.longueurs(q)); },
    ecrites: function (q) { return BASES[q.base].cotes.replace(/e/g, '').split('').filter(function (l, i, t) { return t.indexOf(l) === i; }); }, // une cote par longueur
    attendu: function (q) { return exo.perimetre(q) * q.h; },
    pieges: function (q) { return [[exo.somme(exo.ecrites(q).map(function (l) { return exo.longueur(q, l); })) * q.h, 'cotes'], [exo.perimetre(q), 'perimetre']].filter(function (p) { return p[0] !== exo.attendu(q); }); },
    verifier: function (q, r) { return MEP.prismes5.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const p = exo.perimetre(q), u = MEP.prismes5.UNITES[q.unite], r = MEP.prismes5.t(exo.attendu(q));
      return (BASES[q.base].equerre ? 'Les quatre petits côtés de la base, mis bout à bout, remplacent un côté de ' + q.d[0] + ' ' + u + ' et un côté de ' + q.d[1] + ' ' + u + '. ' : '') +
        'Périmètre de la base : ' + exo.longueurs(q).join(' + ') + ' = ' + p + ', donc ' + p + ' ' + u + '. Aire latérale = périmètre de la base × hauteur = ' + p + ' × ' + q.h + ' = ' + r + '. L’aire latérale est ' + r + ' ' + u + '².';
    },
    consigne: function (q, champ) {
      const P = MEP.prismes5, b = BASES[q.base], code = b.cotes.length > exo.ecrites(q).length;
      return [P.p('Un prisme droit a pour base un ' + b.nom + '. Calcule son aire latérale.')].concat(code && q.base ? [P.p('Les côtés qui portent la même marque ont la même longueur.', 'mode')] : [],
        P.p(['L’aire latérale de ce prisme est : ', champ('reponse'), ' ' + P.UNITES[q.unite] + '²']));
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 9 },
    outils: ['calculatrice'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    figure: function (q, zone) {
      const P = MEP.prismes5, b = BASES[q.base], u = ' ' + P.UNITES[q.unite], codes = {}, vus = {};
      const cotes = [], repetes = b.cotes.split('').filter(function (l, i, t) { return t.indexOf(l) !== i; }).filter(function (l, i, t) { return t.indexOf(l) === i; });
      b.cotes.split('').forEach(function (l, i) {
        if (l !== 'e' && !vus[l]) { vus[l] = true; cotes.push([b.cotes.split('').map(function (m, k) { return m === l ? k : -1; }).filter(function (k) { return k >= 0; }), exo.longueur(q, l) + u]); }
        if (q.base && !b.equerre && repetes.indexOf(l) >= 0) codes[i] = repetes.indexOf(l) + 1;
      });
      if (b.equerre) { codes[1] = 1; codes[4] = 1; } // les deux bouts du L
      P.dessiner(zone, { base: b.contour(q.d, P), hauteur: q.h, debout: q.debout, angle: q.debout ? 50 : 40, cotes: cotes, codes: codes, droits: b.droits, haut: q.h + u, titre: 'Prisme droit ; sa base est un ' + b.nom });
    },
    aide: function (zone) {
      MEP.prismes5.aideLaterale(zone);
      MEP.prismes5.puces(zone, ['Pour le périmètre, fais le tour de la base et compte chaque côté. Deux côtés qui portent la même marque ont la même longueur.', 'Les côtés opposés d’un parallélogramme ont la même longueur.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
