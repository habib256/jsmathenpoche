/*
 * tests/navigateur.mjs — partie complète de tout exercice dans Chrome, tactile émulé
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/navigateur.mjs [6N1s1ex1 | 6N1s1 | 6N1 | 6eme] [--formats=1280x800,800x1280] [--sans-captures | --toutes]
// Pour un exercice qui demande un geste propre (rapporteur…), écrire tests/gestes/<id>.mjs :
//   export async function repondre(o, exo, q, reponse, outils)   et, si besoin,   controler(o, exo, q, nom)
// Droite graduée, quadrillage, diagramme, dominos… : les gestes sont fournis (manipuler.mjs), les cas sont obligatoires.
// Pour une construction avec les instruments : construire(o, exo, q, outils) et rater(o, exo, q, outils), obligatoires.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert';
import { ouvrir, arreter, miseEnPage, pause, effacerCaptures, BASE } from './chrome.mjs';
import { equiper } from './gestes-instruments.mjs';
import { repondreAuDoigt } from './manipuler.mjs';
const require = createRequire(import.meta.url);
const { MEP, charger, choisir, bonne, vide, estRemarque, fausse, estConstruction, trouver, construction, appliquer, definitions, aGestes, pourTests } = require('./commun.js');
require('../parametres.js');

const option = (n, d) => (process.argv.find(a => a.startsWith('--' + n + '=')) || '=' + d).split('=')[1];
const FORMATS = option('formats', '1280x800,800x1280').split(',').map(f => f.split('x').map(Number).concat(1.5));
const TOUTES = process.argv.includes('--toutes'); // une capture par question
const CAPTURES = !process.argv.includes('--sans-captures');
const js = v => JSON.stringify(v);
const net = t => t.replace(/\s/g, ' ');

/* ---------- Répondre avec de vrais appuis ---------- */

const selecteur = nom => '[data-champ="' + nom + '"]';
const lireChamp = (o, nom) => o.eval('document.querySelector(' + js(selecteur(nom)) + ').getAttribute("data-valeur")');

async function ecrire(o, nom, texte, clavier) {
  await o.appuyer(selecteur(nom));
  if (await lireChamp(o, nom)) await o.appuyer('.reponse .pave .touche', 'Tout effacer');
  if (!texte) return;
  if (clavier && !/[^\d,+×() ]/.test(texte)) {
    for (const c of texte) await o.touche(c === '×' ? '*' : c);
  } else {
    const touches = (await o.eval("[...document.querySelectorAll('.reponse .pave .touche')].map(t=>t.getAttribute('data-touche')||t.textContent)")).filter(t => !/ffacer|[◄►]/.test(t)).map(t => t === 'espace' ? ' ' : t).sort((a, b) => b.length - a.length);
    for (let reste = texte; reste;) {
      const t = touches.find(x => reste.startsWith(x));
      assert(t !== undefined, 'aucune touche pour « ' + reste + ' »');
      const propre = '.reponse .pave [data-touche="' + t + '"]';
      if (await o.eval('!!document.querySelector(' + js(propre) + ')')) await o.appuyer(propre); else await o.appuyer('.reponse .pave .touche', t === ' ' ? 'espace' : t);
      reste = reste.slice(t.length);
    }
  }
  assert.strictEqual(await lireChamp(o, nom), texte, 'saisie de ' + nom);
}
const milieu = (o, s) => o.eval('(()=>{const e=document.querySelector(' + js(s) + ');if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];})()');
async function visible(o, s) { await o.eval('(()=>{const e=document.querySelector(' + js(s) + ');const r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)e.scrollIntoView({block:"center"});})()'); }

let glisse = 0;
async function poserEtiquette(o, nom, id) {
  const actuel = await lireChamp(o, nom);
  if (actuel === id) return;
  const cible = selecteur(nom);
  if (!id) { // retour dans la réserve, en deux appuis
    await o.appuyer(cible + ' .etiquette');
    const p = await o.eval("(()=>{const r=document.querySelector('.reserve').getBoundingClientRect();return [r.right-8,r.bottom-8];})()");
    await o.geste([p]);
  } else {
    const libre = await o.eval('!!document.querySelector(' + js('.reserve [data-etiquette="' + id + '"]') + ')');
    const source = (libre ? '.reserve ' : '.cible ') + '[data-etiquette="' + id + '"]';
    await visible(o, source);
    const a = await milieu(o, source), b = await milieu(o, cible), hauteur = await o.eval('innerHeight');
    if (glisse++ % 2 === 0 && b[1] > 0 && b[1] < hauteur) {
      // Lâchée à côté d'abord : l'étiquette ne doit pas se perdre.
      if (glisse % 4 === 1) {
        const loin = [a[0] + 12, a[1] + 14];
        await o.geste([a, [a[0] + 30, a[1] - 20], loin]);
        assert(await o.eval('!!document.querySelector(' + js(source) + ')'), 'étiquette perdue');
        assert.strictEqual(await o.eval("document.querySelectorAll('.fantome').length"), 0);
      }
      await o.geste([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b]);
    } else {
      await o.appuyer(source);
      await o.appuyer(cible);
    }
  }
  assert.strictEqual(await lireChamp(o, nom), id, 'étiquette ' + id + ' dans ' + nom);
}

async function repondreParDefaut(o, exo, q, reponse, options) {
  const r = typeof reponse === 'string' || Array.isArray(reponse) ? { reponse } : reponse;
  const faits = await repondreAuDoigt(o, definitions(exo, q).filter(aGestes), r);
  for (const nom of Object.keys(r)) {
    if (faits.has(nom)) continue;
    const genre = await o.eval('(()=>{const e=document.querySelector(' + js(selecteur(nom)) + ');return !e?null:e.tagName==="SELECT"?"liste":e.classList.contains("cible")?"cible":e.classList.contains("choix")?"choix":"champ";})()');
    assert(genre, 'champ absent de la page : ' + nom);
    if (genre === 'champ') { if (r[nom] !== await lireChamp(o, nom)) await ecrire(o, nom, r[nom], options && options.clavier); }
    else if (genre === 'cible') await poserEtiquette(o, nom, r[nom]);
    else if (genre === 'liste') { // le menu natif ne s'ouvre pas dans Chrome sans fenêtre : on choisit par programme
      await o.eval('(()=>{const e=document.querySelector(' + js(selecteur(nom)) + ');e.value=' + js(r[nom]) + ';e.dispatchEvent(new Event("change",{bubbles:true}));})()');
    } else {
      const voulus = [].concat(r[nom]).filter(v => v);
      const etats = await o.eval('[...document.querySelectorAll(' + js(selecteur(nom) + ' input') + ')].map(e=>[e.value,e.checked,e.type])');
      for (const [v, coche, type] of etats) if (type === 'checkbox' ? coche !== voulus.includes(v) : voulus.includes(v) && !coche) await o.appuyer(selecteur(nom) + ' label:nth-child(' + (etats.findIndex(e => e[0] === v) + 1) + ')');
    }
  }
}

/* ---------- Une partie de construction, avec les instruments ---------- */

async function partieConstruction(exo, propre, nom, format, graine) {
  const id = exo.id, ou = nom + ' : ', geo = MEP.geo, outils = { MEP, geo, ecrire, repondreAuDoigt };
  const lire = construction(exo).reponse || (plan => plan);
  for (const f of ['construire', 'rater']) if (typeof propre[f] !== 'function') throw new Error('exercice de construction sans gestes : écris ' + f + '(o, exo, q, outils) dans tests/gestes/' + id + '.mjs (voir GUIDE.md, « Constructions »)');
  const o = await ouvrir((/^demo/.test(id) ? 'tests/demo.html' : 'exercice.html') + '?id=' + id + '&graine=' + graine, format, true);
  if (!CAPTURES) o.photo = async () => {};
  equiper(o, geo);
  for (let i = 0; i < 100 && !await o.eval("!!document.querySelector('.plan')||!!document.querySelector('.consigne .principal')"); i++) await pause(50);
  const cadre = quoi => miseEnPage(o, ou + quoi);
  if (exo.parametres || exo.presentation) await o.appuyer('.consigne .principal', 'Commencer');
  const alea = MEP.creerAlea(graine), parametres = exo.parametres ? MEP.valeursNiveau(exo, exo.parametres.niveaux[0].nom) : null;
  const p = MEP.creerPartie(exo, alea, parametres);
  let q;
  // Appui sur Valider : la réponse lue dans la page est rejugée ici.
  const valider = async voulu => {
    await o.appuyer('.actions button', 'Valider');
    const r = p.valider(await o.eval('lue')), m = await o.message();
    assert(r.type === voulu, ou + 'question ' + p.numero + ' : ' + r.type + ' (' + r.code + ') au lieu de ' + voulu + ', « ' + r.texte + ' » ' + JSON.stringify(await o.etat()));
    assert(m.startsWith(net(r.texte)), ou + 'message « ' + m + ' » au lieu de « ' + r.texte + ' »');
  };
  while ((q = p.suivante())) {
    const n = p.numero;
    assert.deepStrictEqual(await o.eval('partie.question'), JSON.parse(JSON.stringify(q)), ou + 'question ' + n + ' différente de celle de Node');
    await cadre('question ' + n);
    if (n === 1 || TOUTES) await o.photo(nom + '-1-question' + n);
    if (n === 1) {
      await valider('remarque'); // rien n'est fait
      await o.photo(nom + '-2-remarque');
      await propre.rater(o, exo, q, outils);
      assert.strictEqual(await o.message(), '', ou + 'la remarque reste affichée pendant la construction');
      await valider(MEP.essaisDe(exo, q) > 1 ? 'essai' : 'faux');
      await o.photo(nom + '-3-erreur');
      if (!p.close) {
        await o.appuyer('.actions button', 'Aide');
        await cadre('aide');
        await o.photo(nom + '-4-aide');
        await o.appuyer('.boite button', 'Fermer');
        await propre.construire(o, exo, q, outils);
        await valider('juste');
      }
    } else if (n === p.total) { // question ratée : la correction animée doit donner une réponse juste
      const depart = await o.etat();
      for (let i = 1, n = MEP.essaisDe(exo, q); i <= n; i++) { await propre.rater(o, exo, q, outils); await valider(i === n ? 'faux' : 'essai'); }
      await o.finCorrection();
      const fin = exo.etapes(q).slice(-1)[0] || {}, ranger = fin.garder === undefined ? (fin.objets || []).length > 0 : !fin.garder;
      const vus = await o.eval("[...document.querySelectorAll('.calque-instruments .instrument,[data-crayon]')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible').length");
      if (ranger) assert.strictEqual(vus, 0, ou + 'instruments à ranger à la fin de la correction');
      else if (Object.keys(fin.instruments || {}).length) assert(vus > 0, ou + 'l’instrument de mesure doit rester affiché');
      await cadre('correction');
      await o.photo(nom + '-5-correction');
      const attendu = appliquer(Object.assign(depart, { objets: [] }), exo.etapes(q)), vu = (await o.etat()).instruments;
      Object.keys(attendu.instruments).forEach(i => { const e = attendu.instruments[i], trace = exo.etapes(q).some(s => (s.objets || []).length);
        if (!exo.etapes(q).some(s => s.instruments && s.instruments[i]) || i === 'crayon' && trace) return;
        // Le compas tourne en traçant : seule sa pointe est alors comparée.
        assert(geo.poseJuste(vu[i], i === 'compas' && trace ? { x: e.x, y: e.y } : e) && vu[i].visible, ou + 'fin de la correction, ' + i + ' : ' + JSON.stringify(vu[i])); });
      attendu.instruments = Object.assign({}, attendu.instruments, vu);
      assert.strictEqual(exo.verifier(q, lire(attendu, q, Object.assign({ exo: pourTests(exo) }, outils))), 'juste', ou + 'la figure finale de la correction est refusée');
    } else {
      await propre.construire(o, exo, q, outils);
      await cadre('construction');
      await o.photo(nom + '-6-construction' + n);
      await valider('juste');
    }
    await o.appuyer('.actions button', n === p.total ? 'Voir mon score' : 'Suite');
  }
  const bilan = net(await o.eval("document.querySelector('.consigne').textContent"));
  assert(bilan.includes('Score : ' + p.score + ' sur ' + p.points), ou + bilan);
  await cadre('bilan');
  assert.deepStrictEqual(o.erreurs, [], ou + 'erreur JavaScript');
  assert.deepStrictEqual(o.requetes.filter(u => !u.startsWith(BASE) && !u.startsWith('data:')), [], ou + 'requête extérieure');
  await o.fermer();
  return 'construction par gestes, ' + new Set(o.requetes.filter(u => u.startsWith(BASE))).size + ' fichiers';
}

/* ---------- Tableaux de tableau-unites.js ---------- */

const contenu = (o, t) => o.eval('[' + Array.from({ length: t.colonnes }, (x, i) => 'document.querySelector(\'.outil [data-champ="c' + i + '"]\').getAttribute("data-valeur")').join() + '].map(v=>v||"_").join("")');
async function remplirTableau(o, t) {
  const vus = () => o.eval("[...document.querySelectorAll('.outil td')].filter(c=>!c.hidden).map(c=>c.querySelector('.champ').getAttribute('data-champ'))");
  const tout = (n, c) => '_'.repeat(n) + c + '_'.repeat(t.colonnes - n - c.replace(/,/g, '').length);
  const v = await vus(), d = Number(v[0].slice(1));
  assert(v.length <= 15, 'trop de colonnes');
  await o.appuyer('.outil ' + selecteur(v[1]));
  for (const c of '305') await o.appuyer('.outil .pave .touche', c);
  if (t.fixe) assert.strictEqual(await contenu(o, t), tout(d + 1, '305'));
  else { // la virgule suit le dernier chiffre écrit, puis se déplace, puis s'enlève
    await o.appuyer('.outil .pave .touche', ',');
    assert.strictEqual(await contenu(o, t), tout(d + 1, '305,'));
    await o.appuyer('.outil ' + selecteur('c' + (d + 1)));
    await o.touche(',');
    assert.strictEqual(await contenu(o, t), tout(d + 1, '3,05'), 'virgule déplacée');
    await o.appuyer('.outil .pave .touche', ',');
    assert.strictEqual(await contenu(o, t), tout(d + 1, '305'), 'virgule enlevée');
    await o.appuyer('.outil .pave .touche', ',');
  }
  // Dernière colonne montrée : la saisie continue dans les colonnes cachées, qui apparaissent.
  if (Number(v[v.length - 1].slice(1)) < t.colonnes - 1) {
    await o.appuyer('.outil ' + selecteur(v[v.length - 1]));
    await o.touche('4'); await o.touche('6');
    const suite = 'c' + (Number(v[v.length - 1].slice(1)) + 1);
    assert((await vus()).includes(suite) && await lireChamp(o, suite) === '6', 'colonnes suivantes');
  }
  if (await o.eval("!!document.querySelector('.outil .commandes .touche')")) {
    for (const [b, bout] of [['◄', 'c0'], ['►', 'c' + (t.colonnes - 1)]]) {
      for (let i = 0; i < 6 && !(await vus()).includes(bout); i++) await o.appuyer('.outil .commandes .touche', b);
      assert((await vus()).includes(bout), 'défilement des colonnes');
    }
    for (let i = 0; i < 6 && (await vus())[0] !== v[0]; i++) await o.appuyer('.outil .commandes .touche', '◄');
  }
}

/* ---------- Une partie ---------- */

async function partie(id, format, graine) {
  const exo = charger(id), nom = id + '-' + format[0] + 'x' + format[1], ou = nom + ' : ';
  const geste = trouver('gestes', id, '.mjs'), gestes = geste ? await import(pathToFileURL(geste)) : {}, propre = {};
  // Les gestes d'un exercice repris sont ceux de l'original (pourTests).
  for (const f of ['repondre', 'controler', 'construire', 'rater']) if (gestes[f]) propre[f] = (o, e, ...a) => gestes[f](o, pourTests(e), ...a);
  if (CAPTURES) effacerCaptures(nom + '-');
  // Question en plusieurs temps : la partie est jouée par le paquet « deroulement ».
  if (exo.temps) return (await import('./paquets/deroulement.partie.mjs')).partie({ exo, propre, nom, format, graine, captures: CAPTURES, toutes: TOUTES, ecrire, lireChamp, repondreParDefaut, repondreAuDoigt, equiper });
  if (estConstruction(exo)) return partieConstruction(exo, propre, nom, format, graine);
  const outils = { MEP, ecrire, repondreAuDoigt };
  const o = await ouvrir((/^demo/.test(id) ? 'tests/demo.html' : 'exercice.html') + '?id=' + id + '&graine=' + graine, format, true);
  if (!CAPTURES) o.photo = async () => {};
  const attendre = async s => { for (let i = 0; i < 100 && !await o.eval('!!document.querySelector(' + js(s) + ')'); i++) await pause(30); };
  const repondre = (q, r, options) => propre.repondre ? propre.repondre(o, exo, q, r, outils) : repondreParDefaut(o, exo, q, r, options);
  await attendre('.consigne :first-child, .consigne');
  await pause(80);
  let defilement = 0;
  const cadre = async quoi => { defilement = Math.max(defilement, await miseEnPage(o, ou + quoi)); };

  // Écran de départ : réglages ou présentation.
  if (exo.parametres || exo.presentation) {
    await cadre('départ');
    await o.photo(nom + '-0-depart');
    if (exo.parametres && exo.parametres.reglages) {
      await o.appuyer('.choix label', 'Niveau personnalisé');
      await cadre('réglages');
      await o.photo(nom + '-0-reglages');
      await o.appuyer('.choix label:first-child');
    }
    await o.appuyer('.consigne .principal', 'Commencer');
  }
  const parametres = exo.parametres ? MEP.valeursNiveau(exo, exo.parametres.niveaux[0].nom) : null;
  const alea = MEP.creerAlea(graine);
  let p, evenements = 0, defaut = {};
  const valider = async (r, options) => { // appui sur Valider, et même verdict que les règles jouées dans Node
    await o.appuyer('.actions button', 'Valider');
    const attendu = p.valider(r, options), message = await o.message();
    assert(message.startsWith(net(attendu.texte)), ou + 'message « ' + message + ' » au lieu de « ' + attendu.texte + ' »');
    if (attendu.type !== 'remarque') evenements++;
    return attendu;
  };
  const jouer = async tour => {
    p = MEP.creerPartie(exo, alea, parametres);
    let q;
    while ((q = p.suivante())) {
      const n = p.numero, juste = bonne(exo, q), rien = vide(juste), quoi = 'question ' + n;
      if (p.total > 1) assert.strictEqual(await o.eval("document.querySelector('.numero').textContent"), 'Question ' + n + ' sur ' + p.total);
      assert.strictEqual(await o.message(), '', ou + 'message resté de la question précédente');
      await cadre(quoi);
      if (tour === 1 && (n === 1 || TOUTES)) await o.photo(nom + '-1-question' + n);
      if (TOUTES && tour === 1 && n > 1 && !exo.duree) for (const t of ['Calculatrice', 'Calculatrice scientifique']) { // ouverte, elle rétrécit la colonne de la question
        if (!await o.eval('[...document.querySelectorAll(".barre-outils button")].some(b=>b.textContent===' + js(t) + '&&b.getClientRects().length)')) continue;
        await o.appuyer('.barre-outils button', t);
        await cadre(quoi + ', calculatrice ouverte');
        await o.appuyer('.outil button', 'Fermer');
      }
      if (tour === 1 && n === 1) {
        if (!exo.duree) {
          // Réponse vide : une remarque, qui s'efface dès que l'élève commence à répondre.
          if (!propre.repondre) { await repondre(q, rien); await valider(rien); } else { await o.appuyer('.actions button', 'Valider'); }
          assert((await o.message()).length > 5, ou + 'aucune remarque pour une réponse vide');
          assert(await o.eval("document.querySelector('.message').classList.contains('remarque')"));
          await o.photo(nom + '-2-remarque');
          const f = fausse(exo, q);
          await repondre(q, f);
          assert.strictEqual(await o.message(), '', ou + 'la remarque reste affichée pendant la saisie');
          await o.photo(nom + '-2-remarque-effacee');
        }
        const f = fausse(exo, q);
        await repondre(q, f);
        const v = await valider(f);
        await o.photo(nom + '-3-erreur');
        if (v.type === 'essai') {
          await o.appuyer('.actions button', 'Aide');
          await cadre('aide');
          await o.photo(nom + '-4-aide');
          await o.appuyer('.boite button', 'Fermer');
          await repondre(q, juste);
          assert.strictEqual((await valider(juste)).type, 'juste');
        }
      } else if (tour === 1 && n === 2) {
        if (exo.duree) { // laisser passer le temps
          const s = typeof exo.duree === 'function' ? exo.duree(q, parametres) : exo.duree;
          await pause(1000 * s + 400);
          const attendu = p.valider(rien, { horsDelai: true });
          evenements++;
          assert((await o.message()).startsWith(net(attendu.texte)), ou + 'fin du temps : ' + await o.message());
        } else {
          const f = fausse(exo, q);
          for (let i = MEP.essaisDe(exo, q, f); i > 0; i--) { await repondre(q, f); await valider(f); }
        }
        await cadre('correction');
        await o.photo(nom + '-5-correction');
        // La bonne réponse est dans la page.
        const s = [].concat(exo.saisie || []).length ? exo.solution(q) : {}, attendues = typeof s === 'string' || Array.isArray(s) ? { reponse: s } : s;
        for (const c of Object.keys(attendues)) {
          const vu = await o.eval('(()=>{const e=document.querySelector(' + js(selecteur(c)) + ');if(!e)return null;if(e.tagName==="SELECT")return e.value;if(e.classList.contains("choix"))return [...e.querySelectorAll("label.corrige input")].map(x=>x.value).join();return e.getAttribute("data-valeur");})()');
          assert.strictEqual(vu, [].concat(attendues[c]).join(), ou + 'correction affichée pour ' + c);
        }
      } else {
        if (propre.controler && n === 3) { await propre.controler(o, exo, q, nom); }
        await repondre(q, juste, { clavier: n % 2 === 1 });
        if (n === 5 && !exo.duree) { // validation par la touche Entrée
          await o.touche('Enter');
          const attendu = p.valider(juste);
          evenements++;
          const dit = await o.message(), suit = typeof exo.toujoursExpliquer === 'function' ? exo.toujoursExpliquer(q, juste) : exo.toujoursExpliquer;
          if (suit) assert(dit.startsWith(net(attendu.texte)) && dit.length > net(attendu.texte).length + 5, ou + 'touche Entrée, explication attendue : « ' + dit + ' »');
          else assert.strictEqual(dit, net(attendu.texte), ou + 'touche Entrée');
        } else assert.strictEqual((await valider(juste, exo.duree ? {} : undefined)).type, 'juste', ou + quoi);
        if (tour === 1 && n === 3) await o.photo(nom + '-6-juste');
      }
      const score = await o.eval("document.querySelector('.score').textContent");
      assert.strictEqual(score, p.score + ' sur ' + (exo.points ? p.points : n), ou + 'score');
      await o.appuyer('.actions button', n === p.total ? 'Voir mon score' : 'Suite');
    }
    const bilan = net(await o.eval("document.querySelector('.consigne').textContent"));
    assert(bilan.includes('Score : ' + p.score + ' sur ' + p.points) && bilan.includes(net(MEP.typographie(MEP.appreciation(p.score, p.points)[0]))), ou + bilan);
    if (tour === 1) { await cadre('bilan'); await o.photo(nom + '-7-bilan'); }
  };
  await jouer(1);
  if (p.total === 1) { await o.appuyer('.actions button', 'Recommencer'); await jouer(2); }
  const scores = await o.eval('scores');
  assert.strictEqual(scores.length, evenements, ou + 'évènements de score');
  assert.strictEqual(scores[scores.length - 1].termine, true);
  // Outils (tableau, calculatrice) et consignes, sur une nouvelle question.
  await o.appuyer('.actions button', 'Recommencer');
  for (const t of (exo.outils || []).map(n => (require('../' + MEP.FICHIERS_OUTILS[n] + '.js'), MEP.outils[n].titre)).concat(exo.regles ? ['Consignes'] : [])) {
    if (exo.outilsPour && !await o.eval('[...document.querySelectorAll(".barre-outils button")].some(b=>b.textContent===' + js(t) + '&&b.getClientRects().length)')) continue; // pas à cette question
    await o.appuyer('.barre-outils button', t);
    if (t === 'Calculatrice') {
      for (const c of '12,5×4') await o.appuyer('.outil .touche', c);
      await o.appuyer('.outil .touche', '=');
      assert.strictEqual(await o.eval("document.querySelector('.resultat').textContent"), '= 50');
    }
    if (t === 'Tableau de numération') {
      await o.appuyer('.outil ' + selecteur('d_3'));
      await o.appuyer('.outil .touche', '4');
      await o.touche('7');
      assert.deepStrictEqual([await lireChamp(o, 'd_3'), await lireChamp(o, 'u_3')], ['4', '7']);
    }
    const unites = Object.values(MEP.outils).find(u => u.titre === t && u.tableau);
    if (unites) await remplirTableau(o, unites.tableau);
    await cadre(t);
    await o.photo(nom + '-8-' + t.toLowerCase().normalize('NFD').replace(/[^a-z]+/g, '-'));
    await o.appuyer(t === 'Consignes' ? '.boite button' : '.outil button', 'Fermer');
  }
  assert.deepStrictEqual(o.erreurs, [], ou + 'erreur JavaScript');
  assert.deepStrictEqual(o.requetes.filter(u => !u.startsWith(BASE) && !u.startsWith('data:')), [], ou + 'requête extérieure');
  await o.fermer();
  return new Set(o.requetes.filter(u => u.startsWith(BASE))).size + ' fichiers' + (defilement > 0 ? ', défilement ' + defilement + ' px' : '');
}

let echecs = 0;
try {
  for (const id of choisir(process.argv.slice(2))) for (const f of FORMATS) {
    try { console.log(id + ' ' + f[0] + 'x' + f[1] + ' : OK, ' + await partie(id, f, 11 + f[0])); }
    catch (e) { echecs++; console.error('ÉCHEC ' + id + ' ' + f[0] + 'x' + f[1] + ' : ' + (e.code === 'ERR_ASSERTION' ? e.message : e.stack)); }
  }
} finally { await arreter(); }
console.log(echecs ? echecs + ' partie(s) en échec' : 'Navigateur : OK');
process.exit(echecs ? 1 : 0);
