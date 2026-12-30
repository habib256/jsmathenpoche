/*
 * 5G3s7ex3.js — « Démontrer qu’un quadrilatère est un rectangle ou un losange »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PREUVES = ['', 'Ses côtés opposés sont parallèles deux à deux.', 'Ses diagonales ont le même milieu ', 'Deux de ses côtés opposés sont parallèles et de même longueur.', 'Ses côtés opposés sont deux à deux de même longueur.'];
  const DITS = { egales: 'Ses diagonales ont la même longueur.', angle: 'Deux côtés consécutifs sont perpendiculaires.', perp: 'Ses diagonales sont perpendiculaires.', cotes: 'Deux côtés consécutifs ont la même longueur.' };
  const fiche = function (q) {
    const R = MEP.rediger5, P5 = MEP.prouver5, n = q.n, nom = n.slice(0, 4).join(''), type = P5.NOMS[q.genre], a = P5.preuve(n, q.a), livre = P5.livre(), j = {}, tout = q.numero > 2;
    const diagonales = q.a === 2 || q.b === 'egales' || q.b === 'perp', fig = R.trace(n, R.points(n, q.m), diagonales, {}), x = function (oui, place, v) { if (!oui) return v; j[place] = v; return '{' + place + '}'; };
    P5.coderPreuve(fig, n, q.a);
    P5.coder(fig, n, q.b, q.k);
    const propriete = function (id) { const p = MEP.proprietes[id]; return 'Si ' + p.hypothese + ', alors ' + p.conclusion + '.'; };
    const cote = function (i) { return n[i % 4] + n[(i + 1) % 4]; }, paire = function (i, mot, w) { const s = x(tout, 'g' + (2 * i + 1), cote(i)), t = x(tout, 'g' + (2 * i + 2), cote(i + 2)); return mot === 'parallèles' ? 'Les droites (' + s + ') et (' + t + ') sont ' + x(tout, w, mot) + '.' : 'Les côtés [' + s + '] et [' + t + '] ont la même ' + x(tout, w, mot) + '.'; };
    let d1, egaux = [];
    if (q.a === 2) d1 = ['Les diagonales [' + x(tout, 'g1', n[0] + n[2]) + '] et [' + x(tout, 'g2', n[1] + n[3]) + '] ont le même ' + x(tout, 'm4', 'milieu') + '.'];
    else if (q.a === 3) {
      d1 = [paire(0, 'parallèles', 'm4'), 'Les côtés [' + x(tout, 'g3', cote(0)) + '] et [' + x(tout, 'g4', cote(2)) + '] ont la même ' + x(tout, 'm5', 'longueur') + '.'];
    } else d1 = [paire(0, q.a === 1 ? 'parallèles' : 'longueur', 'm4'), paire(1, q.a === 1 ? 'parallèles' : 'longueur', 'm5')];
    if (tout) { egaux = [['g1', 'g2']]; if (q.a !== 2) egaux.push(['g3', 'g4']); if (q.a === 1 || q.a === 4) egaux.push([['g1', 'g2'], ['g3', 'g4']]); }
    if (q.numero !== 1) j.p1 = a.p;
    const c1 = 'Donc ' + nom + ' est un ' + x(q.numero !== 2, 'm1', 'parallélogramme') + '.';
    const fait = P5.fait(n, q.b, q.k), d2 = [nom + ' est un ' + x(q.numero !== 2, 'm2', 'parallélogramme') + '.', fait.trou(x(tout, 'g5', fait.a), x(tout, 'g6', fait.b), x(tout, 'm6', fait.m)).replace(/^l/, 'L') + '.'];
    if (tout) egaux.push(['g5', 'g6']);
    if (q.numero !== 1) j.p2 = P5.PROP[q.b];
    const c2 = 'Donc le quadrilatère ' + nom + ' est un ' + x(q.numero !== 2, 'm3', type) + '.';
    const f = { nom: nom, lettres: n.join(''), livre: livre, fig: fig, juste: j, egaux: egaux, variantes: q.a === 2 && j.p1 ? { p1: ['5G3-pp4'] } : {} };
    // Énoncé en phrases : deux côtés consécutifs quelconques conviennent, car ABCD est déjà un parallélogramme.
    if (q.numero === 3 && (q.b === 'angle' || q.b === 'cotes')) f.solutions = [0, 1, 2, 3].map(function (i) { const g = P5.fait(n, q.b, q.k + i); return Object.assign({}, j, { g5: g.a, g6: g.b }); });
    f.enonce = (q.numero > 3 ? [nom + ' est un quadrilatère non croisé. Lis les données dans les codages de la figure.'] : [nom + ' est un quadrilatère non croisé. ' + (q.a === 2 ? PREUVES[2] + n[4] + '.' : PREUVES[q.a]) + ' ' + DITS[q.b]])
      .concat(['a) Montre que le quadrilatère ' + nom + ' est un parallélogramme.', 'b) Montre que c’est un ' + type + '.']);
    f.blocs = [{ etape: 'Question a)' }, { titre: 'Données 1', lignes: d1 }, { titre: 'Propriété 1', lignes: [q.numero === 1 ? propriete(a.p) : '{p1}'] }, { titre: 'Conclusion 1', lignes: [c1] },
      { etape: 'Question b)' }, { titre: 'Données 2', lignes: d2 }, { titre: 'Propriété 2', lignes: [q.numero === 1 ? propriete(P5.PROP[q.b]) : '{p2}'] }, { titre: 'Conclusion 2', lignes: [c2] }];
    f.dire = a.dit + ' : c’est un parallélogramme. De plus, ' + fait.texte + ' : c’est un ' + type + '.';
    return f;
  };
  const exo = {
    id: '5G3s7ex3',
    titre: 'Démontrer qu’un quadrilatère est un rectangle ou un losange',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger', 'exercices/communs/5G3prouver'],
    styles: ['exercices/5eme/5G3livre'],
    preparer: function (alea) {
      const g = alea.melange([1, 2]), h = alea.melange([1, 2]), a = alea.melange([1, 2, 3, 4]).slice(0, 3).concat([2, 2]);
      return [g[0], g[1], g[0], h[0], h[1]].map(function (genre, i) { return [genre, a[i], genre === 1 ? alea.un(['egales', 'angle']) : a[i] === 4 ? 'perp' : alea.un(['perp', 'cotes'])]; });
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1];
      return { numero: numero, genre: s[0], a: s[1], b: s[2], n: MEP.rediger5.lettres(alea), m: MEP.prouver5.tirerForme(alea, s[0], alea.entier(4, 6)), k: alea.entier(0, 3) };
    },
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', orthographe: 'Attention à l’orthographe !' },
    messages: { faux: function (q, r) { return MEP.rediger5.message(fiche(q), r); } },
    verifier: function (q, r) { return MEP.rediger5.juger(fiche(q), r).code; },
    fautes: function (q, r) { return MEP.rediger5.juger(fiche(q), r).fautes; },
    solution: function (q) { return Object.assign({}, fiche(q).juste); },
    autresJustes: function (q) { return MEP.rediger5.autres(fiche(q)); },
    exemples: function (q) { return MEP.rediger5.exemples(fiche(q)); },
    explication: function (q) { return fiche(q).dire; },
    consigne: function (q) { return MEP.rediger5.consigne(fiche(q), 'Lis attentivement la démonstration, puis complète-la.'); },
    saisie: function (q) { return MEP.rediger5.saisie(fiche(q)); },
    figure: function (q, zone, champ) { MEP.rediger5.figure(fiche(q), zone, champ); },
    aide: function (zone) { MEP.prouver5.aide(zone, ['Question a) : cherche ce que l’on sait des côtés opposés ou des diagonales, et choisis une propriété de la partie « Prouver que c’est un parallélogramme ».', 'Question b) : le quadrilatère est maintenant un parallélogramme. Utilise l’autre donnée : un angle, deux côtés consécutifs ou les diagonales.', 'Sur la figure, les segments qui portent la même marque ont la même longueur.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
