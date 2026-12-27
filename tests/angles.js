/*
 * tests/angles.js — vérifications propres à 6G4s1ex4, 6G4s2ex5 et 6G4s3ex1 : node tests/angles.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const MEP = require('../moteur.js');
require('../figures.js');
require('../rapporteur.js');
const nommer = require('../exercices/6eme/6G4s1ex4.js'), mesurer = require('../exercices/6eme/6G4s2ex5.js'), nature = require('../exercices/6eme/6G4s3ex1.js');
const TIRAGES = 3000;

// Notations justes relevées dans l'ActionScript (numéros des points), figure par figure.
const REFERENCE = [
  ['213 312'], ['213 312'], ['213 214 312 412'], ['213 312 315 513', '425 524'],
  ['213 214 312 412', '315 415 513 514'], ['213 214 312 412', '215 512'], ['213 215 312 512', '546 645'],
  ['214 314 412 413', '324 423'], ['314 413 415 514', '354 453'], ['215 415 512 514', '325 523']
];

/* 1. Nommer un angle */
let combinaisons = 0;
const ecartAngle = function (a, b) { return Math.abs(((a - b + 540) % 360 + 360) % 360 - 180); };
nommer.figures.forEach(function (f, k) {
  assert.strictEqual(f.angles.length, REFERENCE[k].length);
  f.angles.forEach(function (a, choix) {
    const lettres = 'ABCDEF'.slice(0, f.points.length).split('');
    const alea = { lettres: function () { return lettres; }, entier: function () { return choix; } };
    const q = nommer.tirer(k + 1, alea);
    const attendus = REFERENCE[k][choix].split(' ').map(function (n) { return n.split('').map(function (c) { return lettres[c - 1]; }).join(''); }).sort();
    assert.deepStrictEqual(q.noms.slice().sort(), attendus, 'figure ' + (k + 1));
    // Contrôle géométrique : toutes les suites de trois lettres, acceptées si et seulement si elles désignent l'angle.
    const s = f.points[a[0] - 1], d1 = MEP.direction(s, f.points[a[1][0] - 1]), d2 = MEP.direction(s, f.points[a[2][0] - 1]);
    lettres.forEach(function (x, i) { lettres.forEach(function (y, j) { lettres.forEach(function (z, l) {
      let juste = j === a[0] - 1 && i !== j && l !== j;
      if (juste) {
        const u = MEP.direction(s, f.points[i]), v = MEP.direction(s, f.points[l]);
        juste = ecartAngle(u, d1) < 1.5 && ecartAngle(v, d2) < 1.5 || ecartAngle(u, d2) < 1.5 && ecartAngle(v, d1) < 1.5;
      }
      assert.strictEqual(nommer.verifier(q, x + y + z), juste ? 'juste' : 'faux', 'figure ' + (k + 1) + ' ' + x + y + z);
      combinaisons++;
    }); }); });
    assert(Math.abs(nommer.balayage(f, a)) > 15);
    assert.strictEqual(nommer.verifier(q, ''), 'vide');
    assert.strictEqual(nommer.verifier(q, 'AB'), 'notation');
    assert.strictEqual(nommer.verifier(q, 'ABCD'), 'notation');
  });
});
for (let g = 0; g < TIRAGES; g++) {
  const q = nommer.tirer(g % 10 + 1, MEP.creerAlea(g));
  assert.strictEqual(new Set(q.lettres).size, q.lettres.length);
  q.noms.forEach(function (n) { assert.strictEqual(nommer.verifier(q, n), 'juste'); });
}

/* 2. Mesurer au degré près */
const vues = new Set();
for (let g = 0; g < TIRAGES; g++) {
  const q = mesurer.tirer(g % 10 + 1, MEP.creerAlea(g)), m = q.mesure;
  const rep = function (t, p) { return mesurer.verifier(q, { texte: t, position: p || q.sommet }); };
  vues.add(m);
  assert(Number.isInteger(m) && m >= 5 && m <= 180);
  // Angle réel entre les deux côtés dessinés, et côtés dans l'image.
  const bouts = [q.cote, q.cote + q.sens * m].map(function (d) { return MEP.polaire(q.sommet[0], q.sommet[1], 220, d); });
  bouts.forEach(function (p) { assert(p[0] >= 0 && p[0] <= 460 && p[1] >= 0 && p[1] <= 330); });
  const u = bouts.map(function (p) { return [p[0] - q.sommet[0], p[1] - q.sommet[1]]; });
  const reel = Math.acos(Math.max(-1, Math.min(1, (u[0][0] * u[1][0] + u[0][1] * u[1][1]) / 48400))) * 180 / Math.PI;
  assert(Math.abs(reel - m) < 1e-5, reel + ' au lieu de ' + m);
  // Correction : un côté sur un zéro, l'autre sur la graduation m du même sens.
  const r = mesurer.rotationJuste(q);
  const lus = [q.cote, q.cote + q.sens * m].map(function (d) { return MEP.normaliser(r - d); }).sort(function (a, b) { return a - b; });
  assert(lus[0] === 0 && lus[1] === m || lus[1] === 180 && lus[0] === 180 - m, JSON.stringify([q, r, lus]));
  assert.strictEqual(rep(m + '°'), 'juste');
  assert.strictEqual(rep('0' + m + '°'), 'juste');
  if (m !== 90) assert.strictEqual(rep(180 - m + '°'), 'ligne');
  assert.strictEqual(rep(m === 180 ? '179°' : m + 1 + '°'), m + 1 === 180 - m ? 'ligne' : 'faux');
  assert.strictEqual(rep(String(m)), 'unite');
  ['°', '°' + m, m + '°°', '1°2'].forEach(function (t) { assert.strictEqual(rep(t), 'ecriture'); });
  assert.strictEqual(rep(''), 'vide');
  // Erreur d'origine corrigée : un seul axe faux suffit.
  assert.strictEqual(rep(m + '°', [q.sommet[0] + 30, q.sommet[1]]), 'place');
  assert.strictEqual(rep(m + '°', [q.sommet[0], q.sommet[1] + 30]), 'place');
}
[5, 90, 180].forEach(function (m) { assert(vues.has(m), 'cas limite jamais tiré : ' + m); });
assert.deepStrictEqual(MEP.aimanter([239, 256], [230, 265]), [230, 265]);
assert.deepStrictEqual(MEP.aimanter([240, 265], [230, 265]), [240, 265]);

/* 3. Aigu, droit, obtus */
for (let g = 0; g < TIRAGES; g++) {
  const n = g % 10 + 1, q = nature.tirer(n, MEP.creerAlea(g)), x = Number(q.texte.replace('°', '').replace(',', '.'));
  assert(x > 0 && x < 180, 'mesure hors limites : ' + q.texte);
  assert(/^\d+(,[1-9])?°$/.test(q.texte), q.texte);
  const juste = x < 90 ? 'aigu' : x === 90 ? 'droit' : 'obtus';
  if (n === 8) assert(x > 89 && x < 90);
  if (n === 9) assert(x > 90 && x < 91);
  if (n === 10) assert.strictEqual(x, 90);
  ['aigu', 'droit', 'obtus'].forEach(function (r) { assert.strictEqual(nature.verifier(q, r), r === juste ? 'juste' : 'faux'); });
  assert.strictEqual(nature.verifier(q, ''), 'vide');
}

/* 4. Déroulement commun : essais, score, un seul gain par question */
[nommer, nature].forEach(function (exo) {
  const p = MEP.creerPartie(exo, MEP.creerAlea(7));
  let q, n = 0;
  while ((q = p.suivante())) {
    n++;
    assert.strictEqual(p.valider('').type, 'remarque');
    if (n % 2) {
      assert.strictEqual(p.valider('ZZZZ').type, exo.essais === 1 ? 'faux' : 'essai');
      if (exo.essais === 2) assert.strictEqual(p.valider(n === 1 ? exo.solution(q) : 'Z').type, n === 1 ? 'juste' : 'faux');
    } else assert.strictEqual(p.valider(exo.solution(q)).texte, 'Bravo !');
    assert(p.close);
    assert.strictEqual(p.valider(exo.solution(q)), null);
  }
  assert.strictEqual(n, 10);
  assert.strictEqual(p.score, exo.essais === 2 ? 6 : 5);
  assert.strictEqual(p.premieresErreurs, 5);
});
for (let s = 0; s <= 10; s++) assert.strictEqual(MEP.appreciation(s).length, 2);
console.log('Logique : tout est juste. ' + TIRAGES + ' tirages par exercice, ' + combinaisons + ' notations contrôlées par la géométrie.');
