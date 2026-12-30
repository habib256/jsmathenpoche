/*
 * tests/paquets/deroulement.partie.mjs — partie complète, dans Chrome, d’un exercice dont les questions ont plusieurs temps
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Appelé par tests/navigateur.mjs. Question 1 : à chaque temps, réponse vide (remarque), erreur, aide, puis bonne réponse.
// Question 2 : premier temps raté jusqu'au bout. Question 3 : dernier temps raté. Les autres : justes ; validation par Entrée à la question 5.
// tests/gestes/<id>.mjs reçoit pour chaque temps un exo dont rang est le numéro du temps (à partir de 0) :
//   repondre(o, exo, q, reponse, outils) ; construire(o, exo, q, outils) et rater(o, exo, q, outils) pour un temps fait aux instruments (champ etapes).
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { ouvrir, miseEnPage, pause, BASE } from '../chrome.mjs';
const require = createRequire(import.meta.url);
const { MEP, vide } = require('../commun.js'), { reponses, estBati } = require('./deroulement.logique.js');
const js = v => JSON.stringify(v), net = t => t.replace(/\s/g, ' ');

export async function partie({ exo, propre, nom, format, graine, captures, toutes, ecrire, repondreParDefaut, repondreAuDoigt, equiper }) {
  const id = exo.id, ou = nom + ' : ', outils = { MEP, geo: MEP.geo, ecrire, repondreAuDoigt };
  const o = await ouvrir((/^demo/.test(id) ? 'tests/demo.html' : 'exercice.html') + '?id=' + id + '&graine=' + graine, format, true);
  if (!captures) o.photo = async () => {};
  if (MEP.geo) equiper(o, MEP.geo);
  for (let i = 0; i < 100 && !await o.eval("!!document.querySelector('.temps-question')||!!document.querySelector('.consigne .principal')"); i++) await pause(40);
  await pause(80);
  const cadre = quoi => miseEnPage(o, ou + quoi);
  if (exo.parametres || exo.presentation) { await cadre('départ'); await o.photo(nom + '-0-depart'); await o.appuyer('.consigne .principal', 'Commencer'); }
  const p = MEP.creerPartie(exo, MEP.creerAlea(graine), exo.parametres ? MEP.valeursNiveau(exo, exo.parametres.niveaux[0].nom) : null);
  const photos = {}, photo = async quoi => { if (!photos[quoi]) { photos[quoi] = true; await o.photo(nom + '-' + quoi); } };
  let q, evenements = 0;
  // Donne une réponse et valide ; la réponse lue dans la page est jugée ici aussi, et les deux textes sont comparés.
  const donner = async (e, r, voulu, entree) => {
    if (r !== undefined) await (propre.repondre ? propre.repondre(o, e, q, r, outils) : repondreParDefaut(o, e, q, r));
    if (entree) await o.touche('Enter'); else await o.appuyer('.actions button', 'Valider');
    const lue = await o.eval('window.lue'), v = p.valider(estBati(e) || propre.repondre || r === undefined ? lue : r);
    if (r !== undefined && !propre.repondre && !estBati(e)) assert.deepStrictEqual(lue, JSON.parse(js(r)), ou + 'réponse lue');
    assert(voulu.includes(v.type), ou + 'question ' + p.numero + ', temps ' + (e.rang + 1) + ' : ' + v.type + ' (' + v.code + ') au lieu de ' + voulu + ' pour ' + js(lue));
    if (v.type !== 'remarque') evenements++;
    const enBloc = /^etape/.test(v.type) || v.restants && v.restants.length, dit = enBloc
      ? await o.eval("(()=>{const l=[...document.querySelectorAll('.temps-question.fige')];return (l[l.length-1-" + (v.restants || []).length + "].querySelector('.verdict').textContent).replace(/\\s/g,' ');})()") : await o.message();
    assert(dit.startsWith(net(MEP.typographie(v.texte))), ou + 'message « ' + dit + ' » au lieu de « ' + v.texte + ' »');
    return v;
  };
  const juste = async (e, r, entree) => { if (estBati(e)) { await propre.construire(o, e, q, outils); r = undefined; } return donner(e, r, ['etape', 'juste'], entree); };
  const rater = async (e, r) => { if (estBati(e)) { await propre.rater(o, e, q, outils); r = undefined; } return donner(e, r, ['essai', 'etape-ratee', 'faux']); };
  while ((q = p.suivante())) {
    const n = p.numero, quoi = 'question ' + n;
    if (p.total > 1) assert.strictEqual(await o.eval("document.querySelector('.numero').textContent"), 'Question ' + n + ' sur ' + p.total);
    assert.deepStrictEqual(await o.eval('window.partie.question'), JSON.parse(js(q)), ou + quoi + ' différente de celle de Node');
    assert.strictEqual(await o.message(), '', ou + 'message resté de la question précédente');
    let premier = true;
    while (!p.close) {
      const e = p.etape, r = reponses(e, q), t = 'question' + n + '-temps' + (e.rang + 1), dernier = !p.temps.slice(e.rang + 1).length;
      assert.strictEqual(await o.eval('window.partie.etape.rang'), e.rang, ou + quoi + ', rang du temps');
      if (exo.outilsPour) assert.deepStrictEqual(await o.eval("[...document.querySelectorAll('.barre-outils button[aria-pressed]')].map(b=>b.getClientRects().length>0)"), exo.outils.map(x => exo.outilsPour(q, e.rang).includes(x)), ou + t + ' : outils montrés');
      await cadre(t);
      if (n === 1 || toutes) await photo('1-' + t);
      if (e.observer && e.defini.reussir) { // à réussir avant de continuer
        if (n === 1) for (let i = 0; i < 3; i++) { // refusé, et l'aide éventuelle du troisième refus ne déborde pas
          await o.appuyer('.actions button', 'Suite');
          assert.strictEqual(p.valider(await o.eval('window.lue')).type, 'remarque', ou + t + ' : passé sans réussir');
          assert((await o.message()).length > 5, ou + t + ' : aucune remarque');
          if (i === 2) { await cadre(t + ' refusé'); await photo('2-' + t + '-remarque'); }
        }
        await (propre.repondre ? propre.repondre(o, e, q, r.juste, outils) : repondreParDefaut(o, e, q, r.juste));
      }
      if (e.observer) { await o.appuyer('.actions button', 'Suite'); assert.notStrictEqual(p.valider(e.defini.reussir ? await o.eval('window.lue') : undefined).type, 'remarque', ou + t); evenements++; continue; }
      if (n === 1) {
        await donner(e, undefined, ['remarque']);
        await photo('2-' + t + '-remarque');
        if (e.essais > 1) {
          await rater(e, r.fausse);
          await photo('3-' + t + '-erreur');
          await o.appuyer('.actions button', 'Aide');
          await cadre('aide');
          await photo('4-' + t + '-aide');
          await o.appuyer('.boite button', 'Fermer');
        }
        await juste(e, r.juste);
      } else if (n === 2 && premier || n === 3 && dernier) {
        for (let i = 1; i <= e.essais; i++) {
          const v = await rater(e, r.fausse);
          if (i < e.essais) continue;
          await cadre('correction');
          if (estBati(e) && o.finCorrection) await o.finCorrection();
          await photo('5-' + t + '-correction');
          await verifierCorrection(o, e, q, v, ou);
        }
      } else {
        const autres = [r.juste].concat(e.autresJustes ? e.autresJustes(q) : []);
        await juste(e, autres[n % autres.length], n === 5);
      }
      premier = false;
    }
    await cadre(quoi + ' finie');
    if (n < 4 || toutes) await photo('6-question' + n + '-finie');
    assert.strictEqual(await o.eval("document.querySelector('.score').textContent"), p.score + ' sur ' + (exo.pointParTemps ? p.points : n), ou + 'score');
    await o.appuyer('.actions button', n === p.total ? 'Voir mon score' : 'Suite');
  }
  const bilan = net(await o.eval("document.querySelector('.consigne').textContent"));
  assert(bilan.includes('Score : ' + p.score + ' sur ' + p.points), ou + bilan);
  await cadre('bilan');
  await photo('7-bilan');
  const scores = await o.eval('window.scores');
  assert.strictEqual(scores.length, evenements, ou + 'évènements de score');
  assert.strictEqual(scores[scores.length - 1].termine, true);
  assert.deepStrictEqual(o.erreurs, [], ou + 'erreur JavaScript');
  assert.deepStrictEqual(o.requetes.filter(u => !u.startsWith(BASE) && !u.startsWith('data:')), [], ou + 'requête extérieure');
  await o.fermer();
  return 'questions en plusieurs temps, ' + new Set(o.requetes.filter(u => u.startsWith(BASE))).size + ' fichiers';
}
// La bonne réponse du temps raté est dans son bloc figé.
async function verifierCorrection(o, e, q, v, ou) {
  if (estBati(e)) return;
  const s = e.solution(q), attendues = typeof s === 'string' || Array.isArray(s) ? { reponse: s } : s, rang = (v.restants || []).length;
  for (const c of Object.keys(attendues || {})) {
    const vu = await o.eval("(()=>{const b=[...document.querySelectorAll('.temps-question.fige')],d=b[b.length-1-" + rang + "],t='[data-champ-fige=\"" + c + "\"]',e=d.querySelector(t)||document.querySelector('.figure '+t);if(!e)return null;"
      + "if(e.tagName==='SELECT')return e.value;if(e.classList.contains('choix'))return [...e.querySelectorAll('label.corrige input')].map(x=>x.value).join();return e.getAttribute('data-valeur');})()");
    assert.strictEqual(vu, [].concat(attendues[c]).join(), ou + 'correction affichée pour ' + c);
  }
}
