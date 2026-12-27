/*
 * tests/composants.js — opérations posées, écriture des tracés, dominos, obligation des cas : node tests/composants.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const { MEP, manipulation, casManipules, charger } = require('./commun.js');
['nombres', 'champs', 'operation', 'figures', 'surface', 'operations-posees', 'droite-graduee', 'quadrillage', 'graphiques', 'dominos', 'pieces'].forEach(m => require('../' + m + '.js'));
const alea = MEP.creerAlea(3), chiffre = (n, k) => Math.floor(n / Math.pow(10, k)) % 10;
const analyse = (op, r) => MEP.analyserOperation(op, r).code;
const nombre = (op, prefixe) => Object.keys(op.solution).filter(n => n.startsWith(prefixe) && /^\d+$/.test(n.slice(prefixe.length))).reduce((s, n) => s + Number((op.solution[n] || '0').replace(',', '')) * Math.pow(10, Number(n.slice(prefixe.length))), 0);
const zerosEcrits = op => Object.assign({}, op.solution, ...op.zeros.map(n => ({ [n]: op.solution[n] || '0' })));
const rempli = (op, valeurs) => { // un résultat faux, écrit chiffre par chiffre par l'élève
  const r = Object.assign({}, op.solution);
  Object.keys(valeurs).forEach(n => { r[n] = String(valeurs[n]) + (op.solution[n].includes(',') ? ',' : ''); });
  return r;
};
const codes = {};
const compter = c => { codes[c] = (codes[c] || 0) + 1; return c; };

for (let i = 0; i < 4000; i++) {
  /* Soustraction : retenues par compensation, vérifiées colonne par colonne. */
  const b = alea.entier(1, 9999), a = b + alea.entier(0, 9999), s = MEP.soustractionPosee(String(a), String(b), { retenues: true });
  assert.strictEqual(nombre(s, 'chiffre'), a - b);
  assert.strictEqual(analyse(s, s.solution), 'juste');
  assert.strictEqual(analyse(s, zerosEcrits(s)), 'juste', 'zéros inutiles écrits');
  const n = Object.keys(s.solution).filter(x => x.startsWith('chiffre')).length, sansRetenue = {}, envers = {};
  for (let k = 0; k < n; k++) {
    const haut = Number(s.solution['haut' + k] || 0), bas = Number(s.solution['bas' + k] || 0);
    assert.strictEqual(chiffre(a, k) + 10 * haut - chiffre(b, k) - bas, chiffre(a - b, k), a + ' − ' + b + ', colonne ' + k);
    sansRetenue['chiffre' + k] = (chiffre(a, k) - chiffre(b, k) + 10) % 10;
    envers['chiffre' + k] = Math.abs(chiffre(a, k) - chiffre(b, k));
  }
  const lu = v => Object.keys(v).reduce((t, x) => t + v[x] * Math.pow(10, Number(x.slice(7))), 0);
  const c1 = compter(analyse(s, rempli(s, sansRetenue))), c2 = compter(analyse(s, rempli(s, envers)));
  assert.strictEqual(c1, lu(sansRetenue) === a - b ? 'juste' : 'retenues');
  // Les deux erreurs peuvent donner le même résultat (une seule retenue, écart de 5) : l'une ou l'autre est alors nommée.
  assert(lu(envers) === a - b ? c2 === 'juste' : c2 === 'envers' || c2 === 'retenues', a + ' − ' + b + ' : ' + c2);

  /* Décimaux : la virgule s'écrit avec le chiffre des unités. */
  const x = MEP.decimal(alea.entier(1, 9999), alea.entier(0, 2)), y = MEP.decimal(alea.entier(1, 999), alea.entier(1, 2)), d = MEP.additionPosee([x, y], { virgule: 'saisie', retenues: true });
  const dec = Math.max(x.decimales, y.decimales), total = x.plus(y);
  assert.strictEqual(nombre(d, 'chiffre'), Number(total.entier) * Math.pow(10, dec - total.decimales));
  assert.strictEqual(analyse(d, d.solution), 'juste');
  assert.strictEqual(analyse(d, zerosEcrits(d)), 'juste');
  assert.strictEqual(d.solution['chiffre' + dec].endsWith(','), total.decimales > 0);
  if (dec && !total.decimales) assert.strictEqual(analyse(d, Object.assign(zerosEcrits(d), { ['chiffre' + dec]: d.solution['chiffre' + dec] + ',' })), 'juste', '4 ou 4,0');
  const sans = Object.assign({}, d.solution, { ['chiffre' + dec]: d.solution['chiffre' + dec][0] });
  assert.strictEqual(analyse(d, sans), total.decimales ? 'virgule_absente' : 'juste', 'virgule facultative seulement si le résultat est entier');
  if (total.decimales && d.solution.chiffre0) assert.strictEqual(analyse(d, Object.assign({}, sans, { chiffre0: d.solution.chiffre0 + ',' })), 'virgule');
  if (total.decimales && d.solution.chiffre0) assert.strictEqual(analyse(d, Object.assign({}, d.solution, { chiffre0: d.solution.chiffre0 + ',' })), 'virgules');

  /* Termes à trous : chaque chiffre manquant est celui du nombre. */
  const t = MEP.additionPosee([String(a), String(b)], { trous: { 0: [0], 1: 'tout' } });
  assert.strictEqual(nombre(t, 't1_'), b);
  assert.strictEqual(t.solution.t0_0, String(a % 10));
  assert(!('chiffre0' in t.solution));

  /* Multiplication : produits partiels et total. */
  const p = alea.entier(11, 999), q = alea.entier(2, 99), dp = alea.entier(0, 2), dq = alea.entier(0, 2), P = MEP.decimal(p, dp), Q = MEP.decimal(q, dq);
  const m = MEP.multiplicationPosee(P, Q, { retenues: true, virgule: 'saisie' }), E = Number(P.entier) * Number(Q.entier), dm = P.decimales + Q.decimales;
  assert.strictEqual(nombre(m, 'chiffre'), E);
  assert.strictEqual(analyse(m, m.solution), 'juste');
  assert.strictEqual(analyse(m, zerosEcrits(m)), 'juste');
  if (dm) assert(m.solution['chiffre' + dm].endsWith(','), P + ' × ' + Q);
  let somme = 0;
  const partiels = [...new Set(Object.keys(m.solution).filter(x => x.startsWith('partiel')).map(x => x.split('_')[0]))];
  partiels.forEach(l => { const v = nombre(m, l + '_'); assert.strictEqual(v, Number(P.entier) * chiffre(Number(Q.entier), Number(l.slice(7))) * Math.pow(10, Number(l.slice(7)))); somme += v; });
  if (partiels.length) assert.strictEqual(somme, E);
  if (!partiels.length && Object.keys(m.solution).some(x => x.startsWith('retenue') && m.solution[x])) {
    const oubli = {};
    String(Number(P.entier)).split('').reverse().forEach((c, k) => { oubli['chiffre' + k] = c * Number(Q.entier) % 10; });
    compter(analyse(m, rempli(m, oubli)));
    assert.strictEqual(analyse(m, rempli(m, oubli)), 'retenues', P + ' × ' + Q);
  }

  /* Division : refaite à la main, étape par étape. */
  const B = alea.entier(2, i % 2 ? 9 : 99), decA = alea.entier(0, 2), A = MEP.decimal(alea.entier(1, 99999), decA), plus = alea.entier(0, 3);
  const v = MEP.divisionPosee(A, String(B), { assistee: true, decimales: plus, virgule: 'saisie' }), w = Math.max(A.decimales, plus);
  const entier = Number(A.entier) * Math.pow(10, w - A.decimales), quotient = Math.floor(entier / B);
  assert.strictEqual(Number(v.ordre.filter(x => /^q\d+$/.test(x)).map(x => v.solution[x].replace(',', '')).join('')), quotient, A + ' ÷ ' + B);
  assert(v.resultat.egale(MEP.decimal(quotient, w)) && v.resultat.fois(B).plus(v.reste).egale(A), A + ' = ' + B + ' × ' + v.resultat + ' + ' + v.reste);
  assert.strictEqual(analyse(v, v.solution), 'juste');
  assert.strictEqual(analyse(v, zerosEcrits(v)), 'juste');
  const etapes = v.ordre.filter(x => /^q\d+$/.test(x)).length, chiffres = String(entier).padStart(w + 1, '0');
  let r = Number(chiffres.slice(0, chiffres.length - etapes + 1));
  for (let j = 0; j < etapes; j++) {
    const e = Number(v.solution['q' + j].replace(',', ''));
    assert.strictEqual(nombre(v, 'p' + j + '_'), e * B);
    r -= e * B;
    assert(r >= 0 && r < B, 'reste ' + r);
    if (j + 1 < etapes) r = r * 10 + Number(chiffres[chiffres.length - etapes + 1 + j]);
    assert.strictEqual(nombre(v, 'r' + j + '_'), r, A + ' ÷ ' + B + ', étape ' + j);
  }
  if (w) { const avant = v.ordre.filter(x => /^q\d+$/.test(x)).findIndex(x => v.solution[x].includes(',')); assert.strictEqual(etapes - 1 - avant, w); }
}
assert(codes.retenues > 100 && codes.envers > 100, JSON.stringify(codes));
{
  const o = MEP.soustractionPosee('503', '47', { retenues: true });
  assert.strictEqual(analyse(o, {}), 'vide');
  assert.strictEqual(analyse(o, { chiffre0: '6' }), 'incomplet');
  assert.strictEqual(analyse(o, Object.assign({}, o.solution, { chiffre0: '66' })), 'ecriture');
  assert.strictEqual(analyse(o, Object.assign({}, o.solution, { haut0: '7' })), 'juste', 'une retenue fausse n\'est jamais comptée');
  assert.throws(() => MEP.soustractionPosee('4', '5'));
  assert.throws(() => MEP.divisionPosee('4', '1,5'));
}

/* Écriture des tracés : le même dessin donne le même texte, quel que soit l'ordre ou le sens. */
for (let i = 0; i < 4000; i++) {
  const pt = () => [alea.entier(0, 8), alea.entier(0, 8)], s = [[pt(), pt()], [pt(), pt()], [pt(), pt()]], t = MEP.ecrireSegments(s);
  assert.strictEqual(MEP.ecrireSegments(alea.melange(s).map(x => alea.entier(0, 1) ? x : [x[1], x[0]])), t);
  assert.strictEqual(MEP.ecrireSegments(MEP.lireSegments(t)), t);
  const [a, b] = s[0];
  if (a[0] !== b[0] || a[1] !== b[1]) {
    const d = MEP.ecrireDroite(a, b), c = [2 * b[0] - a[0], 2 * b[1] - a[1]];
    assert.strictEqual(MEP.ecrireDroite(b, a), d);
    assert.strictEqual(MEP.ecrireDroite(a, c), d);
    assert.strictEqual(MEP.ecrireDroite(a, [a[0] + 1, a[1]]) === d, a[1] === b[1]);
    assert.strictEqual(MEP.ecrireSegments([[a, b], [b, c]]), MEP.ecrireSegments([[a, c]]), 'deux morceaux alignés');
    const p = pt(), q = MEP.symetrique(p, d), retour = MEP.symetrique(q, d), presque = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]) < 1e-9;
    assert(presque(retour, p) && presque(MEP.symetrique(a, d), a));
    assert(Math.abs(Math.hypot(p[0] - a[0], p[1] - a[1]) - Math.hypot(q[0] - a[0], q[1] - a[1])) < 1e-9);
  }
}
assert.strictEqual(MEP.ecrirePoints([[3, 4], [1, 2], [3, 4]]), '1;2 3;4');
assert.deepStrictEqual(MEP.symetrique([1, 2], MEP.ecrireDroite([4, 0], [4, 8])), [7, 2]);
assert.deepStrictEqual(MEP.symetrique([1, 2], MEP.ecrireDroite([2.5, 0], [2.5, 8])), [4, 2]);
assert.deepStrictEqual(MEP.symetrique([1, 2], MEP.ecrireDroite([0, 0], [5, 5])), [2, 1]);
assert.strictEqual(MEP.ecrireDroite([1, 1], [1, 1]), '');
assert.strictEqual(MEP.ecrireSegments([[[0, 0], [2, 0]], [[3, 0], [4, 0]]]).split(' ').length, 2);

/* Demi-cases : écriture unique, aire exacte, égale à celle du polygone. */
for (let i = 0; i < 3000; i++) {
  const coins = ['', 'hg', 'hd', 'bg', 'bd'], d = Array.from({ length: alea.entier(1, 8) }, () => [alea.entier(0, 2), alea.entier(0, 2), alea.un(coins)]), t = MEP.ecrireDemis(d);
  assert.strictEqual(MEP.ecrireDemis(alea.melange(d)), t);
  assert.strictEqual(MEP.ecrireDemis(MEP.lireDemis(t)), t);
}
assert.strictEqual(MEP.ecrireDemis([[2, 1, 'hg'], [2, 1, 'bd'], [0, 0, 'hd']]), '0;0;hd 2;1');
assert.strictEqual(MEP.aireDemis('0;0;hd 2;1'), 3);
assert.strictEqual(MEP.aireDemis(''), 0);
assert.strictEqual(MEP.airePolygone([[0, 0], [3, 0], [0, 3]]), 9);
assert.strictEqual(MEP.airePolygone([[0, 0], [0, 3], [3, 0]]), 9, 'sens du contour indifférent');
assert.strictEqual(MEP.airePolygone([[1, 0], [2, 1], [1, 2], [0, 1]]), 4);

/* Pièces : le symétrique d'une pose envoie chaque point de la pièce sur son symétrique. */
const pointDe = (p, v) => { const a = p.tour * Math.PI / 4, x = p.miroir ? -v[0] : v[0]; return [p.x + Math.cos(a) * x - Math.sin(a) * v[1], p.y + Math.sin(a) * x + Math.cos(a) * v[1]]; };
[[[5, 0], [5, 8]], [[0, 3], [9, 3]], [[0, 0], [6, 6]], [[0, 7], [7, 0]]].forEach(axe => {
  const d = MEP.ecrireDroite(axe[0], axe[1]);
  for (let t = 0; t < 8; t++) for (let m = 0; m < 2; m++) {
    const pose = [2, 1, t, m].join(';'), image = MEP.symetriquePose(pose, d);
    [[0, 0], [1, 0], [.3, -2]].forEach(v => { const a = MEP.symetrique(pointDe(MEP.lirePose(pose), v), d), b = pointDe(MEP.lirePose(image), v); assert(Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9, pose + ' / ' + d); });
    assert.strictEqual(MEP.symetriquePose(image, d), pose);
  }
});

/* Tangram : toute façon de recouvrir est acceptée, tout écart visible est refusé. */
MEP.tangram.noms.forEach(n => [0, 1, 4].forEach(tour => {
  const f = MEP.tangram.figure(n, tour), s = f.solution, code = o => MEP.tangram.analyser(f, Object.assign({}, s, o)).code, v = id => s[id].split(';').map(Number);
  assert.strictEqual(f.triangles.length, 16, n + ' : aire de 8 unités');
  assert.strictEqual(code({}), 'juste', n);
  assert.strictEqual(code({ g1: s.g2, g2: s.g1, p1: s.p2, p2: s.p1 }), 'juste', n + ' : pièces identiques échangées');
  const c = v('carre'); assert.strictEqual(code({ carre: [c[0], c[1], (c[2] + 2) % 8, 1 - c[3]].join(';') }), 'juste', n + ' : carré tourné');
  assert.strictEqual(code({ carre: [c[0] + .02, c[1] - .02, c[2], c[3]].join(';') }), 'juste', n + ' : petit écart');
  Object.keys(s).forEach(id => { const p = v(id); [[.15, 0], [0, .15], [-.15, 0]].forEach(e => assert.notStrictEqual(code({ [id]: [p[0] + e[0], p[1] + e[1], p[2], p[3]].join(';') }), 'juste', n + ', ' + id + ' décalé')); });
  assert.strictEqual(code({ g1: s.g2 }), 'dessus');
  assert.strictEqual(code({ p1: '0.2;0.2;0;0' }), 'dehors');
  assert.strictEqual(code({ para: '' }), 'incomplet');
  assert.strictEqual(MEP.tangram.analyser(f, {}).code, 'vide');
}));
{ // le grand carré, tourné d'un quart de tour : une autre solution complète
  const f = MEP.tangram.figure('carre'), c = [3.5, 2.5], r = {};
  Object.keys(f.solution).forEach(id => { const p = f.solution[id].split(';').map(Number); r[id] = [c[0] - (p[1] - c[1]), c[1] + (p[0] - c[0]), (p[2] + 2) % 8, p[3]].join(';'); });
  assert.strictEqual(MEP.tangram.analyser(f, r).code, 'juste');
}

/* Dominos et triominos, pour toutes les tailles. */
[['domino', 2, 20], ['triomino', 2, 14]].forEach(([forme, min, max]) => {
  for (let n = min; n <= max; n++) for (let g = 0; g < 20; g++) {
    const besoin = MEP.compterFaces(forme, n), jeu = MEP.jeuDominos(MEP.creerAlea(g), { forme, nombre: n, debut: forme === 'domino' ? g % (21 - n) : 0,
      contacts: Array.from({ length: besoin.contacts }, (x, i) => ({ cle: 'c' + i, a: 'a' + i, b: 'b' + i })), seules: Array.from({ length: besoin.seules }, (x, i) => 's' + i) });
    assert.strictEqual(besoin.contacts * 2 + besoin.seules, n * (forme === 'domino' ? 2 : 3));
    assert.deepStrictEqual(MEP.fautesDominos(jeu, jeu.solution), []);
    const p = jeu.solution.place1.split(':'), tourne = Object.assign({}, jeu.solution, { place1: p[0] + ':' + (Number(p[1]) + 1) % (forme === 'domino' ? 2 : 3) });
    assert.deepStrictEqual(MEP.fautesDominos(jeu, tourne), ['place1']);
    if (n > 2) assert(MEP.fautesDominos(jeu, Object.assign({}, jeu.solution, { place1: jeu.solution.place2, place2: jeu.solution.place1 })).length >= 2);
    assert(MEP.fautesDominos(jeu, Object.assign({}, jeu.solution, { place1: '' })).length);
  }
});
assert.deepStrictEqual(['domino', 'triomino'].map(f => MEP.compterFaces(f, f === 'domino' ? 20 : 14).contacts), [19, 16]);
assert.throws(() => MEP.jeuDominos(alea, { forme: 'domino', nombre: 3, contacts: [{ cle: '1', a: 'x', b: 'y' }, { cle: '1', a: 'x', b: 'y' }], seules: ['', ''] }));
assert.throws(() => MEP.jeuDominos(alea, { forme: 'domino', nombre: 3, contacts: [], seules: [] }));

/* Un exercice à réponse au doigt sans cas de test, ou avec trop peu de cas, doit échouer. */
assert.throws(() => manipulation({ id: '6N9s9ex9' }), /sans cas de test/);
const demo = charger('demo6'), question = MEP.creerPartie(demo, alea).suivante();
assert(casManipulesRefuse());
function casManipulesRefuse() { // la question 2 a ses cas ; avec un seul cas faux, elle est refusée
  const m = require('./constructions/demo6.js'), garde = m.cas, partie = MEP.creerPartie(demo, MEP.creerAlea(1));
  partie.suivante();
  const q = partie.suivante();
  assert(casManipules(demo, q).length >= 2);
  m.cas = () => [[{ A: '0' }, 'faux']];
  try { assert.throws(() => casManipules(demo, q), /deux réponses fausses/); } finally { m.cas = garde; }
  return true;
}
assert(question);
/* Tableaux de conversion : chaque colonne a un nom, 15 colonnes au plus par vue, correspondances justes. */
require('../champs.js');
require('../tableau-unites.js');
Object.keys(MEP.FICHIERS_OUTILS).filter(n => MEP.FICHIERS_OUTILS[n] === 'tableau-unites').forEach(n => {
  const t = MEP.outils[n].tableau;
  t.groupes.forEach(g => { assert(g[2].length === g[0] && g[0] <= 3 && g[2].every(Boolean), n); assert.strictEqual(g[1].length, t.groupes[0][1].length); });
  assert.strictEqual(t.colonnes, { 'tableau-decimaux': 20, 'conversion-longueurs': 11, 'conversion-masses': 14, 'conversion-capacites': 11, 'conversion-aires': 14, 'conversion-volumes': 21 }[n]);
});
const colonnes = n => [].concat(...MEP.outils[n].tableau.groupes.map(g => g[2]));
assert.strictEqual(colonnes('tableau-decimaux')[11], 'unités');
assert.strictEqual(colonnes('tableau-decimaux')[12], 'dixièmes');
for (const [v, c] of [['m', 'kL'], ['dm', 'L'], ['cm', 'mL']]) assert(colonnes('conversion-volumes').includes('unités de ' + v + String.fromCharCode(179) + ', ' + c));
assert(colonnes('conversion-masses').includes('kg ou kL') && colonnes('conversion-masses').includes('mg ou mL'));

console.log('Composants : OK (' + JSON.stringify(codes) + ')');
