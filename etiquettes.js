/*
 * etiquettes.js — étiquettes à placer, au doigt ou en deux appuis
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// saisie : { type: 'etiquettes', etiquettes, cibles, plusieurs, libelle }
//   etiquettes  [[identifiant, texte ou nœud], ...] ou fonction(question)
//   cibles      ['nom', ...] ou { nom: { etiquette, classe } }, ou fonction(question) ; à placer avec champ('nom')
//   plusieurs   true : une étiquette peut servir plusieurs fois (elle reste dans la réserve)
//   libelle     fonction(identifiant, cible) : texte de l'étiquette une fois posée (accord au pluriel…)
// Réponse : { nom de cible: identifiant ou '' }. Une étiquette lâchée à côté revient d'où elle vient.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  const SEUIL = 8; // déplacement, en pixels, qui distingue un glissé d'un appui

  MEP.saisies.etiquettes = function (options, question, changer) {
    const h = MEP.html, valeur = function (v) { return typeof v === 'function' ? v(question) : v; };
    const liste = valeur(options.etiquettes), brutes = valeur(options.cibles), cibles = {}, elements = {}, pose = {}, jetons = {};
    const definitions = Array.isArray(brutes) ? brutes.reduce(function (o, n) { o[n] = {}; return o; }, {}) : brutes;
    let choisie = null, bloque = false; // choisie : { id, de } ; de : cible d'origine, ou null pour la réserve

    const texte = function (id, cible) {
      const t = options.libelle && cible ? options.libelle(id, cible) : liste.filter(function (e) { return e[0] === id; })[0][1];
      return typeof t === 'string' ? t : t.cloneNode(true);
    };
    const fabriquer = function (id, cible) {
      const b = h('button', { type: 'button', 'class': 'etiquette', 'data-etiquette': id, 'aria-pressed': 'false' }, texte(id, cible));
      saisir(b, id, cible);
      return b;
    };
    const reserve = h('div', { 'class': 'reserve', role: 'group', 'aria-label': 'Étiquettes à placer' });
    const bloc = h('div', {}, [h('p', { 'class': 'mode' }, 'Fais glisser une étiquette, ou touche-la puis touche sa place.'), reserve]);

    const afficher = function () {
      MEP.vider(reserve);
      liste.forEach(function (e) {
        const prise = !options.plusieurs && Object.keys(pose).some(function (n) { return pose[n] === e[0]; });
        if (!prise) reserve.append(jetons[e[0]] = fabriquer(e[0], null));
      });
      Object.keys(elements).forEach(function (n) {
        MEP.vider(elements[n]);
        if (pose[n]) elements[n].append(fabriquer(pose[n], n));
        elements[n].setAttribute('data-valeur', pose[n]);
        elements[n].setAttribute('aria-label', (definitions[n].etiquette || 'Place à remplir') + (pose[n] ? ' : ' + elements[n].textContent : ' : vide'));
      });
    };
    const choisir = function (c, b) {
      [].forEach.call(document.querySelectorAll('.etiquette[aria-pressed="true"]'), function (e) { e.setAttribute('aria-pressed', 'false'); });
      choisie = c;
      if (c) b.setAttribute('aria-pressed', 'true');
      Object.keys(elements).forEach(function (n) { elements[n].classList.toggle('attend', !!c); });
    };
    // vers : nom de cible, ou null pour la réserve. Deux étiquettes posées échangent leurs places.
    const poser = function (e, vers) {
      if (vers !== e.de) {
        const chassee = vers && pose[vers];
        if (vers) pose[vers] = e.id;
        if (e.de) pose[e.de] = vers && chassee ? chassee : '';
        [vers, e.de].forEach(function (n) { if (n) elements[n].classList.remove('faute'); });
      }
      choisir(null);
      afficher();
      changer();
    };
    const dessous = function (x, y) { // cible la plus proche du point, avec une marge pour le doigt
      let trouve = null, mieux = 30;
      Object.keys(elements).forEach(function (n) {
        const r = elements[n].getBoundingClientRect();
        const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
        if (d < mieux) { mieux = d; trouve = n; }
      });
      return trouve;
    };

    function saisir(b, id, de) {
      let depart = null, fantome = null, glisse = false;
      b.addEventListener('pointerdown', function (e) {
        if (bloque || depart || e.button) return;
        glisse = false;
        depart = { x: e.clientX, y: e.clientY, doigt: e.pointerId };
        b.setPointerCapture(e.pointerId);
      });
      b.addEventListener('pointermove', function (e) {
        if (!depart || e.pointerId !== depart.doigt) return;
        const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
        if (!fantome && Math.hypot(dx, dy) > SEUIL) {
          const r = b.getBoundingClientRect();
          fantome = b.cloneNode(true);
          fantome.className = 'etiquette fantome';
          fantome.style.left = r.left + 'px';
          fantome.style.top = r.top + 'px';
          document.body.append(fantome);
          b.classList.add('partie');
          choisir(null);
        }
        if (fantome) fantome.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      });
      const finir = function (e, annule) {
        if (!depart || e.pointerId !== depart.doigt) return;
        depart = null;
        if (!fantome) return;
        glisse = true;
        fantome.remove();
        fantome = null;
        b.classList.remove('partie');
        const vers = annule ? null : dessous(e.clientX, e.clientY), r = reserve.getBoundingClientRect();
        if (vers) poser({ id: id, de: de }, vers);
        else if (de && !annule && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) poser({ id: id, de: de }, null);
      };
      b.addEventListener('pointerup', function (e) { finir(e, false); });
      b.addEventListener('pointercancel', function (e) { finir(e, true); });
      b.addEventListener('click', function (e) { // appui simple, ou touche Entrée ou Espace
        if (bloque || glisse) { glisse = false; e.stopPropagation(); return; }
        if (choisie && de) return; // une étiquette attend : la place occupée la reçoit (échange)
        e.stopPropagation();
        if (choisie && choisie.id === id && choisie.de === de) choisir(null);
        else choisir({ id: id, de: de }, b);
      });
    }

    Object.keys(definitions).forEach(function (n) {
      pose[n] = '';
      elements[n] = h('span', { 'class': 'cible ' + (definitions[n].classe || ''), role: 'button', tabindex: 0, 'data-champ': n });
      const recevoir = function () { if (choisie && !bloque) poser(choisie, n); };
      elements[n].addEventListener('click', recevoir);
      elements[n].addEventListener('keydown', function (e) {
        if (e.target !== elements[n] || !choisie || e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault(); e.stopPropagation();
        recevoir();
      });
    });
    reserve.addEventListener('click', function () { if (choisie && choisie.de) poser(choisie, null); });
    afficher();

    return {
      elements: elements, ou: 'reponse', bloc: bloc,
      lire: function () { return Object.assign({}, pose); },
      clavier: function () { return false; },
      marquer: function (fautes) { fautes.forEach(function (n) { if (elements[n]) elements[n].classList.add('faute'); }); },
      corriger: function (bonnes) {
        const avant = Object.assign({}, pose);
        Object.keys(pose).forEach(function (n) { if (n in bonnes) pose[n] = bonnes[n]; });
        afficher();
        Object.keys(pose).forEach(function (n) {
          elements[n].classList.remove('faute');
          elements[n].classList.add(avant[n] === pose[n] ? 'bon' : 'corrige');
          if (avant[n] && avant[n] !== pose[n]) elements[n].append(h('s', { 'class': 'ancienne', title: 'Ta réponse' }, texte(avant[n], n)));
        });
      },
      bloquer: function () { bloque = true; choisir(null); bloc.hidden = true; }
    };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
