/*
 * 5G3s7ex5.js — « Démontrer pour déduire une particularité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMBRE = 8, BRANCHES = {};
  const FIN = { 4: 13, 5: 12, 6: 15, 7: 14 };
  const justes = function (q) { return { a: 'd' + q.a, c: 'd8', b: 'd' + q.b, e: 'd' + (q.b < 6 ? 9 : 10), g: 'd' + FIN[q.b] }; };
  const PREPARER = function (alea) {
    const g = alea.melange([9, 10]).concat(alea.melange([9, 10])); // un rectangle et un losange dans chaque paire de questions, comme l'original
    return alea.melange([0, 1, 2, 3]).concat([alea.entier(0, 3)]).map(function (a, i) { const type = i < 4 ? g[i] : alea.entier(9, 10); return { a: a, b: type === 9 ? alea.entier(4, 5) : a === 1 ? 7 : alea.entier(6, 7), d: 0 }; });
  };
  const FORME = function (s) { return s.b < 6 ? 1 : 2; };
  const AUTRES = function () { return []; };
  const EXEMPLES = function (q) { const s = justes(q); return [[Object.assign({}, s, { e: q.b < 6 ? 'd10' : 'd9' }), 'faux'], [Object.assign({}, s, { g: 'd11' }), 'faux'], [Object.assign({}, s, { g: '' }), 'incomplet'], [Object.assign({}, s, { a: q.a === 3 ? 'd0' : 'd3' }), 'faux']]; };
  const CIBLE = function (q) { // ce qu'il faut démontrer
    const P5 = MEP.prouver5, n = q.n;
    if (q.b === 5) return P5.fait(n, 'angle', q.k);
    return P5.fait(n, { 4: 'egales', 6: 'perp', 7: 'cotes' }[q.b], q.k);
  };
  const EXPLIQUER = function (q) { // la démonstration rédigée de l'original
    const P5 = MEP.prouver5, n = q.n, nom = n.slice(0, 4).join(''), type = q.b < 6 ? 'rectangle' : 'losange', c = CIBLE(q);
    P5.livre();
    const si = function (id) { const p = MEP.proprietes[id]; return 'Si ' + p.hypothese + ', alors ' + p.conclusion + '.'; };
    return 'Démonstration rédigée : ' + P5.preuve(n, P5.PREUVE[q.a]).dit + '. ' + si(P5.preuve(n, P5.PREUVE[q.a]).p) + ' Donc ' + nom + ' est un parallélogramme. De plus, ' + P5.fait(n, P5.FAIT[q.b], q.k).texte + '. ' + si(P5.PROP[P5.FAIT[q.b]]) + ' Donc ' + nom + ' est un ' + type + '. ' + si('5G3-' + { 4: 'r5', 5: 'r1', 6: 'l4', 7: 'l1' }[q.b]) + ' Donc ' + c.texte + '.';
  };
  const QUESTION = function (q) {
    const c = CIBLE(q);
    return c.m === 'longueur' ? 'Montre que les segments [' + c.a + '] et [' + c.b + '] ont la même longueur.' : 'Montre que les droites (' + c.a + ') et (' + c.b + ') sont perpendiculaires.';
  };
  const SCHEMA = function (q) {
    return { boites: {
      a: { rang: 1, colonne: 1, genre: 'donnee', contenu: ['Le quadrilatère ' + q.n.slice(0, 4).join('') + ' a : ', '{a}'] }, c: { rang: 2, colonne: 1, titre: 'Conclusion 1', contenu: '{c}' },
      b: { rang: 3, colonne: 1, genre: 'donnee', contenu: ['De plus, il a : ', '{b}'] }, e: { rang: 4, colonne: 1, titre: 'Conclusion 2', contenu: '{e}' }, g: { rang: 5, colonne: 1, genre: 'conclusion', contenu: '{g}' } },
    liens: [['a', 'c'], ['c', 'b'], ['b', 'e'], ['e', 'g']] };
  };
  const CIBLES = { a: { etiquette: 'Première donnée' }, c: { etiquette: 'Conclusion 1' }, b: { etiquette: 'Deuxième donnée' }, e: { etiquette: 'Conclusion 2' }, g: { etiquette: 'Conclusion finale' } };
  const CONSEILS = ['Commence par prouver que le quadrilatère est un parallélogramme : regarde ses côtés opposés, ou les milieux de ses diagonales.', 'Une autre donnée prouve ensuite que c’est un rectangle ou un losange.', 'La nature du quadrilatère donne enfin la particularité demandée : quatre angles droits ou diagonales de même longueur pour un rectangle ; quatre côtés de même longueur ou diagonales perpendiculaires pour un losange.'];
  const juger = function (q, r) { return MEP.fautesRedaction(r, justes(q), BRANCHES); };
  const etiquettes = function (q) { const P5 = MEP.prouver5; return P5.DONNEES.concat(P5.CONCLUSIONS.slice(0, NOMBRE)); };
  const exo = {
    id: '5G3s7ex5',
    titre: 'Démontrer pour déduire une particularité',
    questions: 5,
    essais: 2,
    styles: ['exercices/5eme/5G3organigrammes'],
    modules: ['demonstration', 'etiquettes', 'champs', 'deroulement', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger', 'exercices/communs/5G3prouver'],
    remarques: { vide: 'Il faut placer des étiquettes !', incomplet: 'Ta réponse est incomplète !' },
    messages: { faux: function (q, r) { return MEP.direFautes(juger(q, r).nombre); } },
    preparer: PREPARER,
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1];
      return Object.assign({ n: MEP.rediger5.lettres(alea), m: MEP.prouver5.tirerForme(alea, FORME(s), alea.entier(4, 6)), k: alea.entier(0, 3) }, s);
    },
    verifier: function (q, r) { return juger(q, r).code; },
    fautes: function (q, r) { return juger(q, r).fautes; },
    solution: function (q) { return justes(q); },
    autresJustes: AUTRES,
    exemples: EXEMPLES,
    explication: EXPLIQUER,
    consigne: function (q) {
      const h = MEP.html, dessin = h('div', {}), P5 = MEP.prouver5, n = q.n, faits = [q.b, q.d].filter(function (x) { return x; }).map(function (x) { return P5.fait(n, P5.FAIT[x], q.k).texte; });
      const fig = P5.coderPreuve(MEP.rediger5.trace(n, MEP.rediger5.points(n, q.m), true, {}), n, P5.PREUVE[q.a]);
      [q.b, q.d].forEach(function (x) { if (x) P5.coder(fig, n, P5.FAIT[x], q.k); });
      MEP.rediger5.dessiner({ nom: n.slice(0, 4).join(''), fig: fig }, dessin);
      return [h('p', {}, h('strong', {}, 'Complète cette démonstration, présentée sous forme d’organigramme.')), h('p', {}, n.slice(0, 4).join('') + ' est un quadrilatère non croisé et ' + P5.centre(n) + '. On donne : ' + [P5.preuve(n, P5.PREUVE[q.a]).texte].concat(faits).join(' ; ') + '.'), h('p', {}, QUESTION(q)), dessin];
    },
    figure: function (q, zone, champ) { zone.append(MEP.organigramme(SCHEMA(q), champ)); },
    saisie: { type: 'etiquettes', etiquettes: etiquettes, cibles: CIBLES },
    aide: function (zone) { MEP.prouver5.aide(zone, CONSEILS); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
