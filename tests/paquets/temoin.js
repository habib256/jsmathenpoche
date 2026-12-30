/*
 * tests/paquets/temoin.js — modèle de composant ajouté sans toucher aux fichiers communs (démonstration demo19)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  if (typeof module !== 'undefined' && !(racine.MEP || {}).declarer) require('../../moteur.js'); // lu seul avec Node
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  MEP.declarer('tests/paquets/temoin', { requiert: ['syntaxe'], styles: ['tests/paquets/temoin'] });

  // saisie : { type: 'tests/paquets/temoin:compteur', nom: 'n' } ; réponse : '' puis '1', '2'… (toujours une chaîne)
  MEP.saisies['tests/paquets/temoin:compteur'] = function (options, question, changer) {
    const h = MEP.html, nom = options.nom || 'reponse', elements = {};
    let valeur = '', bloque = false;
    const vu = h('span', { 'class': 'compte', role: 'status' });
    const montrer = function () { vu.textContent = valeur || '…'; noeud.setAttribute('data-valeur', valeur); };
    const bouton = function (texte, etiquette, pas) {
      return h('button', { type: 'button', 'class': 'touche', 'aria-label': etiquette, clic: function () { if (bloque) return; valeur = String(Math.max(0, Number(valeur) + pas)); montrer(); changer(); } }, texte);
    };
    const noeud = elements[nom] = h('div', { 'class': 'temoin', 'data-champ': nom, 'data-manipuler': options.type }, [bouton('−', 'Un de moins', -1), vu, bouton('+', 'Un de plus', 1)]);
    montrer();
    return {
      elements: elements, ou: 'consigne',        // ou 'reponse' : où placer ce que l'exercice n'a pas placé lui-même
      lire: function () { const r = {}; r[nom] = valeur; return r; },
      clavier: function () { return false; },    // true si la touche est traitée ; ne jamais garder Entrée
      marquer: function (fautes) { if (fautes.indexOf(nom) >= 0) noeud.classList.add('faute'); },
      corriger: function (bonne) { valeur = bonne[nom]; montrer(); },
      bloquer: function () { bloque = true; }
    };
  };
  // manipulable : gestes fournis et cas() obligatoire (tests/constructions/) ; gestes : gestes fournis, cas fabriqués par temoin.fausser.js
  MEP.saisies['tests/paquets/temoin:compteur'].gestes = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
