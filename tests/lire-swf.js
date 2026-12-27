/*
 * tests/lire-swf.js — le lecteur de SWF décode les boucles for…in : node tests/lire-swf.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Sauté si les fichiers d'origine ne sont pas sur la machine. Lecture seule.
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const { JS } = require('./commun.js');
if (!fs.existsSync(path.join(JS, '..', 'originaux'))) { console.log('Lecteur de SWF : originaux absents, test sauté'); process.exit(0); }
const lire = id => execFileSync('python3', ['-I', path.join(JS, 'outils', 'lire_swf.py'), id, '--brut'], { cwd: JS, maxBuffer: 1 << 28 }).toString();
for (const id of ['6N6s1ex3', '6N6s2ex3', '6G2s2ex1', '6G3s2ex5']) {
  const t = lire(id);
  assert(/for \((var )?\w+ in [^)]+\) \{/.test(t), id + ' : boucle for…in absente');
  assert(!/op 0x|non reconnu|inconnue/i.test(t), id + ' : opération brute');
}
console.log('Lecteur de SWF : OK');
