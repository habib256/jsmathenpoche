/*
 * tests/logique.js — contrôle de tout exercice sans navigateur
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/logique.js [6N1s1ex1 | 6N1s1 | 6N1 | 6eme] [--tirages=1000]
'use strict';
const assert = require('assert');
const { sansFaute, MEP, charger, choisir, texte, bonne, vide, estRemarque, modifier, fausse, estConstruction, construction, correction, avec, seManipule, casManipules, pourTests } = require('./commun.js');
const TIRAGES = Number((process.argv.find(a => /^--tirages=\d+$/.test(a)) || '=1000').split('=')[1]);
const MOTS_BLESSANTS = /catastrophe|(?<!\b(non|(positif|négatif|positive|négative) ou|vecteur|produit|facteurs?|terme|(produit|facteurs?|\$) (est|soit)|n’est (pas|jamais)) )\bnul(le)?\b(?! part)|stupide|honte|mauvais élève/i;

function controler(id) {
  const exo = charger(id), codes = {}, vues = new Set();
  assert.strictEqual(exo.id, id, 'id');
  assert(exo.titre && /^[A-ZÀ-Ý0-9«…]/.test(exo.titre), 'titre');
  assert.strictEqual(typeof exo.aide, 'function', 'aide');
  if (exo.temps) return require('./paquets/deroulement.logique.js').controler(exo, TIRAGES); // question en plusieurs temps
  const batir = estConstruction(exo) ? construction(exo) : null; // échoue si les cas de test manquent
  const outils = { exo: pourTests(exo), MEP, geo: MEP.geo, avec }, codesFaux = new Set();
  const jeux = exo.parametres ? (require('../parametres.js'), exo.parametres.niveaux.map(n => MEP.valeursNiveau(exo, n.nom))
    .concat(exo.parametres.reglages ? [r => r.min, r => r.max].map(f => MEP.parametresAdresse(exo, '?niveau=perso' + exo.parametres.reglages.map(r => '&' + r.nom + '=' + f(r)).join(''))) : [])) : [null];
  let faites = 0, fausses = 0;
  for (let g = 0; faites < TIRAGES; g++) {
    const alea = MEP.creerAlea(g), partie = MEP.creerPartie(exo, alea, jeux[g % jeux.length]);
    let q;
    while ((q = partie.suivante())) {
      faites++;
      const ou = id + ', graine ' + g + ', question ' + partie.numero + ' : ', dire = r => ou + JSON.stringify(r) + ' ';
      vues.add(JSON.stringify(q));
      const juste = batir ? correction(exo, q, batir, outils) : bonne(exo, q), rien = batir ? '' : vide(juste);
      assert.strictEqual(exo.verifier(q, juste), 'juste', dire(juste) + (batir ? 'correction animée refusée' : 'solution refusée'));
      const codeVide = exo.verifier(q, rien);
      if (!exo.reponseJuste && !batir) assert(estRemarque(exo, codeVide), ou + 'une réponse vide coûte un essai (' + codeVide + ')');
      const essayer = (r, attendu) => {
        const code = exo.verifier(q, r);
        if (attendu) assert.strictEqual(code, attendu, dire(r) + 'verdict');
        else assert.notStrictEqual(code, 'juste', dire(r) + 'réponse fausse acceptée');
        codes[code] = (codes[code] || 0) + 1;
        if (code === 'juste') return;
        fausses++;
        const m = estRemarque(exo, code) ? (exo.remarques || {})[code] : (exo.messages || {})[code];
        assert(m !== undefined || code === 'vide' || code === 'faux', ou + 'code sans message : ' + code);
        const t = typeof m === 'function' ? m(q, r) : m || '';
        assert(!/undefined|NaN|null/.test(t), ou + t);
      };
      let cas = [];
      if (batir) {
        cas = batir.cas(q, juste, Object.assign({ numero: partie.numero, alea: alea }, outils));
        assert(Array.isArray(cas) && cas.every(c => Array.isArray(c) && typeof c[1] === 'string'), ou + 'cas() doit renvoyer [[réponse, code attendu], …]');
        assert(cas.some(c => c[1] === 'juste' && JSON.stringify(c[0]) !== JSON.stringify(juste)), ou + 'aucune construction juste autre que la correction');
        const f = cas.filter(c => c[1] !== 'juste' && !estRemarque(exo, c[1]));
        assert(f.length, ou + 'aucune construction fausse');
        f.forEach(c => codesFaux.add(c[1]));
        cas.forEach(c => essayer(c[0], c[1]));
        assert(estRemarque(exo, exo.verifier(q, rien)), ou + 'une réponse vide coûte un essai');
        const intact = correction(exo, q, Object.assign({}, batir, { reponse: null }), outils);
        intact.gestes = 0; intact.objets = [];
        const sansGeste = exo.verifier(q, batir.reponse ? batir.reponse(intact, q, outils) : intact);
        assert(estRemarque(exo, sansGeste), ou + 'valider sans avoir rien fait (gestes : 0) coûte un essai (' + sansGeste + ')');
      } else {
        if (seManipule(exo, q)) casManipules(exo, q).forEach(c => essayer(c[0], c[1])); // échoue si les cas de test manquent
        modifier(exo, q).forEach(r => essayer(r));
      }
      (exo.exemples ? exo.exemples(q) : []).forEach(e => essayer(e[0], e[1]));
      // Textes montrés à l'élève.
      const elements = {}, champ = n => elements[n] || (elements[n] = document.createElement('span'));
      const c = exo.consigne(q, champ), textes = [texte(typeof c === 'string' ? c.replace(/\{\w+\}/g, '') : c), texte(exo.explication(q))];
      textes.forEach(t => {
        assert(t.trim().length > 3 || Object.keys(elements).length, ou + 'texte vide');
        assert(!/undefined|NaN|\[object|null/.test(t), ou + t);
        assert(!/\d\.\d/.test(t), ou + 'point décimal : ' + t);
        assert(!MOTS_BLESSANTS.test(t), ou + 'mot blessant : ' + t);
      });
      // La partie avance : une fois sur deux, on se trompe jusqu'au bout.
      if (sansFaute(exo, q)) assert.strictEqual(fausse(exo, q), undefined, ou + 'sansFaute, mais une réponse coûte un essai');
      if ((g + partie.numero) % 2 || sansFaute(exo, q)) partie.valider(juste);
      else { const f = batir ? cas.find(c => c[1] !== 'juste' && !estRemarque(exo, c[1]))[0] : fausse(exo, q); assert(f !== undefined, ou + 'aucune réponse fausse trouvée : ajoute-la à exemples'); for (let i = MEP.essaisDe(exo, q, f); i > 0; i--) partie.valider(f); }
      assert(partie.close, ou + 'question non close');
    }
    assert(partie.terminee && partie.score >= 0 && partie.score <= partie.points, id + ' : score ' + partie.score);
  }
  if (batir) assert(codesFaux.size >= 2, 'plusieurs constructions fausses sont exigées, avec au moins deux codes différents (trouvé : ' + [...codesFaux].join(', ') + ')');
  Object.keys(exo.messages || {}).forEach(k => { if (!codes[k] && k !== 'faux') console.log('  attention, ' + id + ' : le message « ' + k + ' » n\'est jamais sorti (ajoute un cas à ' + (batir ? 'cas()' : 'exemples') + ')'); });
  return faites + ' questions, ' + vues.size + ' différentes, ' + fausses + ' réponses fausses ou incomplètes' + (batir ? ', corrections animées acceptées' : '');
}

let echecs = 0;
choisir(process.argv.slice(2)).forEach(id => {
  try { console.log(id + ' : ' + controler(id)); }
  catch (e) { echecs++; console.error('ÉCHEC ' + id + ' : ' + (e.code === 'ERR_ASSERTION' ? e.message : e.stack)); }
});
console.log(echecs ? echecs + ' exercice(s) en échec' : 'Logique : OK');
process.exitCode = echecs ? 1 : 0;
