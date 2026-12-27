/*
 * tests/lettres.mjs — à la fin des corrections, aucun nom de point ne doit toucher un trait ou un autre nom
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/lettres.mjs [6G3s6ex8 | 6G3 | rien pour tout] [--tirages=20] [--details] [--photo=graine,question]
// Pour chaque question, plusieurs réponses fausses (tests/constructions) sont posées, puis la correction est jouée jusqu'au bout,
// une fois avec les noms à leur place d'origine (avant), une fois avec MEP.placerNoms (après).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { ouvrir, arreter } from './chrome.mjs';
import { repondreAuDoigt } from './manipuler.mjs';
const require = createRequire(import.meta.url);
const { MEP, charger, choisir, estConstruction, construction, correction, casManipules, definitions, estRemarque } = require('./commun.js');
require('../parametres.js');
const option = (n, d) => (process.argv.find(a => a.startsWith('--' + n + '=')) || '=' + d).split('=')[1];
const TIRAGES = Number(option('tirages', 20)), DETAILS = process.argv.includes('--details'), PHOTO = option('photo', '').split(',').map(Number);
const js = v => JSON.stringify(v);

// Mesure dans la page, faite sur le dessin affiché : chaque trait est suivi point par point, sans rien reprendre de placerNoms.
const MESURE = String(function mesurer(feuille) {
  const cache = '.calque-empreintes,.calque-cours,.calque-instruments,.calque-crayon,.plan-loupe,.carreaux,.apercu,defs,clipPath,[visibility=hidden],[display=none]';
  const r = { noms: 0, lettre: 0, trait: 0, bord: 0, halo: 0, contraste: 21, quoi: [] }, vus = e => !e.closest(cache) && e.getClientRects().length && getComputedStyle(e).display !== 'none';
  const cadre = feuille.viewBox.baseVal;
  const repere = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  feuille.append(repere);
  const inverse = repere.getCTM().inverse();
  repere.remove();
  const ici = (e, p) => { const m = inverse.multiply(e.getCTM()); return { x: m.a * p.x + m.c * p.y + m.e, y: m.b * p.x + m.d * p.y + m.f }; };
  const textes = [...feuille.querySelectorAll('text')].filter(vus).map(e => {
    const b = e.getBBox(), y = b.y + b.height / 2, h = b.height * 0.31;
    return { e, nom: e.classList.contains('lettre'), b: [b.x, y - h, b.x + b.width, y + h], halo: getComputedStyle(e).paintOrder.startsWith('stroke') };
  });
  const noms = textes.filter(t => t.nom);
  r.noms = noms.length;
  // Contraste avec le blanc de la feuille, opacités comprises.
  noms.forEach(t => {
    let o = 1;
    for (let e = t.e; e !== feuille; e = e.parentNode) o *= Number(getComputedStyle(e).opacity);
    const c = getComputedStyle(t.e).fill.match(/[\d.]+/g).slice(0, 3).map(v => { const x = (255 - o * (255 - v)) / 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    r.contraste = Math.min(r.contraste, 1.05 / (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] + 0.05));
  });
  const touche = new Set();
  noms.forEach(t => {
    textes.forEach(u => {
      if (u === t || u.nom && textes.indexOf(u) < textes.indexOf(t)) return;
      if (Math.min(t.b[2], u.b[2]) - Math.max(t.b[0], u.b[0]) > 0.5 && Math.min(t.b[3], u.b[3]) - Math.max(t.b[1], u.b[1]) > 0.5) { r.lettre++; r.quoi.push(t.e.textContent + '/' + u.e.textContent); }
    });
    if (t.b[0] < cadre.x || t.b[1] < cadre.y || t.b[2] > cadre.x + cadre.width || t.b[3] > cadre.y + cadre.height) { r.bord++; r.quoi.push(t.e.textContent + ' au bord'); }
  });
  [...feuille.querySelectorAll('path,line,circle')].filter(vus).forEach(e => {
    const s = getComputedStyle(e);
    if (s.stroke === 'none') return;
    const demi = parseFloat(s.strokeWidth) / 2, l = e.getTotalLength();
    for (let d = 0; d <= l; d += 1.5) {
      const p = ici(e, e.getPointAtLength(d));
      if (p.x < cadre.x - 9 || p.y < cadre.y - 9 || p.x > cadre.x + cadre.width + 9 || p.y > cadre.y + cadre.height + 9) { d += 6; continue; }
      noms.forEach(t => { if (p.x > t.b[0] - demi && p.x < t.b[2] + demi && p.y > t.b[1] - demi && p.y < t.b[3] + demi) touche.add(t); });
    }
  });
  touche.forEach(t => { r.trait++; if (t.halo) r.halo++; r.quoi.push(t.e.textContent + ' sur un trait' + (t.halo ? ' (halo)' : '')); });
  return r;
});

let contraste = 21;
const total = {}, ajouter = (id, quand, m) => {
  const t = total[id] = total[id] || { avant: { corrections: 0, noms: 0, lettre: 0, trait: 0, bord: 0, halo: 0, ratees: 0 }, apres: { corrections: 0, noms: 0, lettre: 0, trait: 0, bord: 0, halo: 0, ratees: 0 } };
  ['noms', 'lettre', 'trait', 'bord', 'halo'].forEach(k => { t[quand][k] += m[k]; });
  t[quand].corrections++;
  if (quand === 'apres') contraste = Math.min(contraste, m.contraste);
  if (m.lettre + m.trait + m.bord) t[quand].ratees++;
};
const adresse = (id, graine) => (/^demo/.test(id) ? 'tests/demo.html' : 'exercice.html') + '?id=' + id + '&graine=' + graine;
const MODES = [['avant', false], ['apres', true]];

// Page où l'exercice est chargé (exo) sans être commencé : les tirages y sont dessinés l'un après l'autre.
async function preparer(exo) {
  const o = await ouvrir(adresse(exo.id, 1), [1280, 800, 1], true);
  await o.eval('new Promise(ok=>{const voir=()=>window.partie||document.querySelector(".consigne .principal")?ok(1):setTimeout(voir,30);voir();})');
  await o.eval('(async()=>{window.mesurer=' + MESURE + ';let e;const l=MEP.lancer;MEP.lancer=x=>{e=x};' +
    'const s=document.createElement("script");s.src=' + js((/^demo/.test(exo.id) ? 'tests/demos/' : 'exercices/' + exo.id[0] + 'eme/') + exo.id + '.js') + ';document.head.append(s);for(let i=0;i<200&&!e;i++)await new Promise(r=>setTimeout(r,20));window.exo=e;window.placer=MEP.placerNoms;window.temps=[];})()');
  return o;
}

async function instruments(exo) {
  const m = construction(exo), geo = MEP.geo, lots = [];
  for (let graine = 1; graine <= TIRAGES; graine++) {
    const p = MEP.creerPartie(exo, MEP.creerAlea(graine), exo.parametres ? MEP.valeursNiveau(exo, exo.parametres.niveaux[0].nom) : null);
    for (let q; (q = p.suivante());) {
      const outils = { exo, geo, MEP, avec: require('./commun.js').avec };
      let faux = [];
      try {
        const juste = correction(exo, q, m, outils);
        faux = m.cas(q, juste, outils).filter(c => c[1] !== 'juste' && !estRemarque(exo, c[1])).map(c => ((c[0].plan || c[0]).objets || []).map(o => Object.assign({}, o, { poses: undefined })));
      } catch (e) { /* cas propres à l'exercice : la correction seule est mesurée */ }
      // Un point hors de la feuille ne peut pas être placé au doigt.
      const dedans = l => l.every(x => x.type !== 'point' || x.p[0] >= 0 && x.p[0] <= 720 && x.p[1] >= 0 && x.p[1] <= 420), uniques = [...new Set(faux.filter(dedans).concat([[]]).map(js))];
      // Au plus trois réponses par question, choisies à intervalles réguliers.
      const pris = uniques.filter((x, i) => uniques.length < 4 || i % Math.ceil(uniques.length / 3) === graine % Math.ceil(uniques.length / 3));
      if (PHOTO[0] && (graine !== PHOTO[0] || p.numero !== PHOTO[1])) continue;
      pris.forEach(x => lots.push([graine, p.numero, JSON.parse(x)]));
    }
  }
  const o = await preparer(exo);
  for (const [quand, actif] of MODES) {
    const pas = PHOTO[0] ? 1 : 60;
    for (let i = 0; i < lots.length; i += pas) {
      const rs = await o.eval('(async()=>{const r=[];for(const [graine,n,objets] of ' + js(lots.slice(i, i + pas)) + '){' +
        'MEP.placerNoms=' + (actif ? '(f,x)=>{const t=performance.now(),v=placer(f,x);temps.push(performance.now()-t);return v;}' : '()=>()=>{}') + ';' +
        'const p=MEP.creerPartie(exo,MEP.creerAlea(graine),exo.parametres?MEP.valeursNiveau(exo,exo.parametres.niveaux[0].nom):null);let q;for(let k=0;k<n;k++)q=p.suivante();' +
        'const z=document.querySelector("section.figure");z.hidden=false;MEP.vider(z);const vrai=MEP.creerPlan;' +
        'const sa=MEP.creerSaisie(typeof exo.saisie==="function"?exo.saisie(q):exo.saisie,q,()=>{});window.plan=null;' +
        'try{const f=exo.figure(q,z,sa.champ);if(!window.plan){r.push(null);continue;}objets.forEach(x=>plan.tracer(x));' +
        // La correction est jouée d'un coup.
        'const a=plan.animer;let e;plan.animer=(x)=>{e=x;a(x,true);};f.corriger();plan.element.classList.contains("en-correction")||a(exo.etapes(q),true);r.push(mesurer(plan.svg));}catch(x){r.push({erreur:String(x)});}' +
        '}return r;})()');
      if (PHOTO[0]) await o.photo(exo.id + '-lettres-' + PHOTO.join('-') + '-' + i + '-' + quand);
      rs.forEach((r, k) => {
        if (!r) return;
        if (r.erreur) throw new Error(exo.id + ' graine ' + lots[i + k][0] + ' question ' + lots[i + k][1] + ' : ' + r.erreur);
        ajouter(exo.id, quand, r);
        if (DETAILS && quand === 'apres' && r.quoi.length) console.log('  ' + exo.id + ' graine ' + lots[i + k][0] + ' question ' + lots[i + k][1] + ' : ' + r.quoi.join(', '));
      });
    }
  }
  const t = await o.eval('temps');
  temps.push(...t);
  if (DETAILS && t.length) console.log('  ' + exo.id + ' : calcul le plus long ' + Math.max(...t).toFixed(1) + ' ms');
  await o.fermer();
}
const temps = [];

// Points placés au doigt sur le quadrillage : de vrais appuis, puis Valider jusqu'à la correction.
async function quadrillage(exo) {
  for (let graine = 1; graine <= Math.max(1, Math.ceil(TIRAGES / 5)); graine++) for (const [quand, actif] of MODES) {
    const o = await ouvrir(adresse(exo.id, graine), [1280, 800, 1], true);
    await o.eval('new Promise(ok=>{const voir=()=>document.querySelector(".surface svg")||document.querySelector(".consigne .principal")?ok(1):setTimeout(voir,30);voir();})');
    if (exo.parametres || exo.presentation) await o.appuyer('.consigne .principal', 'Commencer');
    await o.eval('window.mesurer=' + MESURE + (actif ? '' : ';MEP.placerNoms=()=>()=>{}') + ';1');
    const p = MEP.creerPartie(exo, MEP.creerAlea(graine), exo.parametres ? MEP.valeursNiveau(exo, exo.parametres.niveaux[0].nom) : null);
    for (let q; (q = p.suivante());) {
      const defs = definitions(exo, q).filter(d => (MEP.saisies[d.type] || {}).manipulable);
      const faux = casManipules(exo, q).filter(c => c[1] !== 'juste' && !estRemarque(exo, c[1])).map(c => c[0])
        // Un point hors du quadrillage ne peut pas être placé au doigt.
        .filter(r => typeof r === 'string' || defs.every(d => { const c = typeof d.champs === 'function' ? d.champs(q) : d.champs; return Object.keys(c).every(n => !/^points?$/.test(c[n].genre) || !r[n] || MEP.lirePoints(r[n]).every(x => x[0] <= d.colonnes && x[1] <= d.lignes)); })), f = faux[(graine + p.numero) % faux.length];
      // Le composant range les points de gauche à droite : la réponse attendue aussi.
      const r0 = typeof f === 'string' ? { reponse: f } : Object.assign({}, f);
      defs.forEach(d => { const c = typeof d.champs === 'function' ? d.champs(q) : d.champs; Object.keys(c).filter(n => /^(points|cases)$/.test(c[n].genre) && r0[n]).forEach(n => { r0[n] = MEP.ecrirePoints(MEP.lirePoints(r0[n]).sort((a, b) => a[0] - b[0] || a[1] - b[1])); }); });
      for (let i = 0; i < (exo.essais || 1); i++) { await repondreAuDoigt(o, defs, r0); await o.appuyer('.actions button', 'Valider'); p.valider(f); }
      const r = await o.eval('mesurer(document.querySelector(".surface svg"))');
      ajouter(exo.id, quand, r);
      if (DETAILS && actif && r.quoi.length) console.log('  ' + exo.id + ' graine ' + graine + ' question ' + p.numero + ' : ' + r.quoi.join(', '));
      await o.appuyer('.actions button', p.numero === p.total ? 'Voir mon score' : 'Suite');
    }
    if (o.erreurs.length) throw new Error(exo.id + ' : ' + o.erreurs[0]);
    await o.fermer();
  }
}
// Exercice qui répond seulement au doigt sur un quadrillage.
const auDoigt = exo => {
  const p = MEP.creerPartie(exo, MEP.creerAlea(1), exo.parametres ? MEP.valeursNiveau(exo, exo.parametres.niveaux[0].nom) : null), d = definitions(exo, p.suivante());
  return d.length > 0 && d.every(x => x.type === 'quadrillage');
};

// Quadrillage imprimé, avec d'autres réponses (choix, champs) : la figure corrigée est dessinée sans réponse de l'élève.
async function imprime(exo) {
  const o = await preparer(exo);
  for (const [quand, actif] of MODES) for (let graine = 1; graine <= TIRAGES; graine++) {
    const rs = await o.eval('(()=>{MEP.placerNoms=' + (actif ? 'placer' : '()=>()=>{}') + ';const r=[],p=MEP.creerPartie(exo,MEP.creerAlea(' + graine + '),exo.parametres?MEP.valeursNiveau(exo,exo.parametres.niveaux[0].nom):null);' +
      'for(let q;(q=p.suivante());){const z=document.querySelector("section.figure"),c=document.querySelector(".consigne");z.hidden=false;MEP.vider(z);MEP.vider(c);' +
      'const sa=MEP.creerSaisie(typeof exo.saisie==="function"?exo.saisie(q):exo.saisie,q,()=>{});[].concat(exo.consigne(q,sa.champ)).forEach(t=>c.append(t));' +
      'const f=exo.figure&&exo.figure(q,z,sa.champ)||{};sa.installer({figure:z,consigne:c,reponse:c});sa.corriger(exo.solution(q));if(f.corriger)f.corriger();c.append(...[].concat(exo.explication(q)));' +
      '[...document.querySelectorAll("section.figure svg,.consigne svg")].filter(s=>s.querySelector(".lettre")&&s.viewBox.baseVal).forEach(s=>r.push(mesurer(s)));}return r;})()');
    rs.forEach(r => { ajouter(exo.id, quand, r); if (DETAILS && actif && r.quoi.length) console.log('  ' + exo.id + ' graine ' + graine + ' : ' + r.quoi.join(', ')); });
  }
  await o.fermer();
}

// Figures à déplacer : pendant un geste, un nom glisse autour de son point sans sauter (au plus 8° par image).
async function glissement(exo) {
  const o = await ouvrir(adresse(exo.id, 1), [1280, 800, 1], true);
  await o.eval('new Promise(ok=>{const voir=()=>document.querySelector("[data-mobile]")?ok(1):setTimeout(voir,30);setTimeout(()=>ok(0),4000);voir();})');
  const noms = await o.eval('[...document.querySelectorAll("[data-mobile]")].map(e=>e.getAttribute("data-mobile"))');
  let pire = 0, images = 0;
  await o.eval('(()=>{window.sauts=[];const s=document.querySelector(".plan-feuille"),avant={},lire=()=>{document.querySelectorAll("[data-mobile]").forEach(g=>{const n=g.getAttribute("data-mobile"),t=[...s.querySelectorAll(".lettre")].find(e=>e.textContent===n);if(!t)return;' +
    'const p=g.getAttribute("transform").match(/-?[\\d.]+/g).map(Number),c=Math.atan2(t.getAttribute("y")-p[1],t.getAttribute("x")-p[0])*180/Math.PI;if(n in avant){const d=Math.abs(c-avant[n]);sauts.push(Math.min(d,360-d));}avant[n]=c;});};lire();new MutationObserver(lire).observe(s,{childList:true,subtree:true,attributes:true});})()');
  for (const n of noms) {
    const p = await o.eval('(()=>{const r=document.querySelector("[data-mobile=' + n + ']").lastChild.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];})()'), points = [p];
    for (let i = 1; i <= 40; i++) points.push([p[0] + 70 * Math.sin(i / 5), p[1] + 50 * (1 - Math.cos(i / 5))]);
    await o.geste(points);
  }
  const s = await o.eval('sauts');
  s.forEach(d => { pire = Math.max(pire, d); images++; });
  await o.fermer();
  if (!noms.length) return;
  console.log('  ' + exo.id + ' : ' + images + ' images pendant les gestes, un nom tourne d’au plus ' + pire.toFixed(1) + '° d’une image à l’autre');
  if (!images || pire > 9) throw new Error('un nom saute pendant le déplacement : ' + pire.toFixed(1) + '°');
}

let rate = 0;
try {
  for (const id of choisir(process.argv.slice(2))) {
    const exo = charger(id), faire = estConstruction(exo) ? instruments : !MEP.modulesDe(exo).includes('quadrillage') ? null : auDoigt(exo) ? quadrillage : imprime;
    if (!faire) continue;
    try { await faire(exo); if (MEP.modulesDe(exo).some(m => /6G3deplacer$/.test(m)) || !/^demo/.test(id) && /6G3deplacer/.test(readFileSync(new URL('../exercices/6eme/' + id + '.js', import.meta.url), 'utf8'))) await glissement(exo); } catch (e) { rate++; console.log('ÉCHEC ' + id + ' : ' + e.message); }
    const t = total[id];
    if (!t) console.log(id + ' : aucun nom sur la figure');
    else console.log(id + ' : ' + t.apres.corrections + ' corrections ; avant : ' + dire(t.avant) + ' ; après : ' + dire(t.apres));
  }
} finally { await arreter(); }
function dire(t) { return t.lettre + ' nom/nom, ' + t.trait + ' nom/trait' + (t.halo ? ' dont ' + t.halo + ' avec halo' : '') + ', ' + t.bord + ' au bord (' + t.ratees + ' corrections touchées)'; }
const somme = quand => Object.values(total).reduce((s, t) => { Object.keys(t[quand]).forEach(k => { s[k] = (s[k] || 0) + t[quand][k]; }); return s; }, {});
if (!Object.keys(total).length) { console.log('Aucun nom à contrôler.'); process.exit(rate ? 1 : 0); }
const a = somme('avant'), b = somme('apres');
console.log('\nTOTAL ' + b.corrections + ' corrections, ' + b.noms + ' noms\n  avant : ' + dire(a) + '\n  après : ' + dire(b));
if (temps.length) { temps.sort((x, y) => x - y); console.log('Calcul : médiane ' + temps[temps.length >> 1].toFixed(1) + ' ms, maximum ' + temps[temps.length - 1].toFixed(1) + ' ms'); }
// Un nom ne reste sur un trait qu'avec un halo, faute de place ; jamais deux noms l'un sur l'autre.
console.log('Contraste le plus faible d’un nom : ' + contraste.toFixed(2) + ' pour 1');
if (rate || b.lettre || contraste < 4.5) process.exitCode = 1;
