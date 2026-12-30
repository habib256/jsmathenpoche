/*
 * tests/commun.js — ce que partagent les tests
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const fs = require('fs'), path = require('path');
const JS = path.dirname(__dirname);

// Document minimal : assez pour lire le texte de consigne() et explication() avec Node.
class Noeud {
  constructor(balise) {
    this.balise = balise; this.enfants = []; this.attributs = {}; this.style = {};
    const classes = new Set();
    this.classList = { add: c => classes.add(c), remove: c => classes.delete(c), contains: c => classes.has(c), toggle: () => {} };
  }
  append(...n) {
    // La page écrirait « [object HTMLSpanElement] » : MEP.html et la consigne n'aplatissent qu'un niveau de liste.
    if (n.some(Array.isArray)) throw new Error('liste dans une liste : ' + n.filter(Array.isArray).map(l => l.map(e => e && e.textContent || String(e)).join(' ')).join(' ; '));
    this.enfants.push(...n);
  }
  setAttribute(n, v) { this.attributs[n] = String(v); }
  getAttribute(n) { return this.attributs[n]; }
  appendChild(n) { this.enfants.push(n); return n; }
  prepend(...n) { this.enfants.unshift(...n); }
  removeChild(n) { this.enfants = this.enfants.filter(e => e !== n); return n; }
  remove() {}
  removeAttribute(n) { delete this.attributs[n]; }
  hasAttribute(n) { return n in this.attributs; }
  get firstChild() { return this.enfants[0] || null; }
  get lastChild() { return this.enfants[this.enfants.length - 1] || null; }
  get children() { return this.enfants.filter(e => e instanceof Noeud); }
  get childNodes() { return this.enfants.slice(); }
  addEventListener() {}
  removeEventListener() {}
  querySelector() { return null; }
  insertAdjacentHTML() {}
  insertBefore(n) { this.enfants.push(n); }
  querySelectorAll() { return []; }
  get textContent() { return this.enfants.map(e => typeof e === 'string' ? e : e.textContent).join(''); }
  set textContent(t) { this.enfants = [String(t)]; }
}
globalThis.document = globalThis.document || { createElement: b => new Noeud(b), createElementNS: (e, b) => new Noeud(b) };

const MEP = require('../moteur.js');
const texte = c => [].concat(c).map(t => { if (Array.isArray(t)) throw new Error('liste dans une liste de la consigne ou de l’explication'); return typeof t === 'string' ? t : t.textContent; }).join('');

const reprises = {}; // identifiant -> exercice repris (copie_de, voir GUIDE.md)
function charger(id) {
  const fichier = path.join(JS, MEP.fichierDe(id));
  if (!fs.existsSync(fichier)) throw new Error('Exercice absent : ' + fichier);
  const source = fs.readFileSync(fichier, 'utf8'), repris = /MEP\.reprendre\(/.test(source) && /\bcopie_de: '(\w+)'/.exec(source);
  if (repris) { reprises[id] = repris[1]; charger(repris[1]); }
  // Les modules « communs » définissent des données utilisées dès la lecture de l'exercice.
  (source.match(/exercices\/communs\/\w+/g) || []).forEach(m => require(path.join(JS, m + '.js')));
  const exo = require(fichier);
  // Un module lu peut en déclarer d'autres (MEP.declarer) : on recommence tant que la liste s'allonge.
  for (let noms = MEP.modulesDe(exo), i = 0; i < noms.length; i++) { require(path.join(JS, noms[i] + '.js')); noms = MEP.modulesDeclares(noms); }
  return exo;
}
// Les tests d'un exercice repris sont ceux de l'original : ils le voient sous son premier identifiant.
const pourTests = exo => exo.copie_de ? Object.assign({}, exo, { id: exo.copie_de }) : exo;
// Arguments : identifiants (6N1s1ex1), chapitre ou série (6N1, 6N1s1), niveau (6eme, 2nde), ou rien pour tout.
function choisir(args) {
  const tous = fs.readdirSync(path.join(JS, 'exercices')).filter(d => d !== 'communs' && fs.statSync(path.join(JS, 'exercices', d)).isDirectory())
    .reduce((l, d) => l.concat(fs.readdirSync(path.join(JS, 'exercices', d))), []).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3))
    .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))
    .concat(fs.readdirSync(path.join(__dirname, 'demos')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)));
  const voulus = args.filter(a => !a.startsWith('--'));
  if (!voulus.length) return tous;
  return voulus.reduce((l, v) => {
    const t = tous.filter(id => id === v || !/^demo/.test(id) && MEP.niveauDe(id) === v || id.startsWith(v) && /^(s|ex)/.test(id.slice(v.length)));
    if (!t.length) throw new Error('Aucun exercice réécrit pour « ' + v + ' »');
    return l.concat(t);
  }, []);
}
const bonne = (exo, q) => exo.reponseJuste ? exo.reponseJuste(q) : exo.solution(q);
const vide = r => Array.isArray(r) ? [] : r && typeof r === 'object' ? Object.fromEntries(Object.entries(r).map(([k, v]) => [k, vide(v)])) : '';
const estRemarque = (exo, code) => code === 'vide' || code in (exo.remarques || {});
// sansFaute (exercice ou temps, voir GUIDE.md) : le point est toujours donné, aucune réponse ne coûte d'essai. Un temps « observer » avec reussir est dans le même cas.
const sansFaute = (exo, q) => { const s = (exo.defini || exo).sansFaute; return !!(typeof s === 'function' ? s(q) : s) || !!(exo.defini && exo.observer); };

const definitions = (exo, q) => [].concat((typeof exo.saisie === 'function' ? exo.saisie(q) : exo.saisie) || []);
const manipulable = d => !!(MEP.saisies[d.type] || {}).manipulable;
// Composant dont les gestes sont fournis (tests/paquets/<module>.gestes.mjs) sans que les cas soient obligatoires.
const aGestes = d => manipulable(d) || !!(MEP.saisies[d.type] || {}).gestes;
// Réponses fausses propres à un composant : tests/paquets/<module>.fausser.js, { type: (d, q, juste, { MEP }) => ({ champ: [valeurs fausses] }) }
const fausseurs = {};
function fausseur(type) {
  const f = path.join(__dirname, 'paquets', MEP.fichierDuType(type).split('/').pop() + '.fausser.js');
  if (!(f in fausseurs)) fausseurs[f] = fs.existsSync(f) ? require(f) : {};
  return fausseurs[f][type];
}
const seManipule = (exo, q) => definitions(exo, q).some(manipulable);
// Réponses fausses fabriquées à partir de la bonne : un champ modifié à la fois.
function modifier(exo, q) {
  const r = bonne(exo, q), toutes = definitions(exo, q), defs = toutes.filter(d => !manipulable(d));
  const autres = {};
  const facultatifs = new Set();
  let echange = false; // étiquettes à usage unique : prendre celle d'une autre place, c'est échanger
  defs.forEach(d => {
    const val = v => typeof v === 'function' ? v(q) : v, propre = fausseur(d.type);
    if (propre) Object.assign(autres, propre(d, q, r, { MEP }));
    else if (d.type === 'choix' || d.type === 'cases') {
      const g = val(d.groupes) || { reponse: {} };
      Object.keys(g).forEach(n => { autres[n] = val(g[n].choix || d.choix).map(c => c[0]); });
    } else if (d.type === 'etiquettes') {
      echange = !d.plusieurs;
      const c = val(d.cibles), e = val(d.etiquettes).map(x => x[0]);
      (Array.isArray(c) ? c : Object.keys(c)).forEach(n => { autres[n] = e; });
    } else {
      const c = val(d.champs) || { reponse: {} };
      Object.keys(c).forEach(n => { if (c[n].choix) autres[n] = c[n].choix.map(x => x[0]); if (c[n].facultatif) facultatifs.add(n); });
    }
  });
  // Les réponses données au doigt (droite, quadrillage…) ne se faussent pas au hasard : elles ont leurs cas (voir manipulation).
  const aLaMain = new Set();
  if (defs.length < toutes.length) {
    const ecrits = new Set(Object.keys(autres));
    defs.filter(d => !/^(choix|cases|etiquettes)$/.test(d.type)).forEach(d => Object.keys((typeof d.champs === 'function' ? d.champs(q) : d.champs) || { reponse: {} }).forEach(n => ecrits.add(n)));
    if (typeof r === 'string') return [];
    Object.keys(r).filter(n => !ecrits.has(n)).forEach(n => aLaMain.add(n));
  }
  const change = (v, n) => {
    if (Array.isArray(v)) return [autres[n].filter(x => !v.includes(x)).slice(0, 1).concat(v)];
    if (autres[n]) return autres[n].filter(x => x !== v).slice(0, 2);
    return [v.replace(/\d(?=\D*$)/, c => String((Number(c) + 1) % 10)), v + '7'].filter(x => x !== v);
  };
  const justes = (exo.autresJustes ? exo.autresJustes(q) : []).map(x => JSON.stringify(x)), retenir = l => l.filter(x => !justes.includes(JSON.stringify(x)));
  if (typeof r === 'string' || Array.isArray(r)) return retenir(change(r, 'reponse'));
  return retenir(Object.keys(r).filter(n => !facultatifs.has(n) && !aLaMain.has(n)).reduce((l, n) => typeof r[n] !== 'string' && !(Array.isArray(r[n]) && autres[n]) ? l : l.concat(change(r[n], n).map(x => {
    const s = Object.assign({}, r, { [n]: x });
    if (echange) Object.keys(r).forEach(m => { if (m !== n && r[m] === x) s[m] = r[n]; });
    return s;
  })), []));
}
// Une réponse fausse qui coûte un essai (et non une simple remarque).
const fausse = (exo, q) => (seManipule(exo, q) ? casManipules(exo, q).map(c => c[0]) : []).concat(exo.exemples ? exo.exemples(q).map(e => e[0]) : [], modifier(exo, q)).find(r => { const c = exo.verifier(q, r); return c !== 'juste' && !estRemarque(exo, c); });
/* ---------- Réponses données au doigt : droite graduée, quadrillage, diagrammes, dominos… ---------- */

// Un exercice qui utilise un de ces composants doit écrire ses propres cas : tests/constructions/<id ou série>.js
function manipulation(exo) {
  const f = trouver('constructions', exo.id, '.js');
  if (!f) throw new Error('réponse au doigt sans cas de test : écris tests/constructions/' + exo.id + '.js avec cas(q, juste, outils) (voir GUIDE.md, « Réponses au doigt »)');
  const m = require(f);
  if (typeof m.cas !== 'function') throw new Error(f + ' : fonction cas(q, juste, outils) absente');
  return m;
}
function casManipules(exo, q) {
  const cas = manipulation(exo).cas(q, bonne(exo, q), { exo: pourTests(exo), MEP, geo: MEP.geo });
  if (!Array.isArray(cas) || !cas.every(c => Array.isArray(c) && typeof c[1] === 'string')) throw new Error(exo.id + ' : cas() doit renvoyer [[réponse, code attendu], …]');
  const faux = new Set(cas.filter(c => c[1] !== 'juste' && !estRemarque(exo, c[1])).map(c => JSON.stringify(c[0])));
  if (faux.size < 2 && !sansFaute(exo, q)) throw new Error(exo.id + ' : il faut au moins deux réponses fausses différentes par question dans cas() (trouvé : ' + faux.size + ')');
  return cas;
}

/* ---------- Exercices de construction (instruments de géométrie) ---------- */

const estConstruction = exo => MEP.modulesDe(exo).includes('instruments');
// Fichier de l'exercice, sinon celui de sa série : 6G2s1ex3, puis 6G2s1. Pour un exercice repris, ceux de l'original.
const trouver = (dossier, id, ext) => [reprises[id] || id].reduce((l, i) => l.concat(i, i.replace(/ex\d+$/, '')), []).map(n => path.join(__dirname, dossier, n + ext)).find(f => fs.existsSync(f));
function construction(exo) {
  const f = trouver('constructions', exo.id, '.js');
  if (!f) throw new Error('exercice de construction sans cas de test : écris tests/constructions/' + exo.id + '.js (voir GUIDE.md, « Constructions »)');
  const m = require(f);
  if (typeof m.cas !== 'function') throw new Error(f + ' : fonction cas(q, correction, outils) absente');
  if (typeof exo.etapes !== 'function') throw new Error(exo.id + ' : fonction etapes(q) absente (étapes de la correction animée)');
  return m;
}
const copie = v => JSON.parse(JSON.stringify(v));
// Ce que l'élève aurait construit en suivant les étapes de la correction animée.
function appliquer(plan, etapes) {
  const r = copie(plan);
  r.gestes = Math.max(1, r.gestes);
  etapes.forEach(e => {
    (e.cacher || []).forEach(n => { if (r.instruments[n]) r.instruments[n].visible = false; });
    Object.keys(e.instruments || {}).forEach(n => { r.instruments[n] = Object.assign({}, r.instruments[n], copie(e.instruments[n]), { visible: true }); });
    const poses = {};
    Object.keys(r.instruments).forEach(n => { if (r.instruments[n].visible) poses[n] = copie(r.instruments[n]); });
    copie(e.objets || []).forEach(o => r.objets.push(Object.assign({ bord: null, poses: copie(poses) }, o)));
  });
  return r;
}
function correction(exo, q, m, outils) {
  outils = Object.assign({}, outils, { exo: pourTests(outils.exo || exo) });
  const plan = appliquer(Object.assign({ gestes: 0, objets: [], instruments: {} }, copie(m.depart ? m.depart(q, outils) : {})), exo.etapes(q));
  return m.reponse ? m.reponse(plan, q, outils) : plan;
}
// Copie d'une réponse où certaines poses d'instruments sont changées ; objets, s'il est donné, remplace les tracés.
const avec = (plan, instruments, objets) => {
  const r = copie(plan);
  Object.keys(instruments || {}).forEach(n => { r.instruments[n] = Object.assign({}, r.instruments[n], instruments[n]); });
  if (objets) r.objets = copie(objets);
  return r;
};
module.exports = { sansFaute, pourTests, definitions, aGestes, seManipule, manipulation, casManipules, estConstruction, trouver, construction, appliquer, correction, avec, fausse, JS, MEP, charger, choisir, texte, bonne, vide, estRemarque, modifier };
