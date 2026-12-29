/*
 * tests/places.mjs — file d'attente entre les tests : peu de Chrome ouverts en même temps sur la machine
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// const place = await prendrePlace();   avant de lancer Chrome
// place.rendre();                        après l'avoir arrêté (fait aussi à la sortie du programme)
// MEP_CHROMES=2 : nombre de Chrome permis en même temps (5 par défaut).
// Tout est dans <dossier temporaire du système>/mep-chrome/ :
//   place-0, place-1… : un fichier par Chrome permis ; il contient « pid-hasard », la marque de celui qui l'occupe.
//   attente-<heure>-<pid> : un ticket par test qui attend ; les plus anciens passent les premiers.
// Un test tué laisse sa place : le suivant voit que son processus n'existe plus et la libère.
import { linkSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, unlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const PLACES = Math.max(1, Math.floor(Number(process.env.MEP_CHROMES)) || 5);
const DOSSIER = path.join(tmpdir(), 'mep-chrome');
const BATTEMENT = 5000, TICKET_MUET = 30000, PLACE_MUETTE = 600000; // ms sans signe de vie
const pause = ms => new Promise(r => setTimeout(r, ms));
const age = f => { try { return Date.now() - statSync(f).mtimeMs; } catch (e) { return -1; } };
const effacer = f => { try { unlinkSync(f); return true; } catch (e) { return false; } };
const toucher = f => { try { const t = new Date(); utimesSync(f, t, t); return true; } catch (e) { return false; } };
const vivant = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };

// Écrit à côté puis lié d'un coup : le fichier apparaît avec son contenu, et un seul processus y arrive.
function creer(fichier, contenu) {
  const brouillon = path.join(DOSSIER, 'brouillon-' + process.pid + '-' + Math.random().toString(36).slice(2));
  writeFileSync(brouillon, contenu);
  try { linkSync(brouillon, fichier); return true; } catch (e) { if (e.code !== 'EEXIST') throw e; return false; } finally { effacer(brouillon); }
}

// Libère une place dont l'occupant est mort. Une marque ne sert qu'une fois : le fichier « fin-<marque> », créé par un seul
// processus, donne le droit de retirer cette place-là ; personne ne peut retirer par erreur la place de l'occupant suivant.
function liberer(place) {
  let marque;
  try { marque = readFileSync(place, 'utf8'); } catch (e) { return; }
  const pid = Number(marque.split('-')[0]);
  if (vivant(pid) && age(place) < PLACE_MUETTE) return;
  const fin = path.join(DOSSIER, 'fin-' + marque);
  if (!creer(fin, String(process.pid))) { if (age(fin) > TICKET_MUET && !vivant(Number(lue(fin)))) effacer(fin); return; }
  effacer(place);
  console.error('Place de Chrome libérée : le test ' + pid + ' s\'est arrêté sans la rendre.');
}

// Suis-je parmi les plus anciens de ceux qui attendent ? Les tickets de processus morts ou muets sont retirés.
const monTour = ticket => {
  let avant = 0;
  for (const n of readdirSync(DOSSIER).filter(n => n.startsWith('attente-')).sort()) {
    if (n === path.basename(ticket)) break;
    const f = path.join(DOSSIER, n), a = age(f);
    if (!vivant(Number(n.split('-')[2])) || a >= TICKET_MUET) effacer(f);
    else if (a >= 0 && ++avant >= PLACES) return false;
  }
  return true;
};

export async function prendrePlace() {
  mkdirSync(DOSSIER, { recursive: true });
  const marque = process.pid + '-' + Math.random().toString(36).slice(2), ticket = path.join(DOSSIER, 'attente-' + String(Date.now()).padStart(15, '0') + '-' + process.pid);
  const debut = Date.now();
  let place = null, dit = false;
  writeFileSync(ticket, '');
  const partir = () => { effacer(ticket); if (place && lue(place) === marque) effacer(place); place = null; };
  process.on('exit', partir);
  while (!place) {
    if (!toucher(ticket)) writeFileSync(ticket, '');
    if (monTour(ticket)) for (let i = 0; i < PLACES && !place; i++) {
      const f = path.join(DOSSIER, 'place-' + i);
      liberer(f);
      if (creer(f, marque)) place = f;
    }
    if (place) break;
    if (!dit) { dit = true; console.error('Chrome : ' + PLACES + ' tests au plus en même temps, j\'attends mon tour (ce n\'est pas une panne).'); }
    await pause(300 + Math.random() * 300);
  }
  effacer(ticket);
  // Dossiers temporaires laissés par les tests tués (leur Chrome s'est arrêté avec eux).
  readdirSync(tmpdir()).filter(n => /^mep-essai-\d+-/.test(n) && !vivant(Number(n.split('-')[2]))).forEach(n => { try { rmSync(path.join(tmpdir(), n), { recursive: true, force: true }); } catch (e) { /* le prochain test essaiera */ } });
  // Les marques de fin ne servent plus à rien une heure après.
  readdirSync(DOSSIER).filter(n => /^(fin|brouillon)-/.test(n)).forEach(n => { if (age(path.join(DOSSIER, n)) > 3600000) effacer(path.join(DOSSIER, n)); });
  const coeur = setInterval(() => toucher(place), BATTEMENT);
  coeur.unref();
  if (dit) console.error('Chrome : mon tour, après ' + Math.round((Date.now() - debut) / 1000) + ' s d\'attente.');
  return { numero: Number(place.slice(-1)), rendre: () => { clearInterval(coeur); partir(); } };
}
const lue = f => { try { return readFileSync(f, 'utf8'); } catch (e) { return null; } };
