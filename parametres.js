/*
 * parametres.js — choix du niveau avant un exercice paramétrable
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// exo.parametres : {
//   intro    texte affiché en haut
//   niveaux  [{ nom, libelle, valeurs: {...} }, ...] ; le premier est proposé d'abord
//   reglages [{ nom, libelle, min, max, pas }, ...]  : ajoute « Niveau personnalisé »
//   resume   fonction(valeurs) -> phrase qui décrit le réglage (facultatif)
//   completer fonction(valeurs) -> valeurs complétées, pour un réglage calculé (facultatif)
// }
// L'enseignant peut donner une adresse toute réglée : &niveau=moyen, ou &niveau=perso&termes=4&max=20
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const completer = function (p, v) { return p.completer ? p.completer(v) : v; };

  MEP.valeursNiveau = function (exo, nom) {
    const n = exo.parametres.niveaux.filter(function (x) { return x.nom === nom; })[0];
    return n ? completer(exo.parametres, Object.assign({ niveau: n.nom }, n.valeurs)) : null;
  };
  MEP.parametresAdresse = function (exo, adresse) {
    const lire = function (cle) { const m = new RegExp('[?&]' + cle + '=([^&]*)').exec(adresse === undefined ? location.search : adresse); return m ? m[1] : null; };
    const nom = lire('niveau');
    if (nom !== 'perso' || !exo.parametres.reglages) return nom ? MEP.valeursNiveau(exo, nom) : null;
    const v = { niveau: 'perso' }, bon = exo.parametres.reglages.every(function (r) {
      const n = Number(lire(r.nom) || NaN), pas = r.pas || 1;
      v[r.nom] = n;
      return Number.isInteger(n) && n >= r.min && n <= r.max && (n - r.min) % pas === 0;
    });
    return bon ? completer(exo.parametres, v) : null;
  };

  MEP.choisirParametres = function (exo, zone, commencer) {
    const h = MEP.html, p = exo.parametres, perso = { niveau: 'perso' };
    let choisi = p.niveaux[0].nom;
    const resume = h('p', { 'class': 'resume', role: 'status' });
    const valeurs = function () { return choisi === 'perso' ? completer(p, Object.assign({}, perso)) : MEP.valeursNiveau(exo, choisi); };
    const montrer = function () {
      reglages.hidden = choisi !== 'perso';
      resume.textContent = p.resume ? MEP.typographie(p.resume(valeurs())) : '';
    };
    const reglages = h('div', { 'class': 'reglages' }, (p.reglages || []).map(function (r) {
      const pas = r.pas || 1, sortie = h('output', { 'class': 'champ' });
      const mettre = function (v) { perso[r.nom] = Math.max(r.min, Math.min(r.max, v)); sortie.textContent = perso[r.nom]; };
      const touche = function (signe, nom, d) {
        return h('button', { type: 'button', 'class': 'touche', 'aria-label': r.libelle + ' : ' + nom, 'data-reglage': r.nom, clic: function () { mettre(perso[r.nom] + d); montrer(); } }, signe);
      };
      mettre(r.min);
      return h('div', { 'class': 'reglage' }, [h('span', {}, r.libelle), touche('−', 'diminuer', -pas), sortie, touche('+', 'augmenter', pas)]);
    }));
    const niveaux = p.niveaux.concat(p.reglages ? [{ nom: 'perso', libelle: 'Niveau personnalisé' }] : []);
    const choix = h('div', { 'class': 'choix', role: 'radiogroup', 'aria-label': 'Niveau' }, niveaux.map(function (n) {
      const e = h('input', { type: 'radio', name: 'niveau', value: n.nom });
      e.checked = n.nom === choisi;
      e.addEventListener('change', function () { choisi = n.nom; montrer(); });
      return h('label', {}, [e, h('span', {}, n.libelle)]);
    }));
    zone.append(h('p', {}, p.intro || 'Choisis le niveau de difficulté.'), choix, reglages, resume,
      h('div', { 'class': 'actions' }, h('button', { type: 'button', 'class': 'principal', clic: function () { commencer(valeurs()); } }, 'Commencer')));
    montrer();
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
