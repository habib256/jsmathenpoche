/*
 * choix.js — choix unique et choix multiple
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// saisie : { type: 'choix' | 'cases', choix: [[valeur, libellé], ...] ou fonction(question) }
//   groupes  { nom: { choix, etiquette } } ou fonction(question) : plusieurs choix dans la même question
//   colonnes nombre de colonnes, quand les libellés sont courts
// Un choix unique se lit 'valeur' ; des cases à cocher se lisent ['valeur', ...] dans l'ordre affiché.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  let serie = 0; // une question en plusieurs temps garde à l'écran les choix précédents : chaque groupe a son nom

  const fabrique = function (multiple) {
    return function (options, question, changer) {
      const h = MEP.html, valeur = function (v) { return typeof v === 'function' ? v(question) : v; };
      const groupes = valeur(options.groupes) || { reponse: {} }, elements = {}, entrees = {}, rang = ++serie;
      Object.keys(groupes).forEach(function (nom) {
        const choix = valeur(groupes[nom].choix || options.choix);
        entrees[nom] = {};
        elements[nom] = h('div', { 'class': 'choix' + (options.colonnes ? ' en-colonnes' : ''), role: multiple ? 'group' : 'radiogroup', 'data-champ': nom,
          'aria-label': groupes[nom].etiquette || 'Ta réponse' }, choix.map(function (c) {
          const e = entrees[nom][c[0]] = h('input', { type: multiple ? 'checkbox' : 'radio', name: 'choix-' + nom + '-' + rang, value: c[0] });
          e.addEventListener('change', function () { elements[nom].classList.remove('faute'); changer(); });
          return h('label', {}, [e, h('span', {}, c[1])]);
        }));
        if (options.colonnes) {
          const ranger = function () { // moins de colonnes si les propositions sont plus larges que la place
            for (let n = options.colonnes; n > 0; n--) { elements[nom].style.gridTemplateColumns = 'repeat(' + n + ', 1fr)'; if (elements[nom].scrollWidth <= elements[nom].clientWidth) break; }
          };
          elements[nom].style.gridTemplateColumns = 'repeat(' + options.colonnes + ', 1fr)';
          if (typeof window !== 'undefined' && window.ResizeObserver) new ResizeObserver(ranger).observe(elements[nom]);
        }
      });
      const chacun = function (f) { Object.keys(entrees).forEach(function (n) { Object.keys(entrees[n]).forEach(function (v) { f(entrees[n][v], n, v); }); }); };
      return {
        elements: elements, ou: 'reponse',
        lire: function () {
          const r = {};
          Object.keys(entrees).forEach(function (n) {
            const coches = [].slice.call(elements[n].querySelectorAll('input')).filter(function (e) { return e.checked; }).map(function (e) { return e.value; });
            r[n] = multiple ? coches : coches[0] || '';
          });
          return r;
        },
        clavier: function () { return false; },
        // Champs qui dépendent d'un choix (« selon ») : un groupe caché se vide.
        montrer: function (noms, montres, correction) {
          if (!correction) chacun(function (e, n) { if (noms.indexOf(n) >= 0 && montres.indexOf(n) < 0) e.checked = false; });
        },
        marquer: function (fautes) { fautes.forEach(function (n) { if (elements[n]) elements[n].classList.add('faute'); }); },
        corriger: function (bonnes) {
          chacun(function (e, n, v) {
            elements[n].classList.remove('faute');
            const bon = [].concat(bonnes[n]).indexOf(v) >= 0;
            if (bon) { e.parentNode.classList.add('corrige'); e.parentNode.append(h('strong', {}, options.colonnes ? '✓' : multiple ? '✓ à cocher' : '✓ bonne réponse')); }
            else if (e.checked) { e.parentNode.classList.add('refuse'); e.parentNode.append(h('strong', {}, options.colonnes ? '✗' : '✗ ta réponse')); }
          });
        },
        bloquer: function () { chacun(function (e) { e.disabled = true; }); }
      };
    };
  };
  MEP.saisies.choix = fabrique(false);
  MEP.saisies.cases = fabrique(true);

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
