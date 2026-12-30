/*
 * 5G3s7ex4.js — « Démontrer qu’un quadrilatère est un carré »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMBRE = 4;
  // Places à compléter, comme l'original : 1, les conclusions ; 2 et 3, les données ; 4 et 5, tout sauf la conclusion de gauche.
  const PLACES = { 1: ['c', 'e', 'f', 'g'], 2: ['a', 'b', 'd'], 3: ['a', 'b', 'd'], 4: ['a', 'c', 'b', 'd', 'f', 'g'], 5: ['a', 'c', 'b', 'd', 'f', 'g'] };
  const complet = function (q) { return { a: 'd' + q.a, c: 'd8', b: 'd' + q.b, e: 'd' + (q.b < 6 ? 9 : 10), d: 'd' + q.d, f: 'd' + (q.d < 6 ? 9 : 10), g: 'd11' }; };
  const justes = function (q) { const s = complet(q), r = {}; PLACES[q.numero].forEach(function (p) { r[p] = s[p]; }); return r; };
  // Preuves du parallélogramme toutes différentes pour 1 à 4 ; côtés consécutifs égaux jamais avec les côtés opposés égaux (comme l'original).
  const PREPARER = function (alea) {
    // Comme l'original, la particularité change entre les questions 1 et 2, puis entre 3 et 4.
    const a = alea.melange([0, 1, 2, 3]).concat([alea.entier(0, 3)]), x = alea.melange([4, 5]).concat(alea.melange([4, 5]), [alea.entier(4, 5)]), y = alea.melange([6, 7]).concat(alea.melange([6, 7]), [alea.entier(6, 7)]);
    a.forEach(function (v, i) { if (v === 1 && y[i] === 6) { y[i] = 7; if (i < 4) y[i % 2 ? i - 1 : i + 1] = 6; } });
    return a.map(function (v, i) { // question 4 : rectangle à gauche ; 5 : losange à gauche
      return (i < 3 ? alea.un([true, false]) : i === 3) ? { a: v, b: x[i], d: y[i] } : { a: v, b: y[i], d: x[i] };
    });
  };
  const FORME = function () { return 3; };
  const AUTRES = function () { return []; };
  const EXEMPLES = function (q) {
    const s = justes(q), l = PLACES[q.numero], v = function (o) { return Object.assign({}, s, o); }, vide = {}, e = [];
    vide[l[l.length - 1]] = '';
    e.push([v(vide), 'incomplet']);
    if (s.e) e.push([v({ e: s.f, f: s.e }), 'faux']);
    if (s.b) e.push([v({ b: s.d, d: s.b }), 'faux'], [v({ a: q.a === 3 ? 'd0' : 'd3' }), 'faux']);
    if (s.g) e.push([v({ c: s.g, g: s.c }), 'faux']);
    return e;
  };
  const EXPLIQUER = function (q) { return 'On prouve d’abord le parallélogramme. Avec la particularité « ' + MEP.prouver5.DONNEES[Math.min(q.b, q.d)][1] + ' », c’est un rectangle ; avec « ' + MEP.prouver5.DONNEES[Math.max(q.b, q.d)][1] + ' », c’est un losange. Un quadrilatère à la fois rectangle et losange est un carré.'; };
  const QUESTION = function (q) { return 'Démontre que ce quadrilatère est un carré.'; };
  const SCHEMA = function (q) {
    const nom = q.n.slice(0, 4).join(''), P5 = MEP.prouver5, s = complet(q);
    const x = function (p) { return PLACES[q.numero].indexOf(p) >= 0 ? '{' + p + '}' : P5.DONNEES.concat(P5.CONCLUSIONS).filter(function (l) { return l[0] === s[p]; })[0][1]; };
    return { boites: {
      a: { rang: 1, colonne: 1, largeur: 2, genre: 'donnee', contenu: ['Le quadrilatère ' + nom + ' a : ', x('a')] }, c: { rang: 2, colonne: 1, largeur: 2, titre: 'Conclusion 1', contenu: x('c') },
      b: { rang: 3, colonne: 1, genre: 'donnee', contenu: ['De plus, il a : ', x('b')] }, d: { rang: 3, colonne: 2, genre: 'donnee', contenu: ['De plus, il a : ', x('d')] },
      e: { rang: 4, colonne: 1, titre: 'Conclusion 2', contenu: x('e') }, f: { rang: 4, colonne: 2, titre: 'Conclusion 3', contenu: x('f') }, g: { rang: 5, colonne: 1, largeur: 2, genre: 'conclusion', contenu: x('g') } },
    liens: [['a', 'c'], ['c', 'b'], ['c', 'd'], ['b', 'e'], ['d', 'f'], ['e', 'g'], ['f', 'g']] };
  };
  const CIBLES = { a: { etiquette: 'Première donnée' }, c: { etiquette: 'Conclusion 1' }, b: { etiquette: 'Donnée, branche de gauche' }, d: { etiquette: 'Donnée, branche de droite' }, e: { etiquette: 'Conclusion, branche de gauche' }, f: { etiquette: 'Conclusion, branche de droite' }, g: { etiquette: 'Conclusion finale' } };
  const CONSEILS = ['Commence par prouver que le quadrilatère est un parallélogramme : regarde ses côtés opposés, ou les milieux de ses diagonales.', 'Ensuite, une particularité prouve que ce parallélogramme est un rectangle, et l’autre que c’est un losange. Dans chaque branche, la conclusion doit suivre de la donnée écrite au-dessus.', 'Un quadrilatère qui est à la fois un rectangle et un losange est un carré.'];
  const juger = function (q, r) { return MEP.fautesRedaction(r, justes(q), {}); };
  const etiquettes = function (q) { const P5 = MEP.prouver5; return P5.DONNEES.concat(P5.CONCLUSIONS.slice(0, NOMBRE)); };
  const exo = {
    id: '5G3s7ex4',
    titre: 'Démontrer qu’un quadrilatère est un carré',
    questions: 5,
    essais: 2,
    styles: ['exercices/5eme/5G3organigrammes'],
    modules: ['demonstration', 'etiquettes', 'champs', 'deroulement', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger', 'exercices/communs/5G3prouver'],
    remarques: { vide: 'Il faut placer des étiquettes !', incomplet: 'Ta réponse est incomplète !' },
    messages: { faux: function (q, r) { return MEP.direFautes(juger(q, r).nombre); } },
    preparer: PREPARER,
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1];
      return Object.assign({ numero: numero, n: MEP.rediger5.lettres(alea), m: MEP.prouver5.tirerForme(alea, FORME(s), alea.entier(4, 6)), k: alea.entier(0, 3) }, s);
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
    saisie: { type: 'etiquettes', etiquettes: etiquettes, cibles: function (q) { const c = {}; PLACES[q.numero].forEach(function (p) { c[p] = CIBLES[p]; }); return c; } },
    aide: function (zone) { MEP.prouver5.aide(zone, CONSEILS); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
