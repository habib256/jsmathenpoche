/*
 * tests/places-essai.mjs — la file d'attente de places.mjs, sans Chrome : node tests/places-essai.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Dans un dossier temporaire à part : ne gêne pas les tests en cours.
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert';
const pause = ms => new Promise(r => setTimeout(r, ms));

if (process.argv[2] === 'occuper') { // un faux test : prend une place, la garde, la rend
  const { prendrePlace } = await import('./places.mjs'), p = await prendrePlace();
  console.log('debut ' + p.numero);
  await pause(Number(process.argv[3]));
  console.log('fin');
  p.rendre();
  process.exit(0);
}
const tmp = mkdtempSync(path.join(tmpdir(), 'mep-places-')), moi = fileURLToPath(import.meta.url), env = Object.assign({}, process.env, { TMPDIR: tmp, TMP: tmp, TEMP: tmp });
delete env.MEP_CHROMES;
let actifs = 0, maximum = 0, faits = 0;
const lancer = (duree, plus) => {
  const p = spawn(process.execPath, [moi, 'occuper', String(duree)], { env: Object.assign({}, env, plus), stdio: ['ignore', 'pipe', 'pipe'] }), t = { p, tenu: false, erreurs: '' };
  p.stdout.on('data', d => String(d).split('\n').forEach(l => {
    if (l.startsWith('debut')) { t.tenu = true; maximum = Math.max(maximum, ++actifs); }
    if (l === 'fin') { t.tenu = false; actifs--; faits++; }
  }));
  p.stderr.on('data', d => { t.erreurs += d; });
  t.sorti = new Promise(r => p.on('exit', r));
  return t;
};
const jusqua = async (f, quoi) => { for (let i = 0; i < 300 && !f(); i++) await pause(50); assert(f(), quoi); };
let code = 0;
const lances = [];
try {
  // Huit tests ensemble : quatre au plus à la fois, tous passent.
  for (let i = 0; i < 8; i++) lances.push(lancer(1500));
  await Promise.all(lances.map(t => t.sorti));
  assert.strictEqual(faits, 8, 'tous les tests passent');
  assert.strictEqual(maximum, 5, 'cinq à la fois, trouvé : ' + maximum);
  // Quatre tests tués pendant qu'ils tiennent leur place, et un pendant qu'il attend : rien ne reste bloqué.
  const tues = [1, 2, 3, 4].map(() => lancer(60000));
  lances.push(...tues);
  await jusqua(() => tues.every(t => t.tenu), 'quatre places prises');
  const attend = lancer(100), suivant = lancer(100);
  lances.push(attend, suivant);
  await jusqua(() => /j'attends mon tour/.test(attend.erreurs) && /j'attends mon tour/.test(suivant.erreurs), 'les suivants attendent');
  const profil = path.join(tmp, 'mep-essai-' + tues[0].p.pid + '-x');
  mkdirSync(profil);
  attend.p.kill('SIGKILL');
  tues.forEach(t => t.p.kill('SIGKILL'));
  assert.strictEqual(await suivant.sorti, 0, 'le suivant prend la place d\'un test tué');
  // Tous à la fois sur des places orphelines.
  actifs = maximum = faits = 0;
  const encore = Array.from({ length: 8 }, () => lancer(1500));
  lances.push(...encore);
  await Promise.all(encore.map(t => t.sorti));
  assert.strictEqual(faits, 8);
  assert.strictEqual(maximum, 5, 'cinq à la fois après des tests tués, trouvé : ' + maximum);
  assert(!existsSync(profil), 'dossier temporaire du test tué');
  assert.deepStrictEqual(readdirSync(path.join(tmp, 'mep-chrome')).filter(n => !/^fin-/.test(n)), [], 'rien ne reste');
  // Réglage par la variable d'environnement.
  actifs = maximum = 0;
  const deux = [1, 2, 3, 4].map(() => lancer(1500, { MEP_CHROMES: '2' }));
  lances.push(...deux);
  await Promise.all(deux.map(t => t.sorti));
  assert.strictEqual(maximum, 2, 'MEP_CHROMES=2');
  console.log('Places : OK');
} catch (e) { code = 1; console.error(e); }
lances.forEach(t => t.p.kill('SIGKILL'));
rmSync(tmp, { recursive: true, force: true });
process.exit(code);
