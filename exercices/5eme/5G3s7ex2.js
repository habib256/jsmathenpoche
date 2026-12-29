/*
 * 5G3s7ex2.js — « Démontrer qu’un parallélogramme est particulier »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Questions 1 à 3 : une étape. 5 à 8 : les deux particularités d'un carré.
  const UNE = { 1: ['egales'], 2: ['angle'], 3: ['perp'], 4: ['cotes'], 5: ['egales', 'perp'], 6: ['angle', 'perp'], 7: ['egales', 'cotes'], 8: ['angle', 'cotes'] };
  const CARRE = { 5: 'pc4', 6: 'pc1', 7: 'pc3', 8: 'pc2' };
  // Questions 4 et 5 : rectangle puis carré, ou losange puis carré.
  const DEUX = { 1: { 1: ['egales', 'perp'], 2: ['angle', 'perp'], 3: ['angle', 'cotes'], 4: ['egales', 'cotes'] }, 2: { 1: ['perp', 'egales'], 2: ['perp', 'angle'], 3: ['cotes', 'angle'], 4: ['cotes', 'egales'] } };
  const DEPUIS = { 1: { perp: 'pc6', cotes: 'pc5' }, 2: { angle: 'pc7', egales: 'pc8' } };
  const fiche = function (q) {
    const R = MEP.rediger5, P5 = MEP.prouver5, n = q.n, nom = n.slice(0, 4).join(''), deux = q.numero > 3, l = deux ? DEUX[q.genre][q.choix] : UNE[q.choix];
    const faits = l.map(function (c) { return P5.fait(n, c, q.k); }), livre = P5.livre(), fig = R.trace(n, R.points(n, q.m), true, {}), type = P5.NOMS[q.genre], dit = faits.map(function (x) { return x.texte; }).join(' ; ');
    l.forEach(function (c) { P5.coder(fig, n, c, q.k); });
    const f = { nom: nom, lettres: n.join(''), livre: livre, fig: fig, enonce: [nom + ' est un parallélogramme de centre ' + n[4] + '. On donne : ' + dit + '.', 'Montre que ' + nom + ' est un ' + (deux ? 'carré' : type) + '.'] };
    if (!deux) {
      f.juste = { p: q.choix < 5 ? P5.PROP[l[0]] : '5G3-' + CARRE[q.choix], m1: type };
      f.blocs = [{ titre: 'Données', partie: 'd', lignes: [nom + ' est un parallélogramme.'].concat(faits.map(function (x) { return 'On sait que ' + x.texte + '.'; })) }, { titre: 'Propriété', partie: 'p', lignes: ['{p}'] }, { titre: 'Conclusion', partie: 'c', lignes: ['Donc le quadrilatère ' + nom + ' est un {m1}.'] }];
      f.dire = q.choix < 5 ? 'Une seule particularité suffit pour passer du parallélogramme au ' + type + '.' : 'Il faut une particularité du rectangle et une particularité du losange pour obtenir un carré.';
      return f;
    }
    f.juste = { p1: P5.PROP[l[0]], m1: type, m2: type, p2: '5G3-' + DEPUIS[q.genre][l[1]], m3: 'carré' };
    f.blocs = [{ etape: 'Première étape' }, { titre: 'Données 1', lignes: [nom + ' est un parallélogramme et ' + faits[0].texte + '.'] }, { titre: 'Propriété 1', lignes: ['{p1}'] }, { titre: 'Conclusion 1', lignes: ['Donc le parallélogramme ' + nom + ' est un {m1}.'] },
      { etape: 'Deuxième étape' }, { titre: 'Données 2', lignes: [nom + ' est un {m2} et ' + faits[1].texte + '.'] }, { titre: 'Propriété 2', lignes: ['{p2}'] }, { titre: 'Conclusion 2', lignes: ['Donc ' + nom + ' est un {m3}.'] }];
    f.dire = 'La première donnée prouve que ' + nom + ' est un ' + type + '. La deuxième prouve que ce ' + type + ' est un carré.';
    return f;
  };
  const exo = {
    id: '5G3s7ex2',
    titre: 'Démontrer qu’un parallélogramme est particulier',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger', 'exercices/communs/5G3prouver'],
    preparer: function (alea) {
      const un = alea.melange([1, 2, 3]).map(function (g) { return [g, g === 1 ? alea.entier(1, 2) : g === 2 ? alea.entier(3, 4) : alea.entier(5, 8)]; }), g = alea.melange([1, 2]), c = alea.melange([1, 2, 3, 4]);
      return un.concat([[g[0], c[0]], [g[1], c[1]]]);
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1];
      return { numero: numero, genre: s[0], choix: s[1], n: MEP.rediger5.lettres(alea), m: MEP.prouver5.tirerForme(alea, numero > 3 ? 3 : s[0], alea.entier(4, 6)), k: alea.entier(0, 3) };
    },
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', orthographe: 'Attention à l’orthographe !' },
    messages: { faux: function (q, r) { return MEP.rediger5.message(fiche(q), r); } },
    verifier: function (q, r) { return MEP.rediger5.juger(fiche(q), r).code; },
    fautes: function (q, r) { return MEP.rediger5.juger(fiche(q), r).fautes; },
    solution: function (q) { return Object.assign({}, fiche(q).juste); },
    autresJustes: function (q) { return MEP.rediger5.autres(fiche(q)); },
    exemples: function (q) { return MEP.rediger5.exemples(fiche(q)); },
    explication: function (q) { return fiche(q).dire; },
    consigne: function (q) { return MEP.rediger5.consigne(fiche(q), q.numero < 4 ? 'Complète la propriété et la conclusion.' : 'Complète la démonstration (en deux étapes).'); },
    saisie: function (q) { return MEP.rediger5.saisie(fiche(q)); },
    figure: function (q, zone, champ) { MEP.rediger5.figure(fiche(q), zone, champ); },
    aide: function (zone) { MEP.prouver5.aide(zone, ['On sait que le quadrilatère est un parallélogramme. Repère ce que l’on sait de plus : ses angles, ses côtés consécutifs ou ses diagonales.', 'Ce qui suit « Si » dans la propriété doit correspondre à toutes les données utilisées.', 'En deux étapes : une fois la première conclusion écrite, elle devient une donnée de la deuxième étape.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
