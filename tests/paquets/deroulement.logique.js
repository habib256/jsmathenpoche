/*
 * tests/paquets/deroulement.logique.js — contrôle, sans navigateur, d’un exercice dont les questions ont plusieurs temps
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Appelé par tests/logique.js quand l'exercice a un champ « temps ». Chaque temps est contrôlé comme une question ordinaire :
// solution et autresJustes acceptées, réponse vide sans perte d'essai, réponses faussées et exemples refusés avec le bon code, textes.
// Trois parcours alternent : tout juste, un temps raté jusqu'au bout, une erreur corrigée. Les autresJustes servent aussi de réponse, pour suivre toutes les branches.
// Réponse au doigt ou construction : tests/constructions/<id>.js, une seule fonction cas ; le rang du temps est dans outils.exo.rang.
'use strict';
const assert = require('assert');
const { sansFaute, MEP, texte, bonne, vide, estRemarque, modifier, fausse, correction, avec, seManipule, casManipules, pourTests, trouver } = require('../commun.js');
const MOTS_BLESSANTS = /catastrophe|(?<!\b(non|(positif|négatif|positive|négative) ou|vecteur|produit|facteurs?|terme|(produit|facteurs?|\$) (est|soit)|n’est (pas|jamais)) )\bnul(le)?\b(?! part)|stupide|honte|mauvais élève/i;

// Cas de test d'un temps fait avec les instruments (champ etapes).
function batisseur(e) {
  const f = trouver('constructions', e.id, '.js');
  assert(f, 'temps ' + (e.rang + 1) + ' fait avec les instruments : écris tests/constructions/' + e.id + '.js');
  return require(f);
}
const estBati = e => typeof e.etapes === 'function';
// Une réponse juste et une fausse pour un temps (sert aussi à deroulement.partie.mjs).
function reponses(e, q) {
  if (!estBati(e)) return { juste: bonne(e, q), fausse: fausse(e, q) };
  const m = batisseur(e), outils = { exo: pourTests(e), MEP, geo: MEP.geo, avec }, juste = correction(e, q, m, outils);
  const c = m.cas(q, juste, outils).find(x => x[1] !== 'juste' && !estRemarque(e, x[1]));
  return { juste, fausse: c && c[0] };
}

function controler(exo, tirages) {
  const codes = {}, vues = new Set(), rangs = {}, n = { temps: 0, fausses: 0 };
  assert.strictEqual(typeof exo.temps, 'function', 'temps doit être une fonction(q)');
  ['verifier', 'solution', 'saisie', 'duree'].forEach(c => assert(c === 'duree' || exo[c] === undefined, 'avec « temps », ' + c + ' va dans chaque temps'));
  const jeux = exo.parametres ? (require('../../parametres.js'), exo.parametres.niveaux.map(x => MEP.valeursNiveau(exo, x.nom))) : [null];
  let faites = 0, parcours = 0;
  const messages = new Set();
  for (let g = 0; faites < tirages; g++) {
    const p = MEP.creerPartie(exo, MEP.creerAlea(g), jeux[g % jeux.length]);
    let q;
    while ((q = p.suivante())) {
      faites++;
      vues.add(JSON.stringify(q));
      const quoi = parcours++ % 3, score = p.score; // 0 : tout juste ; 1 : un temps raté ; 2 : une erreur corrigée
      const cible = 1 + Math.floor(parcours / 3) % 4;
      let rates = 0, vus = 0, gagnes = 0, tours = 0;
      assert(p.etape, exo.id + ' : question sans aucun temps');
      if (exo.consigne) propre(texte(typeof exo.consigne === 'function' ? exo.consigne(q) : exo.consigne), exo.id + ', énoncé : ');
      while (!p.close) {
        assert(++tours < 60, 'question sans fin');
        const e = p.etape, ou = exo.id + ', graine ' + g + ', question ' + p.numero + ', temps ' + (e.rang + 1) + ' : ';
        rangs[e.rang] = true;
        const defs = [].concat((typeof e.saisie === 'function' ? e.saisie(q) : e.saisie) || []);
        defs.forEach(d => assert(MEP.saisies[d.type], ou + 'composant non chargé : ' + d.type + ' (à citer dans « modules »)'));
        const champ = () => document.createElement('span'), c = e.consigne(q, champ);
        propre(texte(typeof c === 'string' ? c.replace(/\{[\w:]+\}/g, '') : c), ou);
        if (e.observer && !e.defini.reussir) { assert.strictEqual(p.valider(undefined).type, p.close ? 'juste' : 'etape'); continue; }
        if (e.observer) { // non noté, mais à réussir : tout refus est une remarque
          const { juste, fausse: mauvaise } = controlerTemps(e, q, ou, codes, n, p.numero);
          assert.strictEqual(mauvaise, undefined, ou + 'temps non noté : une réponse refusée doit être une remarque');
          assert.strictEqual(p.valider(vide(juste)).type, 'remarque', ou + 'temps à réussir, passé sans rien faire');
          assert(/^(etape|juste)$/.test(p.valider(juste).type), ou + 'temps à réussir');
          continue;
        }
        n.temps++; vus++;
        propre(texte(e.explication(q)), ou);
        const { juste, fausse: mauvaise } = controlerTemps(e, q, ou, codes, n, p.numero);
        Object.keys((e.defini.messages) || {}).concat(Object.keys(exo.messages || {})).forEach(k => messages.add(k));
        const choix = [juste].concat(e.autresJustes ? e.autresJustes(q) : []), donnee = choix[parcours % choix.length];
        if (sansFaute(e, q)) assert.strictEqual(mauvaise, undefined, ou + 'sansFaute, mais une réponse coûte un essai');
        else if (quoi && (vus === cible || quoi === 1 && !rates && p.temps.slice(e.rang + 1).length === 0)) {
          assert(mauvaise !== undefined, ou + 'aucune réponse fausse trouvée : ajoute-la à exemples');
          for (let i = 0; i < (quoi === 1 ? e.essais : e.essais - 1); i++) {
            // Une réponse gratuite une fois devient une erreur ensuite : elle ne compte pas ici.
            const r = p.valider(mauvaise);
            assert(r.type === 'essai' || i === e.essais - 1 && /^(etape-ratee|faux)$/.test(r.type), ou + 'type ' + r.type + ' (' + r.code + ')');
            assert(!/undefined|NaN|null/.test(r.texte), ou + r.texte);
          }
          if (quoi === 1) { rates++; continue; }
        }
        const r = p.valider(donnee);
        assert(/^(etape|juste)$/.test(r.type), ou + JSON.stringify(donnee) + ' : ' + r.code);
        gagnes++;
      }
      const gagne = p.score - score;
      if (exo.pointParTemps) assert.strictEqual(gagne, gagnes, exo.id + ' : points');
      else if (exo.note !== 'dernier') assert.strictEqual(gagne, rates ? 0 : 1, exo.id + ', question ' + p.numero + ' : point');
      assert(p.score <= p.points, exo.id + ' : score ' + p.score + ' sur ' + p.points);
    }
    assert(p.terminee);
  }
  messages.forEach(k => { if (!codes[k] && k !== 'faux') console.log('  attention, ' + exo.id + ' : le message « ' + k + ' » n\'est jamais sorti (ajoute un cas à exemples)'); });
  return faites + ' questions en plusieurs temps (jusqu\'à ' + (1 + Math.max(...Object.keys(rangs).map(Number))) + '), ' + n.temps + ' temps, ' + vues.size + ' questions différentes, ' + n.fausses + ' réponses fausses ou incomplètes';
}
function propre(t, ou) {
  assert(!/undefined|NaN|\[object|null/.test(t), ou + t);
  assert(!/\d\.\d/.test(t), ou + 'point décimal : ' + t);
  assert(!MOTS_BLESSANTS.test(t), ou + 'mot blessant : ' + t);
}
function controlerTemps(e, q, ou, codes, n, numero) {
  const dire = r => ou + JSON.stringify(r) + ' ', bati = estBati(e), { juste, fausse: mauvaise } = reponses(e, q);
  assert.strictEqual(e.verifier(q, juste), 'juste', dire(juste) + (bati ? 'correction animée refusée' : 'solution refusée'));
  (e.autresJustes ? e.autresJustes(q) : []).forEach(r => assert.strictEqual(e.verifier(q, r), 'juste', dire(r) + 'donnée dans autresJustes, mais refusée'));
  const essayer = (r, attendu) => {
    const code = e.verifier(q, r);
    if (attendu) assert.strictEqual(code, attendu, dire(r) + 'verdict'); else assert.notStrictEqual(code, 'juste', dire(r) + 'réponse fausse acceptée');
    codes[code] = (codes[code] || 0) + 1;
    if (code === 'juste') return;
    n.fausses++;
    const gratuit = code in e.gratuites;
    [[estRemarque(e, code) || gratuit, e.remarques], [!estRemarque(e, code) || gratuit, e.messages]].forEach(([utile, l]) => {
      if (!utile) return;
      assert(l[code] !== undefined || code === 'vide' || code === 'faux', ou + 'code sans ' + (l === e.remarques ? 'remarque' : 'message') + ' : ' + code);
      const t = typeof l[code] === 'function' ? l[code](q, r, 0) : l[code] || '';
      assert(!/undefined|NaN|null/.test(t), ou + t);
    });
  };
  if (bati) {
    const m = batisseur(e), outils = { exo: pourTests(e), MEP, geo: MEP.geo, avec, numero }, cas = m.cas(q, juste, outils);
    assert(cas.some(c => c[1] === 'juste') && cas.some(c => c[1] !== 'juste' && !estRemarque(e, c[1])), ou + 'il faut une autre construction juste et une fausse');
    cas.forEach(c => essayer(c[0], c[1]));
  } else {
    if (!e.reponseJuste) assert(estRemarque(e, e.verifier(q, vide(juste))), ou + 'une réponse vide coûte un essai (' + e.verifier(q, vide(juste)) + ')');
    if (seManipule(e, q)) casManipules(e, q).forEach(c => essayer(c[0], c[1]));
    modifier(e, q).forEach(r => essayer(r));
  }
  (e.exemples ? e.exemples(q) : []).forEach(c => essayer(c[0], c[1]));
  return { juste, fausse: mauvaise };
}
module.exports = { controler, reponses, estBati };
